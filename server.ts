import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import {
  OFFER_CONFIG,
  calculateOfferPricing,
  type PaymentMethod,
} from './src/config/offer.ts';
import {
  PUBLISHED_CATALOG_BASE_URL,
  buildXAdsCatalogRows,
  generateXAdsCsv,
  generateXAdsTsv,
  generateXAdsXml,
  type XAdsDestination,
} from './src/config/xAdsCatalog.ts';
import {
  ALLOWED_UTM_KEYS,
  onlyDigits,
  validateCustomerForm,
  type UtmParams,
} from './src/utils/validation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_ITEM_IDS = new Set<string>([
  OFFER_CONFIG.mainProduct.id,
  OFFER_CONFIG.combo.id,
  ...OFFER_CONFIG.orderBumps.map((b) => b.id),
]);

const ALLOWED_PAYMENT_METHODS = new Set<PaymentMethod>(['pix', 'card']);

interface IdempotencyEntry {
  readonly status: 'pending' | 'completed';
  readonly totalCents: number;
  readonly paymentUrl?: string;
  readonly createdAt: number;
}

const IDEMPOTENCY_TTL_MS = 15 * 60 * 1000;
const idempotencyStore = new Map<string, IdempotencyEntry>();

function pruneIdempotencyStore(): void {
  const now = Date.now();
  for (const [key, entry] of idempotencyStore.entries()) {
    if (now - entry.createdAt > IDEMPOTENCY_TTL_MS) {
      idempotencyStore.delete(key);
    }
  }
}

function isSafeExternalHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function sanitizeUtms(raw: unknown): UtmParams {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const record = raw as Record<string, unknown>;
  const cleaned: UtmParams = {};

  for (const key of ALLOWED_UTM_KEYS) {
    const value = record[key];
    if (typeof value === 'string' && value.trim().length > 0) {
      cleaned[key] = value.trim().slice(0, 120);
    }
  }
  return cleaned;
}

async function createServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.post(OFFER_CONFIG.gateway.checkoutEndpoint, async (req: Request, res: Response) => {
    try {
      if (!OFFER_CONFIG.gateway.enabled) {
        res.status(409).json({
          error:
            'Modo de teste: o pagamento ainda não está ativo. Nenhuma cobrança foi feita.',
        });
        return;
      }

      const body = req.body as Record<string, unknown> | undefined;
      if (!body || typeof body !== 'object') {
        res.status(400).json({ error: 'Dados do pedido ausentes.' });
        return;
      }

      const rawCustomer = body.customer as Record<string, unknown> | undefined;
      const customerData = {
        fullName: typeof rawCustomer?.fullName === 'string' ? rawCustomer.fullName.trim() : '',
        email: typeof rawCustomer?.email === 'string' ? rawCustomer.email.trim() : '',
        whatsapp: typeof rawCustomer?.whatsapp === 'string' ? onlyDigits(rawCustomer.whatsapp) : '',
        cpf: typeof rawCustomer?.cpf === 'string' ? onlyDigits(rawCustomer.cpf) : '',
      };

      const fieldErrors = validateCustomerForm(customerData);
      if (Object.keys(fieldErrors).length > 0) {
        res.status(400).json({
          error: 'Revise os campos obrigatórios antes de continuar.',
          fieldErrors,
        });
        return;
      }

      const paymentMethod = body.paymentMethod;
      if (
        typeof paymentMethod !== 'string' ||
        !ALLOWED_PAYMENT_METHODS.has(paymentMethod as PaymentMethod)
      ) {
        res.status(400).json({ error: 'Forma de pagamento inválida.' });
        return;
      }

      const rawItemIds = body.itemIds;
      if (!Array.isArray(rawItemIds) || rawItemIds.length === 0 || rawItemIds.length > 10) {
        res.status(400).json({ error: 'Itens do pedido inválidos.' });
        return;
      }

      const sanitizedItemIds: string[] = [];
      for (const itemId of rawItemIds) {
        if (typeof itemId !== 'string' || !ALLOWED_ITEM_IDS.has(itemId)) {
          res.status(400).json({ error: 'Item de oferta não reconhecido.' });
          return;
        }
        sanitizedItemIds.push(itemId);
      }

      // Server ALWAYS recalculates prices exclusively from OFFER_CONFIG by item IDs,
      // completely ignoring any price or total fields sent from the browser.
      const authoritativePricing = calculateOfferPricing(sanitizedItemIds);
      const utms = sanitizeUtms(body.utms);

      pruneIdempotencyStore();
      const rawIdempotencyKey =
        typeof body.idempotencyKey === 'string' ? body.idempotencyKey.trim() : '';
      const idempotencyKey =
        rawIdempotencyKey.length >= 8 && rawIdempotencyKey.length <= 128
          ? rawIdempotencyKey
          : null;

      if (idempotencyKey) {
        const existing = idempotencyStore.get(idempotencyKey);
        if (existing) {
          if (existing.status === 'completed' && existing.paymentUrl) {
            res.status(200).json({
              paymentUrl: existing.paymentUrl,
              totalCents: existing.totalCents,
            });
            return;
          }
          res.status(409).json({
            error: 'Já existe um pagamento em andamento para este pedido. Aguarde alguns segundos.',
          });
          return;
        }

        idempotencyStore.set(idempotencyKey, {
          status: 'pending',
          totalCents: authoritativePricing.totalCents,
          createdAt: Date.now(),
        });
      }

      const gatewayApiUrl = process.env.PAYMENT_GATEWAY_API_URL?.trim() ?? '';
      const gatewaySecretKey = process.env.PAYMENT_GATEWAY_SECRET_KEY?.trim() ?? '';

      if (!gatewayApiUrl || !gatewaySecretKey || !isSafeExternalHttpsUrl(gatewayApiUrl)) {
        if (idempotencyKey) idempotencyStore.delete(idempotencyKey);
        res.status(503).json({
          error:
            'Gateway de pagamento ainda não configurado no servidor. Tente novamente mais tarde.',
        });
        return;
      }

      const appUrl = process.env.APP_URL?.trim() || `http://localhost:${port}`;
      const returnUrl = `${appUrl.replace(/\/$/, '')}/pagamento-retorno`;

      const gatewayResponse = await fetch(gatewayApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${gatewaySecretKey}`,
          ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
        },
        body: JSON.stringify({
          amountCents: authoritativePricing.totalCents,
          currency: 'BRL',
          paymentMethod,
          items: authoritativePricing.submittedItemIds,
          customer: customerData,
          utms,
          returnUrl,
        }),
      });

      const gatewayPayload = (await gatewayResponse.json().catch(() => ({}))) as {
        paymentUrl?: string;
        checkoutUrl?: string;
      };

      const paymentUrl = gatewayPayload.paymentUrl || gatewayPayload.checkoutUrl || '';
      if (!gatewayResponse.ok || !paymentUrl || !isSafeExternalHttpsUrl(paymentUrl)) {
        if (idempotencyKey) idempotencyStore.delete(idempotencyKey);
        res.status(502).json({
          error: 'Não foi possível criar a cobrança no gateway. Tente novamente.',
        });
        return;
      }

      if (idempotencyKey) {
        idempotencyStore.set(idempotencyKey, {
          status: 'completed',
          totalCents: authoritativePricing.totalCents,
          paymentUrl,
          createdAt: Date.now(),
        });
      }

      res.status(200).json({
        paymentUrl,
        totalCents: authoritativePricing.totalCents,
      });
    } catch {
      res.status(500).json({
        error: 'Erro interno ao preparar o pagamento. Tente novamente.',
      });
    }
  });

  // Server-side payment confirmation webhook:
  // Access delivery is triggered exclusively here after HMAC signature verification,
  // never by client-side visits to /pagamento-retorno.
  app.post('/api/webhooks/payment', (req: Request, res: Response) => {
    const webhookSecret = process.env.PAYMENT_WEBHOOK_SECRET?.trim();
    if (!webhookSecret) {
      res.status(503).json({ received: false });
      return;
    }

    const rawBody =
      (req as Request & { rawBody?: Buffer }).rawBody ??
      Buffer.from(JSON.stringify(req.body ?? {}), 'utf8');
    const signatureHeader = req.header('x-webhook-signature') ?? '';
    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(rawBody)
      .digest('hex');

    const providedBuffer = Buffer.from(signatureHeader, 'utf8');
    const expectedBuffer = Buffer.from(expectedSignature, 'utf8');

    if (
      providedBuffer.length !== expectedBuffer.length ||
      !crypto.timingSafeEqual(providedBuffer, expectedBuffer)
    ) {
      res.status(401).json({ received: false });
      return;
    }

    res.status(200).json({ received: true });
  });

  const resolvePublicBaseUrl = (_req: Request): string => PUBLISHED_CATALOG_BASE_URL;

  const resolveDestination = (req: Request, forced?: XAdsDestination): XAdsDestination => {
    if (forced) return forced;
    return req.query.dest === 'checkout' ? 'checkout' : 'offer';
  };

  const sendXmlFeed = (req: Request, res: Response, forced?: XAdsDestination) => {
    const dest = resolveDestination(req, forced);
    const xml = generateXAdsXml(resolvePublicBaseUrl(req), dest);
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    if (req.query.download === '1') {
      res.setHeader('Content-Disposition', `attachment; filename="catalogo-x-ads-${dest}.xml"`);
    }
    res.status(200).send(xml);
  };

  const sendCsvFeed = (req: Request, res: Response, forced?: XAdsDestination) => {
    const dest = resolveDestination(req, forced);
    const csv = generateXAdsCsv(resolvePublicBaseUrl(req), dest);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    if (req.query.download === '1') {
      res.setHeader('Content-Disposition', `attachment; filename="catalogo-x-ads-${dest}.csv"`);
    }
    res.status(200).send(`\uFEFF${csv}`);
  };

  const sendTsvFeed = (req: Request, res: Response, forced?: XAdsDestination) => {
    const dest = resolveDestination(req, forced);
    const tsv = generateXAdsTsv(resolvePublicBaseUrl(req), dest);
    res.setHeader('Content-Type', 'text/tab-separated-values; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    if (req.query.download === '1') {
      res.setHeader('Content-Disposition', `attachment; filename="catalogo-x-ads-${dest}.tsv"`);
    }
    res.status(200).send(tsv);
  };

  app.get('/feeds/x-ads.xml', (req, res) => sendXmlFeed(req, res));
  app.get('/feeds/x-ads-checkout.xml', (req, res) => sendXmlFeed(req, res, 'checkout'));
  app.get('/feeds/x-ads.csv', (req, res) => sendCsvFeed(req, res));
  app.get('/feeds/x-ads-checkout.csv', (req, res) => sendCsvFeed(req, res, 'checkout'));
  app.get('/feeds/x-ads.tsv', (req, res) => sendTsvFeed(req, res));
  app.get('/feeds/x-ads-checkout.tsv', (req, res) => sendTsvFeed(req, res, 'checkout'));

  app.get('/feeds/x-ads.json', (req: Request, res: Response) => {
    const rows = buildXAdsCatalogRows(resolvePublicBaseUrl(req), resolveDestination(req));
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.status(200).json({
      count: rows.length,
      currency: 'BRL',
      baseUrl: PUBLISHED_CATALOG_BASE_URL,
      items: rows,
    });
  });

  app.get('/images/*', (req: Request, res: Response, next) => {
    const publicDir = path.resolve(__dirname, isProd ? 'dist' : 'public');
    const candidate = path.resolve(publicDir, req.path.replace(/^\/+/, ''));
    if (candidate.startsWith(publicDir + path.sep) && fs.existsSync(candidate)) {
      next();
      return;
    }
    res.status(404).end();
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

void createServer();

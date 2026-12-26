import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  FileSpreadsheet,
  Globe,
  Link2,
} from 'lucide-react';
import { OFFER_CONFIG, formatBRL } from '../config/offer';
import {
  buildXAdsCatalogRows,
  generateXAdsCsv,
  generateXAdsTsv,
  generateXAdsXml,
  normalizeBaseUrl,
  type XAdsDestination,
} from '../config/xAdsCatalog';

interface XAdsCatalogPageProps {
  onNavigate: (path: string) => void;
}

export function XAdsCatalogPage({ onNavigate }: XAdsCatalogPageProps) {
  const defaultOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'https://inglesemvista.com.br';

  const [baseUrlInput, setBaseUrlInput] = useState<string>(defaultOrigin);
  const [destination, setDestination] = useState<XAdsDestination>('offer');
  const [angleFilter, setAngleFilter] = useState<string>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const normalizedBaseUrl = useMemo(() => {
    const cleaned = normalizeBaseUrl(baseUrlInput);
    return cleaned || defaultOrigin;
  }, [baseUrlInput, defaultOrigin]);

  const rows = useMemo(
    () => buildXAdsCatalogRows(normalizedBaseUrl, destination),
    [normalizedBaseUrl, destination],
  );

  const angles = useMemo(() => {
    const unique = Array.from(new Set(rows.map((r) => r.custom_label_0)));
    return unique;
  }, [rows]);

  const filteredRows = useMemo(() => {
    if (angleFilter === 'all') return rows;
    return rows.filter((row) => row.custom_label_0 === angleFilter);
  }, [rows, angleFilter]);

  const destQuery = destination === 'checkout' ? '?dest=checkout' : '';
  const liveOrigin = normalizeBaseUrl(defaultOrigin);

  const feedUrls = [
    {
      key: 'xml',
      format: 'RSS / XML (Recomendado para X Ads)',
      path: `/feeds/x-ads.xml${destQuery}`,
      fullUrl: `${liveOrigin}/feeds/x-ads.xml${destQuery}`,
      filename: `catalogo-x-ads-${destination}.xml`,
      mime: 'application/xml;charset=utf-8',
      icon: FileCode2,
    },
    {
      key: 'csv',
      format: 'CSV (Planilha / Upload ou URL)',
      path: `/feeds/x-ads.csv${destQuery}`,
      fullUrl: `${liveOrigin}/feeds/x-ads.csv${destQuery}`,
      filename: `catalogo-x-ads-${destination}.csv`,
      mime: 'text/csv;charset=utf-8',
      icon: FileSpreadsheet,
    },
    {
      key: 'tsv',
      format: 'TSV (Separado por tabulação)',
      path: `/feeds/x-ads.tsv${destQuery}`,
      fullUrl: `${liveOrigin}/feeds/x-ads.tsv${destQuery}`,
      filename: `catalogo-x-ads-${destination}.tsv`,
      mime: 'text/tab-separated-values;charset=utf-8',
      icon: FileSpreadsheet,
    },
  ] as const;

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    }
  };

  const downloadFeed = (formatKey: 'xml' | 'csv' | 'tsv', filename: string, mime: string) => {
    const content =
      formatKey === 'xml'
        ? generateXAdsXml(normalizedBaseUrl, destination)
        : formatKey === 'csv'
          ? generateXAdsCsv(normalizedBaseUrl, destination)
          : generateXAdsTsv(normalizedBaseUrl, destination);

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#111827]">
      {/* Header */}
      <header className="bg-white border-b border-[#DCE4F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#1D2F6F] whitespace-nowrap">
              {OFFER_CONFIG.brand.productName}
            </span>
            <span className="text-xs text-[#64748B] hidden sm:inline">
              · Catálogo X Ads ({rows.length} criativos únicos)
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="/checkout"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/checkout');
              }}
              className="text-sm font-medium text-[#475569] hover:text-[#1D2F6F] transition-colors whitespace-nowrap"
            >
              Ver checkout
            </a>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D2F6F] hover:text-[#FF6B57] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Voltar para a oferta</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Intro & Feed URLs Panel */}
        <section className="bg-white rounded-2xl border border-[#DCE4F0] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E6ECF5]">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-wider text-[#1D2F6F] uppercase">
                X Ads Shopping Manager · Dynamic Product Ads
              </p>
              <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#1D2F6F]">
                Feed de Catálogo com URLs para X Ads
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
                Os {rows.length} criativos únicos (1 duplicata removida automaticamente) já estão
                estruturados no padrão oficial de catálogo do X Ads, com preço sincronizado em{' '}
                <strong className="font-semibold text-[#1D2F6F] tabular-nums">
                  {formatBRL(OFFER_CONFIG.mainProduct.priceCents)}
                </strong>
                , URLs diretas das imagens e parâmetros UTM individuais por anúncio.
              </p>
            </div>

            {/* Destination Switcher */}
            <div className="shrink-0">
              <p className="text-xs font-semibold text-[#64748B] mb-2">
                Destino dos cliques no anúncio
              </p>
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F4F7FB] border border-[#DCE4F0]">
                <button
                  type="button"
                  onClick={() => setDestination('offer')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    destination === 'offer'
                      ? 'bg-[#1D2F6F] text-white'
                      : 'text-[#475569] hover:text-[#1D2F6F]'
                  }`}
                >
                  Página de vendas (/)
                </button>
                <button
                  type="button"
                  onClick={() => setDestination('checkout')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    destination === 'checkout'
                      ? 'bg-[#1D2F6F] text-white'
                      : 'text-[#475569] hover:text-[#1D2F6F]'
                  }`}
                >
                  Checkout direto (/checkout)
                </button>
              </div>
            </div>
          </div>

          {/* Live Feed URLs */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {feedUrls.map((feed) => {
              const Icon = feed.icon;
              const isCopied = copiedKey === `feed-${feed.key}`;
              return (
                <div
                  key={feed.key}
                  className="rounded-xl border border-[#DCE4F0] bg-[#F8FAFC] p-4 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[#1D2F6F]">
                      <Icon className="w-4 h-4 shrink-0" />
                      <h2 className="font-display text-sm font-bold">{feed.format}</h2>
                    </div>
                    <p className="mt-2 font-mono text-xs text-[#334155] break-all bg-white border border-[#E2E8F0] rounded-lg px-3 py-2">
                      {feed.fullUrl}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void copyText(`feed-${feed.key}`, feed.fullUrl)}
                      className="flex-1 h-9 px-3 rounded-lg bg-[#1D2F6F] hover:bg-[#162457] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#BDE7D3]" />
                          <span>URL copiada</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar URL</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => downloadFeed(feed.key, feed.filename, feed.mime)}
                      className="h-9 px-3 rounded-lg border border-[#CBD5E1] bg-white hover:bg-[#F1F5F9] text-[#1D2F6F] text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Baixar</span>
                    </button>

                    <a
                      href={feed.path}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Abrir ${feed.format} em nova aba`}
                      className="h-9 w-9 rounded-lg border border-[#CBD5E1] bg-white hover:bg-[#F1F5F9] text-[#1D2F6F] inline-flex items-center justify-center transition shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Custom Production Domain Input for Export */}
          <div className="mt-6 pt-5 border-t border-[#E6ECF5] flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="flex-1">
              <label
                htmlFor="custom-base-url"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#1D2F6F] mb-1.5"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Domínio base usado nos downloads e na prévia abaixo</span>
              </label>
              <input
                id="custom-base-url"
                type="url"
                value={baseUrlInput}
                onChange={(e) => setBaseUrlInput(e.target.value)}
                placeholder="https://seudominio.com.br"
                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#111827] font-mono focus:outline-none focus:border-[#1D2F6F]"
              />
            </div>
            <p className="text-xs text-[#64748B] sm:max-w-xs leading-relaxed">
              Se for subir o arquivo manualmente no X Ads com um domínio próprio, informe-o aqui e
              clique em <strong>Baixar</strong>.
            </p>
          </div>
        </section>

        {/* Catalog Items Preview & Individual URLs */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-[#1D2F6F]">
                Itens do Catálogo ({filteredRows.length})
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Cada SKU possui título, descrição, preço em BRL, URL da imagem e link com UTM
                próprio.
              </p>
            </div>

            {/* Angle Filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setAngleFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  angleFilter === 'all'
                    ? 'bg-[#1D2F6F] text-white'
                    : 'bg-white border border-[#DCE4F0] text-[#475569] hover:text-[#1D2F6F]'
                }`}
              >
                Todos ({rows.length})
              </button>
              {angles.map((angle) => (
                <button
                  key={angle}
                  type="button"
                  onClick={() => setAngleFilter(angle)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    angleFilter === angle
                      ? 'bg-[#1D2F6F] text-white'
                      : 'bg-white border border-[#DCE4F0] text-[#475569] hover:text-[#1D2F6F]'
                  }`}
                >
                  {angle}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRows.map((item) => {
              const imgCopyKey = `img-${item.id}`;
              const linkCopyKey = `link-${item.id}`;
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#DCE4F0] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/5] w-full bg-[#F8FAFC] overflow-hidden border-b border-[#E6ECF5]">
                    <img
                      src={item.image_link.replace(normalizedBaseUrl, '')}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                      <span className="font-mono font-bold text-[#1D2F6F]">{item.id}</span>
                      <span>·</span>
                      <span className="truncate">{item.custom_label_0}</span>
                      <span className="ml-auto font-bold text-[#156E47] tabular-nums whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-sm font-bold text-[#111827] leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-xs text-[#475569] leading-relaxed flex-1">
                      {item.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-[#E6ECF5] grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => void copyText(imgCopyKey, item.image_link)}
                        className="h-9 px-2.5 rounded-lg border border-[#DCE4F0] bg-[#F8FAFC] hover:bg-[#EDF8F2] hover:border-[#1D2F6F] text-[#1D2F6F] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                      >
                        {copiedKey === imgCopyKey ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#156E47]" />
                            <span>Imagem copiada</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>URL imagem</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => void copyText(linkCopyKey, item.link)}
                        className="h-9 px-2.5 rounded-lg border border-[#DCE4F0] bg-[#F8FAFC] hover:bg-[#EDF8F2] hover:border-[#1D2F6F] text-[#1D2F6F] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                      >
                        {copiedKey === linkCopyKey ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#156E47]" />
                            <span>Link copiado</span>
                          </>
                        ) : (
                          <>
                            <Link2 className="w-3.5 h-3.5" />
                            <span>URL anúncio</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

import { ArrowLeft, Clock, Mail, ShieldCheck } from 'lucide-react';
import { OFFER_CONFIG } from '../config/offer';

export type LegalSlug =
  | '/termos-de-acesso'
  | '/termos-de-uso'
  | '/politica-de-privacidade'
  | '/politica-de-reembolso'
  | '/politica-de-cookies'
  | '/contato'
  | '/pagamento-retorno';

interface LegalPageProps {
  slug: LegalSlug;
  onNavigate: (path: string) => void;
}

const LEGAL_CONTENT: Record<
  Exclude<LegalSlug, '/pagamento-retorno'>,
  { title: string; updatedAt: string; sections: { heading: string; body: string }[] }
> = {
  '/termos-de-acesso': {
    title: 'Termos de Acesso',
    updatedAt: 'Atualizado em 2026',
    sections: [
      {
        heading: '1. Liberação do material digital',
        body: `O acesso ao kit digital ${OFFER_CONFIG.brand.productName} e aos itens adicionais escolhidos é enviado automaticamente para o e-mail informado no checkout somente após a confirmação oficial do pagamento pelo servidor do gateway.`,
      },
      {
        heading: '2. Uso individual',
        body: 'Os arquivos em PDF e materiais complementares são destinados ao uso pessoal de estudo do comprador, podendo ser baixados em dispositivos próprios e impressos para uso individual.',
      },
      {
        heading: '3. Suporte para reenvio',
        body: `Caso não localize o e-mail de acesso na caixa de entrada ou spam após a confirmação do pagamento, entre em contato pelo endereço ${OFFER_CONFIG.brand.supportEmail}.`,
      },
    ],
  },
  '/termos-de-uso': {
    title: 'Termos de Uso',
    updatedAt: 'Atualizado em 2026',
    sections: [
      {
        heading: '1. Propriedade intelectual',
        body: `Todo o conteúdo visual, diagramação, mapas mentais, exercícios e vídeos do ${OFFER_CONFIG.brand.productName} é protegido por direitos autorais.`,
      },
      {
        heading: '2. Restrições de redistribuição',
        body: 'Não é permitida a revenda, compartilhamento público em grupos, hospedagem em sites terceiros ou reprodução comercial dos arquivos sem autorização expressa por escrito.',
      },
    ],
  },
  '/politica-de-privacidade': {
    title: 'Política de Privacidade',
    updatedAt: 'Atualizado em 2026',
    sections: [
      {
        heading: '1. Dados coletados no checkout',
        body: 'Coletamos nome completo, e-mail, WhatsApp com DDD e CPF estritamente para emissão da cobrança no gateway de pagamento, prevenção a fraudes e envio do acesso ao material adquirido.',
      },
      {
        heading: '2. Armazenamento e segurança',
        body: 'Não armazenamos dados pessoais sensíveis em localStorage do navegador, URLs ou ferramentas de analytics. O pagamento com cartão ocorre exclusivamente no ambiente seguro do gateway parceiro.',
      },
      {
        heading: '3. Seus direitos (LGPD)',
        body: `Você pode solicitar acesso, correção ou exclusão de seus dados cadastrais a qualquer momento entrando em contato via ${OFFER_CONFIG.brand.supportEmail}.`,
      },
    ],
  },
  '/politica-de-reembolso': {
    title: 'Política de Reembolso',
    updatedAt: 'Atualizado em 2026',
    sections: [
      {
        heading: `1. Garantia incondicional de ${OFFER_CONFIG.mainProduct.guaranteeDays} dias`,
        body: `Você tem ${OFFER_CONFIG.mainProduct.guaranteeDays} dias corridos após a confirmação da compra para conhecer todo o material. Se decidir não continuar, devolvemos 100% do valor pago.`,
      },
      {
        heading: '2. Como solicitar',
        body: `Basta enviar uma mensagem para ${OFFER_CONFIG.brand.supportEmail} informando o e-mail utilizado na compra. O estorno segue o prazo padrão da operadora do cartão ou é devolvido via Pix.`,
      },
    ],
  },
  '/politica-de-cookies': {
    title: 'Política de Cookies',
    updatedAt: 'Atualizado em 2026',
    sections: [
      {
        heading: '1. Uso de cookies essenciais',
        body: 'Utilizamos apenas recursos técnicos estritamente necessários para o funcionamento das páginas e navegação segura. Nenhum dado pessoal do formulário de checkout é gravado em cookies ou armazenamento local.',
      },
    ],
  },
  '/contato': {
    title: 'Contato e Suporte',
    updatedAt: 'Atendimento em dias úteis',
    sections: [
      {
        heading: 'Canal oficial de atendimento',
        body: `Para dúvidas sobre o kit ${OFFER_CONFIG.brand.productName}, acesso ao material ou solicitações de garantia, escreva para ${OFFER_CONFIG.brand.supportEmail}.`,
      },
      {
        heading: 'Identificação da empresa',
        body: OFFER_CONFIG.brand.cnpj
          ? `${OFFER_CONFIG.brand.publisherName} — CNPJ: ${OFFER_CONFIG.brand.cnpj}.`
          : OFFER_CONFIG.brand.productName,
      },
    ],
  },
};

export function LegalPage({ slug, onNavigate }: LegalPageProps) {
  if (slug === '/pagamento-retorno') {
    return (
      <div className="min-h-screen bg-[#F4F7FB] text-[#111827] flex flex-col">
        <header className="bg-white border-b border-[#DCE4F0]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <span className="font-display font-bold text-lg text-[#1D2F6F]">
              {OFFER_CONFIG.brand.productName}
            </span>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D2F6F] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar para a oferta</span>
            </a>
          </div>
        </header>

        <main className="flex-1 max-w-2xl w-full mx-auto px-4 sm:px-6 py-12">
          <div className="bg-white rounded-2xl border border-[#DCE4F0] p-6 sm:p-9">
            <div className="w-12 h-12 rounded-xl bg-[#EDF8F2] text-[#1D2F6F] flex items-center justify-center mb-5">
              <Clock className="w-6 h-6" />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2F6F]">
              Aguardando confirmação do pagamento
            </h1>
            <p className="mt-3 text-base text-[#374151] leading-relaxed">
              Recebemos o seu retorno do ambiente de pagamento. Por segurança, a liberação do
              acesso não é feita por esta página — ela acontece automaticamente assim que o nosso
              servidor recebe a confirmação oficial do gateway.
            </p>

            <div className="mt-6 rounded-xl bg-[#F4F7FB] border border-[#DCE4F0] p-4 space-y-2 text-sm text-[#374151]">
              <p className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#1D2F6F] shrink-0 mt-0.5" />
                <span>
                  Assim que o pagamento for confirmado, enviaremos o link de acesso diretamente
                  para o e-mail cadastrado no pedido.
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#1D2F6F] shrink-0 mt-0.5" />
                <span>
                  Dúvidas? Fale com nosso suporte em{' '}
                  <strong className="font-semibold text-[#1D2F6F]">
                    {OFFER_CONFIG.brand.supportEmail}
                  </strong>
                  .
                </span>
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="px-5 py-3 rounded-xl bg-[#1D2F6F] text-white text-sm font-semibold hover:bg-[#162457] transition cursor-pointer"
              >
                Voltar para a oferta
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/checkout')}
                className="px-5 py-3 rounded-xl border border-[#DCE4F0] bg-white text-[#1D2F6F] text-sm font-semibold hover:bg-[#F4F7FB] transition cursor-pointer"
              >
                Voltar ao checkout
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const page = LEGAL_CONTENT[slug];

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#111827] flex flex-col">
      <header className="bg-white border-b border-[#DCE4F0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <span className="font-display font-bold text-lg text-[#1D2F6F]">
            {OFFER_CONFIG.brand.productName}
          </span>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D2F6F] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para a oferta</span>
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <article className="bg-white rounded-2xl border border-[#DCE4F0] p-6 sm:p-10">
          <p className="text-xs font-semibold text-[#64748B]">{page.updatedAt}</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#1D2F6F]">
            {page.title}
          </h1>

          <div className="mt-7 space-y-6">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-lg font-bold text-[#111827]">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#374151] leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
}

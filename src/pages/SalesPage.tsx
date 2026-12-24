import { useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  ShieldCheck,
  Star,
  Lock,
  Sparkles,
  Clock,
  Rocket,
  Sprout,
  Pointer,
  X,
  ZoomIn,
} from 'lucide-react';
import { OFFER_CONFIG, formatBRL } from '../config/offer';
import {
  BONUSES,
  FAQ_ITEMS,
  HERO_AVATARS,
  LEVEL_CATALOG,
  MAP_PREVIEWS,
  TESTIMONIALS,
  type LevelCatalog,
  type MapPreviewItem,
} from '../data/salesData';

interface SalesPageProps {
  onNavigate: (path: string) => void;
}

function getFormattedTodayBR(): string {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  return `${day}/${month}/${year}`;
}

export function SalesPage({ onNavigate }: SalesPageProps) {
  const [selectedLevelCode, setSelectedLevelCode] = useState<LevelCatalog['code'] | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [activeLightboxMap, setActiveLightboxMap] = useState<MapPreviewItem | null>(null);

  const mapsRailRef = useRef<HTMLDivElement>(null);
  const testimonialsRailRef = useRef<HTMLDivElement>(null);

  const todayFormatted = useMemo(() => getFormattedTodayBR(), []);
  const activeLevel = useMemo(
    () => LEVEL_CATALOG.find((item) => item.code === selectedLevelCode) ?? null,
    [selectedLevelCode],
  );

  const mainPriceFormatted = formatBRL(OFFER_CONFIG.mainProduct.priceCents);
  const compareAtPriceFormatted = formatBRL(OFFER_CONFIG.mainProduct.compareAtPriceCents);

  const scrollToOffer = () => {
    const el = document.getElementById('oferta');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const goToCheckout = () => {
    onNavigate('/checkout');
  };

  const scrollRail = (ref: React.RefObject<HTMLDivElement | null>, direction: -1 | 1) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  const offerChecklist = [
    {
      label: '+300 Mapas Mentais de Inglês Imprimíveis',
      valueCents: OFFER_CONFIG.bonusReferenceValuesCents.maps,
    },
    {
      label: 'Bônus #1: 82 Ebooks + Audiobooks',
      valueCents: OFFER_CONFIG.bonusReferenceValuesCents.bonus1,
    },
    {
      label: 'Bônus #2: 500 Frases Mais Usadas',
      valueCents: OFFER_CONFIG.bonusReferenceValuesCents.bonus2,
    },
    {
      label: 'Bônus #3: Plano Diário de Estudos',
      valueCents: OFFER_CONFIG.bonusReferenceValuesCents.bonus3,
    },
    {
      label: 'Bônus #4: 100 Phrasal Verbs Essenciais',
      valueCents: OFFER_CONFIG.bonusReferenceValuesCents.bonus4,
    },
    {
      label: 'Bônus #5: 150 Expressões e Gírias',
      valueCents: OFFER_CONFIG.bonusReferenceValuesCents.bonus5,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      {/* Top Promo Bar */}
      <div className="bg-[#0B0B0D] text-white py-2.5 px-4 text-center text-xs sm:text-sm font-medium border-b border-white/10">
        <p className="max-w-4xl mx-auto">
          <span aria-hidden="true" className="mr-1.5">⚠️</span>
          Essa oferta Black vai se encerrar no dia{' '}
          <strong className="text-[#FFD600] font-bold tabular-nums">{todayFormatted}</strong>
        </p>
      </div>

      {/* HERO SECTION */}
      <header className="bg-gradient-to-b from-[#FAFBFD] to-white pt-8 sm:pt-12 pb-14 sm:pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#374151] mb-4">
            <span className="flex items-center gap-0.5 text-[#F59E0B]" aria-label="Avaliação 5 de 5 estrelas">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} className="w-3.5 h-3.5 fill-current" />
              ))}
            </span>
            <span>+11.456 Alunos</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl md:text-[52px] font-extrabold tracking-tight text-[#111827] leading-[1.12] max-w-3xl mx-auto text-balance">
            <span className="inline-block bg-[#FFE600] text-[#111827] px-2.5 py-0.5 rounded-md mr-1.5">
              +300 Mapas Mentais
            </span>{' '}
            para Aprender e Revisar Inglês
          </h1>

          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#4B5563] max-w-2xl mx-auto leading-relaxed">
            Estude do básico ao avançado com conteúdos organizados, ilustrados e fáceis de
            revisar pelo celular, tablet ou impresso.
          </p>

          <div className="mt-7 sm:mt-9 max-w-[680px] mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(17,24,39,0.14)] border border-[#E5E7EB] bg-[#111827]">
              <img
                src="/assets/aistudio/kit_mockup_v3_13e9b4a6.webp"
                alt="Kit completo Inglês em Vista com mais de 300 mapas mentais e 5 bônus exclusivos"
                referrerPolicy="no-referrer"
                className="w-full h-auto block object-cover"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center">
            <button
              type="button"
              onClick={scrollToOffer}
              className="w-full sm:w-auto min-w-[270px] h-14 px-9 rounded-full bg-[#FFD600] hover:bg-[#F2CA00] active:scale-[0.99] text-[#111827] font-display font-bold text-base sm:text-lg shadow-[0_8px_24px_rgba(255,214,0,0.45)] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2F6F]"
            >
              Quero Garantir Agora
            </button>

            <p className="mt-3 text-xs text-[#6B7280] font-medium">
              Compra 100% Segura · {OFFER_CONFIG.mainProduct.guaranteeDays} dias de garantia
            </p>

            <div className="mt-5 flex flex-col items-center gap-2">
              <div className="flex -space-x-2.5">
                {HERO_AVATARS.map((src, idx) => (
                  <img
                    key={src}
                    src={src}
                    alt={`Foto de aluno ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-sm"
                  />
                ))}
              </div>
              <p className="text-xs font-extrabold tracking-wide text-[#111827]">
                MAIS DE 11.456 ALUNOS!
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* SECTION 2: O MATERIAL POR DENTRO */}
      <section className="bg-[#0B0B0D] text-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-[0.14em] text-[#FFD600] uppercase">
              O material por dentro
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-balance">
              Veja como o material é por dentro
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/70">
              Mapas ilustrados e organizados para facilitar seus estudos e revisões rápidas.
            </p>
          </div>

          <div className="mt-10 relative">
            <div className="hidden md:flex items-center justify-end gap-2 mb-4">
              <button
                type="button"
                onClick={() => scrollRail(mapsRailRef, -1)}
                aria-label="Ver mapas anteriores"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(mapsRailRef, 1)}
                aria-label="Ver próximos mapas"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              ref={mapsRailRef}
              className="flex gap-4 sm:gap-5 overflow-x-auto pb-3 snap-x snap-mandatory no-scrollbar"
            >
              {MAP_PREVIEWS.map((map) => (
                <button
                  key={map.id}
                  type="button"
                  onClick={() => setActiveLightboxMap(map)}
                  className="group relative shrink-0 w-[85vw] sm:w-[420px] md:w-[460px] snap-center rounded-xl overflow-hidden border border-white/15 bg-white text-left transition hover:border-[#FFD600] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD600]"
                >
                  <img
                    src={map.image}
                    alt={`Prévia do mapa mental ${map.title} (${map.level})`}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover block"
                  />
                  <div className="absolute bottom-3 right-3 bg-[#0B0B0D]/80 text-white text-xs font-medium px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 opacity-90 group-hover:opacity-100">
                    <ZoomIn className="w-3.5 h-3.5 text-[#FFD600]" />
                    <span>Ampliar mapa</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={scrollToOffer}
              className="w-full sm:w-auto min-w-[260px] h-13 px-8 rounded-full bg-[#FFD600] hover:bg-[#F2CA00] text-[#111827] font-display font-bold text-base shadow-[0_8px_24px_rgba(255,214,0,0.3)] transition cursor-pointer"
            >
              Quero Garantir Agora
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: DEPOIMENTOS REAIS */}
      <section className="bg-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-[0.14em] text-[#B45309] uppercase">
              Depoimentos reais
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#111827] text-balance">
              Veja o que os alunos dizem
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5563]">
              Confira o feedback espontâneo de alunos que já garantiram o Kit de Mapas Mentais.
            </p>
          </div>

          <div className="mt-10 relative">
            <div className="hidden md:flex items-center justify-end gap-2 mb-4">
              <button
                type="button"
                onClick={() => scrollRail(testimonialsRailRef, -1)}
                aria-label="Depoimentos anteriores"
                className="w-10 h-10 rounded-full border border-[#E5E7EB] bg-white hover:bg-[#F3F4F6] flex items-center justify-center text-[#111827] transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(testimonialsRailRef, 1)}
                aria-label="Próximos depoimentos"
                className="w-10 h-10 rounded-full border border-[#E5E7EB] bg-white hover:bg-[#F3F4F6] flex items-center justify-center text-[#111827] transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              ref={testimonialsRailRef}
              className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
            >
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="shrink-0 w-[84vw] sm:w-[320px] snap-center bg-white rounded-2xl border border-[#E5E7EB] shadow-[0_8px_24px_rgba(17,24,39,0.06)] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3F4F6]">
                    <img
                      src={item.productImage}
                      alt={`Material usado por ${item.name}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-0.5 text-[#F59E0B] mb-3" aria-label="5 estrelas">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm text-[#374151] leading-relaxed italic flex-1">
                      “{item.quote}”
                    </p>
                    <div className="mt-5 pt-4 border-t border-[#F3F4F6] flex items-center gap-3">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#111827] truncate">{item.name}</p>
                        <p className="text-xs text-[#6B7280]">{item.role}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={scrollToOffer}
              className="w-full sm:w-auto min-w-[260px] h-13 px-8 rounded-full bg-[#FFD600] hover:bg-[#F2CA00] text-[#111827] font-display font-bold text-base shadow-[0_8px_24px_rgba(255,214,0,0.35)] transition cursor-pointer"
            >
              Quero Garantir Agora
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4: ORGANIZAÇÃO DO KIT (A1 a C2) */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20 px-4 sm:px-6 border-y border-[#E5E7EB]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-[0.14em] text-[#B45309] uppercase">
              Organização do kit
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#111827] text-balance">
              O que você vai encontrar dentro do Kit
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5563]">
              Os mapas são divididos estrategicamente de acordo com os níveis oficiais de
              aprendizado (A1 a C2).
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Níveis de inglês de A1 a C2"
            className="mt-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3"
          >
            {LEVEL_CATALOG.map((level) => {
              const isSelected = selectedLevelCode === level.code;
              return (
                <button
                  key={level.code}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() =>
                    setSelectedLevelCode((prev) => (prev === level.code ? null : level.code))
                  }
                  className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-left transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2F6F] ${
                    isSelected
                      ? 'bg-[#1D2F6F] text-white border-[#1D2F6F] shadow-sm'
                      : 'bg-white text-[#111827] border-[#E5E7EB] hover:border-[#1D2F6F]/40'
                  }`}
                >
                  <span
                    className={`font-display text-lg font-extrabold shrink-0 ${
                      isSelected ? 'text-[#FFD600]' : 'text-[#111827]'
                    }`}
                  >
                    {level.code}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold truncate">{level.label}</span>
                    <span
                      className={`block text-[11px] tabular-nums ${
                        isSelected ? 'text-white/80' : 'text-[#6B7280]'
                      }`}
                    >
                      {level.mapCount} Mapas
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            {!activeLevel ? (
              <div className="rounded-2xl border-2 border-dashed border-[#D1D5DB] bg-white/80 py-10 px-6 text-center">
                <div className="w-11 h-11 rounded-full bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mx-auto mb-3">
                  <Pointer className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#111827]">
                  Clique no seu nível para ver os conteúdos
                </h3>
                <p className="mt-1 text-sm text-[#6B7280] max-w-md mx-auto">
                  Selecione um dos níveis acima para explorar os assuntos detalhados dos mapas
                  mentais.
                </p>
              </div>
            ) : (
              <div
                role="tabpanel"
                className="rounded-2xl border border-[#DCE4F0] bg-white p-6 sm:p-8 shadow-sm"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#E5E7EB]">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#1D2F6F]">
                      Nível {activeLevel.code} — {activeLevel.label}
                    </h3>
                    <p className="mt-1 text-sm text-[#4B5563]">{activeLevel.summary}</p>
                  </div>
                  <span className="text-sm font-bold text-[#1D2F6F] tabular-nums">
                    {activeLevel.mapCount} mapas mentais
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {activeLevel.groups.map((group) => (
                    <div key={group.title}>
                      <h4 className="text-sm font-bold text-[#111827] mb-3">{group.title}</h4>
                      <ul className="space-y-2">
                        {group.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-start gap-2 text-sm text-[#374151]"
                          >
                            <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={scrollToOffer}
              className="w-full sm:w-auto min-w-[260px] h-13 px-8 rounded-full bg-[#FFD600] hover:bg-[#F2CA00] text-[#111827] font-display font-bold text-base shadow-[0_8px_24px_rgba(255,214,0,0.35)] transition cursor-pointer"
            >
              Quero Garantir Agora
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5: PARA QUEM É? */}
      <section className="bg-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-[0.14em] text-[#B45309] uppercase">
              Para quem é?
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#111827] text-balance">
              Para quem foi feito este material?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5563]">
              Um guia visual projetado para ajudar estudantes em qualquer fase de aprendizado.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#FAFBFD] p-6 sm:p-7 text-center">
              <div className="w-12 h-12 rounded-xl bg-[#ECFDF5] text-[#15803D] flex items-center justify-center mx-auto mb-4">
                <Sprout className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#111827]">
                Para quem está do zero
              </h3>
              <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed">
                Ideal para quem está iniciando e quer um caminho visual estruturado e direto, sem
                precisar decorar regras complexas.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-[#FAFBFD] p-6 sm:p-7 text-center">
              <div className="w-12 h-12 rounded-xl bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#111827]">
                Para quem tem pouco tempo
              </h3>
              <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed">
                Perfeito para rotinas corridas. Você consegue revisar tópicos inteiros em apenas 3
                minutos no celular, tablet ou computador.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-[#FAFBFD] p-6 sm:p-7 text-center">
              <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center mx-auto mb-4">
                <Rocket className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#111827]">
                Para quem quer praticidade
              </h3>
              <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed">
                Feito para quem odeia ler apostilas densas e cansativas e prefere aprender direto
                ao ponto de forma visual e intuitiva.
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={scrollToOffer}
              className="w-full sm:w-auto min-w-[260px] h-13 px-8 rounded-full bg-[#FFD600] hover:bg-[#F2CA00] text-[#111827] font-display font-bold text-base shadow-[0_8px_24px_rgba(255,214,0,0.35)] transition cursor-pointer"
            >
              Quero Garantir Agora
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 6: 5 BÔNUS ESPECIAIS */}
      <section className="bg-[#0B0B0D] text-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-[0.14em] text-[#FFD600] uppercase">
              Bônus exclusivos
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-balance">
              Você também recebe 5 bônus{' '}
              <span className="inline-block bg-[#FFE600] text-[#111827] px-2.5 py-0.5 rounded-md">
                especiais
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/70">
              Aceleradores de aprendizado inclusos de forma 100% gratuita na oferta atual.
            </p>
          </div>

          <div className="mt-11 grid grid-cols-1 md:grid-cols-6 gap-6">
            {BONUSES.map((bonus, index) => {
              const gridSpan =
                index < 3
                  ? 'md:col-span-2'
                  : index === 3
                    ? 'md:col-span-2 md:col-start-2'
                    : 'md:col-span-2';
              return (
                <article
                  key={bonus.id}
                  className={`${gridSpan} rounded-2xl bg-[#151519] border border-white/10 overflow-hidden flex flex-col`}
                >
                  <div className="aspect-[4/3] w-full bg-[#0F0F12] overflow-hidden">
                    <img
                      src={bonus.image}
                      alt={`${bonus.title} — ${bonus.subtitle}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-[11px] font-bold tracking-wider text-[#FFD600] uppercase">
                      {bonus.number}
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                      {bonus.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-white/85">{bonus.subtitle}</p>
                    <p className="mt-2.5 text-sm text-white/65 leading-relaxed flex-1">
                      {bonus.description}
                    </p>
                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2.5 text-xs">
                      <span className="text-white/45 line-through tabular-nums">
                        De {formatBRL(bonus.originalPriceCents)}
                      </span>
                      <span className="font-extrabold text-[#4ADE80] tracking-wide uppercase">
                        GRÁTIS
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-11 text-center">
            <button
              type="button"
              onClick={scrollToOffer}
              className="w-full sm:w-auto min-w-[260px] h-13 px-8 rounded-full bg-[#FFD600] hover:bg-[#F2CA00] text-[#111827] font-display font-bold text-base shadow-[0_8px_24px_rgba(255,214,0,0.3)] transition cursor-pointer"
            >
              Quero Garantir Agora
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 7: VALOR DO INVESTIMENTO (#oferta) */}
      <section id="oferta" className="bg-[#F8FAFC] py-16 sm:py-20 px-4 sm:px-6 border-b border-[#E5E7EB]">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-9">
            <p className="text-xs font-bold tracking-[0.14em] text-[#B45309] uppercase">
              Valor do investimento
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#111827]">
              Veja tudo o que você recebe
            </h2>
          </div>

          <div className="rounded-3xl bg-white border border-[#E5E7EB] shadow-[0_20px_50px_rgba(17,24,39,0.08)] p-6 sm:p-9">
            <div className="max-w-[340px] mx-auto rounded-xl overflow-hidden border border-[#E5E7EB]">
              <img
                src="/assets/aistudio/kit_mockup_v3_13e9b4a6.webp"
                alt="Resumo visual do Kit Inglês em Vista"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs font-bold tracking-wider text-[#1D4ED8] uppercase">
                Formato 100% digital (PDF)
              </p>
              <p className="mt-2 text-sm text-[#6B7280] tabular-nums">
                De <span className="line-through">{compareAtPriceFormatted}</span> por apenas
              </p>
              <p className="mt-1 font-display text-5xl sm:text-[54px] font-extrabold text-[#111827] tracking-tight tabular-nums">
                {mainPriceFormatted}
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#4B5563]">
                Pagamento único · Acesso vitalício imediato
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8]">
                <ShieldCheck className="w-4 h-4" />
                <span>Garantia Incondicional de {OFFER_CONFIG.mainProduct.guaranteeDays} dias</span>
              </p>
            </div>

            <div className="mt-7 pt-6 border-t border-[#E5E7EB]">
              <p className="text-[11px] font-bold tracking-[0.12em] text-[#6B7280] uppercase mb-4">
                Resumo da compra
              </p>
              <ul className="space-y-3">
                {offerChecklist.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="flex items-start gap-2.5 text-[#111827] font-medium">
                      <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                      <span>{item.label}</span>
                    </span>
                    <span className="text-xs text-[#9CA3AF] line-through tabular-nums shrink-0">
                      {formatBRL(item.valueCents)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={goToCheckout}
                className="w-full h-14 px-6 rounded-full bg-[#FFD600] hover:bg-[#F2CA00] active:scale-[0.99] text-[#111827] font-display font-bold text-base sm:text-lg shadow-[0_10px_28px_rgba(255,214,0,0.45)] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2F6F]"
              >
                Quero Adquirir Agora
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#6B7280]">
                <Lock className="w-3.5 h-3.5" />
                <span>Compra 100% segura. Seus dados estão protegidos.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: GARANTIA INCONDICIONAL */}
      <section className="bg-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center mx-auto mb-5">
            <ShieldCheck className="w-9 h-9" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827]">
            Garantia Incondicional de{' '}
            <span className="text-[#16A34A]">
              {OFFER_CONFIG.mainProduct.guaranteeDays} dias
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#4B5563] leading-relaxed">
            Você pode acessar e testar o material durante {OFFER_CONFIG.mainProduct.guaranteeDays}{' '}
            dias. Caso sinta que o Kit de Mapas Mentais não é para você, basta solicitar o
            reembolso dentro do prazo da garantia.
          </p>
          <p className="mt-3 text-sm sm:text-base font-bold text-[#111827]">
            Você conhece o conteúdo sem correr nenhum tipo de risco.
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={goToCheckout}
              className="w-full sm:w-auto min-w-[260px] h-13 px-8 rounded-full bg-[#FFD600] hover:bg-[#F2CA00] text-[#111827] font-display font-bold text-base shadow-[0_8px_24px_rgba(255,214,0,0.35)] transition cursor-pointer"
            >
              Quero Garantir Agora
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 9: ENTREGA IMEDIATA */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20 px-4 sm:px-6 border-y border-[#E5E7EB]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-[0.14em] text-[#B45309] uppercase">
              Entrega imediata
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold text-[#111827]">
              Como você recebe o material?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5563]">
              O envio é feito de forma 100% digital, segura e automática.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '1',
                title: 'Aprovação imediata',
                description:
                  'Assim que o seu pagamento for confirmado (Pix cai na hora, Cartão leva poucos segundos), o sistema libera o acesso.',
              },
              {
                step: '2',
                title: 'Acesso por e-mail',
                description:
                  'Você receberá um e-mail com as instruções detalhadas e o link exclusivo para baixar todo o material do Kit Completo.',
              },
              {
                step: '3',
                title: 'Estudo ou impressão',
                description:
                  'O material é 100% digital em formato PDF de alta resolução. Você pode abrir direto nas suas telas ou imprimir quando quiser.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white border border-[#E5E7EB] p-6 sm:p-7 text-center"
              >
                <div className="w-10 h-10 rounded-full bg-[#111827] text-white font-display font-bold text-base flex items-center justify-center mx-auto mb-4 tabular-nums">
                  {item.step}
                </div>
                <h3 className="font-display text-lg font-bold text-[#111827]">{item.title}</h3>
                <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={goToCheckout}
              className="w-full sm:w-auto min-w-[260px] h-13 px-8 rounded-full bg-[#FFD600] hover:bg-[#F2CA00] text-[#111827] font-display font-bold text-base shadow-[0_8px_24px_rgba(255,214,0,0.35)] transition cursor-pointer"
            >
              Quero Garantir Agora
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 10: PERGUNTAS FREQUENTES */}
      <section className="bg-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#111827]">
              Perguntas Frequentes
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5563]">
              Tire suas dúvidas rápidas sobre o funcionamento do Kit.
            </p>
          </div>

          <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex((prev) => (prev === idx ? null : idx))}
                    className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-semibold text-[#111827] hover:text-[#1D2F6F] transition cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#B45309] shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#B45309] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm text-[#4B5563] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={goToCheckout}
              className="w-full sm:w-auto min-w-[260px] h-13 px-8 rounded-full bg-[#FFD600] hover:bg-[#F2CA00] text-[#111827] font-display font-bold text-base shadow-[0_8px_24px_rgba(255,214,0,0.35)] transition cursor-pointer"
            >
              Quero Garantir Agora
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CTA */}
      <section className="bg-[#0B0B0D] text-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-xs font-bold tracking-[0.14em] text-[#FFD600] uppercase">
            Aproveite a oferta
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold text-balance">
            Garanta seu acesso agora pelo menor valor
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/70">
            O preço promocional de lançamento será reajustado em breve. Garanta sua vaga com
            segurança.
          </p>

          <div className="mt-9 rounded-3xl bg-[#141418] border border-white/15 p-6 sm:p-8 text-left">
            <div className="text-center">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Adquira o Kit Completo Hoje
              </h3>
              <p className="mt-1.5 text-sm text-white/65">
                Aprenda inglês de forma simples, visual e direta ao ponto.
              </p>

              <button
                type="button"
                onClick={goToCheckout}
                className="mt-6 w-full h-14 px-6 rounded-full bg-[#FFD600] hover:bg-[#F2CA00] active:scale-[0.99] text-[#111827] font-display font-bold text-base sm:text-lg shadow-[0_10px_28px_rgba(255,214,0,0.35)] transition cursor-pointer"
              >
                Quero Adquirir Agora · {mainPriceFormatted}
              </button>

              <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs text-white/60">
                <Lock className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span>Compra 100% segura. Seus dados estão completamente protegidos.</span>
              </p>
            </div>

            <ul className="mt-6 pt-6 border-t border-white/10 space-y-2.5 text-sm text-white/85">
              {offerChecklist.map((item) => (
                <li key={item.label} className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#FFD600] shrink-0 mt-0.5" />
                  <span>{item.label}</span>
                </li>
              ))}
              <li className="flex items-start gap-2.5 text-[#4ADE80] font-semibold">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Garantia Incondicional de {OFFER_CONFIG.mainProduct.guaranteeDays} Dias</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white py-12 px-4 sm:px-6 border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto text-center">
          <img
            src="/assets/aistudio/logo_fcl_01b6ce02.png"
            alt={OFFER_CONFIG.brand.publisherName}
            referrerPolicy="no-referrer"
            className="h-12 w-auto mx-auto mb-3 object-contain"
          />
          <p className="font-display font-bold text-sm text-[#111827]">
            {OFFER_CONFIG.brand.productName} · {OFFER_CONFIG.brand.publisherName}
          </p>
          <p className="mt-1 text-xs text-[#6B7280] tabular-nums">
            CNPJ: {OFFER_CONFIG.brand.cnpj}
          </p>
          <p className="mt-4 text-[11px] text-[#9CA3AF] leading-relaxed max-w-2xl mx-auto">
            Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook. Depois que
            você sair do Facebook, a responsabilidade não é deles e sim do nosso site. A compra
            deste material não garante nenhum tipo de resultado. Fazemos todos os esforços para
            indicar claramente e mostrar todas as provas do produto e usamos resultados reais de
            alunos.
          </p>

          <div className="mt-7 pt-6 border-t border-[#F3F4F6] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
            <p>© 2026 {OFFER_CONFIG.brand.productName} — Todos os direitos reservados.</p>
            <nav aria-label="Links legais" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              {[
                { label: 'Termos de Acesso', path: '/termos-de-acesso' },
                { label: 'Termos de Uso', path: '/termos-de-uso' },
                { label: 'Política de Privacidade', path: '/politica-de-privacidade' },
                { label: 'Política de Reembolso', path: '/politica-de-reembolso' },
                { label: 'Política de Cookies', path: '/politica-de-cookies' },
                { label: 'Contato', path: '/contato' },
              ].map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.path);
                  }}
                  className="hover:text-[#111827] hover:underline transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX MODAL FOR MAP PREVIEW */}
      {activeLightboxMap && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Prévia ampliada: ${activeLightboxMap.title}`}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveLightboxMap(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5E7EB]">
              <div>
                <p className="font-display font-bold text-base text-[#111827]">
                  {activeLightboxMap.title}
                </p>
                <p className="text-xs text-[#6B7280]">{activeLightboxMap.level}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveLightboxMap(null)}
                aria-label="Fechar visualização"
                className="w-9 h-9 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#374151] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#F8FAFC] p-2 sm:p-4 max-h-[80vh] overflow-auto">
              <img
                src={activeLightboxMap.image}
                alt={`Mapa mental ${activeLightboxMap.title}`}
                referrerPolicy="no-referrer"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

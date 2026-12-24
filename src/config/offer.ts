export type OrderBumpId = 'ex-a' | 'ex-b' | 'ex-c' | 'videos';
export type ComboId = 'combo-4';
export type OfferItemId = 'ingles-em-vista' | OrderBumpId | ComboId;
export type PaymentMethod = 'pix' | 'card';

export interface OrderBumpConfig {
  readonly id: OrderBumpId;
  readonly name: string;
  readonly priceCents: number;
  readonly description: string;
  readonly image: string;
  readonly levelBadge: string;
}

export interface ComboConfig {
  readonly id: ComboId;
  readonly name: string;
  readonly priceCents: number;
  readonly description: string;
  readonly includedIds: readonly OrderBumpId[];
}

export interface OfferConfig {
  readonly brand: {
    readonly productName: string;
    readonly publisherName: string;
    readonly cnpj: string;
    readonly supportEmail: string;
  };
  readonly mainProduct: {
    readonly id: 'ingles-em-vista';
    readonly name: string;
    readonly summaryTitle: string;
    readonly priceCents: number;
    readonly compareAtPriceCents: number;
    readonly guaranteeDays: number;
  };
  readonly orderBumps: readonly OrderBumpConfig[];
  readonly combo: ComboConfig;
  readonly bonusReferenceValuesCents: {
    readonly maps: number;
    readonly bonus1: number;
    readonly bonus2: number;
    readonly bonus3: number;
    readonly bonus4: number;
    readonly bonus5: number;
  };
  readonly gateway: {
    readonly enabled: boolean;
    readonly checkoutEndpoint: string;
  };
}

export const OFFER_CONFIG: OfferConfig = {
  brand: {
    productName: 'Inglês em Vista',
    publisherName: 'Fluente com Legenda',
    cnpj: '54.364.067/0001-34',
    supportEmail: 'suporte@inglesemvista.com.br',
  },
  mainProduct: {
    id: 'ingles-em-vista',
    name: 'Inglês em Vista',
    summaryTitle: 'Inglês em Vista: 310 mapas + 5 bônus',
    priceCents: 3790,
    compareAtPriceCents: 39700,
    guaranteeDays: 7,
  },
  orderBumps: [
    {
      id: 'ex-a',
      name: '100 Exercícios A1–A2',
      priceCents: 1490,
      description:
        'Monte suas primeiras frases com exercícios de rotina, perguntas e vocabulário básico.',
      image: '/images/bump-a.webp',
      levelBadge: 'A1–A2',
    },
    {
      id: 'ex-b',
      name: '100 Exercícios B1–B2',
      priceCents: 1490,
      description:
        'Pratique tempos verbais, opiniões e situações em que uma frase curta já não basta.',
      image: '/images/bump-b.webp',
      levelBadge: 'B1–B2',
    },
    {
      id: 'ex-c',
      name: '100 Exercícios C1–C2',
      priceCents: 1490,
      description:
        'Treine precisão, argumentos e diferenças sutis do inglês avançado.',
      image: '/images/bump-c.webp',
      levelBadge: 'C1–C2',
    },
    {
      id: 'videos',
      name: '+350 Vídeos Curtos de Pronúncia',
      priceCents: 1790,
      description:
        'Ouça, pause e repita em voz alta para treinar ritmo e pronúncia.',
      image: '/images/bump-videos.webp',
      levelBadge: 'Áudio + Vídeo',
    },
  ],
  combo: {
    id: 'combo-4',
    name: 'Prática Completa: os 4 extras',
    priceCents: 3990,
    description:
      '300 exercícios e mais de 350 vídeos. Separados, somam R$ 62,60. Você economiza R$ 22,70.',
    includedIds: ['ex-a', 'ex-b', 'ex-c', 'videos'],
  },
  bonusReferenceValuesCents: {
    maps: 14700,
    bonus1: 9700,
    bonus2: 9700,
    bonus3: 9700,
    bonus4: 9700,
    bonus5: 6700,
  },
  gateway: {
    enabled: false,
    checkoutEndpoint: '/api/checkout',
  },
};

const VALID_BUMP_IDS = new Set<string>(OFFER_CONFIG.orderBumps.map((b) => b.id));
const BUMP_BY_ID = new Map<OrderBumpId, OrderBumpConfig>(
  OFFER_CONFIG.orderBumps.map((b) => [b.id, b]),
);

export function formatBRL(cents: number): string {
  const safeCents = Math.round(cents);
  const isNegative = safeCents < 0;
  const absCents = Math.abs(safeCents);
  const reais = Math.floor(absCents / 100);
  const centavos = String(absCents % 100).padStart(2, '0');
  const reaisFormatted = reais
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${isNegative ? '-' : ''}R$ ${reaisFormatted},${centavos}`;
}

export interface CalculatedPricing {
  readonly basePriceCents: number;
  readonly selectedBumpIds: readonly OrderBumpId[];
  readonly selectedBumps: readonly OrderBumpConfig[];
  readonly comboApplied: boolean;
  readonly bumpsIndividualSumCents: number;
  readonly bumpsChargedCents: number;
  readonly comboSavingsCents: number;
  readonly totalCents: number;
  readonly showVideosCheaperHint: boolean;
  readonly videosCheaperDifferenceCents: number;
  readonly submittedItemIds: readonly OfferItemId[];
}

export function normalizeSelectedBumpIds(rawIds: readonly string[]): OrderBumpId[] {
  const set = new Set<OrderBumpId>();

  for (const id of rawIds) {
    if (id === OFFER_CONFIG.combo.id) {
      for (const included of OFFER_CONFIG.combo.includedIds) {
        set.add(included);
      }
    } else if (VALID_BUMP_IDS.has(id)) {
      set.add(id as OrderBumpId);
    }
  }

  return OFFER_CONFIG.orderBumps
    .map((bump) => bump.id)
    .filter((id) => set.has(id));
}

export function calculateOfferPricing(rawIds: readonly string[]): CalculatedPricing {
  const selectedBumpIds = normalizeSelectedBumpIds(rawIds);
  const selectedSet = new Set<OrderBumpId>(selectedBumpIds);

  const selectedBumps = selectedBumpIds
    .map((id) => BUMP_BY_ID.get(id))
    .filter((bump): bump is OrderBumpConfig => bump !== undefined);

  const comboApplied = OFFER_CONFIG.combo.includedIds.every((id) =>
    selectedSet.has(id),
  );

  const basePriceCents = OFFER_CONFIG.mainProduct.priceCents;
  const bumpsIndividualSumCents = selectedBumps.reduce(
    (sum, bump) => sum + bump.priceCents,
    0,
  );
  const bumpsChargedCents = comboApplied
    ? OFFER_CONFIG.combo.priceCents
    : bumpsIndividualSumCents;
  const comboSavingsCents = comboApplied
    ? bumpsIndividualSumCents - OFFER_CONFIG.combo.priceCents
    : 0;
  const totalCents = basePriceCents + bumpsChargedCents;

  const hasAllThreeExercises =
    selectedSet.has('ex-a') &&
    selectedSet.has('ex-b') &&
    selectedSet.has('ex-c');
  const showVideosCheaperHint = hasAllThreeExercises && !selectedSet.has('videos');

  const threeExercisesCents =
    (BUMP_BY_ID.get('ex-a')?.priceCents ?? 0) +
    (BUMP_BY_ID.get('ex-b')?.priceCents ?? 0) +
    (BUMP_BY_ID.get('ex-c')?.priceCents ?? 0);
  const videosCheaperDifferenceCents = Math.max(
    0,
    threeExercisesCents - OFFER_CONFIG.combo.priceCents,
  );

  const submittedItemIds: OfferItemId[] = comboApplied
    ? [OFFER_CONFIG.mainProduct.id, OFFER_CONFIG.combo.id]
    : [OFFER_CONFIG.mainProduct.id, ...selectedBumpIds];

  return {
    basePriceCents,
    selectedBumpIds,
    selectedBumps,
    comboApplied,
    bumpsIndividualSumCents,
    bumpsChargedCents,
    comboSavingsCents,
    totalCents,
    showVideosCheaperHint,
    videosCheaperDifferenceCents,
    submittedItemIds,
  };
}

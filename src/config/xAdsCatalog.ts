import { OFFER_CONFIG } from './offer.ts';

export const PUBLISHED_CATALOG_BASE_URL = 'https://mapa.fluentecomlegenda.croca.shop';

export type XAdsDestination = 'offer' | 'checkout';

export interface XAdsCatalogCreative {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly imagePath: string;
  readonly angle: string;
  readonly levelLabel: string;
}

export interface XAdsCatalogRow {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly availability: 'in stock';
  readonly condition: 'new';
  readonly price: string;
  readonly link: string;
  readonly image_link: string;
  readonly brand: string;
  readonly google_product_category: string;
  readonly product_type: string;
  readonly custom_label_0: string;
  readonly custom_label_1: string;
}

export const X_ADS_CATALOG_CREATIVES: readonly XAdsCatalogCreative[] = [
  {
    id: 'IEV-ADS-01',
    title: 'Inglês Mais Fácil, Visual e Organizado — +300 Mapas Mentais',
    description:
      'Estude inglês do A1 ao C2 com mais de 300 mapas mentais ilustrados e 5 bônus inclusos. Material 100% digital para celular, tablet ou impressão.',
    imagePath: '/assets/aistudio/1__5__28ae5cf0.png',
    angle: 'Visual e Organizado',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-02',
    title: '+300 Mapas Mentais de Inglês — Do Nível A1 ao C2 + 5 Bônus',
    description:
      'Aprenda gramática, vocabulário, conversação e pronúncia de forma visual, simples e organizada com acesso imediato e 5 bônus exclusivos.',
    imagePath: '/assets/aistudio/1__6__f472c087.png',
    angle: 'Kit Completo A1-C2',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-03',
    title: 'Seu Inglês Merece um Mapa — +300 Mapas Mentais por R$ 37,90',
    description:
      'Visualize, estude e revise inglês do básico ao avançado com mapas mentais práticos (In/On/At, Was/Were e muito mais) + 5 bônus. Pagamento único.',
    imagePath: '/assets/aistudio/1__21__8c0cd162.png',
    angle: 'Oferta R$ 37,90',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-04',
    title: 'Pare de Se Perder nos Estudos de Inglês — Sistema Organizado',
    description:
      'Tenha mais de 300 mapas mentais organizados do A1 ao C2 com exemplos do dia a dia, erros comuns e mini exercícios para revisar em minutos.',
    imagePath: '/assets/aistudio/1__24__83dc75b5.png',
    angle: 'Sistema Organizado',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-05',
    title: 'Um Jeito Mais Visual de Estudar Inglês — Edição Completa',
    description:
      'Mais de 300 mapas mentais ilustrados para aprender pronomes, artigos, contrações e tempos verbais com clareza + 5 bônus exclusivos.',
    imagePath: '/assets/aistudio/1__25__932cc370.png',
    angle: 'Estilo Premium',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-06',
    title: 'Kit +300 Mapas Mentais de Inglês — Simple Present e Gramática',
    description:
      'Kit completo em PDF de alta resolução para estudar do básico ao avançado. Inclui 5 bônus exclusivos e acesso vitalício imediato.',
    imagePath: '/assets/aistudio/1__27__290aec71.png',
    angle: 'Gramática Visual',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-07',
    title: '+300 Mapas Mentais de Inglês Imprimíveis — Estudo na Prática',
    description:
      'Estude no celular, tablet ou imprima seus mapas mentais para montar seu caderno do A1 ao C2. Inclui 5 bônus gratuitos na oferta.',
    imagePath: '/assets/aistudio/1__26__e4c5096a.png',
    angle: 'Mesa de Estudos',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-08',
    title: 'Inglês Mais Fácil e Visual — Mapas de Gramática e Vocabulário',
    description:
      'Domine Verb To Be, Preposições, Some/Any e A Lot Of de forma visual com mais de 300 mapas mentais e 5 bônus inclusos.',
    imagePath: '/assets/aistudio/1__1__97aab2ef.png',
    angle: 'Visual e Organizado',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-09',
    title: '+300 Mapas Mentais de Inglês — Pagamento Único de R$ 37,90',
    description:
      'Aprenda inglês de forma visual, simples e organizada do iniciante ao avançado (A1 ao C2) com 5 bônus exclusivos e garantia de 7 dias.',
    imagePath: '/assets/aistudio/1__2__931a5afc.png',
    angle: 'Oferta R$ 37,90',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-10',
    title: 'Inglês Visual e Organizado — Revise Quando Quiser (PDF)',
    description:
      'Mais de 300 mapas mentais ilustrados com explicações diretas em português, exemplos reais e mini exercícios + 5 bônus.',
    imagePath: '/assets/aistudio/1__3__620b1d53.png',
    angle: 'Estilo Editorial',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-11',
    title: 'Foi Assim Que Meu Inglês Ficou Mais Organizado — +300 Mapas',
    description:
      'Mapas mentais visuais em PDF prontos para imprimir ou revisar no celular. Estude com clareza do A1 ao C2 + 5 bônus exclusivos.',
    imagePath: '/assets/aistudio/1__4__73995efa.png',
    angle: 'Prova Visual',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-12',
    title: 'Seu Inglês Mais Organizado — Kit +300 Mapas por R$ 37,90',
    description:
      'Mapas mentais do A1 ao C2 para estudar e revisar com clareza: In/On/At, Was/Were, Simple Present e muito mais + 5 bônus e acesso imediato.',
    imagePath: '/assets/aistudio/1__19__8fc91197.png',
    angle: 'Oferta R$ 37,90',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-13',
    title: 'Seu Inglês Merece uma Revisão Visual — +300 Mapas Mentais',
    description:
      'Mapas mentais que facilitam o estudo diário do A1 ao C2 com exemplos traduzidos, dicas rápidas e 5 bônus exclusivos.',
    imagePath: '/assets/aistudio/1__20__c57cd02f.png',
    angle: 'Revisão Visual',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-14',
    title: 'Estude Inglês com Mais Clareza — +300 Mapas Mentais R$ 37,90',
    description:
      'Conteúdo completo do A1 ao C2 organizado em mapas mentais fáceis de revisar. Pagamento único de R$ 37,90 com 5 bônus e 7 dias de garantia.',
    imagePath: '/assets/aistudio/1__23__0e829466.png',
    angle: 'Oferta R$ 37,90',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-15',
    title: 'Seu Inglês Mais Organizado — Mapas Visuais para Estudar de Verdade',
    description:
      'Mais de 300 mapas mentais (Simple Present, Much/Many e todos os níveis A1 ao C2) + 5 bônus com acesso imediato e garantia de 7 dias.',
    imagePath: '/assets/aistudio/1__22__f79c88c4.png',
    angle: 'Estilo Editorial',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-16',
    title: 'Organize Seu Inglês e Visualize o Conteúdo — R$ 37,90',
    description:
      'Gramática em mapas mentais (Have/Has, Present Perfect e todos os níveis A1 ao C2) com 5 bônus e acesso imediato por pagamento único de R$ 37,90.',
    imagePath: '/assets/aistudio/1__17__b7de6cdd.png',
    angle: 'Oferta R$ 37,90',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-17',
    title: '0 Reclamações no Reclame Aqui — +300 Mapas Mentais de Inglês',
    description:
      'Estude de forma visual e eficiente com mais de 300 mapas mentais do A1 ao C2 (Simple Present, Much/Many e muito mais) + 5 bônus exclusivos.',
    imagePath: '/assets/aistudio/1__9__8027cc67.png',
    angle: 'Prova Social',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-18',
    title: 'Do Básico ao Avançado, com Mais Clareza — +300 Mapas R$ 37,90',
    description:
      'Mapas mentais de inglês organizados, visuais e fáceis de estudar do A1 ao C2 + 5 bônus exclusivos e acesso imediato por R$ 37,90.',
    imagePath: '/assets/aistudio/1__18__a6543d14.png',
    angle: 'Oferta R$ 37,90',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-19',
    title: 'Conheça a Coleção Visual de Inglês por Dentro — A1 ao C2',
    description:
      'Veja como os temas ficam organizados em mapas mentais claros (Rotina da Manhã, Advérbios de Frequência e +300 mapas) para estudar e revisar melhor.',
    imagePath: '/assets/aistudio/1__11__22288c07.png',
    angle: 'Coleção por Dentro',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-20',
    title: 'Conecte os Assuntos do Inglês com Mais Facilidade — +300 Mapas',
    description:
      'Do A1 ao C2 com mapas mentais conectados (Habilidades, Can/Can’t, Want/Need e muito mais) + 5 bônus exclusivos em PDF para revisar onde quiser.',
    imagePath: '/assets/aistudio/1__12__68503137.png',
    angle: 'Estilo Premium',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-21',
    title: 'Compare e Revise Inglês com Mais Facilidade — +300 Mapas',
    description:
      'Organização visual para consultar os principais temas, memorizar e aplicar inglês na prática economizando tempo nos estudos.',
    imagePath: '/assets/aistudio/1__13__2521e3bb.png',
    angle: 'Revisão Visual',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-22',
    title: 'Inglês Visual com Cara de Capa Editorial — Coleção Completa',
    description:
      'Mapas mentais que fixam de verdade (Do/Does, Don’t/Doesn’t, Simple Present e níveis A1 ao C2) + 5 bônus exclusivos com acesso imediato.',
    imagePath: '/assets/aistudio/1__14__9f4eacb1.png',
    angle: 'Estilo Editorial',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-23',
    title: 'Inglês Mais Visual, Estudo Mais Organizado — Kit R$ 37,90',
    description:
      'Mais de 300 mapas mentais prontos e organizados do A1 ao C2 (Was/Were, Advérbios de Frequência e muito mais) + 5 bônus por R$ 37,90.',
    imagePath: '/assets/aistudio/1__16__513f55b2.png',
    angle: 'Oferta R$ 37,90',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-24',
    title: 'Mais Clareza na Hora de Revisar — +300 Mapas Mentais R$ 37,90',
    description:
      'Revise In/On/At, Was/Were, Simple Present e todo o inglês do A1 ao C2 com mapas mentais ilustrados + 5 bônus e acesso imediato.',
    imagePath: '/assets/aistudio/1__15__4353ce43.png',
    angle: 'Oferta R$ 37,90',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-25',
    title: 'Veja o Inglês Organizado em uma Vitrine Editorial — A1 ao C2',
    description:
      'Coleção completa com mapas mentais ilustrados e coloridos (Imperativo, Pedidos com Can e +300 temas) para estudar com mais clareza.',
    imagePath: '/assets/aistudio/1__10__125041ff.png',
    angle: 'Estilo Editorial',
    levelLabel: 'A1 ao C2',
  },
  {
    id: 'IEV-ADS-26',
    title: 'Transforme Seu Inglês de Vez — +300 Mapas Mentais sem Decoreba',
    description:
      'Aprenda inglês de um jeito que faz sentido: Singular/Plural, Demonstrativos, There is/There are e todos os níveis A1 ao C2 + 5 bônus inclusos.',
    imagePath: '/assets/aistudio/1__8__43fe60e2.png',
    angle: 'Gramática Visual',
    levelLabel: 'A1 ao C2',
  },
];

export const X_ADS_FEED_COLUMNS = [
  'id',
  'title',
  'description',
  'availability',
  'condition',
  'price',
  'link',
  'image_link',
  'brand',
  'google_product_category',
  'product_type',
  'custom_label_0',
  'custom_label_1',
] as const;

export function formatFeedPriceBRL(cents: number): string {
  const value = (Math.round(cents) / 100).toFixed(2);
  return `${value} BRL`;
}

export function normalizeBaseUrl(rawBaseUrl: string): string {
  return rawBaseUrl.trim().replace(/\/+$/, '');
}

export function buildXAdsCatalogRows(
  rawBaseUrl: string,
  destination: XAdsDestination = 'offer',
): XAdsCatalogRow[] {
  const baseUrl = normalizeBaseUrl(rawBaseUrl);
  const targetPath = destination === 'checkout' ? '/checkout' : '/';
  const priceFormatted = formatFeedPriceBRL(OFFER_CONFIG.mainProduct.priceCents);

  return X_ADS_CATALOG_CREATIVES.map((item) => {
    const utmQuery = new URLSearchParams({
      utm_source: 'x',
      utm_medium: 'paid_social',
      utm_campaign: 'catalogo_ingles_em_vista',
      utm_content: item.id.toLowerCase(),
    }).toString();

    return {
      id: item.id,
      title: item.title,
      description: item.description,
      availability: 'in stock',
      condition: 'new',
      price: priceFormatted,
      link: `${baseUrl}${targetPath}?${utmQuery}`,
      image_link: `${baseUrl}${item.imagePath}`,
      brand: OFFER_CONFIG.brand.productName,
      google_product_category: 'Media > Books > E-Books',
      product_type: 'Educação > Inglês > Mapas Mentais',
      custom_label_0: item.angle,
      custom_label_1: item.levelLabel,
    };
  });
}

function escapeCsvCell(value: string): string {
  const escaped = value.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function generateXAdsCsv(
  rawBaseUrl: string,
  destination: XAdsDestination = 'offer',
): string {
  const rows = buildXAdsCatalogRows(rawBaseUrl, destination);
  const header = X_ADS_FEED_COLUMNS.join(',');
  const lines = rows.map((row) =>
    X_ADS_FEED_COLUMNS.map((col) => escapeCsvCell(row[col])).join(','),
  );
  return [header, ...lines].join('\r\n');
}

function escapeTsvCell(value: string): string {
  return value.replace(/[\t\r\n]+/g, ' ');
}

export function generateXAdsTsv(
  rawBaseUrl: string,
  destination: XAdsDestination = 'offer',
): string {
  const rows = buildXAdsCatalogRows(rawBaseUrl, destination);
  const header = X_ADS_FEED_COLUMNS.join('\t');
  const lines = rows.map((row) =>
    X_ADS_FEED_COLUMNS.map((col) => escapeTsvCell(row[col])).join('\t'),
  );
  return [header, ...lines].join('\n');
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateXAdsXml(
  rawBaseUrl: string,
  destination: XAdsDestination = 'offer',
): string {
  const baseUrl = normalizeBaseUrl(rawBaseUrl);
  const rows = buildXAdsCatalogRows(baseUrl, destination);

  const itemsXml = rows
    .map(
      (row) => `    <item>
      <g:id>${escapeXml(row.id)}</g:id>
      <g:title>${escapeXml(row.title)}</g:title>
      <g:description>${escapeXml(row.description)}</g:description>
      <g:link>${escapeXml(row.link)}</g:link>
      <g:image_link>${escapeXml(row.image_link)}</g:image_link>
      <g:availability>${escapeXml(row.availability)}</g:availability>
      <g:condition>${escapeXml(row.condition)}</g:condition>
      <g:price>${escapeXml(row.price)}</g:price>
      <g:brand>${escapeXml(row.brand)}</g:brand>
      <g:google_product_category>${escapeXml(row.google_product_category)}</g:google_product_category>
      <g:product_type>${escapeXml(row.product_type)}</g:product_type>
      <g:custom_label_0>${escapeXml(row.custom_label_0)}</g:custom_label_0>
      <g:custom_label_1>${escapeXml(row.custom_label_1)}</g:custom_label_1>
    </item>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml(`${OFFER_CONFIG.brand.productName} — Catálogo X Ads`)}</title>
    <link>${escapeXml(baseUrl || '/')}</link>
    <description>${escapeXml('Feed oficial de catálogo de produtos do Inglês em Vista para X Ads Shopping Manager.')}</description>
${itemsXml}
  </channel>
</rss>
`;
}

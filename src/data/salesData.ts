export interface MapPreviewItem {
  id: string;
  title: string;
  level: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  productImage: string;
}

export interface LevelCatalog {
  code: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  label: string;
  mapCount: number;
  summary: string;
  groups: {
    title: string;
    topics: string[];
  }[];
}

export interface BonusItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  originalPriceCents: number;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_AVATARS = [
  '/assets/aistudio/depoimento_camila_avatar_e2efa1dd.webp',
  '/assets/aistudio/depoimento_lucas_avatar_a2cffed2.webp',
  '/assets/aistudio/depoimento_fernanda_avatar_44b0a194.webp',
  '/assets/aistudio/hero_avatar_4_3e79fe44.webp',
  '/assets/aistudio/hero_avatar_5_f94867b3.webp',
];

export const MAP_PREVIEWS: MapPreviewItem[] = [
  {
    id: 'pessoas',
    title: 'Pessoas (People)',
    level: 'Nível A1',
    image: '/assets/aistudio/mapa_preview_1_cd0ce782.webp',
  },
  {
    id: 'profissoes',
    title: 'Profissões (Professions)',
    level: 'Nível A1',
    image: '/assets/aistudio/mapa_preview_2_09957fbf.webp',
  },
  {
    id: 'much-many',
    title: 'Much e Many',
    level: 'Nível A2',
    image: '/assets/aistudio/mapa_preview_3_3956573a.webp',
  },
  {
    id: 'was-were',
    title: 'Was e Were',
    level: 'Nível A2',
    image: '/assets/aistudio/mapa_preview_4_8a69f7fd.webp',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'camila',
    name: 'Camila R.',
    role: 'Aluna do Kit',
    quote:
      'Minha rotina é corrida e eu não consigo fazer aulas longas. Com o plano diário, estudo um pouco por dia e já sei exatamente qual material abrir. Ficou muito mais fácil manter uma rotina.',
    avatar: '/assets/aistudio/depoimento_camila_avatar_e2efa1dd.webp',
    productImage: '/assets/aistudio/depoimento_camila_produto_900210b4.webp',
  },
  {
    id: 'lucas',
    name: 'Lucas F.',
    role: 'Aluno do Kit',
    quote:
      'Eu ainda não imprimi nada e mesmo assim estou usando normalmente pelo celular e pelo tablet. Os mapas ficam bem legíveis e consigo estudar em qualquer lugar.',
    avatar: '/assets/aistudio/depoimento_lucas_avatar_a2cffed2.webp',
    productImage: '/assets/aistudio/depoimento_lucas_produto_f18afe70.webp',
  },
  {
    id: 'patricia',
    name: 'Patrícia M.',
    role: 'Aluna do Kit',
    quote:
      'As 500 frases com pronúncia foram o bônus que mais usei. Colei na parede e treino até me sentir segura para falar.',
    avatar: '/assets/aistudio/depoimento_patricia_avatar_87fbe9e1.webp',
    productImage: '/assets/aistudio/depoimento_patricia_produto_6d5f717e.webp',
  },
  {
    id: 'fernanda',
    name: 'Fernanda S.',
    role: 'Aluna do Kit',
    quote:
      'Uso os mapas impressos para revisar com clareza e acompanhar o progresso semana a semana. A diagramação é limpa, direta e prende a atenção.',
    avatar: '/assets/aistudio/depoimento_fernanda_avatar_44b0a194.webp',
    productImage: '/assets/aistudio/depoimento_fernanda_produto_f29dfae9.webp',
  },
  {
    id: 'mariana',
    name: 'Mariana L.',
    role: 'Aluna do Kit',
    quote:
      'Imprimi o nível A1 inteiro e organizei por temas. Poder revisar alfabeto, números e regras básicas em uma página só faz muita diferença.',
    avatar: '/assets/aistudio/depoimento_mariana_avatar_ad55dada.webp',
    productImage: '/assets/aistudio/depoimento_mariana_produto_4c69d2eb.webp',
  },
];

export const LEVEL_CATALOG: LevelCatalog[] = [
  {
    code: 'A1',
    label: 'Fundação',
    mapCount: 58,
    summary: 'Do zero absoluto às suas primeiras frases, apresentações e conversas do dia a dia.',
    groups: [
      {
        title: 'Base e Pronúncia',
        topics: [
          'Alfabeto e Soletração',
          'Pronúncia das Letras',
          'Números de 0 a 20 e Números Grandes',
          'Dias da Semana e Meses do Ano',
          'Cores, Horas e Datas',
        ],
      },
      {
        title: 'Estruturas Essenciais',
        topics: [
          'Verbo To Be (Afirmativa, Negativa e Perguntas)',
          'Pronomes Pessoais e Possessivos',
          'Artigos A, An e The',
          'This, That, These e Those',
          'There is / There are e Plurais',
        ],
      },
      {
        title: 'Vocabulário Prático',
        topics: [
          'Pessoas, Família e Profissões',
          'Cumprimentos e Apresentações',
          'Comidas, Casa e Lugares da Cidade',
          'Perguntas Básicas (Wh- Questions)',
        ],
      },
    ],
  },
  {
    code: 'A2',
    label: 'Construção',
    mapCount: 55,
    summary: 'Rotina, passado simples, futuro inicial e estruturas para se virar em situações reais.',
    groups: [
      {
        title: 'Presente e Rotina',
        topics: [
          'Simple Present: Usos e Regras da 3ª Pessoa',
          'Do e Does / Don’t e Doesn’t',
          'Advérbios de Frequência',
          'Rotina da Manhã, Trabalho e Estudos',
        ],
      },
      {
        title: 'Estruturas Intermediárias Iniciais',
        topics: [
          'Can e Can’t para Habilidades e Pedidos',
          'Some, Any, Much, Many e A Lot Of',
          'Substantivos Contáveis e Incontáveis',
          'Preposições de Lugar e Tempo (In, On, At)',
        ],
      },
      {
        title: 'Passado e Futuro',
        topics: [
          'Was e Were no Passado',
          'Did e Didn’t no Simple Past',
          'Verbos Regulares e Irregulares Essenciais',
          'Going To e Will para Planos e Decisões',
        ],
      },
    ],
  },
  {
    code: 'B1',
    label: 'Independente',
    mapCount: 55,
    summary: 'Converse sobre experiências, opiniões, viagens, planos e situações imprevistas.',
    groups: [
      {
        title: 'Tempos Verbais',
        topics: [
          'Present Continuous e Past Continuous',
          'Present Perfect: Introdução, Ever, Never, Already e Yet',
          'Since vs For e Present Perfect vs Simple Past',
          'Future Time Expressions',
        ],
      },
      {
        title: 'Estruturas e Condicionais',
        topics: [
          'Comparativos, Superlativos e As...As',
          'Should, Must, Have To, May e Might',
          'Zero e First Conditional',
          'Relative Pronouns (Who, Which, That) e Used To',
        ],
      },
      {
        title: 'Comunicação e Fluidez',
        topics: [
          'Como Dar e Pedir Opinião',
          'Concordar e Discordar Educadamente',
          'Contar Histórias e Fazer Sugestões',
          'Viagens, Trabalho, Tecnologia e Small Talk',
        ],
      },
    ],
  },
  {
    code: 'B2',
    label: 'Natural',
    mapCount: 55,
    summary: 'Desenvolva naturalidade, argumentação estruturada e inglês profissional.',
    groups: [
      {
        title: 'Gramática Avançada-Intermediária',
        topics: [
          'Present Perfect Continuous e Past Perfect',
          'Future Continuous e Future Perfect',
          'Second, Third e Mixed Conditionals',
          'Passive Voice e Reported Speech',
        ],
      },
      {
        title: 'Inglês Natural',
        topics: [
          'Phrasal Verbs com Get, Take, Make, Put e Turn',
          'Collocations com Make, Do, Take e Have',
          'Linking Words e Conectores de Contraste',
          'Causative Have/Get e Wish / If Only',
        ],
      },
      {
        title: 'Inglês Profissional',
        topics: [
          'Reuniões, E-mails e Apresentações em Inglês',
          'Entrevistas de Emprego e Networking',
          'Negociação, Debates e Hedging',
        ],
      },
    ],
  },
  {
    code: 'C1',
    label: 'Avançado',
    mapCount: 50,
    summary: 'Precisão gramatical, nuances de registro e argumentação fluente em contextos complexos.',
    groups: [
      {
        title: 'Sintaxe e Ênfase',
        topics: [
          'Inversão Enfática (Never have I..., Not only...)',
          'Cleft Sentences (It is... / What I need is...)',
          'Participle Clauses e Estruturas Reduzidas',
          'Subjuntivo e Modal Verbs no Passado',
        ],
      },
      {
        title: 'Nuances e Vocabulário',
        topics: [
          'Registro Formal vs Informal na Prática',
          'Expressões Idiomáticas de Alta Frequência',
          'Coesão Textual e Precisão Lexical',
        ],
      },
    ],
  },
  {
    code: 'C2',
    label: 'Domínio',
    mapCount: 45,
    summary: 'Refinamento estilístico, sutilezas culturais, retórica e domínio de alta proficiência.',
    groups: [
      {
        title: 'Produção de Alto Impacto',
        topics: [
          'Síntese de Informações e Paráfrase Avançada',
          'Recursos Retóricos, Ironia e Subtexto',
          'Erros Sutis de Alta Proficiência',
        ],
      },
      {
        title: 'Naturalidade Nativa',
        topics: [
          'Nuances Regionais (EUA vs Reino Unido)',
          'Humor, Jogos de Palavras e Conotações',
          'Revisão Final Integrada A1 ao C2',
        ],
      },
    ],
  },
];

export const BONUSES: BonusItem[] = [
  {
    id: 'bonus-1',
    number: 'BÔNUS #1',
    title: 'Biblioteca Inglês Fácil',
    subtitle: '82 Ebooks + Audiobooks',
    description:
      'Pratique leitura, escuta, vocabulário e pronúncia com uma biblioteca completa em inglês.',
    originalPriceCents: 9700,
    image: '/assets/aistudio/bonus_1_de897e88.webp',
  },
  {
    id: 'bonus-2',
    number: 'BÔNUS #2',
    title: 'Inglês Para Usar Agora',
    subtitle: '500 Frases Mais Usadas com Pronúncia',
    description:
      'Aprenda frases úteis para conversas, viagens, trabalho, mensagens e situações do dia a dia.',
    originalPriceCents: 9700,
    image: '/assets/aistudio/bonus_2_dd0f49ad.webp',
  },
  {
    id: 'bonus-3',
    number: 'BÔNUS #3',
    title: 'Rota da Fluência',
    subtitle: 'Plano Diário de Estudos',
    description:
      'Saiba exatamente o que estudar a cada dia e avance sem ficar perdido.',
    originalPriceCents: 9700,
    image: '/assets/aistudio/bonus_3_7a769b0b.webp',
  },
  {
    id: 'bonus-4',
    number: 'BÔNUS #4',
    title: '100 Phrasal Verbs Essenciais',
    subtitle: '100 Phrasal Verbs Essenciais',
    description:
      'Aprenda os phrasal verbs mais usados no inglês real com significado, exemplos e aplicação no dia a dia.',
    originalPriceCents: 9700,
    image: '/assets/aistudio/bonus_4_8db8b5f5.webp',
  },
  {
    id: 'bonus-5',
    number: 'BÔNUS #5',
    title: '150 Expressões e Gírias',
    subtitle: '150 Expressões e Gírias Mais Usadas',
    description:
      'Aprenda como os nativos realmente falam, com expressões naturais, abreviações e exemplos para usar no cotidiano.',
    originalPriceCents: 6700,
    image: '/assets/aistudio/bonus_5_fe00df82.webp',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Preciso saber inglês para começar?',
    answer:
      'Não. O material começa do nível A1 (zero absoluto), explicando desde o alfabeto, números e primeiras frases em português claro, até chegar aos níveis avançados C1 e C2.',
  },
  {
    question: 'O material é físico?',
    answer:
      'Não, o kit é 100% digital em formato PDF de alta resolução. Você recebe acesso imediato após a confirmação do pagamento para estudar no celular, tablet, computador ou imprimir em casa ou na gráfica.',
  },
  {
    question: 'Posso estudar pelo celular?',
    answer:
      'Sim. Todos os mapas mentais e bônus são formatados em alta definição para leitura confortável na tela do celular, tablet ou computador, mesmo offline após baixar.',
  },
  {
    question: 'Posso imprimir os mapas?',
    answer:
      'Sim! Os arquivos vêm prontos para impressão em folhas A4 (colorido ou preto e branco) para você montar seu caderno, fichário ou colar na parede de estudos.',
  },
  {
    question: 'Como recebo o acesso?',
    answer:
      'Assim que o pagamento é confirmado pelo servidor do gateway, o link de acesso e as instruções chegam automaticamente no e-mail informado no checkout.',
  },
  {
    question: 'O pagamento é mensal?',
    answer:
      'Não. O pagamento é único, sem mensalidades, sem renovação automática e sem taxas ocultas.',
  },
  {
    question: 'Os bônus estão incluídos?',
    answer:
      'Sim. Todos os 5 bônus exclusivos (82 Ebooks + Audiobooks, 500 Frases Mais Usadas, Rota da Fluência, 100 Phrasal Verbs e 150 Expressões e Gírias) acompanham o Kit principal sem custo extra.',
  },
  {
    question: 'Quanto tempo preciso estudar por dia?',
    answer:
      'Com 10 a 15 minutos por dia você já consegue revisar um mapa mental completo e praticar as frases de exemplo seguindo o Plano Diário Rota da Fluência.',
  },
  {
    question: 'O material substitui um curso de inglês?',
    answer:
      'Ele funciona tanto como guia principal visual para quem estuda por conta própria quanto como material de revisão rápida e organização para quem já faz aulas ou cursos.',
  },
  {
    question: 'Tenho garantia?',
    answer:
      'Sim. Você conta com garantia incondicional de 7 dias corridos a partir da compra. Se sentir que o material não atende ao que você precisa, basta solicitar o reembolso integral dentro do prazo.',
  },
];

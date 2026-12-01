export interface ProcedureItem {
  id: string;
  title: string;
  shortDesc: string;
  category: string;
  duration: string;
  sessions: string;
  technology: string;
  indication: string;
  steps: string[];
}

export interface ExperienceCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  duration: string;
  image: string;
  patientName: string;
  quote: string;
  highlights: string[];
}

export const CLINIC_IMAGES = {
  heroSuite: '/src/assets/images/hero_dental_suite_1796066778629.jpg',
  smilePortrait: '/src/assets/images/smile_aesthetic_portrait_1796066778929.jpg',
  digitalLab: '/src/assets/images/digital_scanner_lab_1796066779841.jpg',
  loungeInterior: '/src/assets/images/clinic_lounge_interior_1796066780792.jpg',
  leadSurgeon: '/src/assets/images/doctor_lead_portrait_1796066781325.jpg',
  aestheticSpecialist: '/src/assets/images/doctor_specialist_portrait_1796066781397.jpg',
} as const;

export const PROCEDURES: Record<string, ProcedureItem> = {
  lentes: {
    id: 'lentes',
    title: 'Lentes de Porcelana',
    shortDesc:
      'Transforme seu sorriso com naturalidade e estética. Corrija manchas, espaços e desgastes com lentes finas, personalizadas e sem exageros.',
    category: 'Estética Dental',
    duration: '10 a 14 dias',
    sessions: '3 sessões planejadas',
    technology: 'Scanner 3D + Mock-up motivacional em boca',
    indication:
      'Harmonização de forma, fechamento de diastemas, correção de desgastes incisais e revitalização cromática natural.',
    steps: [
      'Fotografia clínica em estúdio e escaneamento intraoral de alta precisão.',
      'Prova do sorriso em boca (test-drive estético) antes de qualquer preparo.',
      'Confecção artesanal em dissilicato de lítio com microtextura de esmalte.',
      'Cimentação adesiva sob isolamento absoluto e magnificação óptica.',
    ],
  },
  invisalign: {
    id: 'invisalign',
    title: 'Invisalign®',
    shortDesc: 'Alinhamento dental com conforto e discrição, planejado digitalmente.',
    category: 'Ortodontia Digital',
    duration: '6 a 14 meses',
    sessions: 'Revisões a cada 6 semanas',
    technology: 'ClinCheck® 3D + Escaneamento iTero sem moldagens',
    indication:
      'Apinhamentos, diastemas, sobremordida e alinhamento pré-restaurador sem bráquetes metálicos.',
    steps: [
      'Escaneamento digital com simulação instantânea da evolução do sorriso.',
      'Entrega sequencial de alinhadores transparentes SmartTrack.',
      'Acompanhamento ágil e previsível com mínimo impacto na rotina.',
    ],
  },
  ortodontia: {
    id: 'ortodontia',
    title: 'Aparelhos Ortodônticos',
    shortDesc: 'Alinhe seu sorriso com saúde, precisão biomecânica e estética refinada.',
    category: 'Ortodontia Estética',
    duration: '12 a 20 meses',
    sessions: 'Manutenções mensais',
    technology: 'Bráquetes autoligados estéticos de safira e cerâmica',
    indication:
      'Correções ortopédicas e oclusais complexas com discrição visual e menor atrito.',
    steps: [
      'Documentação digital completa com análise cefalométrica 3D.',
      'Instalação de sistema autoligado de baixa fricção para movimentos suaves.',
      'Contenção digital personalizada ao término do tratamento.',
    ],
  },
  harmonizacao: {
    id: 'harmonizacao',
    title: 'Harmonização Facial',
    shortDesc: 'Realce sua beleza com equilíbrio anatômico e naturalidade.',
    category: 'Estética Orofacial',
    duration: 'Protocolo imediato',
    sessions: '1 a 2 sessões',
    technology: 'Análise facial em proporção áurea + Bioestimuladores',
    indication:
      'Equilíbrio do terço inferior, suporte labial integrado ao sorriso e contorno mandibular.',
    steps: [
      'Mapeamento dinâmico dos músculos da mímica e proporções faciais.',
      'Aplicação conservadora respeitando traços individuais sem excessos.',
      'Reavaliação fotográfica comparativa após 15 dias.',
    ],
  },
  implantes: {
    id: 'implantes',
    title: 'Implantes Dentários',
    shortDesc:
      'Recupere a mastigação, o sorriso e a confiança com implantes planejados, estáveis e duradouros.',
    category: 'Implantodontia Guiada',
    duration: 'Carga imediata em até 72h',
    sessions: '2 etapas principais',
    technology: 'Cirurgia guiada 3D sem cortes extensos + Implantes Suíços',
    indication:
      'Reposição unitária, múltipla ou reabilitação total fixa com conforto pós-operatório superior.',
    steps: [
      'Integração entre tomografia Cone Beam e escaneamento digital.',
      'Impressão 3D de guia cirúrgico milimétrico para instalação precisa.',
      'Prótese provisória imediata e coroa definitiva em zircônia monolítica.',
    ],
  },
};

export const EXPERIENCE_CARDS: ExperienceCard[] = [
  {
    id: 'exp-1',
    tag: 'Bastidores 3D',
    title: 'Escaneamento sem desconforto',
    subtitle: 'Precisão óptica em menos de 5 minutos',
    duration: '01:15',
    image: CLINIC_IMAGES.digitalLab,
    patientName: 'Protocolo Fluxo Digital',
    quote:
      'Eliminamos as massas tradicionais de moldagem. Você acompanha a reconstrução em 3D da sua arcada na tela em tempo real.',
    highlights: [
      'Captura de 3.000 quadros por segundo',
      'Simulação imediata do alinhamento e forma',
      'Integração direta com nosso laboratório cerâmico',
    ],
  },
  {
    id: 'exp-2',
    tag: 'Depoimento Real',
    title: 'Lentes com aparência 100% natural',
    subtitle: 'Camila Mendonça · 8 Lentes em Porcelana',
    duration: '01:42',
    image: CLINIC_IMAGES.smilePortrait,
    patientName: 'Camila Mendonça, Diretora de Arte',
    quote:
      'Poder provar o sorriso novo na minha própria boca antes da versão final me deu segurança absoluta. Ficou leve, translúcido e exatamente como eu queria.',
    highlights: [
      'Preservação de 95% da estrutura original',
      'Tonalidade personalizada sem branco artificial',
      'Protocolo concluído em 12 dias',
    ],
  },
  {
    id: 'exp-3',
    tag: 'Atendimento Humanizado',
    title: 'Suítes privativas e zero ansiedade',
    subtitle: 'Dr. Marcelo Thorne · Diretor Clínico',
    duration: '01:28',
    image: CLINIC_IMAGES.leadSurgeon,
    patientName: 'Dr. Marcelo Thorne, CRO-SP 94.812',
    quote:
      'Cada consulta é reservada com folga de agenda para ouvir você sem pressa, explicar cada imagem na tela e garantir conforto absoluto em cada etapa.',
    highlights: [
      'Salas acústicas com iluminação natural',
      'Sedação consciente disponível quando solicitada',
      'Acompanhamento pós-consulta pelo concierge',
    ],
  },
];

export const AVAILABLE_TIME_SLOTS = ['09:00', '10:30', '14:00', '16:30', '18:00'];

export const BOOKING_OBJECTIVES = [
  'Lentes de Porcelana',
  'Implantes Dentários',
  'Invisalign® / Ortodontia',
  'Harmonização Facial',
  'Avaliação Completa',
];

export const SPECIALISTS = [
  { id: 'helena', name: 'Dra. Helena Vasconcelos', cro: 'CRO-SP 108.430' },
  { id: 'marcelo', name: 'Dr. Marcelo Thorne', cro: 'CRO-SP 94.812' },
];

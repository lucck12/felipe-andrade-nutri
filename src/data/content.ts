/**
 * Todo o conteúdo editável da página fica aqui.
 *
 * Campos marcados com `PENDENTE` são informações que ainda não foram fornecidas.
 * Enquanto estiverem vazios, a página mostra um aviso visível de "conteúdo provisório"
 * no lugar, para que nada fictício seja apresentado como verdadeiro.
 */

export const PENDENTE = null

export const profile = {
  name: 'Felipe Andrade',
  role: 'Nutricionista',
  city: 'Nova Friburgo',
  state: 'RJ',
  /** PENDENTE: número de registro no CRN (ex.: "CRN-4 00000"). */
  crn: PENDENTE as string | null,
  yearsOfPractice: '5+',
  patientsServed: '+2.000',
  audience: 'Homens e mulheres',
  instagramUrl: 'https://www.instagram.com/felipspa.nutri/',
  instagramHandle: '@felipspa.nutri',
  whatsappNumber: '5522996056602',
  whatsappDisplay: '(22) 99605-6602',
  address: 'R. Augusto Cardoso, 36 · Primeiro andar' as string | null,
  /** Texto usado sempre que o Instagram é linkado. */
  instagramBlurb:
    'No Instagram você encontra diversas dicas e ideias para a sua alimentação e estilo de vida, além de receitas gostosas e saudáveis.',
}

export const education: { title: string; status: 'Concluído' | 'Em andamento'; note?: string }[] = [
  { title: 'Bacharelado em Nutrição', status: 'Concluído' },
  {
    title: 'Pós-graduação em Adequação Nutricional e Manutenção da Homeostase',
    status: 'Concluído',
    note: 'Com o Dr. Lair Ribeiro, referência em prevenção e tratamento de doenças relacionadas à idade.',
  },
  { title: 'Pós-graduação em Biomedicina e Nutrição Integrativa', status: 'Em andamento' },
]

/**
 * Fotos. Coloque os arquivos em /public/images e preencha o caminho (ex.: '/images/felipe-hero.jpg').
 * Enquanto o valor for vazio, a página exibe um espaço reservado identificado.
 * Recomendação: JPG/WebP, retrato 4:5, mínimo 1200px no lado maior.
 */
export const photos = {
  hero: '/images/felipe-andrade-nutricionista.webp',
  about: '/images/felipe-andrade-nutricionista.webp',
  cta: '/images/felipe-andrade-nutricionista.webp',
  presencial: '/images/consultorio-presencial.webp',
  /** Na modalidade online, o card mostra o logotipo oficial. */
  online: '/images/logo-felipe-andrade.webp',
}

/** Vídeo de apresentação (em /public/video). */
export const video = {
  src: '/video/apresentacao-felipe-andrade.mp4',
  poster: '/video/apresentacao-poster.webp',
  duration: '42 s',
}

/** Vídeo em que Felipe conta a história de uma paciente (publicado no Instagram dele). */
export const storyVideo = {
  src: '/video/historia-paciente.mp4',
  poster: '/video/historia-paciente-poster.webp',
  duration: '45 s',
}

export const areas = [
  {
    id: 'metabolica',
    title: 'Saúde metabólica',
    summary:
      'Glicemia, perfil lipídico, pressão arterial e composição corporal conversam entre si. O olhar é para o conjunto, e não para um número isolado.',
    role: 'A alimentação entra como parte do cuidado com o metabolismo, ajustada aos seus exames, à sua rotina e às orientações da sua equipe de saúde.',
  },
  {
    id: 'emagrecimento',
    title: 'Emagrecimento',
    summary:
      'Perder peso de forma sustentável depende de um plano que caiba na rotina real, com comida de verdade e sem restrições que não se sustentam.',
    role: 'A estratégia considera seus hábitos, preferências e histórico, e é ajustada ao longo do acompanhamento conforme a sua resposta.',
  },
  {
    id: 'cronicas',
    title: 'Doenças crônicas',
    summary:
      'Condições como diabetes, hipertensão e dislipidemias pedem uma alimentação planejada com atenção e constância.',
    role: 'A nutrição atua como apoio ao tratamento, em conjunto com o acompanhamento médico, nunca no lugar dele.',
  },
  {
    id: 'autoimunes',
    title: 'Condições autoimunes',
    summary:
      'Cada condição autoimune tem particularidades, e cada pessoa responde de um jeito. O plano precisa respeitar isso.',
    role: 'O acompanhamento observa sintomas, rotina e tolerâncias individuais para construir uma alimentação adequada ao seu quadro.',
  },
  {
    id: 'integrativa',
    title: 'Nutrição integrativa',
    summary:
      'Uma leitura mais ampla da saúde, que considera sono, estresse, digestão e estilo de vida junto da alimentação.',
    role: 'Esse olhar complementa a conduta nutricional clínica. Felipe está cursando pós-graduação em Biomedicina e Nutrição Integrativa.',
  },
]

export const steps = [
  {
    title: 'Primeira consulta e avaliação',
    text: 'Conversa sobre a sua história, rotina, objetivos, hábitos alimentares e tudo o que for relevante para o acompanhamento.',
  },
  {
    title: 'Estratégia individualizada',
    text: 'Elaboração de uma estratégia alimentar que considera suas necessidades, preferências, objetivos e condições de saúde.',
  },
  {
    title: 'Acompanhamento contínuo',
    text: 'Orientação e suporte durante o processo, conforme a modalidade e as condições do atendimento escolhido.',
  },
  {
    title: 'Reavaliação e evolução',
    text: 'Análise da sua resposta à estratégia e ajustes sempre que forem necessários.',
  },
]

/**
 * Depoimentos: avaliações públicas de pacientes no perfil do Google de Felipe (transcritas como foram escritas).
 * Nome exibido abreviado. `example: true` mostra o selo "Exemplo" (não usado).
 */
const google = 'Avaliação no Google'
export const testimonials: { name: string; context?: string; text: string; photo?: string; example?: boolean }[] = [
  {
    name: 'Maju R.',
    context: google,
    text: 'Excelente profissional! Muito atencioso o Dr. Felipe, explica tudo com clareza e montou o plano alimentar de forma personalizada, respeitando a minha rotina e as minhas necessidades. Me senti muito bem acolhida e motivada a seguir as orientações. Já estou vendo resultados e com certeza recomendo!',
  },
  {
    name: 'Márcio C.',
    context: google,
    text: 'Excelente nutricionista! Felipe é atencioso, atualizado e muito profissional. O plano alimentar é personalizado, prático e fácil de seguir. O acompanhamento é próximo e faz toda a diferença nos resultados. Recomendo fortemente para quem busca saúde, performance e qualidade de vida.',
  },
  {
    name: 'Júlia C.',
    context: google,
    text: 'Muito bom! Atencioso, prestativo e ambiente acolhedor. Recomendo muito!! Além de uma abordagem exclusiva com materiais exclusivos… nunca tinha visto um acompanhamento tão top.',
  },
  {
    name: 'Paciente do Google',
    context: google,
    text: 'Realmente o acompanhamento do Dr. Felipe foi um divisor de águas, com uma dieta prática que consegui ter constância, e sem restrições consegui meu objetivo! Estou muito feliz!!! Obrigada Dr!!!',
  },
  {
    name: 'Maria Eduarda A.',
    context: google,
    text: 'Nutricionista excelente, é totalmente dedicado ao paciente, dando toda atenção necessária. Além de sempre estar bem atualizado.',
  },
  {
    name: 'Ana Luisa F.',
    context: google,
    text: 'Muito bom nutricionista, recomendo demais; trabalho impecável!!!',
  },
  {
    name: 'Equipe Velloso',
    context: google,
    text: 'Muito profissional e conhecimento vasto sobre nutrição, melhor profissional que já trabalhei.',
  },
  {
    name: 'Rafael',
    context: google,
    text: 'Ótimo nutricionista, recomendo por conta de sua versatilidade, compreensão e ótimo preço.',
  },
  {
    name: 'Manuh D.',
    context: google,
    text: 'Ótimo profissional, recomendo!',
  },
]

/**
 * Recursos do atendimento informados pelo profissional.
 * O que entra em cada consulta ou plano ainda precisa ser confirmado.
 */
export const services = [
  {
    id: 'bioimpedancia',
    title: 'Bioimpedância',
    text: 'Análise da sua composição corporal, para acompanhar mais do que o número da balança.',
  },
  {
    id: 'exames',
    title: 'Análise de exames bioquímicos',
    text: 'Leitura dos seus exames laboratoriais como parte da avaliação e da estratégia nutricional.',
  },
  {
    id: 'educacao',
    title: 'Educação alimentar',
    text: 'Entender o porquê das escolhas para ganhar autonomia na rotina, dentro e fora de casa.',
  },
]

/**
 * Planos. Valores não são exibidos no site: o paciente consulta pelo WhatsApp.
 * `includes` e `modality` estão PENDENTES: preencha com o que cada opção realmente inclui.
 */
export const plans = [
  { id: 'avulsa', name: 'Consulta avulsa', duration: 'Consulta única', months: null as number | null, includes: [] as string[], modality: PENDENTE as string | null },
  { id: 'trimestral', name: 'Plano trimestral de acompanhamento', duration: '3 meses', months: 3 as number | null, includes: [] as string[], modality: PENDENTE as string | null },
  { id: 'semestral', name: 'Plano semestral', duration: '6 meses', months: 6 as number | null, includes: [] as string[], modality: PENDENTE as string | null },
]

/** PENDENTE: listar as formas de pagamento aceitas (ex.: Pix, cartão de crédito...). */
export const paymentMethods: string[] = []

/**
 * Aplicativo WebDiet: plataforma (de terceiros) em que Felipe entrega o planejamento alimentar.
 * Recursos listados conforme informado pelo cliente.
 */
export const webdiet = {
  /** Print real da interface do app (coloque em /public/images). Vazio = mockup ilustrativo. */
  screen: '',
  features: [
    { id: 'semana', title: 'Plano por dia da semana', text: 'O planejamento alimentar organizado dia a dia.' },
    { id: 'refeicoes', title: 'Refeições ao longo do dia', text: 'Cada refeição distribuída na sua rotina.' },
    { id: 'horarios', title: 'Horário de cada refeição', text: 'Saiba o que comer e quando, sem precisar lembrar de cabeça.' },
    { id: 'cardapio', title: 'Consulta prática do cardápio', text: 'Abra o celular e confira o cardápio em segundos, onde estiver.' },
    { id: 'agua', title: 'Lembretes de hidratação', text: 'Avisos para manter a ingestão de água em dia.' },
  ],
}

export const nav = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#abordagem', label: 'Abordagem' },
  { href: '#aplicativo', label: 'Aplicativo' },
  { href: '#atendimento', label: 'Atendimento' },
  { href: '#duvidas', label: 'Dúvidas' },
]

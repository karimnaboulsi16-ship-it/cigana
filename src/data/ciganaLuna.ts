export interface QuickFaqItem {
  question: string;
  answer: string;
}

export interface TopicGroup {
  title: string;
  questions: string[];
}

export interface StepItem {
  emoji: string;
  title: string;
  description: string;
}

export interface PackageItem {
  id: string;
  title: string;
  price: string;
  badge?: string;
  description?: string;
  buttonLabel: string;
  href: string;
  featured?: boolean;
}

export interface DifferentialItem {
  title: string;
  description: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const PLACEHOLDERS = {
  photoLuna: '[FOTO_LUNA]',
  whatsappLink: '[LINK_WHATSAPP]',
  checkout3: '[LINK_CHECKOUT_3]',
  checkout5: '[LINK_CHECKOUT_5]',
  checkout20: '[LINK_CHECKOUT_20]',
  prints: [
    '[PRINT_1]',
    '[PRINT_2]',
    '[PRINT_3]',
    '[PRINT_4]',
    '[PRINT_5]',
    '[PRINT_6]',
  ],
} as const;

export const TESTIMONIAL_PRINTS: { src: string; alt: string }[] = [
  {
    src: '/assets/aistudio/9384e579-0dc7-41f5-b24f-e7dfc947d868_7a95119f.png',
    alt: 'Depoimento de cliente 1',
  },
  {
    src: '/assets/aistudio/15794600-4abb-4cbe-914c-ecdd6c18d0b2_5aa68aa2.png',
    alt: 'Depoimento de cliente 2',
  },
  {
    src: '/assets/aistudio/ea9252af-91e9-4291-895d-9c8fcf550b1f_03ec37b3.png',
    alt: 'Depoimento de cliente 3',
  },
];

export const PACKAGES_SECTION_ID = 'pacotes';

export const QUICK_QA: QuickFaqItem[] = [
  {
    question: 'É sigiloso?',
    answer: 'Totalmente. A consulta é só entre você e a Luna, no seu WhatsApp.',
  },
  {
    question: 'Recebo quando?',
    answer: 'Em até 1 hora.',
  },
  {
    question: 'Preciso ir a algum lugar?',
    answer: 'Não. É 100% online, de onde você estiver.',
  },
];

export const TOPIC_GROUPS: TopicGroup[] = [
  {
    title: '❤️ Amor e relacionamento',
    questions: [
      'O que ele sentiu depois do nosso encontro?',
      'Ele vai me procurar de novo?',
      'A gente vai voltar a ficar juntos?',
      'Isso vai dar em compromisso?',
    ],
  },
  {
    title: '👀 Ex, traição e segredos',
    questions: [
      'Ele tá com a ex? Tá me traindo?',
      'O que ele esconde de mim?',
      'Ele gosta de mim de verdade ou tá me enrolando?',
    ],
  },
  {
    title: '💰 Dinheiro, trabalho e 2027',
    questions: [
      'Vou conseguir um emprego melhor em 2027?',
      'O dinheiro vai destravar pra mim?',
      'Devo aceitar essa proposta ou esperar?',
    ],
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    emoji: '1️⃣',
    title: 'Adquira seu pacote',
    description: 'Escolha e adquira seu pacote aqui embaixo.',
  },
  {
    emoji: '2️⃣',
    title: 'Faça suas perguntas',
    description:
      'Você é chamada no WhatsApp e pergunta tudo o que quiser, do seu jeito.',
  },
  {
    emoji: '3️⃣',
    title: 'Receba as respostas',
    description:
      'Em até 1 hora, suas respostas chegam em texto no seu WhatsApp, com sigilo total.',
  },
];

export const INCLUDED_ITEMS: string[] = [
  'Respostas personalizadas pro seu caso (nada de texto pronto)',
  'Entrega em texto no seu WhatsApp',
  'Resposta em até 1 hora',
  'Sigilo absoluto — ninguém fica sabendo',
  'Pergunte sobre qualquer tema: amor, dinheiro, trabalho, família, futuro',
  'Atendimento todos os dias',
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'pacote-3',
    title: '4 PERGUNTAS',
    price: 'R$ 19,90',
    buttonLabel: 'QUERO MINHAS RESPOSTAS AGORA',
    href: 'https://pay.wiapy.com/UOtag9G2MiZ',
    featured: false,
  },
  {
    id: 'pacote-20',
    title: '20 PERGUNTAS',
    price: 'R$ 49',
    badge: '⭐ MAIS ESCOLHIDO',
    description:
      'Pra olhar tudo: o amor, essa pessoa, o dinheiro e o seu 2027 inteiro. Sai por menos de R$ 2,50 por pergunta.',
    buttonLabel: 'QUERO MINHAS RESPOSTAS AGORA',
    href: 'https://pay.wiapy.com/yqWM-hgeMkP',
    featured: true,
  },
  {
    id: 'pacote-5',
    title: '10 PERGUNTAS',
    price: 'R$ 25',
    buttonLabel: 'QUERO MINHAS RESPOSTAS AGORA',
    href: 'https://pay.wiapy.com/vnIzuLFYvYC',
    featured: false,
  },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    title: 'SIGILO TOTAL',
    description:
      'Sua consulta fica só entre você e a Luna. Nada é postado, nada é compartilhado.',
  },
  {
    title: 'RESPOSTA EM ATÉ 1 HORA',
    description: 'Nada de esperar dias. Perguntou, recebeu.',
  },
  {
    title: 'LEITURA DE VERDADE',
    description:
      'Cada resposta é aberta nas cartas pro seu caso, com o seu nome e a sua situação. Não é robô nem texto copiado.',
  },
  {
    title: '100% ONLINE',
    description: 'Do seu celular, de qualquer lugar do Brasil, a qualquer hora.',
  },
  {
    title: 'PAGAMENTO SEGURO',
    description: 'Você paga em checkout oficial, com Pix ou cartão.',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'Posso perguntar sobre qualquer assunto?',
    answer:
      'Pode. Amor, traição, ex, dinheiro, trabalho, família, futuro... você pergunta com as suas palavras e a Luna abre as cartas pro seu caso.',
  },
  {
    question: 'É sigiloso mesmo?',
    answer:
      'Totalmente. A consulta é só entre você e a Cigana Luna, no seu WhatsApp. Nada é postado nem compartilhado.',
  },
  {
    question: 'Como recebo minhas respostas?',
    answer:
      'Você é chamada no WhatsApp e recebe as respostas em texto, em até 1 hora.',
  },
  {
    question: 'Como eu pago?',
    answer: 'Pix ou cartão de crédito, em checkout seguro.',
  },
  {
    question: 'Preciso mandar foto ou ir a algum lugar?',
    answer:
      'Não. A leitura é 100% online, pelo Baralho Cigano. Você só precisa fazer as suas perguntas.',
  },
  {
    question: 'As cartas garantem o futuro?',
    answer:
      'As cartas mostram tendências e caminhos — quem decide é você. Conteúdo de entretenimento e orientação espiritual.',
  },
];

export function toggleFaqIndex(current: number | null, clicked: number): number | null {
  return current === clicked ? null : clicked;
}

export function scrollToPackages(): boolean {
  if (typeof document === 'undefined') return false;
  const section = document.getElementById(PACKAGES_SECTION_ID);
  if (!section) return false;
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return true;
}

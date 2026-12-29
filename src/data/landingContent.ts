import type { LandingContent, Price } from '@/types/landing'

const buyUrl = 'https://pay.kiwify.com.br/FMfCT7O'
const assetBase = import.meta.env.BASE_URL

const rotinaPrice: Price = {
  label: 'Investimento:',
  full: 'R$ 27,00',
  note: 'Acesso à Rotina Sagrada',
}

export const landingContent: LandingContent = {
  header: {
    brand: 'Instituto Parakletos',
  },
  hero: {
    badge: '01',
    eyebrow: 'Instituto Parakletos',
    title: 'Sobreviver não é',
    highlight: 'Viver!',
    product: 'Rotina Sagrada da Mulher Intencional',
    subtitle:
      'Você cuida de tantas coisas e de tantas pessoas... Mas quando foi a última vez que cuidou de você?',
    ctaLabel: 'Quero a Rotina Sagrada',
    buyUrl: buyUrl,
    price: rotinaPrice,
    image: {
      src: `${assetBase}images/rotina-sagrada.jpg`,
      alt: 'Rotina Sagrada da Mulher Intencional, com coroa dourada e Bíblia aberta',
    },
  },
  pain: {
    badge: '02',
    title: 'Chega de sobreviver.',
    paragraphs: [
      'Você cuida de tantas coisas e de tantas pessoas. A casa, o trabalho, a família e as responsabilidades ocupam o dia inteiro.',
      'No meio de tudo isso, o cuidado consigo mesma fica para depois — até parecer que viver virou apenas dar conta.',
    ],
    quote: 'Mas quando foi a última vez que cuidou de você?',
  },
  origin: {
    badge: '03',
    eyebrow: 'Tudo começou em',
    title: '2022.',
    paragraphs: [
      'Uma nova maneira de olhar para a vida, organizar prioridades e viver com intencionalidade.',
    ],
    table: {
      headers: ['Ordem', 'Prioridade', 'Significado'],
      rows: [
        ['1', 'Deus', 'O centro e a direção'],
        ['2', 'Eu', 'Cuidado, identidade e propósito'],
        ['3', 'Mundo exterior', 'Família, trabalho, relações e responsabilidades'],
      ],
    },
    quote: 'Quando a ordem muda, a maneira de viver também muda.',
  },
  transformation: {
    badge: '04',
    title: 'Aquilo que começou como uma transformação na minha vida...',
    highlight: 'Agora está disponível para outras mulheres.',
    paragraphs: [
      'A Rotina Sagrada nasceu para ajudar você a viver com mais consciência, intenção e propósito.',
      'Uma nova maneira de cuidar da sua vida, começando pela ordem das suas prioridades.',
    ],
    cardsTitle: 'O que a Rotina Sagrada cultiva',
    cards: [
      {
        id: 'consciencia',
        title: 'Consciência',
        description: 'Olhar para a vida com clareza, reconhecendo o que realmente importa.',
      },
      {
        id: 'intencao',
        title: 'Intenção',
        description: 'Organizar o dia a dia a partir de escolhas, e não apenas de urgências.',
      },
      {
        id: 'proposito',
        title: 'Propósito',
        description: 'Cuidar de si também é parte da sua missão, com Deus no centro.',
      },
    ],
    image: {
      src: `${assetBase}images/transformacao.jpg`,
      alt: 'Arte da Rotina Sagrada sobre a transformação disponível para outras mulheres',
    },
  },
  offer: {
    badge: '05',
    title: 'Chega de sobreviver.',
    highlight: 'É hora de viver.',
    paragraphs: [
      'Cuidar de si também é parte da sua missão.',
    ],
    ctaLabel: 'Quero começar a viver',
    buyUrl: buyUrl,
    price: rotinaPrice,
    image: {
      src: `${assetBase}images/oferta.jpg`,
      alt: 'Oferta da Rotina Sagrada por R$ 27,00',
    },
  },
  footer: {
    brand: 'Instituto Parakletos',
    note: 'Rotina Sagrada da Mulher Intencional · Cuidar de si também é parte da sua missão',
  },
}

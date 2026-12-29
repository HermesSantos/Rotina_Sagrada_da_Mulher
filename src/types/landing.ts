export interface Price {
  label: string
  full: string
  note: string
}

export interface ImageAsset {
  src: string
  alt: string
}

export interface CardItem {
  id: string
  title: string
  description: string
}

export interface TableContent {
  headers: string[]
  rows: string[][]
}

export interface HeaderContent {
  brand: string
}

export interface HeroContent {
  badge: string
  eyebrow: string
  title: string
  highlight: string
  product: string
  subtitle: string
  ctaLabel: string
  buyUrl: string
  price: Price
  image: ImageAsset
}

export interface PainContent {
  badge: string
  title: string
  paragraphs: string[]
  quote: string
}

export interface OriginContent {
  badge: string
  eyebrow: string
  title: string
  paragraphs: string[]
  table: TableContent
  quote: string
}

export interface TransformationContent {
  badge: string
  title: string
  highlight: string
  paragraphs: string[]
  cardsTitle: string
  cards: CardItem[]
  image: ImageAsset
}

export interface OfferContent {
  badge: string
  title: string
  highlight: string
  paragraphs: string[]
  ctaLabel: string
  buyUrl: string
  price: Price
  image: ImageAsset
}

export interface FooterContent {
  brand: string
  note: string
}

export interface LandingContent {
  header: HeaderContent
  hero: HeroContent
  pain: PainContent
  origin: OriginContent
  transformation: TransformationContent
  offer: OfferContent
  footer: FooterContent
}

import type { RetailerLink } from '@/data/products'

export type ShoeReviewSection = {
  id: string
  title: string
  paragraphs: string[]
  bullets?: string[]
}

export type ShoeReviewAlternative = {
  brand: string
  name: string
  cushioning: string
  ride: string
  considerFor: string
  search: string
  description?: string
  reviewSlug?: string
  retailers: RetailerLink[]
}

export type SingleShoeReviewContent = {
  title: string
  description: string
  datePublished: string
  updatedAt: string
  disclosure: string
  ctaDisclosure: string
  overview: string
  stats: { value: string; label: string }[]
  quickSpecs: { label: string; value: string }[]
  highlights: { label: string; summary: string; detail: string; href: string }[]
  verdict: string
  pros: string[]
  cons: string[]
  construction: string[]
  quote?: string
  specificationNote: string
  sections: ShoeReviewSection[]
  inDepthIntro?: string
  researchNote: string
  sources: { label: string; url: string }[]
  alternativesIntro: string
  alternativesCaption?: string
  alternatives: ShoeReviewAlternative[]
  alternativeRows?: { label: string; values: string[] }[]
  faqs: { question: string; answer: string }[]
  closingTitle: string
  closing: string
}

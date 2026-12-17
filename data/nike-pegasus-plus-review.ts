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
  quote: string
  specificationNote: string
  sections: ShoeReviewSection[]
  researchNote: string
  sources: { label: string; url: string }[]
  alternativesIntro: string
  alternatives: ShoeReviewAlternative[]
  faqs: { question: string; answer: string }[]
  closingTitle: string
  closing: string
}

export const nikePegasusPlusReviewContent: SingleShoeReviewContent = {
  title: 'Nike Pegasus Plus Review: A Lightweight Trainer with ZoomX Performance',
  description: 'Nike’s lightweight daily trainer brings full-length ZoomX foam and a breathable Flyknit upper to everyday road runs. Here’s how its fit, ride, and premium positioning stack up.',
  datePublished: '2026-12-15',
  updatedAt: '2026-12-15',
  disclosure: 'Affiliate disclosure: SoleMart may earn a commission from qualifying purchases at no extra cost to you. Current Amazon buttons use plain, non-affiliate links.',
  ctaDisclosure: 'Prices and availability may change. Check the seller, size, color, and return policy before ordering.',
  overview: 'A light, energetic road trainer that pairs full-length ZoomX foam with a breathable Flyknit upper for runners who want one shoe for steady miles and sharper efforts.',
  stats: [
    { value: '≈245 g', label: 'Weight / US 10' },
    { value: '10 mm', label: 'Heel drop' },
    { value: 'No', label: 'Carbon plate' },
  ],
  quickSpecs: [
    { label: 'Category', value: 'Road running' },
    { label: 'Midsole', value: 'ZoomX (full-length)' },
    { label: 'Upper', value: 'Flyknit' },
    { label: 'Support', value: 'Neutral' },
  ],
  highlights: [
    { label: 'Fit', summary: 'Close & secure', detail: 'Snug midfoot; tapered toe box.', href: '#fit-and-sizing' },
    { label: 'Cushioning', summary: 'Light & responsive', detail: 'Full-length ZoomX, not maximum cushioning.', href: '#comfort-and-cushioning' },
    { label: 'Ride', summary: 'Daily to uptempo', detail: 'Flexible, neutral road-running platform.', href: '#daily-performance' },
  ],
  verdict: 'The Nike Pegasus Plus is a compelling lightweight trainer for neutral runners who want everyday mileage to feel a little more energetic. Its full-length ZoomX midsole and breathable Flyknit upper make it faster-feeling than the standard Pegasus, but the close fit, neutral platform, and premium positioning mean it will not suit every runner.',
  pros: [
    'Lightweight and responsive ZoomX foam',
    'Breathable and secure Flyknit upper',
    'Versatile for daily training and faster runs',
    'Comfortable for longer distances',
  ],
  cons: [
    'Fit can feel snug, especially in the midfoot',
    'Not a stability shoe',
    'Premium price compared to the standard Pegasus',
  ],
  construction: [
    'The Pegasus Plus sits on the faster side of Nike’s everyday running range. It combines a full-length ZoomX foam midsole with a stretchy, perforated Flyknit upper, creating a shoe that feels light on the foot without relying on a carbon plate. An internal midfoot band helps with containment, while reflective details add a practical touch for low-light road runs.',
    'Underfoot, high-abrasion rubber covers key contact areas for traction and durability. A 10 mm heel-to-toe drop and approximately 245 g weight in a men’s US 10 keep its orientation familiar and approachable. The result is a neutral road trainer designed to move comfortably between daily mileage and quicker sessions, rather than a dedicated racer or a maximum-cushion long-run shoe.',
  ],
  quote: 'A daily trainer for runners who want less weight and more life underfoot.',
  specificationNote: 'Manufacturer specifications; weight varies by size. Product details checked against Nike’s published information.',
  sections: [
    {
      id: 'fit-and-sizing',
      title: 'Fit and sizing',
      paragraphs: [
        'The Pegasus Plus has a close, performance-oriented fit rather than the relaxed feel of a traditional daily trainer. Its stretchy Flyknit upper adapts to the foot, while an internal midfoot band and the lacing system create a secure hold through the centre of the shoe.',
        'Many runners can begin with their usual running-shoe size, but fit reports are not universal. The tapered toe box and snug midfoot may feel restrictive on wider feet. If you are between sizes or prefer extra room, trying a half size up is sensible—ideally with a retailer that offers straightforward returns.',
      ],
    },
    {
      id: 'comfort-and-cushioning',
      title: 'Comfort and cushioning',
      paragraphs: [
        'Full-length ZoomX foam gives the Pegasus Plus a lighter, livelier foundation than the standard Pegasus. The cushioning compresses easily without turning the shoe into a towering, disconnected platform. Perforations in the Flyknit upper support airflow, and the streamlined collar keeps the overall package feeling minimal.',
        'This is not maximum cushioning. Runners who enjoy some ground contact will appreciate the balance; those expecting the deep, plush protection of a high-stack long-run shoe may find the forefoot less forgiving as distance increases. Comfort here is about low weight and easy transitions rather than a pillowy ride.',
      ],
    },
    {
      id: 'daily-performance',
      title: 'Performance on daily runs',
      paragraphs: [
        'The shoe settles into steady road miles easily, then feels appropriately eager when the pace rises. Its low weight and responsive foam make it more engaging than a conventional workhorse trainer for progression runs, short tempo segments, and everyday sessions that finish faster than they start.',
        'High-abrasion rubber at the heel and forefoot provides road traction while leaving the midfoot flexible. The trade-off is a neutral, comparatively agile platform: runners who want a broad, planted base or structured support should look elsewhere. On dry pavement and routine urban routes, its straightforward character is the appeal.',
      ],
    },
    {
      id: 'who-should-buy',
      title: 'Who should buy it',
      paragraphs: [
        'The Pegasus Plus is best suited to neutral runners who want a lightweight daily shoe with enough energy for occasional faster work. It makes particular sense if you find traditional trainers too heavy, prefer a flexible ride, and do not need a carbon plate to make a shoe feel quick.',
      ],
      bullets: [
        'Daily runners who mix steady miles with uptempo finishes',
        'Neutral runners who enjoy responsive foam and some ground feel',
        'Pegasus Turbo fans looking for a modern, lightweight alternative',
      ],
    },
    {
      id: 'who-should-avoid',
      title: 'Who should avoid it',
      paragraphs: [
        'Runners seeking maximum long-run cushioning, inherent stability, or a roomy anatomical toe box should consider other options. The same qualities that make the Pegasus Plus feel nimble also make it less protective and less planted than larger daily trainers.',
      ],
      bullets: [
        'Runners who need stability features or a very broad base',
        'Wide-footed runners who dislike a close midfoot and tapered forefoot',
        'Value-focused shoppers comparing it with the less expensive Pegasus 41',
      ],
    },
  ],
  researchNote: 'This is a research-based editorial review, not a claim of independent wear testing. We compared Nike’s published specifications with multiple specialist reviews, noted where fit and ride impressions differ, and turned that evidence into practical buying guidance.',
  sources: [
    { label: 'Nike product specifications', url: 'https://www.nike.com/ca/t/pegasus-plus-mens-road-running-shoes-va4VfsI7/FQ7262-002' },
    { label: 'Running Shoes Guru review', url: 'https://www.runningshoesguru.com/reviews/road/nike-pegasus-plus-review/' },
    { label: 'Doctors of Running review', url: 'https://www.doctorsofrunning.com/nike-pegasus-plus-review-2024/' },
    { label: 'RunRepeat lab review', url: 'https://runrepeat.com/nike-pegasus-plus' },
  ],
  alternativesIntro: 'Three lightweight daily trainers with different priorities: familiar versatility, a firmer performance feel, or flexible FuelCell cushioning.',
  alternatives: [
    {
      brand: 'Nike',
      name: 'Nike Pegasus 41',
      cushioning: 'ReactX + Air Zoom',
      ride: 'The steadier, more traditional daily trainer with ReactX foam and dual Air Zoom units.',
      considerFor: 'Steady daily mileage',
      search: 'Nike Pegasus 41',
      reviewSlug: 'nike-pegasus-41',
      retailers: [{ label: 'Check Amazon', url: 'https://www.amazon.com/s?k=Nike+Pegasus+41' }],
    },
    {
      brand: 'Hoka',
      name: 'Hoka Mach 6',
      cushioning: 'Firmer performance feel',
      ride: 'A light, firmer-feeling option for runners who prioritize quick daily miles and workouts.',
      considerFor: 'Quick miles & workouts',
      search: 'Hoka Mach 6',
      reviewSlug: 'hoka-mach-6',
      retailers: [{ label: 'Check Amazon', url: 'https://www.amazon.com/s?k=Hoka+Mach+6' }],
    },
    {
      brand: 'New Balance',
      name: 'New Balance Rebel v4',
      cushioning: 'FuelCell',
      ride: 'A flexible, fun alternative with lively FuelCell cushioning and a less structured feel.',
      considerFor: 'A lively, flexible ride',
      search: 'New Balance Rebel v4',
      reviewSlug: 'new-balance-fuelcell-rebel-v4',
      retailers: [{ label: 'Check Amazon', url: 'https://www.amazon.com/s?k=New+Balance+Rebel+v4' }],
    },
  ],
  faqs: [
    {
      question: 'Is the Nike Pegasus Plus true to size?',
      answer: 'Many runners can start with their usual size, but the fit is on the snug side and the toe box tapers. If you have wide feet, sit between sizes, or prefer more midfoot room, try a half size up. Because fit reports vary, buying with an easy return option is the safest approach.',
    },
    {
      question: 'Is the Nike Pegasus Plus good for everyday running?',
      answer: 'Yes. It is designed as a road-running daily trainer and works especially well for runners who want one lightweight shoe for steady mileage and occasional faster running. It is less suited to runners who need stability or maximum cushioning for every run.',
    },
    {
      question: 'Is the Nike Pegasus Plus worth the price?',
      answer: 'It can be worth the premium if full-length ZoomX, low weight, and a more energetic ride matter to you. The standard Pegasus 41 is the better value for straightforward daily mileage, while discounted pricing makes the Plus an easier recommendation.',
    },
  ],
  closingTitle: 'A lighter way to handle the daily miles.',
  closing: 'If a responsive, neutral trainer fits your running, the Pegasus Plus deserves a place on your shortlist. Compare current prices and available sizes before you buy.',
} as const

export const singleShoeReviewContentBySlug: Partial<Record<string, SingleShoeReviewContent>> = {
  'nike-pegasus-plus': nikePegasusPlusReviewContent,
} as const

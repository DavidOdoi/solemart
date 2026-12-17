import { airJordan6Product } from './air-jordan-6-review.ts'

export type Product = {
  cmsManaged?: boolean
  reviewUrl?: string
  avoidIf?: string
  id?: string
  badge?: string
  seoTitle?: string
  metaDescription?: string
  author?: string
  reviewedBy?: string
  updatedAt?: string
  disclosure?: string
  name: string
  slug: string
  bestFor: string
  image: string
  imageAlt: string
  description: string
  pros: string[]
  cons: string[]
  specs: { label: string; value: string }[]
  review: string[]
  reviewHtml?: string
  shortReason?: string
  priceLabel?: string
  affiliateUrl?: string
  asin?: string
  brand?: string
  brandSlug?: string
  category?: string
  categorySlug?: string
  model?: string
  weight?: { value: number; unitCode: string }
  retailers?: RetailerLink[]
  gallery?: ProductGalleryImage[]
  galleryCaption?: string
  verificationStatus?: string
}

export type RetailerLink = {
  label: string
  url: string
  sponsored?: boolean
}

export type ProductGalleryImage = {
  src: string
  alt: string
  label: string
}

const imageBase = 'https://images.unsplash.com/'

export const products: Product[] = [
  {
    name: 'Fresh Foam 1080v13',
    slug: 'new-balance-fresh-foam-1080v13',
    id: 'new-balance-fresh-foam-1080v13',
    badge: 'Best for Cushioning',
    shortReason: 'A cushioned neutral-shoe profile to compare for everyday walks and time on your feet. Check the exact model’s fit guidance and available widths, then use a try-on to assess toe room, heel security and your preferred cushioning feel.',
    priceLabel: 'Check latest price',
    bestFor: 'A cushioned everyday option to compare',
    image: `${imageBase}photo-1552674605-db6ffd4facb5?w=900&q=85`,
    imageAlt: 'Running shoe shown in a product-style photograph',
    description: 'A sample product profile for the Fresh Foam 1080v13. Confirm current model details and availability with the retailer.',
    pros: ['Neutral running-shoe category', 'A cushioned profile to compare', 'One option to assess for your routine'],
    cons: ['Fit varies by wearer', 'Current model availability may vary', 'Confirm exact specifications with the retailer'],
    specs: [{ label: 'Category', value: 'Neutral running shoe' }, { label: 'Fit', value: 'Check current brand sizing' }, { label: 'Availability', value: 'Varies by retailer' }],
    review: ['Consider how the cushioning and fit feel for your intended use.', 'Compare sizing options and the current product details before ordering.'],
  },
  {
    name: 'Cloud 5 Everyday',
    slug: 'on-cloud-5',
    id: 'on-cloud-5',
    badge: 'Best Everyday Sneaker',
    shortReason: 'An everyday sneaker profile to compare for casual wear, errands and travel. Look beyond the styling and review the current material, sizing and care information. Consider how the fit works with your usual socks before deciding whether to keep a pair.',
    priceLabel: 'Check latest price',
    bestFor: 'A lightweight everyday sneaker to compare',
    image: `${imageBase}photo-1525966222134-fcfa99b8ae77?w=900&q=85`,
    imageAlt: 'Light-colored everyday sneaker',
    description: 'A sample product profile for the Cloud 5. Confirm the current model, sizing, and product details with the retailer.',
    pros: ['Everyday sneaker category', 'A style to compare for casual wear', 'Check current color and size availability'],
    cons: ['Fit varies by wearer', 'Current model availability may vary', 'Confirm exact specifications with the retailer'],
    specs: [{ label: 'Category', value: 'Everyday sneaker' }, { label: 'Fit', value: 'Check current brand sizing' }, { label: 'Availability', value: 'Varies by retailer' }],
    review: ['Try the shoe on and consider whether the shape suits your foot.', 'Check the retailer listing for the latest specifications and care instructions.'],
  },
  {
    name: 'Ghost 15 Neutral',
    slug: 'brooks-ghost-15',
    id: 'brooks-ghost-15',
    badge: 'Best for Walking',
    shortReason: 'A neutral running-shoe profile to compare for everyday walks and daily routines. Check the size and width guidance for the exact model, then assess toe room, heel security and comfort with your usual socks during a try-on.',
    priceLabel: 'Check latest price',
    bestFor: 'A neutral running shoe to compare',
    image: `${imageBase}photo-1542291026-7eec264c27ff?w=900&q=85`,
    imageAlt: 'Running shoe on a simple background',
    description: 'A sample product profile for the Ghost 15. Confirm current model details and availability with the retailer.',
    pros: ['Neutral running-shoe category', 'A running profile to compare', 'Check current size availability'],
    cons: ['Fit varies by wearer', 'Current model availability may vary', 'Confirm exact specifications with the retailer'],
    specs: [{ label: 'Category', value: 'Neutral running shoe' }, { label: 'Fit', value: 'Check current brand sizing' }, { label: 'Availability', value: 'Varies by retailer' }],
    review: ['Fit and running preferences are personal; use a try-on to compare comfort.', 'Check the product listing to confirm model year, features, and current price.'],
  },
  {
    name: 'Bradley Canvas',
    slug: 'bradley-canvas',
    id: 'bradley-canvas',
    badge: 'Casual Pick',
    shortReason: 'A casual canvas-sneaker profile to compare for everyday outfits and lighter routines. Check the current material and care instructions, available sizing and return conditions. Use a try-on to decide whether the shape and fastening suit your foot.',
    priceLabel: 'Check latest price',
    bestFor: 'A casual canvas sneaker to compare',
    image: `${imageBase}photo-1495555961986-6d4c1ecb7be3?w=900&q=85`,
    imageAlt: 'Casual canvas sneakers',
    description: 'A sample product profile for the Bradley Canvas. Confirm current model details and availability with the retailer.',
    pros: ['Casual sneaker category', 'Compare materials and care needs', 'Check current size availability'],
    cons: ['Fit varies by wearer', 'Current model availability may vary', 'Confirm exact specifications with the retailer'],
    specs: [{ label: 'Category', value: 'Casual sneaker' }, { label: 'Material', value: 'Check current product listing' }, { label: 'Availability', value: 'Varies by retailer' }],
    review: ['Consider where and how often you plan to wear a canvas sneaker.', 'Review sizing, material, and care details on the current retailer listing.'],
  },
  {
    name: 'Nike Pegasus Plus',
    slug: 'nike-pegasus-plus',
    badge: 'Research-based review',
    seoTitle: 'Nike Pegasus Plus Review: ZoomX Performance',
    metaDescription: 'Read SoleMart’s research-based Nike Pegasus Plus review: ZoomX cushioning, Flyknit fit, specifications, pros and cons, alternatives, and sizing advice.',
    author: 'SoleMart Editorial Team',
    reviewedBy: 'SoleMart Editorial Team',
    updatedAt: '2026-12-15',
    disclosure: 'SoleMart may earn a commission from qualifying purchases at no extra cost to you. Current Amazon buttons use plain, non-affiliate links.',
    bestFor: 'Neutral runners who want a lightweight daily trainer with a livelier feel',
    image: '/articles/replace-running-shoes.png',
    imageAlt: 'Illustrative running shoe on a simple background; not a product-specific image',
    description: 'Nike’s lightweight daily trainer brings full-length ZoomX foam and a breathable Flyknit upper to everyday road runs. Here’s how its fit, ride, and premium positioning stack up.',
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
    specs: [
      { label: 'Brand', value: 'Nike' },
      { label: 'Model', value: 'Pegasus Plus' },
      { label: 'Category', value: 'Road running' },
      { label: 'Midsole', value: 'ZoomX (full-length)' },
      { label: 'Upper', value: 'Flyknit' },
      { label: 'Support', value: 'Neutral' },
      { label: 'Carbon plate', value: 'No' },
      { label: 'Heel drop', value: '10 mm' },
      { label: 'Weight', value: 'Approx. 245 g (men’s US 10)' },
    ],
    review: [
      'The Pegasus Plus combines a full-length ZoomX foam midsole with a stretchy Flyknit upper for a lightweight, neutral road-running feel.',
      'Fit can feel close through the midfoot and toe box. Check Nike’s current sizing guidance and use a retailer with a suitable return policy if you are unsure.',
      'This is a research-based editorial review, not a claim of independent wear testing.',
    ],
    affiliateUrl: 'https://www.amazon.com/s?k=Nike+Pegasus+Plus',
    brand: 'Nike',
    brandSlug: 'nike',
    category: 'Road running shoes',
    categorySlug: 'running-shoes',
    model: 'Pegasus Plus',
    weight: { value: 245, unitCode: 'GRM' },
    retailers: [
      { label: 'Check Price on Amazon', url: 'https://www.amazon.com/s?k=Nike+Pegasus+Plus' },
      { label: 'Check Price at Nike', url: 'https://www.nike.com/ca/t/pegasus-plus-mens-road-running-shoes-va4VfsI7/FQ7262-002' },
    ],
    gallery: [
      {
        src: '/articles/replace-running-shoes.png',
        alt: 'Illustrative navy running shoe shown in side profile beside its outsole',
        label: 'Illustrative side profile',
      },
    ],
    galleryCaption: 'Illustrative image, not a product-specific photograph. Check the brand’s listing for current product photos and colorways.',
    verificationStatus: 'Research-based review; not independently wear-tested',
  },
  airJordan6Product,
]

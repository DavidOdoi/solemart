export const soleMartAuthor = {
  name: 'David Odoi',
  title: 'Footwear Writer & Product Researcher at TheSoleMart',
  profileUrl: 'https://thesolemart.com/author/david-odoi/',
  instagramUrl: 'https://www.instagram.com/davi.dtels/',
  imageUrl: process.env.NEXT_PUBLIC_SOLEMART_AUTHOR_IMAGE_URL || '/authors/david-odoi.jpg',
  bio: 'DAVID ODOI is a footwear writer and product researcher at TheSoleMart. He researches and compares running, walking, work, hiking, sports and everyday footwear to help readers understand fit, comfort, materials, traction, durability and practical trade-offs.\n\nHis reviews are based on manufacturer specifications, independent laboratory findings and specialist footwear sources. Each recommendation is evaluated in context, with product limitations and evidence clearly explained.\n\nDavid’s work is designed to help readers make informed footwear decisions. For foot discomfort or specific conditions, he prioritizes relevant features and reliable information without presenting shoes as medical treatments.',
  imageAlt: 'David Odoi, Footwear Writer and Product Researcher at TheSoleMart',
  researchAreas: [
    'Running and walking shoes',
    'Work boots and occupational footwear',
    'Hiking footwear',
    'Sports shoes',
    'Everyday footwear',
  ],
  approach: 'David evaluates manufacturer specifications, independent laboratory findings, specialist footwear reviews and other reliable sources. He distinguishes between the evidence available, product limitations, and the practical trade-offs readers should consider.',
} as const

export const soleMartAuthorSchema = {
  '@type': 'Person',
  name: soleMartAuthor.name,
  jobTitle: soleMartAuthor.title,
  url: soleMartAuthor.profileUrl,
  description: soleMartAuthor.bio,
  ...(soleMartAuthor.imageUrl ? { image: soleMartAuthor.imageUrl } : {}),
}

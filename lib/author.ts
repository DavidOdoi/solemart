export const soleMartAuthor = {
  name: 'David Odoi',
  title: 'Footwear Writer & Product Researcher at TheSoleMart',
  profileUrl: 'https://thesolemart.com/author/david-odoi/',
  instagramUrl: 'https://www.instagram.com/davi.dtels/',
  imageUrl: process.env.NEXT_PUBLIC_SOLEMART_AUTHOR_IMAGE_URL || '/authors/david-odoi.jpg',
  bio: 'DAVID ODOI – Footwear Writer & Product Researcher at TheSoleMart\n\nDAVID ODOI is a footwear writer and product researcher at TheSoleMart, where he focuses on researching, reviewing and comparing shoes and boots for different activities, occupations and comfort needs.\n\nHis work covers a broad range of footwear, including running and walking shoes, work boots, hiking footwear, sports shoes and everyday footwear. He is particularly interested in how shoe construction, cushioning, stability, fit, materials, traction and durability influence a product\'s suitability for different users and environments.\n\nThrough product research and comparative analysis, David examines manufacturer specifications, independent laboratory findings, specialist footwear reviews and other reliable sources to identify the strengths, limitations and distinguishing features of individual models. His goal is to help readers understand what they\'re buying, which footwear options may suit their needs, and what trade-offs to consider before making a purchase.\n\nFor reviews and buying guides involving foot discomfort or specific foot conditions, he focuses on relevant footwear features and evidence-based information without presenting shoes as medical treatments.',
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

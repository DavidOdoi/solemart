import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock3 } from 'lucide-react'
import type { BlogPost } from '@/data/blog'
import type { Category } from '@/data/categories'
import type { Comparison } from '@/data/comparisons'
import type { Guide } from '@/data/guides'
import type { Product } from '@/data/products'
import { Breadcrumbs, CategoryLinks, ComparisonCard, FAQSection, GuideCard, ProductCard, RelatedGuides, SectionHeading } from '@/components/affiliate-site'
import { comparisons as allComparisons } from '@/data/comparisons'
import { guides as allGuides } from '@/data/guides'
import { products as allProducts } from '@/data/products'
import { ArticleContents } from '@/components/article-contents'
import { getReadingMinutes } from '@/lib/article-details'
import { getEditorialArticle } from '@/lib/editorial-article'
import { EditorialArticleBody } from '@/components/editorial-article-body'
import { ReviewGuideTemplate } from '@/components/review-guide-template'
import { getBestGuideArticle } from '@/lib/best-guide-article'
import { BestGuidePostPage } from '@/components/best-guide-post'
import { SingleShoeReview } from '@/components/single-shoe-review'
import { singleShoeReviewContentBySlug } from '@/data/single-shoe-reviews'
import type { SingleShoeReviewContent } from '@/data/single-shoe-review'

const pageClass = 'mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8'

function fallbackReviewContent(product: Product): SingleShoeReviewContent {
  const updatedAt = product.updatedAt || '2026-10-10'
  const primarySpecs = product.specs.slice(0, 3)
  const quickSpecs = product.specs.slice(3, 7)
  const reviewBody = product.review.filter(Boolean)
  const overview = product.shortReason || product.description
  const alternatives = allProducts
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3)
    .map((item) => ({
      brand: item.brand || 'SoleMart',
      name: item.name,
      cushioning: item.specs.find(({ label }) => /cushion/i.test(label))?.value || 'Check current specifications',
      ride: item.bestFor,
      considerFor: item.bestFor,
      search: item.name,
      reviewSlug: item.slug,
      retailers: item.retailers || (item.affiliateUrl
        ? [{ label: 'Check latest price', url: item.affiliateUrl }]
        : [{ label: 'Check current availability', url: `/reviews/${item.slug}` }]),
    }))
  return {
    title: `${product.name} Review: Fit, Performance & Buying Guide`,
    description: product.description,
    datePublished: updatedAt,
    updatedAt,
    disclosure: product.disclosure || 'SoleMart may earn a commission from qualifying purchases. Product details and availability should be confirmed with the retailer.',
    ctaDisclosure: 'Prices and availability may change. Check the seller, size, color, fit, and return policy before ordering.',
    overview,
    stats: primarySpecs.map(({ label, value }) => ({ value, label })),
    quickSpecs: quickSpecs.length
      ? quickSpecs
      : [
          { label: 'Best for', value: product.bestFor },
          { label: 'Category', value: product.category || 'Footwear' },
          { label: 'Availability', value: 'Check current retailer listing' },
        ],
    highlights: [
      { label: 'Fit', summary: 'Check the fit', detail: 'Compare size, width, and toe room during a try-on.', href: '#fit-and-sizing' },
      { label: 'Comfort', summary: 'Compare comfort', detail: 'Consider cushioning, support, and how the shoe suits your routine.', href: '#comfort-and-cushioning' },
      { label: 'Ride', summary: 'Match your use', detail: 'Choose based on the activities and conditions you expect to use it for.', href: '#performance' },
    ],
    verdict: reviewBody.join(' ') || product.description,
    pros: product.pros,
    cons: product.cons,
    construction: reviewBody.length ? reviewBody : [product.description],
    quote: product.shortReason,
    specificationNote: 'Confirm current model details, sizing, materials, and availability with the retailer.',
    sections: [
      {
        id: 'fit-and-sizing',
        title: 'Fit and sizing',
        paragraphs: [
          'Fit is personal, so compare the shoe’s shape with your foot and usual socks. Confirm whether the brand offers multiple widths and check the retailer’s return policy before ordering.',
          'If you are changing sizes or trying a new model, allow enough room for comfortable toe movement and check that the heel remains secure during a normal walk.',
        ],
      },
      {
        id: 'comfort-and-cushioning',
        title: 'Comfort and cushioning',
        paragraphs: [
          'Assess cushioning in the context of your usual activity rather than by softness alone. Consider pressure at the heel and forefoot, flexibility, and whether the support feels appropriate for your routine.',
          'Comfort can vary with foot shape, socks, and use, so try the shoe under the conditions in which you plan to wear it.',
        ],
      },
      {
        id: 'performance',
        title: 'Performance and everyday use',
        paragraphs: [
          product.shortReason || product.description,
          'Check the current product listing for the exact model’s materials, care instructions, and intended use before making a purchase.',
        ],
      },
      {
        id: 'who-should-buy',
        title: 'Who should consider it',
        paragraphs: [product.bestFor],
        bullets: product.pros,
      },
      {
        id: 'who-should-avoid',
        title: 'Who should keep comparing',
        paragraphs: ['Consider another option if the available fit, support, or current specifications do not match your needs.'],
        bullets: product.cons,
      },
    ],
    inDepthIntro: 'A closer look at fit, comfort, construction, and the details to confirm before buying.',
    researchNote: 'This is an editorial product profile based on the information available for the listed model. Confirm current specifications, fit, and availability with the manufacturer or retailer, and use a try-on when possible.',
    sources: [
      { label: 'Check current product details', url: product.affiliateUrl || `/reviews/${product.slug}` },
    ],
    alternativesIntro: 'Compare similar footwear profiles and confirm the current model details, fit, and availability before choosing.',
    alternatives,
    faqs: [
      {
        question: `Is the ${product.name} true to size?`,
        answer: 'Sizing varies by model and wearer. Check the brand’s current size guidance, compare your usual shoe size, and use a retailer return policy that allows a fit check.',
      },
      {
        question: `What is the ${product.name} best for?`,
        answer: product.bestFor,
      },
      {
        question: 'Should I confirm the current model details?',
        answer: 'Yes. Model features, materials, sizing, availability, and price can change. Confirm the exact model and details with the manufacturer or retailer before ordering.',
      },
    ],
    closingTitle: 'A clearer way to compare before you buy.',
    closing: `Use the ${product.name} profile as a starting point, then confirm fit, current specifications, and availability for the exact model you are considering.`,
  }
}

export function CategoryPage({ category }: { category: Category }) {
  const relatedGuides = category.guideSlugs.map((slug) => allGuides.find((guide) => guide.slug === slug)).filter((guide): guide is Guide => Boolean(guide))
  const editorPicks = category.productSlugs.map((slug) => allProducts.find((product) => product.slug === slug)).filter((product): product is Product => Boolean(product))
  const relatedComparisons = category.comparisonSlugs.map((slug) => allComparisons.find((comparison) => comparison.slug === slug)).filter((comparison): comparison is Comparison => Boolean(comparison))
  return (
    <main id="top" className={pageClass}>
      <Breadcrumbs items={[{ label: category.title }]} />
      <header className="max-w-3xl">
        <p className="text-xs font-bold tracking-[0.18em] text-[#e86d35]">SOLEMART SHOE GUIDES</p>
        <h1 className="mt-4 font-serif text-4xl tracking-tight sm:text-6xl">{category.title}: Guides, Reviews & Comparisons</h1>
        <p className="mt-5 text-lg leading-8 text-[#68675f]">{category.intro}</p>
      </header>
      <section className="mt-16">
        <SectionHeading eyebrow="START YOUR RESEARCH" title="Popular buying guides" />
        <div className="grid gap-5 lg:grid-cols-3">{relatedGuides.map((guide) => <GuideCard key={guide.slug} guide={guide} />)}</div>
      </section>
      <section className="mt-16">
        <SectionHeading eyebrow="EDITOR PICKS" title="Shoes to compare" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{editorPicks.map((product) => <ProductCard key={product.slug} product={product} />)}</div>
      </section>
      <section className="mt-16">
        <SectionHeading eyebrow="MAKE A COMPARISON" title="Compare your options" />
        <div className="grid gap-4 md:grid-cols-2">{relatedComparisons.map((comparison, index) => <ComparisonCard key={comparison.slug} comparison={comparison} index={index} />)}</div>
      </section>
      <section className="mt-16"><h2 className="font-serif text-3xl">Explore shoe categories</h2><CategoryLinks /></section>
      <FAQSection faqs={category.faqs} />
    </main>
  )
}

export function GuidePage({ guide }: { guide: Guide }) {
  const recommended = guide.productSlugs.map((slug) => allProducts.find((product) => product.slug === slug)).filter((product): product is Product => Boolean(product))
  return <ReviewGuideTemplate guide={guide} products={recommended} />
}

export function ReviewPage({ product }: { product: Product }) {
  const singleShoeReview = singleShoeReviewContentBySlug[product.slug]
  if (singleShoeReview) return <SingleShoeReview product={product} review={singleShoeReview} />

  return <SingleShoeReview product={product} review={fallbackReviewContent(product)} />
}

export function ComparisonPage({ comparison }: { comparison: Comparison }) {
  const recommended = comparison.productSlugs.map((slug) => allProducts.find((product) => product.slug === slug)).filter((product): product is Product => Boolean(product))
  return (
    <main id="top" className={pageClass}>
      <Breadcrumbs items={[{ label: 'Comparisons', href: '/' }, { label: comparison.title }]} />
      <article className="mx-auto max-w-5xl">
        <header className="max-w-3xl"><p className="text-xs font-bold tracking-[0.18em] text-[#e86d35]">SHOE COMPARISON</p><h1 className="mt-4 font-serif text-4xl tracking-tight sm:text-6xl">{comparison.title}</h1><p className="mt-5 text-lg leading-8 text-[#68675f]">{comparison.excerpt}</p></header>
        <section className="mt-8 rounded-2xl border border-[#e5e4df] bg-white p-6 sm:p-8"><h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#e86d35]">The short answer</h2><p className="mt-3 text-base leading-7">{comparison.shortAnswer}</p></section>
        <section className="mt-12"><h2 className="font-serif text-3xl">Compare the options</h2><div className="mt-5 overflow-x-auto rounded-xl border border-[#e5e4df] bg-white"><table className="w-full min-w-[540px] text-left text-sm"><thead className="bg-[#f3f2ee]"><tr><th className="p-4">What to compare</th><th className="p-4">{comparison.left.name}</th><th className="p-4">{comparison.right.name}</th></tr></thead><tbody className="divide-y divide-[#e5e4df]"><tr><th scope="row" className="p-4">A good fit ifÃ¢â‚¬Â¦</th><td className="p-4 text-[#68675f]">{comparison.left.chooseIf}</td><td className="p-4 text-[#68675f]">{comparison.right.chooseIf}</td></tr><tr><th scope="row" className="p-4">Consider</th><td className="p-4 text-[#68675f]">{comparison.left.strengths.join('; ')}</td><td className="p-4 text-[#68675f]">{comparison.right.strengths.join('; ')}</td></tr></tbody></table></div></section>
        <section className="mt-12 grid gap-4 md:grid-cols-2"><div className="rounded-2xl bg-[#f3f2ee] p-6"><h2 className="font-serif text-2xl">Choose {comparison.left.name} ifÃ¢â‚¬Â¦</h2><p className="mt-3 text-sm leading-6 text-[#68675f]">{comparison.left.chooseIf}</p></div><div className="rounded-2xl bg-[#f3f2ee] p-6"><h2 className="font-serif text-2xl">Choose {comparison.right.name} ifÃ¢â‚¬Â¦</h2><p className="mt-3 text-sm leading-6 text-[#68675f]">{comparison.right.chooseIf}</p></div></section>
        <section className="mt-12"><SectionHeading eyebrow="PRODUCTS TO COMPARE" title="Related shoe profiles" /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{recommended.map((product) => <ProductCard key={product.slug} product={product} />)}</div></section>
        <RelatedGuides slugs={comparison.relatedGuideSlugs} />
      </article>
    </main>
  )
}

export function BlogPostPage({ post, preview = false }: { post: BlogPost; preview?: boolean }) {
  const bestGuide = getBestGuideArticle(post.contentHtml || '', { title: post.title })
  if (bestGuide) return <BestGuidePostPage post={post} article={bestGuide} preview={preview} />
  const publishedAt = post.publishedAt || (post.date ? new Date(post.date).toISOString() : undefined)
  const url = `https://thesolemart.com/blog/${encodeURIComponent(post.slug)}`
  const contents = getEditorialArticle(post.contentHtml || '', { quickAnswer: true })
  const readingMinutes = getReadingMinutes(post.contentHtml ?? [post.excerpt, ...post.paragraphs].join(' '))
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription || post.excerpt || undefined,
    datePublished: publishedAt,
    dateModified: post.modifiedAt,
    author: post.author ? { '@type': post.authorType || 'Person', name: post.author } : undefined,
    image: post.featuredImage ? new URL(post.featuredImage.src, 'https://thesolemart.com').href : undefined,
    mainEntityOfPage: url,
    publisher: { '@type': 'Organization', name: 'SOLEMART' },
  }
  return (
    <main id="top" className={pageClass}>
      <Breadcrumbs variant="editorial" items={[{ label: 'Blog', href: '/blog' }, { label: post.title }]} />
      <article className="mx-auto max-w-6xl">
        <header>
          <h1 className="font-serif text-4xl tracking-tight sm:text-6xl">{post.title}</h1>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border border-[#e9e3d9] bg-[#f6f2eb] px-5 py-4 text-base leading-7 text-[#4f4e49]">
            {post.author && <span>Author: <strong className="font-semibold text-[#161616]">{post.author}</strong></span>}
            <span className="inline-flex items-center gap-2" title="Estimated reading time"><Clock3 aria-hidden="true" className="size-4" />{readingMinutes} min read</span>
            {publishedAt && <span>Published <time dateTime={publishedAt}>{post.date}</time></span>}
            {post.modifiedAt && post.modifiedAt !== publishedAt && <span>Updated <time dateTime={post.modifiedAt}>{new Date(post.modifiedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time></span>}
          </div>
          {post.excerpt && post.contentHtml === undefined && <p className="mt-5 text-lg leading-8 text-[#68675f]">{post.excerpt}</p>}
        </header>
        <div className="mx-auto mt-10 max-w-4xl">
          <div className="min-w-0">
            {post.featuredImage && <figure className="mb-8 w-full max-w-[800px]">
              <div className="relative aspect-video overflow-hidden rounded-xl bg-[#f3f2ee]">
                <Image
                  src={post.featuredImage.src} alt={post.featuredImage.alt} fill priority
                  sizes="(max-width: 840px) calc(100vw - 40px), 800px"
                  className="object-cover object-center"
                />
              </div>
              {post.featuredImage.caption && <figcaption className="mt-3 text-sm leading-6 text-[#68675f]">{post.featuredImage.caption}</figcaption>}
            </figure>}
            <ArticleContents headings={contents.headings} />
            {post.contentHtml !== undefined
              ? <EditorialArticleBody parts={contents.parts} />
              : <div className="space-y-5 text-base leading-8 text-[#4f4e49]">{post.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>}
            <Link href="/blog" className="mt-10 inline-flex items-center gap-2 font-semibold hover:text-[#e86d35]">More shoe advice <ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
        </div>
      </article>
      {!preview && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />}
    </main>
  )
}

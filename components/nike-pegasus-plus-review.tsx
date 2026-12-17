import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, ChevronRight, ExternalLink } from 'lucide-react'
import type { Product } from '@/data/products'
import { nikePegasusPlusReviewContent as review } from '@/data/nike-pegasus-plus-review'

const amazonUrl = 'https://www.amazon.com/s?k=Nike+Pegasus+Plus'

function AmazonLink({ label = 'Check Price on Amazon' }: { label?: string }) {
  return (
    <a
      href={amazonUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#20231f] bg-white px-6 py-3 text-sm font-bold text-[#20231f] transition hover:bg-[#20231f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46705e]"
    >
      {label}<ExternalLink aria-hidden="true" className="size-4" />
    </a>
  )
}

export function NikePegasusPlusReview({ product }: { product: Product }) {
  const updatedAt = new Date(`${review.updatedAt}T12:00:00Z`)
  const formattedDate = updatedAt.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Review',
    name: review.title,
    dateModified: review.updatedAt,
    author: { '@type': 'Organization', name: 'SoleMart Editorial Team' },
    publisher: { '@type': 'Organization', name: 'SoleMart' },
    itemReviewed: {
      '@type': 'Product',
      name: product.name,
      brand: { '@type': 'Brand', name: 'Nike' },
      category: 'Road running shoes',
      material: 'Flyknit',
    },
    reviewBody: review.overview,
  }

  return (
    <main id="top" className="min-h-screen bg-white text-[#20231f]">
      <div className="mx-auto max-w-6xl px-5 pt-7 sm:px-8 sm:pt-10">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[#686d66]">
          <Link href="/" className="hover:text-[#46705e]">Home</Link>
          <ChevronRight aria-hidden="true" className="size-4" />
          <Link href="/running-shoes" className="hover:text-[#46705e]">Running Shoes</Link>
          <ChevronRight aria-hidden="true" className="size-4" />
          <Link href="/brands/nike" className="hover:text-[#46705e]">Nike</Link>
          <ChevronRight aria-hidden="true" className="size-4" />
          <span aria-current="page" className="text-[#20231f]">Nike Pegasus Plus Review</span>
        </nav>

        <header className="max-w-5xl pb-8 sm:pb-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#46705e]">SoleMart review <span className="px-2 text-[#a5aaa3]">/</span> Road running</p>
          <h1 className="mt-4 max-w-4xl text-balance font-serif text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">{review.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#555b54]">{review.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[#686d66]">
            <span className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-[#e8eee8] text-xs font-bold text-[#46705e]">SM</span>
              <span><strong className="block text-[#20231f]">SoleMart Editorial Team</strong>Research-based review</span>
            </span>
            <span>Updated <time dateTime={review.updatedAt} className="font-semibold text-[#20231f]">{formattedDate}</time></span>
          </div>
          <p className="mt-5 max-w-4xl border-l-2 border-[#d9ded8] pl-4 text-sm leading-6 text-[#686d66]">{review.disclosure}</p>
        </header>
      </div>

      <section id="overview" aria-labelledby="overview-title" className="mx-auto grid max-w-6xl scroll-mt-40 gap-7 px-5 pb-8 sm:px-8 sm:pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
        <figure className="min-w-0">
          <div className="relative aspect-[1.2] overflow-hidden rounded-md border border-[#e1e4df] bg-[#f0f1ed] sm:aspect-[1.5]">
            <Image src={product.image} alt={product.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#4f554e]">Representative running-shoe image</span>
          </div>
          <figcaption className="mt-2 text-xs leading-5 text-[#777d75]">Illustrative image, not a product-specific photograph. Check Nike’s listing for current product photos and colorways.</figcaption>
        </figure>

        <div className="min-w-0 lg:pl-1">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#46705e]">Nike</p>
          <h2 id="overview-title" className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">{product.name}</h2>
          <p className="mt-4 text-base leading-7 text-[#555b54]">{review.overview}</p>
          <dl className="mt-6 grid grid-cols-3 border-y border-[#dfe2dc] py-4">
            {review.stats.map((stat) => (
              <div key={stat.label} className="border-r border-[#dfe2dc] px-3 first:pl-0 last:border-0">
                <dd className="font-serif text-xl font-semibold">{stat.value}</dd>
                <dt className="mt-1 text-xs leading-4 text-[#686d66]">{stat.label}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#686d66]">At a glance</h3>
            <dl className="mt-2 divide-y divide-[#e5e7e3] border-y border-[#e5e7e3]">
              {review.quickSpecs.map((spec) => (
                <div key={spec.label} className="flex items-start justify-between gap-5 py-2.5 text-sm">
                  <dt className="text-[#686d66]">{spec.label}</dt>
                  <dd className="text-right font-semibold">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-6 flex flex-col items-start gap-3">
            <AmazonLink />
            <p className="max-w-md text-xs leading-5 text-[#686d66]">Plain Amazon search. Check the seller, size, color, price, and return policy before ordering.</p>
          </div>
        </div>
      </section>

      <section aria-label="Performance summary" className="mx-auto max-w-6xl px-5 pb-10 sm:px-8 sm:pb-12">
        <div className="grid border-y-2 border-[#20231f] md:grid-cols-3">
          {review.highlights.map((highlight, index) => (
            <a key={highlight.label} href={index === 0 ? '#fit-and-sizing' : index === 1 ? '#comfort-and-cushioning' : '#daily-performance'} className="group border-b border-[#e1e4df] py-5 last:border-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46705e] md:border-r md:border-b-0 md:px-6 md:first:pl-0 md:last:border-r-0">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-[#46705e]">0{index + 1}</span>
                  <h3 className="mt-2 font-serif text-xl">{highlight.label}</h3>
                </div>
                <ArrowRight aria-hidden="true" className="size-5 text-[#46705e] transition-transform group-hover:translate-x-1" />
              </div>
              <p className="mt-3 text-sm font-semibold">{highlight.summary}</p>
              <p className="mt-1 text-sm leading-6 text-[#686d66]">{highlight.detail}</p>
            </a>
          ))}
        </div>
      </section>

      <nav aria-label="Review sections" className="sticky top-[176px] z-30 border-y border-[#dfe2dc] border-t-2 border-t-[#20231f] bg-white/95 backdrop-blur lg:top-[150px]">
        <div className="mx-auto max-w-6xl overflow-x-auto px-5 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
          <div className="flex min-w-max items-center gap-7 sm:gap-9">
            {[
              ['overview', 'Overview'],
              ['specifications', 'Specifications'],
              ['review', 'In-depth Review'],
              ['alternatives', 'Alternatives'],
              ['faqs', 'FAQs'],
            ].map(([href, label], index) => (
              <a key={href} href={`#${href}`} className="flex items-center gap-2 py-4 text-xs font-bold text-[#555b54] transition-colors hover:text-[#46705e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46705e]">
                <span className="text-[#46705e]">0{index + 1}</span>{label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <section aria-labelledby="verdict-title" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#46705e]">01 / Assessment</p>
          <h2 id="verdict-title" className="mt-3 font-serif text-3xl sm:text-4xl">Our verdict</h2>
          <p className="mt-4 text-base leading-7 text-[#555b54]">{review.verdict}</p>
        </div>
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <article className="border-t-2 border-[#20231f] py-5">
            <h3 className="font-serif text-2xl">What works</h3>
            <ul className="mt-4 space-y-3">
              {review.pros.map((pro) => <li key={pro} className="flex items-start gap-3 text-sm leading-6 text-[#555b54]"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#46705e]" />{pro}</li>)}
            </ul>
          </article>
          <article className="border-t-2 border-[#20231f] py-5">
            <h3 className="font-serif text-2xl">What to consider</h3>
            <ul className="mt-4 space-y-3">
              {review.cons.map((con) => <li key={con} className="flex items-start gap-3 text-sm leading-6 text-[#555b54]"><span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-[#9a6d44]" />{con}</li>)}
            </ul>
          </article>
        </div>
      </section>

      <section id="specifications" className="scroll-mt-48 border-y border-[#e1e4df] bg-[#f4f5f2]">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#46705e]">02 / Construction</p>
            <h2 className="mt-3 font-serif text-3xl">Product description</h2>
            <div className="mt-5 max-w-[65ch] space-y-4 text-base leading-7 text-[#555b54]">
              {review.construction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <blockquote className="mt-6 border-l-2 border-[#46705e] pl-5 font-serif text-xl leading-7 text-[#30352f]">“{review.quote}”</blockquote>
          </div>
          <div className="lg:pt-1">
            <h3 className="font-serif text-2xl">Technical specifications</h3>
            <dl className="mt-4 divide-y divide-[#dfe2dc] border-y border-[#dfe2dc]">
              {[
                ['Brand', 'Nike'],
                ['Model', 'Pegasus Plus'],
                ['Category', 'Road running'],
                ['Midsole', 'ZoomX (full-length)'],
                ['Upper', 'Flyknit'],
                ['Support', 'Neutral'],
                ['Carbon plate', 'No'],
                ['Drop', '10 mm'],
                ['Weight', 'Approx. 245 g (men’s US 10)'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-5 py-3 text-sm">
                  <dt className="text-[#686d66]">{label}</dt><dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs leading-5 text-[#686d66]">{review.specificationNote}</p>
          </div>
        </div>
      </section>

      <section id="review" className="mx-auto max-w-6xl scroll-mt-48 px-5 py-10 sm:px-8 sm:py-14">
        <header className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#46705e]">03 / Performance notes</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">In-depth review</h2>
          <p className="mt-4 text-base leading-7 text-[#555b54]">Where the Pegasus Plus shines, where its compromises show, and how to decide whether its particular ride belongs in your rotation.</p>
        </header>
        <div className="mt-7 border-t-2 border-[#20231f]">
          {review.sections.map((section, index) => (
            <article key={section.id} id={section.id} className="grid scroll-mt-48 gap-4 border-b border-[#e1e4df] py-6 sm:py-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.7fr)] lg:gap-10">
              <div className="flex items-start gap-4">
                <span className="font-serif text-lg text-[#46705e]">0{index + 1}</span>
                <h3 className="font-serif text-2xl leading-tight">{section.title}</h3>
              </div>
              <div className="max-w-[65ch] space-y-4 text-base leading-7 text-[#555b54]">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {'bullets' in section && <ul className="space-y-2 pl-5">
                  {section.bullets.map((bullet) => <li key={bullet} className="list-disc marker:text-[#46705e]">{bullet}</li>)}
                </ul>}
              </div>
            </article>
          ))}
        </div>

        <aside id="methodology" className="mt-8 scroll-mt-48 border-y border-[#dfe2dc] bg-[#f4f5f2] py-6">
          <h3 className="font-sans text-lg font-bold">How this review was researched</h3>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-[#555b54]">{review.researchNote}</p>
          <nav aria-label="Review sources" className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
            {review.sources.map((source) => (
              <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#46705e] underline decoration-[#46705e]/30 underline-offset-4 hover:decoration-[#46705e]">
                {source.label}<ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            ))}
          </nav>
        </aside>
      </section>

      <section id="alternatives" className="scroll-mt-48 border-y border-[#e1e4df] bg-[#f4f5f2]">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <header className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#46705e]">04 / Compare</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Compare with similar shoes</h2>
            <p className="mt-4 text-base leading-7 text-[#555b54]">Three lightweight daily trainers with different priorities: familiar versatility, a firmer performance feel, or flexible FuelCell cushioning.</p>
          </header>
          <div className="mt-7 overflow-x-auto border-t-2 border-[#20231f]" aria-label="Running shoe comparison">
            <table className="w-full min-w-[720px] table-fixed text-left text-sm">
              <caption className="sr-only">Compare alternative daily running shoes by cushioning, ride, and buying preference.</caption>
              <thead>
                <tr className="border-b border-[#dfe2dc]">
                  <th scope="col" className="w-[18%] py-4 pr-4 font-semibold text-[#686d66]">Compare</th>
                  {review.alternatives.map((alternative) => (
                    <th scope="col" key={alternative.name} className="px-4 py-4 align-top">
                      <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#46705e]">{alternative.brand}</span>
                      <span className="mt-1 block font-serif text-lg text-[#20231f]">{alternative.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#dfe2dc]">
                <tr><th scope="row" className="py-4 pr-4 font-semibold">Cushioning</th>{review.alternatives.map((item) => <td key={item.name} className="px-4 py-4 text-[#555b54]">{item.cushioning}</td>)}</tr>
                <tr><th scope="row" className="py-4 pr-4 font-semibold">Ride &amp; character</th>{review.alternatives.map((item) => <td key={item.name} className="px-4 py-4 leading-6 text-[#555b54]">{item.ride}</td>)}</tr>
                <tr><th scope="row" className="py-4 pr-4 font-semibold">Consider for</th>{review.alternatives.map((item) => <td key={item.name} className="px-4 py-4 text-[#555b54]">{item.considerFor}</td>)}</tr>
                <tr><th scope="row" className="py-4 pr-4 font-semibold">Availability</th>{review.alternatives.map((item) => <td key={item.name} className="px-4 py-4"><a href={`https://www.amazon.com/s?k=${encodeURIComponent(item.search).replace(/%20/g, '+')}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-bold underline underline-offset-4 hover:text-[#46705e]">Check Amazon<ExternalLink aria-hidden="true" className="size-3.5" /></a></td>)}</tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="faqs" className="mx-auto grid max-w-6xl scroll-mt-48 gap-7 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[0.8fr_1.7fr] lg:gap-10">
        <header className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#46705e]">05 / Questions</p>
          <h2 className="mt-3 font-serif text-3xl">Frequently asked questions</h2>
          <p className="mt-4 text-sm leading-6 text-[#686d66]">The essential sizing, use-case, and value questions before you decide.</p>
        </header>
        <div className="border-t border-[#dfe2dc]">
          {review.faqs.map((faq) => (
            <details key={faq.question} className="border-b border-[#dfe2dc]">
              <summary className="cursor-pointer py-5 text-left text-base font-bold leading-6 transition-colors marker:text-[#46705e] hover:text-[#46705e] sm:text-lg">{faq.question}</summary>
              <p className="max-w-[65ch] pb-5 pr-5 text-sm leading-6 text-[#555b54] sm:text-base">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-10 sm:px-8 sm:pb-14">
        <div className="border-t-2 border-[#20231f] bg-[#f4f5f2] px-6 py-8 sm:px-10 sm:py-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#46705e]">The final word</p>
            <h2 className="mt-4 font-serif text-3xl">{review.closingTitle}</h2>
            <p className="mt-4 text-base leading-7 text-[#555b54]">{review.closing}</p>
            <div className="mt-6 flex flex-col items-start gap-3">
              <AmazonLink />
              <p className="text-xs leading-5 text-[#686d66]">Opens a plain Amazon search. Price and availability may vary.</p>
            </div>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </main>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthorAvatar } from '@/components/author-bio'
import { blogPosts } from '@/data/blog'
import { getPublicBlogArchive } from '@/lib/blog-content'
import { soleMartAuthor } from '@/lib/author'

export const metadata: Metadata = {
  title: 'David Odoi | Footwear Writer & Product Researcher',
  description: soleMartAuthor.bio.split('\n\n')[1],
  alternates: { canonical: '/author/david-odoi/' },
}

async function publishedArticles() {
  const articles = [...blogPosts]
  let after: string | undefined
  try {
    while (true) {
      const page = await getPublicBlogArchive(after)
      if (!page) break
      articles.push(...page.posts.map(post => ({
        title: post.title,
        slug: post.slug,
        category: post.category,
        date: post.date,
        excerpt: post.excerpt,
        publishedAt: post.publishedAt,
        paragraphs: [],
      })))
      if (!page.hasNextPage || !page.endCursor) break
      after = page.endCursor
    }
  } catch {
    // Static editorial entries remain available if the CMS is temporarily unavailable.
  }
  const unique = new Map(articles.map(article => [article.slug, article]))
  return [...unique.values()].sort((left, right) => {
    const leftDate = left.publishedAt ? new Date(left.publishedAt).getTime() : 0
    const rightDate = right.publishedAt ? new Date(right.publishedAt).getTime() : 0
    return rightDate - leftDate
  })
}

export default async function AuthorProfilePage() {
  const articles = await publishedArticles()
  const paragraphs = soleMartAuthor.bio.split(/\n\n+/)
  return (
    <main id="top" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <article>
        <header className="grid gap-8 border-b border-[#dfe2dc] pb-10 sm:grid-cols-[96px_minmax(0,1fr)] sm:items-center">
          <AuthorAvatar imageUrl={soleMartAuthor.imageUrl} />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#46705e]">Author profile</p>
            <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">{soleMartAuthor.name}</h1>
            <p className="mt-3 text-lg font-semibold text-[#555b54]">{soleMartAuthor.title}</p>
          </div>
        </header>
        <section aria-labelledby="biography-heading" className="mt-10 max-w-4xl">
          <h2 id="biography-heading" className="font-serif text-3xl">Biography</h2>
          <div className="mt-5 space-y-5 text-base leading-8 text-[#555b54]">{paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        </section>
        <section aria-labelledby="research-areas-heading" className="mt-12 grid gap-8 border-y border-[#dfe2dc] py-10 lg:grid-cols-2">
          <div>
            <h2 id="research-areas-heading" className="font-serif text-3xl">Footwear research areas</h2>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-[#555b54]">{soleMartAuthor.researchAreas.map(area => <li key={area}>{area}</li>)}</ul>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Editorial and research approach</h2>
            <p className="mt-5 text-base leading-8 text-[#555b54]">{soleMartAuthor.approach}</p>
          </div>
        </section>
        <section aria-labelledby="published-heading" className="mt-12">
          <h2 id="published-heading" className="font-serif text-3xl">Published articles</h2>
          {articles.length ? <ul className="mt-6 divide-y divide-[#dfe2dc] border-y border-[#dfe2dc]">
            {articles.map(article => <li key={article.slug} className="py-5">
              <Link href={`/blog/${article.slug}`} className="font-serif text-xl hover:text-[#46705e] hover:underline">{article.title}</Link>
              <p className="mt-2 text-sm leading-6 text-[#686d66]">{article.excerpt}</p>
            </li>)}
          </ul> : <p className="mt-5 text-base text-[#686d66]">Published articles are currently unavailable.</p>}
        </section>
        <nav aria-label="Footwear categories" className="mt-12 flex flex-wrap gap-3">
          {[
            ['Running shoes', '/running-shoes'],
            ['Walking shoes', '/walking-shoes'],
            ['Work boots', '/work-boots'],
            ['Hiking shoes', '/hiking-shoes'],
            ['Sneakers', '/sneakers'],
          ].map(([label, href]) => <Link key={href} href={href} className="rounded-full border border-[#dfe2dc] px-4 py-2 text-sm font-bold hover:border-[#46705e] hover:text-[#46705e]">{label}</Link>)}
        </nav>
        <a href={soleMartAuthor.instagramUrl} target="_blank" rel="me noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center font-bold underline decoration-[#46705e]/40 underline-offset-4 hover:text-[#46705e]">Instagram</a>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [{ '@type': 'Person', name: soleMartAuthor.name, jobTitle: soleMartAuthor.title, url: soleMartAuthor.profileUrl, description: soleMartAuthor.bio }, { '@type': 'ProfilePage', mainEntity: { '@type': 'Person', name: soleMartAuthor.name, url: soleMartAuthor.profileUrl } }] }).replace(/</g, '\\u003c') }} />
    </main>
  )
}

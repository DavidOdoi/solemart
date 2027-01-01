import Image from 'next/image'
import Link from 'next/link'
import { soleMartAuthor } from '@/lib/author'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

type AuthorBioProps = {
  variant?: 'compact' | 'full'
  publishedAt?: string
  updatedAt?: string
  imageUrl?: string
  className?: string
}

function dateLabel(value?: string) {
  if (!value) return undefined
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return undefined
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

export function AuthorAvatar({ compact = false, imageUrl }: { compact?: boolean; imageUrl?: string }) {
  const size = compact ? 44 : 96
  const src = imageUrl || soleMartAuthor.imageUrl
  return (
    <span aria-label={soleMartAuthor.imageAlt} className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#efe4d9] font-bold text-[#70482f] ${compact ? 'size-11 text-sm' : 'size-24 text-2xl'}`}>
      {src ? (
        <Image src={src} alt={soleMartAuthor.imageAlt} fill sizes={`${size}px`} className="object-cover" />
      ) : (
        <span aria-hidden="true">DO</span>
      )}
    </span>
  )
}

export function AuthorAttribution({ publishedAt, updatedAt, imageUrl, className = '' }: Omit<AuthorBioProps, 'variant'>) {
  const published = dateLabel(publishedAt)
  const updated = dateLabel(updatedAt)
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[#686d66] ${className}`}>
      <Link href="/author/david-odoi" className="inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#46705e]">
        <AuthorAvatar compact imageUrl={imageUrl} />
        <span>
          <strong className="block text-[#20231f]">{soleMartAuthor.name}</strong>
          <span>{soleMartAuthor.title}</span>
        </span>
      </Link>
      {published && <span>Published <time dateTime={publishedAt}>{published}</time></span>}
      {updated && updated !== published && <span>Updated <time dateTime={updatedAt}>{updated}</time></span>}
    </div>
  )
}

export function AuthorBio({ publishedAt, updatedAt, imageUrl, className = '' }: Omit<AuthorBioProps, 'variant'>) {
  const published = dateLabel(publishedAt)
  const updated = dateLabel(updatedAt)
  const paragraphs = soleMartAuthor.bio.split(/\n\n+/)
  return (
    <section aria-labelledby="author-bio-heading" className={`scroll-mt-48 border-y border-[#dfe2dc] bg-[#f4f5f2] py-8 sm:py-10 ${className}`}>
      <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-[96px_minmax(0,1fr)]">
        <AuthorAvatar imageUrl={imageUrl} />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#46705e]">About the author</p>
          <h2 id="author-bio-heading" className="mt-2 font-serif text-3xl text-[#20231f]">{soleMartAuthor.name}</h2>
          <p className="mt-1 text-sm font-semibold text-[#555b54]">{soleMartAuthor.title}</p>
          <div className="mt-5 space-y-4 text-base leading-7 text-[#555b54]">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          {(published || updated) && <p className="mt-5 text-sm text-[#686d66]">
            {published && <>Published <time dateTime={publishedAt}>{published}</time></>}
            {published && updated && updated !== published ? ' · ' : ''}
            {updated && updated !== published && <>Updated <time dateTime={updatedAt}>{updated}</time></>}
          </p>}
          <Link href="/author/david-odoi" className="mt-5 inline-flex min-h-11 items-center font-bold underline decoration-[#46705e]/40 underline-offset-4 hover:text-[#46705e]">View David Odoi’s author profile</Link>
          <a href={soleMartAuthor.instagramUrl} target="_blank" rel="me noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold underline decoration-[#46705e]/40 underline-offset-4 hover:text-[#46705e]"><InstagramIcon className="size-5" />Instagram</a>
        </div>
      </div>
    </section>
  )
}

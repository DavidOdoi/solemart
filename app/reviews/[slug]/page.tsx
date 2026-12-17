import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { products } from '@/data/products'
import { singleShoeReviewContentBySlug } from '@/data/nike-pegasus-plus-review'
import { getProduct } from '@/lib/content'
import { ReviewPage } from '@/components/page-templates'

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}
  const review = singleShoeReviewContentBySlug[slug]
  const title = product.seoTitle || review?.title || `${product.name} Review`
  const description = product.metaDescription || review?.description || product.description
  const canonical = `/reviews/${encodeURIComponent(product.slug)}`
  const image = product.gallery?.[0]?.src || product.image

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      title,
      description,
      url: canonical,
      images: [{ url: image, alt: product.gallery?.[0]?.alt || product.imageAlt }],
      publishedTime: review?.datePublished,
      modifiedTime: review?.updatedAt || product.updatedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: image, alt: product.gallery?.[0]?.alt || product.imageAlt }],
    },
  }
}

export default async function ReviewRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()
  return <ReviewPage product={product} />
}

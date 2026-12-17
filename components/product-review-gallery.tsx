'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { ProductGalleryImage } from '@/data/products'

export function ProductReviewGallery({
  images,
  sizes,
  caption,
}: {
  images: ProductGalleryImage[]
  sizes: string
  caption?: string
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = images[activeIndex]

  if (!activeImage) return null

  return (
    <figure className="min-w-0">
      <div className="relative aspect-[1.2] overflow-hidden rounded-md border border-[#e1e4df] bg-[#f0f1ed] sm:aspect-[1.5]">
        <Image src={activeImage.src} alt={activeImage.alt} fill priority={activeIndex === 0} sizes={sizes} className="object-cover" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#4f554e]">{activeImage.label}</span>
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2.5 sm:gap-3" aria-label="Choose a product photo">
          {images.map((image, index) => (
            <button
              key={`${image.src}-${image.label}`}
              type="button"
              aria-label={`Show ${image.label.toLowerCase()} photo`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={`overflow-hidden rounded-md border bg-[#f0f1ed] text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#46705e] ${index === activeIndex ? 'border-[#46705e] ring-1 ring-[#46705e]' : 'border-[#e1e4df] hover:border-[#9ca69a]'}`}
            >
              <Image src={image.src} alt={image.alt} width={240} height={160} sizes="(max-width: 640px) 22vw, 160px" className="aspect-[1.5] w-full object-cover" />
              <span className="block truncate px-2 py-1.5 text-xs text-[#555b54]">{image.label}</span>
            </button>
          ))}
        </div>
      )}
      {caption && <figcaption className="mt-2 text-xs leading-5 text-[#777d75]">{caption}</figcaption>}
    </figure>
  )
}

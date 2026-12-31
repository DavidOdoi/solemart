import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { AffiliateDisclosure, SiteFooter, SiteHeader } from '@/components/affiliate-site'
import './globals.css'
import './best-guide.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://thesolemart.com'),
  title: {
    default: 'SOLEMART Ã¢â‚¬â€ Find the Best Shoes Before You Buy',
    template: '%s | SOLEMART',
  },
  description: 'Independent shoe buying guides, reviews, comparisons, and advice to help you choose the right pair.',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: 'white',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SiteHeader />
        <div className="site-template">{children}</div>
        <AffiliateDisclosure />
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

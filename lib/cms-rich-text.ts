import 'server-only'

import { decodeHTML } from 'entities'
import sanitizeHtml from 'sanitize-html'
import { normalizeRankMathFaq } from './rank-math-faq.ts'

const siteHosts = new Set(['thesolemart.com', 'www.thesolemart.com'])
const fieldTags = ['p', 'br', 'strong', 'b', 'em', 'i', 'ul', 'ol', 'li', 'a']
const articleTags = [...fieldTags, 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 's', 'del', 'u', 'blockquote', 'pre', 'code', 'hr', 'table', 'caption', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'figure', 'figcaption', 'img', 'sup', 'sub', 'dl', 'dt', 'dd', 'span', 'div', 'iframe']

function links(retailerUrls: string[], article = false) {
  const retailers = new Set(['amazon.com', 'amzn.to'])
  for (const value of retailerUrls) {
    try {
      const url = new URL(value)
      if (url.protocol === 'https:' && !url.username && !url.password && !siteHosts.has(url.hostname)) retailers.add(url.hostname.replace(/^www\./, ''))
    } catch { /* Invalid structured URLs must not influence editorial links. */ }
  }

  return (tagName: string, attributes: Record<string, string>): { tagName: string; attribs: Record<string, string> } => {
    const href = (attributes.href || '').trim()
    const title: Record<string, string> = attributes.title ? { title: attributes.title } : {}
    // Only the native Button class survives the article allowlist below.
    const button: Record<string, string> = article && attributes.class ? { class: attributes.class } : {}
    if (!href || /[\\\u0000-\u001f\u007f]/.test(href) || href.startsWith('//')) return { tagName, attribs: title }
    try {
      const url = new URL(href, 'https://thesolemart.com/')
      if (!['http:', 'https:', 'mailto:'].includes(url.protocol) || url.username || url.password) return { tagName, attribs: title }
      const web = ['http:', 'https:'].includes(url.protocol)
      const external = web && (!siteHosts.has(url.hostname) || Boolean(url.port))
      const retailer = web && [...retailers].some(host => url.hostname === host || url.hostname.endsWith(`.${host}`))
      const sponsored = retailer || (attributes.rel || '').split(/\s+/).includes('sponsored')
      if (sponsored) return { tagName, attribs: { ...title, ...button, href, target: '_blank', rel: 'sponsored nofollow noopener noreferrer' } }
      if (external) return { tagName, attribs: { ...title, ...button, href, target: '_blank', rel: 'noopener noreferrer' } }
      // Keep relative URLs, queries and fragment links exactly as entered.
      return { tagName, attribs: { ...title, ...button, href } }
    } catch { return { tagName, attribs: title } }
  }
}

function youtubeEmbed(tagName: string, attributes: Record<string, string>) {
  const src = (attributes.src || '').trim()
  try {
    const url = new URL(src)
    if (url.protocol !== 'https:' || url.username || url.password) return { tagName, attribs: {} }
    const youtubeHosts = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com'])
    if (!youtubeHosts.has(url.hostname) || !/^\/embed\/[\w-]+$/i.test(url.pathname)) return { tagName: 'span', attribs: {} }
    return {
      tagName,
      attribs: {
        src: url.href,
        ...(attributes.title ? { title: attributes.title } : {}),
        width: '560',
        height: '315',
        loading: 'lazy',
        allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
        allowfullscreen: '',
        referrerpolicy: 'strict-origin-when-cross-origin',
      },
    }
  } catch {
    return { tagName: 'span', attribs: {} }
  }
}

function clean(value: string, article: boolean, retailerUrls: string[]) {
  return sanitizeHtml(article ? normalizeRankMathFaq(value) : value, {
    allowedTags: article ? articleTags : fieldTags,
    allowedAttributes: {
      a: ['href', 'title', 'target', 'rel', ...(article ? ['class'] : [])],
      ...(article ? {
        div: ['class'], p: ['class'], figure: ['class'],
        h2: ['id'], h3: ['id'],
        img: ['src', 'alt', 'width', 'height', 'loading', 'decoding'],
        iframe: ['src', 'title', 'width', 'height', 'loading', 'allow', 'allowfullscreen', 'referrerpolicy'],
        th: ['scope', 'colspan', 'rowspan'], td: ['colspan', 'rowspan'],
      } : {}),
      ol: ['start', 'reversed'],
    },
    // Opt-in layout hooks for ordinary Gutenberg Posts. Arbitrary WordPress
    // classes, inline styles, scripts and event handlers remain disallowed.
    allowedClasses: article ? {
      div: ['solemart-best-guide', 'sm-auto-guide', 'sm-guide-intro', 'sm-quick-answer', 'sm-quick-picks', 'sm-method', 'sm-pick', 'sm-pick-layout', 'sm-pick-visual', 'sm-pick-content', 'sm-pros-cons', 'sm-pros', 'sm-cons', 'sm-buying-advice', 'sm-faq', 'sm-verdict', 'wp-block-group', 'wp-block-group__inner-container', 'wp-block-columns', 'wp-block-column', 'is-layout-flex', 'is-layout-constrained', 'wp-block-buttons', 'wp-block-button'],
      p: ['sm-eyebrow', 'sm-pick-label', 'sm-pick-lede', 'sm-cta-note', 'sm-disclosure'],
      figure: ['sm-product-image', 'wp-block-embed', 'wp-block-embed-youtube', 'is-type-video', 'is-provider-youtube', 'wp-has-aspect-ratio', 'wp-embed-aspect-16-9'],
      a: ['wp-block-button__link', 'wp-element-button'],
    } : {},
    allowedSchemes: ['https', 'http', 'mailto'],
    allowedSchemesByTag: { img: ['https', 'http'] },
    allowProtocolRelative: false,
    transformTags: {
      ...(article ? { h1: 'h2' } : { h1: 'p', h2: 'p', h3: 'p', h4: 'p', h5: 'p', h6: 'p' }),
      a: links(retailerUrls, article),
      ...(article ? { iframe: youtubeEmbed } : {}),
      ...(article ? { img: (tagName: string, attributes: Record<string, string>) => ({ tagName, attribs: { ...attributes, loading: 'lazy', decoding: 'async' } }) } : {}),
    },
  })
}

export function hasRichMarkup(value: string): boolean {
  return /<\/?[a-z][\s\S]*?>/i.test(value)
}

export function editorialPlainText(value: string): string {
  if (!hasRichMarkup(value)) return value.trim()
  const spaced = value.replace(/<br\s*\/?>|<\/li>/gi, '\n').replace(/<\/(?:p|div|h[1-6]|blockquote|tr)>/gi, '\n\n')
  return decodeHTML(sanitizeHtml(spaced, { allowedTags: [], allowedAttributes: {} }))
    .replace(/\u00a0/g, ' ').split('\n').map(line => line.trim()).join('\n').replace(/\n{3,}/g, '\n\n').trim()
}

function escapeText(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

/** The same boundary accepts old textarea strings and formatted ACF HTML. */
export function sanitizeEditorialHtml(value: string, plainFormat: 'paragraphs' | 'list' = 'paragraphs', retailerUrls: string[] = []): string {
  if (!value.trim()) return ''
  if (hasRichMarkup(value)) return clean(value, false, retailerUrls)
  const html = plainFormat === 'list'
    ? `<ul>${value.split(/\r?\n/).map(line => line.trim()).filter(Boolean).map(line => `<li>${escapeText(line)}</li>`).join('')}</ul>`
    : value.trim().split(/\r?\n\s*\r?\n/).map(paragraph => `<p>${escapeText(paragraph).replace(/\r?\n/g, '<br />')}</p>`).join('')
  return clean(html, false, retailerUrls)
}

export function sanitizeCmsArticleHtml(value: string, retailerUrls: string[] = []): string {
  return clean(value, true, retailerUrls)
}

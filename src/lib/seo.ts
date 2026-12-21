import { useEffect } from 'react'

const SITE = 'https://amritpodder.dev'
const DEFAULT_IMAGE = `${SITE}/og-image.jpg`

interface Seo {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  type?: string
  noindex?: boolean
}

// ponytail: client-side tags — Google renders JS; social scrapers see index.html defaults. Prerender if per-page social cards matter.
function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

export function useSeo({ title, description, path, image, imageAlt, type = 'website', noindex }: Seo) {
  useEffect(() => {
    const url = SITE + path
    const img = image ? (image.startsWith('http') ? image : SITE + image) : DEFAULT_IMAGE
    const alt = imageAlt ?? title

    document.title = title
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')
    document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', url)

    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:image', img)
    setMeta('property', 'og:image:alt', alt)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', img)
    setMeta('name', 'twitter:image:alt', alt)
  }, [title, description, path, image, imageAlt, type, noindex])
}

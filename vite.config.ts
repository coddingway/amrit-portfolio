import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { PAGES, projectSeo, absUrl, SITE, DEFAULT_IMAGE, DEFAULT_IMAGE_ALT, type Seo } from './src/lib/seo-data'
import { PROJECTS } from './src/data/projects'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Bake each route's meta into its own HTML file so social scrapers (which don't run JS) get per-page previews.
// Vercel cleanUrls serves dist/about.html at /about; the SPA still hydrates from the same bundle.
function renderHead(html: string, seo: Seo) {
  const img = absUrl(seo.image ?? DEFAULT_IMAGE)
  const alt = seo.imageAlt ?? (seo.image ? seo.title : DEFAULT_IMAGE_ALT)
  const set = (attr: string, key: string, val: string) => {
    const re = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`)
    if (!re.test(html)) throw new Error(`prerender: missing ${key} in index.html`)
    html = html.replace(re, `$1${esc(val)}$2`)
  }
  html = html
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${SITE + seo.path}$2`)
  set('name', 'description', seo.description)
  set('property', 'og:type', seo.type ?? 'website')
  set('property', 'og:url', SITE + seo.path)
  set('property', 'og:title', seo.title)
  set('property', 'og:description', seo.description)
  set('property', 'og:image', img)
  set('property', 'og:image:alt', alt)
  set('name', 'twitter:title', seo.title)
  set('name', 'twitter:description', seo.description)
  set('name', 'twitter:image', img)
  set('name', 'twitter:image:alt', alt)
  // Dimensions/type in index.html describe og-image.jpg only — drop them for other images.
  if (seo.image) html = html.replace(/\s*<meta property="og:image:(type|width|height)"[^>]*>/g, '')
  return html
}

function prerenderMeta(): Plugin {
  return {
    name: 'prerender-meta',
    apply: 'build',
    closeBundle() {
      const base = readFileSync('dist/index.html', 'utf8')
      const routes = [PAGES.about, PAGES.work, PAGES.football, PAGES.contact, ...PROJECTS.map(projectSeo)]
      for (const seo of routes) {
        const file = `dist${seo.path}.html`
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, renderHead(base, seo))
      }
      writeFileSync('dist/index.html', renderHead(base, PAGES.home))
      console.log(`prerender-meta: wrote ${routes.length + 1} pages`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prerenderMeta()],
})

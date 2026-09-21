import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { ROUTES, SITE_ORIGIN } from './src/lib/site.js'

/**
 * Emits sitemap.xml into the build from ROUTES.
 *
 * Generated rather than kept as a file in public/ for the same reason prices are not
 * allowed in components: a hand-maintained copy of the route list drifts, and a sitemap
 * that advertises a page we removed — or omits one we added — is worse than none.
 * Adding a page to ROUTES is all anyone should ever have to do.
 *
 * ROUTE_ALIASES is deliberately NOT included. Those paths (/privacy, /marketplace,
 * /voicemail-leads …) render the same page at an older URL so existing links survive.
 * Listing them would be asking Google to index the same page several times over, which
 * splits its own ranking signals. They stay reachable; they just are not advertised.
 *
 * No <priority> or <changefreq>: Google ignores both outright, so they are noise that
 * reads like configuration. No <lastmod> either — an honest one has to track when each
 * page's content actually changed, and stamping the build time on every page at every
 * deploy is exactly the inaccuracy that makes Google discard the field. Better absent
 * than lying. If we ever want it, derive it per page from git, not from Date.now().
 */
function sitemap() {
  return {
    name: 'inboundselect-sitemap',
    apply: 'build',
    generateBundle() {
      const origin = SITE_ORIGIN.replace(/\/+$/, '')

      const urls = Object.values(ROUTES)
        // '/' must stay bare; every other path keeps exactly one leading slash and no trailing one.
        .map((path) => (path === '/' ? `${origin}/` : `${origin}${path.replace(/\/+$/, '')}`))
        .sort((a, b) => a.localeCompare(b))

      const body = urls.map((loc) => `  <url>\n    <loc>${loc}</loc>\n  </url>`).join('\n')

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          `${body}\n` +
          '</urlset>\n',
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), sitemap()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})

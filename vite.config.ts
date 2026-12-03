import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const site = /^https?:\/\/[a-z0-9.-]+(?::\d+)?\/?$/i.test(env.SITE_URL ?? '')
    ? env.SITE_URL.replace(/\/$/, '')
    : ''
  const noindex = env.SITE_NOINDEX !== 'false' || !site

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'atlas-seo',
        transformIndexHtml(html) {
          return html.replace('<!-- SITE_META -->', [
            '<meta name="robots" content="' + (noindex ? 'noindex, nofollow' : 'index, follow') + '">',
            ...(site ? [
              '<link rel="canonical" href="' + site + '/">',
              '<meta property="og:url" content="' + site + '/">',
              '<meta property="og:image" content="' + site + '/images/atlas-share.jpg">',
            ] : ['<meta property="og:image" content="/images/atlas-share.jpg">']),
          ].join('\n    '))
        },
        generateBundle() {
          this.emitFile({
            type: 'asset',
            fileName: 'robots.txt',
            source: 'User-agent: *\nAllow: /\n' + (!noindex ? 'Sitemap: ' + site + '/sitemap.xml\n' : ''),
          })
          this.emitFile({
            type: 'asset',
            fileName: 'sitemap.xml',
            source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
              (site ? '<url><loc>' + site + '/</loc></url>' : '') + '</urlset>\n',
          })
        },
      },
    ],
  }
})

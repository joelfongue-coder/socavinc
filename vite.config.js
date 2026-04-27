import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { appendFileSync, existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const sitemapRoutes = [
  { path: '/', changefreq: 'weekly', priority: 1.0 },
  { path: '/produits', changefreq: 'weekly', priority: 0.9 },
  { path: '/distribution-service', changefreq: 'monthly', priority: 0.85 },
  { path: '/a-propos', changefreq: 'monthly', priority: 0.8 },
  { path: '/contact', changefreq: 'monthly', priority: 0.85 },
]

function sitemapPlugin(siteUrl) {
  const base = (siteUrl || '').replace(/\/$/, '')
  let outDir
  return {
    name: 'generate-sitemap',
    configResolved(c) {
      outDir = c.build.outDir
    },
    closeBundle() {
      if (!outDir) return
      if (!base) {
        console.warn(
          '[socavin] sitemap non généré : définir VITE_SITE_URL pour une URL de site absolue au build.',
        )
        return
      }
      const body = sitemapRoutes
        .map(
          (r) => `  <url>
    <loc>${base}${r.path === '/' ? '/' : r.path}</loc>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
        )
        .join('\n')
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`
      writeFileSync(join(outDir, 'sitemap.xml'), xml, 'utf8')
      const robotsPath = join(outDir, 'robots.txt')
      if (existsSync(robotsPath)) {
        appendFileSync(robotsPath, `\nSitemap: ${base}/sitemap.xml\n`, 'utf8')
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), sitemapPlugin(env.VITE_SITE_URL || '')],
    assetsInclude: ['**/*.PNG', '**/*.JPG', '**/*.JPEG'],
  }
})

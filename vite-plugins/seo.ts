import { writeFileSync } from 'fs'
import { resolve } from 'path'
import type { Plugin } from 'vite'

/**
 * Vite plugin to generate SEO files (robots.txt, sitemap.xml) at build time
 * Uses VITE_APP_URL from environment variables
 */
export function seoPlugin(): Plugin {
  return {
    name: 'vite-plugin-seo',
    apply: 'build',
    closeBundle() {
      const baseUrl = process.env.VITE_APP_URL || 'http://localhost:5173'
      const distDir = resolve(process.cwd(), 'dist')

      // Generate robots.txt
      const robotsTxt = `# https://www.robotstxt.org/robotstxt.html

User-agent: *
Allow: /

# Disallow private areas
Disallow: /dashboard
Disallow: /login
Disallow: /register
Disallow: /forgot-password
Disallow: /reset-password

# Allow public pages
Allow: /
Allow: /about
Allow: /services
Allow: /pricing
Allow: /contact

# Sitemap location
Sitemap: ${baseUrl}/sitemap.xml
`

      // Generate sitemap.xml
      const today = new Date().toISOString().split('T')[0]
      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/about</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/services</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/pricing</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/contact</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
`

      // Write files
      writeFileSync(resolve(distDir, 'robots.txt'), robotsTxt)
      writeFileSync(resolve(distDir, 'sitemap.xml'), sitemapXml)

      console.log('✅ SEO files generated with base URL:', baseUrl)
    },
  }
}

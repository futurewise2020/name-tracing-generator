import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const norm = /^https?:\/\//.test(raw) ? raw : `https://${raw.replace(/^\/*|\/*$/g, '')}`
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${norm}/sitemap.xml`,
  }
}

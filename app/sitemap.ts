import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const norm = /^https?:\/\//.test(raw) ? raw : `https://${raw.replace(/^\/*|\/*$/g, '')}`
  const now = new Date().toISOString()
  const entries: Array<{ path: string; freq: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number }> = [
    { path: '/', freq: 'daily', priority: 1 },
    { path: '/pricing', freq: 'weekly', priority: 0.8 },
    { path: '/compare-plans', freq: 'weekly', priority: 0.8 },
    { path: '/templates', freq: 'weekly', priority: 0.7 },
    { path: '/help', freq: 'monthly', priority: 0.6 },
    { path: '/help/printing', freq: 'monthly', priority: 0.6 },
    { path: '/help/classroom', freq: 'monthly', priority: 0.6 },
    { path: '/faq', freq: 'monthly', priority: 0.6 },
    { path: '/glossary', freq: 'monthly', priority: 0.5 },
    { path: '/contact', freq: 'monthly', priority: 0.5 },
    { path: '/privacy', freq: 'yearly', priority: 0.3 },
    { path: '/terms', freq: 'yearly', priority: 0.3 },
    { path: '/tos', freq: 'yearly', priority: 0.3 },
  ]
  return entries.map((e) => ({
    url: `${norm}${e.path}`,
    lastModified: now,
    changeFrequency: e.freq,
    priority: e.priority,
  }))
}

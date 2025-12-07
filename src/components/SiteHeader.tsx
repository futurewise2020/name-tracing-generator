import Link from 'next/link'
import { GUMROAD_IDS } from '../lib/config'

export function SiteHeader() {
  const personalUrl = `https://gumroad.com/l/${GUMROAD_IDS.PERSONAL}`
  const teacherUrl = `https://gumroad.com/l/${GUMROAD_IDS.TEACHER}`

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between">
        <Link href="/" className="text-base md:text-lg font-semibold text-charcoal flex items-center gap-2">
          <span>FreeNameTrace</span>
          <span className="hidden md:inline text-xs md:text-sm text-[#6B7280]">Free Name Tracing Worksheet Generator</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/help" className="hidden md:block text-sm text-charcoal hover:text-emerald">Help</Link>
          <a href={personalUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-emerald hover:text-emerald/80">
            Personal ($5)
          </a>
          <a href={teacherUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-violet-600 hover:text-violet-500">
            Teacher ($19)
          </a>
        </nav>
      </div>
    </header>
  )
}

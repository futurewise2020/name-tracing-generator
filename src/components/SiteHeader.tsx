import Link from 'next/link'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between">
        <Link href="/" className="text-base md:text-lg font-semibold text-charcoal flex items-center gap-2">
          <span>FreeNameTrace</span>
          <span className="hidden md:inline text-xs md:text-sm text-[#6B7280]">Free Name Tracing Worksheet Generator</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/help" className="text-sm text-charcoal hover:text-emerald">Help</Link>
          <Link href="/pricing" className="text-sm text-charcoal hover:text-emerald">Pricing</Link>
          <Link href="/contact" className="text-sm text-charcoal hover:text-emerald">Contact</Link>
          <Link href="/" className="px-3 py-1.5 rounded bg-emerald text-white text-sm" aria-label="Create Worksheet">Create Worksheet</Link>
        </nav>
      </div>
    </header>
  )
}

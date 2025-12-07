import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="bg-white/95 backdrop-blur border-t border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="text-sm font-semibold text-charcoal">Product</div>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/" className="text-charcoal/80 hover:text-emerald">Worksheet Builder</Link>
              <Link href="/pricing" className="text-charcoal/80 hover:text-emerald">Pricing</Link>
              <Link href="/help" className="text-charcoal/80 hover:text-emerald">Help</Link>
            </div>
          </div>
          <div className="space-y-3">
            <div className="text-sm font-semibold text-charcoal">Resources</div>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/contact" className="text-charcoal/80 hover:text-emerald">Contact</Link>
              <Link href="/privacy" className="text-charcoal/80 hover:text-emerald">Privacy</Link>
              <Link href="/tos" className="text-charcoal/80 hover:text-emerald">Terms</Link>
            </div>
          </div>
          <div className="space-y-3 md:col-span-2">
            <div className="text-sm font-semibold text-charcoal">About</div>
            <p className="text-sm text-charcoal/80">Create printable name tracing worksheets for preschool and elementary students. Easy to use, accurate sizing (US Letter/A4), and works on phone or desktop.</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <Link href="/help/printing" className="text-charcoal/70 hover:text-emerald">Zaner‑Bloser guidelines</Link>
              <Link href="/help/classroom" className="text-charcoal/70 hover:text-emerald">Cursive practice tips</Link>
              <Link href="/compare-plans" className="text-charcoal/70 hover:text-emerald">Compare plans</Link>
              <Link href="/faq" className="text-charcoal/70 hover:text-emerald">FAQ</Link>
            </div>
            <div className="mt-4 text-xs text-charcoal/50">
              Printable name tracing worksheets • preschool handwriting practice • kindergarten name writing • grade 1 handwriting lines • EYFS/KS1 writing practice • cursive handwriting worksheets • actual size printing • classroom resources for teachers
            </div>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between">
          <div className="text-xs text-charcoal/60">© {new Date().getFullYear()} FreeNameTrace. All rights reserved.</div>
          <div className="flex items-center gap-3 text-xs">
            <Link href="/privacy" className="text-charcoal/60 hover:text-charcoal">Privacy</Link>
            <span className="text-charcoal/30">•</span>
            <Link href="/tos" className="text-charcoal/60 hover:text-charcoal">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

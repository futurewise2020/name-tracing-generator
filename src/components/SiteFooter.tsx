import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="bg-cream border-t border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <div className="font-semibold mb-3 text-charcoal">Product</div>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/" className="text-charcoal/80 hover:text-emerald">Worksheet Builder</Link>
              <Link href="/pricing" className="text-charcoal/80 hover:text-emerald">Pricing</Link>
              <Link href="/help" className="text-charcoal/80 hover:text-emerald">Help</Link>
            </div>
          </div>
          <div>
            <div className="font-semibold mb-3 text-charcoal">Resources</div>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/contact" className="text-charcoal/80 hover:text-emerald">Contact</Link>
              <Link href="/tos" className="text-charcoal/80 hover:text-emerald">Terms</Link>
              <Link href="/privacy" className="text-charcoal/80 hover:text-emerald">Privacy</Link>
            </div>
          </div>
          <div className="col-span-2">
            <div className="font-semibold mb-3 text-charcoal">About</div>
            <p className="text-sm text-charcoal/80">FreeNameTrace helps parents and teachers create Zaner‑Bloser compliant handwriting worksheets with precise SVG‑to‑PDF export.</p>
            <div className="mt-2 flex gap-4 text-sm">
              <Link href="/help/printing" className="text-charcoal/80 hover:text-emerald">What is Zaner‑Bloser?</Link>
              <Link href="/help/classroom" className="text-charcoal/80 hover:text-emerald">Cursive Practice Guide</Link>
            </div>
          </div>
        </div>
        <div className="mt-8 text-xs text-charcoal/60">© {new Date().getFullYear()} FreeNameTrace. All rights reserved.</div>
      </div>
    </footer>
  )
}

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Glossary · FreeNameTrace',
  description: 'Definitions for handwriting worksheet terms: points, baseline, midline, density, spacing, and more.',
}

export default function GlossaryPage() {
  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold text-charcoal">Glossary</h1>
        <p className="mt-2 text-sm text-charcoal/60">Clear definitions to help parents and teachers configure precise, print‑accurate worksheets.</p>

        <div className="mt-6 space-y-4 text-sm text-charcoal/80">
          <div>
            <div className="font-medium text-charcoal">Points (pt)</div>
            <p>Print measurement. 1 inch = 72pt. All layout uses absolute pt to match paper.</p>
          </div>
          <div>
            <div className="font-medium text-charcoal">Baseline</div>
            <p>The line where most letters sit. Our text baseline aligns with the red base line.</p>
          </div>
          <div>
            <div className="font-medium text-charcoal">Midline</div>
            <p>The dashed red line at 50% of writing height. Guides lowercase letter bodies.</p>
          </div>
          <div>
            <div className="font-medium text-charcoal">Row Height</div>
            <p>Writing height per grade: Pre‑K 72pt (1"), Kinder 54pt (3/4"), Grade 1 36pt (1/2").</p>
          </div>
          <div>
            <div className="font-medium text-charcoal">Density</div>
            <p>Repetitions per line. Adjust for practice frequency while keeping readable spacing.</p>
          </div>
          <div>
            <div className="font-medium text-charcoal">Word Spacing</div>
            <p>Gap between words in points (pt). Fine‑tunes rhythm and reduces crowding.</p>
          </div>
          <div>
            <div className="font-medium text-charcoal">Line Style</div>
            <p>Standard (blue/red with dashed midline) or Clean (no lines). Standard suits early practice.</p>
          </div>
          <div>
            <div className="font-medium text-charcoal">Font Style</div>
            <p>Print (dots) or Cursive (joined). Cursive available in Pro; print best for early grades.</p>
          </div>
          <div>
            <div className="font-medium text-charcoal">SVG‑First & WYSIWYG</div>
            <p>Preview is raw SVG; export uses svg2pdf.js. On‑screen layout matches printed PDF exactly.</p>
          </div>
        </div>
      </div>
    </main>
  )
}

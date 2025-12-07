import React from 'react'

export default function HelpPage() {
  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold text-charcoal">FreeNameTrace Help</h1>
        <p className="mt-2 text-sm text-charcoal/60">A simple guide for parents and teachers to make beautiful, printable name tracing worksheets.</p>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium text-charcoal">Quick Start</h2>
          <ul className="text-sm list-disc pl-5 space-y-1 text-charcoal/80">
            <li>Open the worksheet designer and enter the student name.</li>
            <li>Adjust <strong>Repetitions</strong> and <strong>Word Spacing (pt)</strong> for a comfortable layout.</li>
            <li>Click <strong>Download</strong> to save a ready-to-print PDF.</li>
          </ul>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium text-charcoal">Basic Settings</h2>
          <ul className="text-sm list-disc pl-5 space-y-1 text-charcoal/80">
            <li><strong>Paper Size</strong>: US Letter (8.5"×11") or A4.</li>
            <li><strong>Grade Level</strong>: Pre‑K / Kinder / Grade 1 — sets line height to match Zaner‑Bloser standards.</li>
            <li><strong>Font Style</strong>: Print (dots) or Cursive (requires Pro).</li>
          </ul>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium text-charcoal">Advanced Settings</h2>
          <ul className="text-sm list-disc pl-5 space-y-1 text-charcoal/80">
            <li><strong>Grid Lines</strong>: Toggle standard blue/red lines or clean layout.</li>
            <li><strong>Text Layout</strong>: Control repetitions per line and spacing in points (pt).
            </li>
          </ul>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium text-charcoal">Header & Branding</h2>
          <ul className="text-sm list-disc pl-5 space-y-1 text-charcoal/80">
            <li><strong>Custom Header Title</strong> and <strong>Header Info</strong> (Name/Date/Score) are available in Pro.</li>
            <li><strong>School Logo</strong> upload is available in Teacher Pro. You can also clear the logo at any time.</li>
            <li><strong>Brand Watermark</strong> (freenametrace.com) can be shown or hidden in Pro.</li>
          </ul>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium text-charcoal">Classroom (Teacher Pro)</h2>
          <ul className="text-sm list-disc pl-5 space-y-1 text-charcoal/80">
            <li>Switch to <strong>Whole Class</strong> mode and click <strong>Class Adjustments</strong>.</li>
            <li>Paste a list of names (one per line), then fine‑tune <strong>Repetitions</strong> and <strong>Spacing</strong> for each student.</li>
            <li>Export options: <strong>All PDFs</strong>, <strong>Merged PDF</strong> (one file), or <strong>Zip</strong> (all PDFs in a zip).</li>
          </ul>
          <div className="mt-2 text-sm"><a href="/help/classroom" className="underline">See the Classroom Mode Guide</a></div>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium text-charcoal">Export & Printing</h2>
          <ul className="text-sm list-disc pl-5 space-y-1 text-charcoal/80">
            <li>Exported PDFs match the on‑screen preview (SVG‑first, WYSIWYG).</li>
            <li>Print at 100% scale, no “fit to page”, on US Letter or A4 as selected.</li>
            <li>For best results, use standard classroom paper and a fine‑tip marker.</li>
          </ul>
          <div className="mt-2 text-sm"><a href="/help/printing" className="underline">See the full Printing Guide</a></div>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium text-charcoal">Fonts</h2>
          <ul className="text-sm list-disc pl-5 space-y-1 text-charcoal/80">
            <li>To embed custom fonts in PDFs, place font files in <code>public/fonts</code> (e.g., <code>KGPrimaryDots.ttf</code>, <code>LearningCurve.ttf</code>).</li>
            <li>If a font is missing, the PDF will fall back to a standard font; add the font file and re‑export.</li>
          </ul>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium text-charcoal">Glossary & Parameters</h2>
          <div className="space-y-2 text-sm text-charcoal/80">
            <div>
              <div className="font-medium text-charcoal">Points (pt)</div>
              <p>Print measurement unit. 1 inch = 72pt. All line heights and spacing use pt for precision.</p>
            </div>
            <div>
              <div className="font-medium text-charcoal">Row Height</div>
              <p>Writing height per grade: Pre‑K 72pt (1"), Kinder 54pt (3/4"), Grade 1 36pt (1/2").</p>
            </div>
            <div>
              <div className="font-medium text-charcoal">Word Spacing (pt)</div>
              <p>Gap between words. Recommended ranges vary by grade to maintain rhythm and legibility.</p>
            </div>
            <div>
              <div className="font-medium text-charcoal">Density</div>
              <p>Repetitions per line. Higher density increases practice frequency but may reduce spacing.</p>
            </div>
            <div>
              <div className="font-medium text-charcoal">Line Style</div>
              <p>Standard: Blue top, Red mid/base with dashed midline. Clean: No guiding lines for advanced practice.</p>
            </div>
            <div>
              <div className="font-medium text-charcoal">Font Physics</div>
              <p>Internal font ratios controlling baseline and visual height to ensure print‑accurate scaling.</p>
            </div>
          </div>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium text-charcoal">Plans</h2>
          <ul className="text-sm list-disc pl-5 space-y-1 text-charcoal/80">
            <li><strong>Free</strong>: Preview with watermark.</li>
            <li><strong>Personal</strong>: Clean PDF, Cursive font, header title & info.</li>
            <li><strong>Teacher</strong>: Everything in Personal plus class tools, logo upload, merged/zip export.</li>
            <li>See full comparison: <a href="/compare-plans" className="underline">Compare plans</a>.</li>
          </ul>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium text-charcoal">Contact & Support</h2>
          <ul className="text-sm list-disc pl-5 space-y-1 text-charcoal/80">
            <li>Questions or feedback? Visit <a href="/contact" className="underline">Contact</a> or see <a href="/faq" className="underline">FAQ</a>.</li>
          </ul>
        </section>
      </div>
    </main>
  )
}
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Help & Guide · FreeNameTrace',
  description: 'Comprehensive guide with parameter definitions and best practices for name tracing worksheets.',
  keywords: ['name tracing guide', 'worksheet parameters', 'points (pt) explanation', 'zaner bloser handwriting'],
}

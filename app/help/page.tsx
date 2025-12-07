import React from 'react'

export default function HelpPage() {
  return (
    <main className="min-h-screen p-6 md:p-10 bg-[#FDFBF7] text-[#374151]">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold">FreeNameTrace Help</h1>
        <p className="mt-2 text-sm text-[#6B7280]">A simple guide for parents and teachers to make beautiful, printable name tracing worksheets.</p>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium">Quick Start</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li>Open the worksheet designer and enter the student name.</li>
            <li>Adjust <strong>Repetitions</strong> and <strong>Word Spacing (pt)</strong> for a comfortable layout.</li>
            <li>Click <strong>Download</strong> to save a ready-to-print PDF.</li>
          </ul>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium">Basic Settings</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li><strong>Paper Size</strong>: US Letter (8.5"×11") or A4.</li>
            <li><strong>Grade Level</strong>: Pre‑K / Kinder / Grade 1 — sets line height to match Zaner‑Bloser standards.</li>
            <li><strong>Font Style</strong>: Print (dots) or Cursive (requires Pro).</li>
          </ul>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium">Advanced Settings</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li><strong>Grid Lines</strong>: Toggle standard blue/red lines or clean layout.</li>
            <li><strong>Text Layout</strong>: Control repetitions per line and spacing in points (pt).
            </li>
          </ul>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium">Header & Branding</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li><strong>Custom Header Title</strong> and <strong>Header Info</strong> (Name/Date/Score) are available in Pro.</li>
            <li><strong>School Logo</strong> upload is available in Teacher Pro. You can also clear the logo at any time.</li>
            <li><strong>Brand Watermark</strong> (freenametrace.com) can be shown or hidden in Pro.</li>
          </ul>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium">Classroom (Teacher Pro)</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li>Switch to <strong>Whole Class</strong> mode and click <strong>Class Adjustments</strong>.</li>
            <li>Paste a list of names (one per line), then fine‑tune <strong>Repetitions</strong> and <strong>Spacing</strong> for each student.</li>
            <li>Export options: <strong>All PDFs</strong>, <strong>Merged PDF</strong> (one file), or <strong>Zip</strong> (all PDFs in a zip).</li>
          </ul>
          <div className="mt-2 text-sm"><a href="/help/classroom" className="underline">See the Classroom Mode Guide</a></div>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium">Export & Printing</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li>Exported PDFs match the on‑screen preview (SVG‑first, WYSIWYG).</li>
            <li>Print at 100% scale, no “fit to page”, on US Letter or A4 as selected.</li>
            <li>For best results, use standard classroom paper and a fine‑tip marker.</li>
          </ul>
          <div className="mt-2 text-sm"><a href="/help/printing" className="underline">See the full Printing Guide</a></div>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium">Fonts</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li>To embed custom fonts in PDFs, place font files in <code>public/fonts</code> (e.g., <code>KGPrimaryDots.ttf</code>, <code>LearningCurve.ttf</code>).</li>
            <li>If a font is missing, the PDF will fall back to a standard font; add the font file and re‑export.</li>
          </ul>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium">Plans</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li><strong>Free</strong>: Preview with watermark.</li>
            <li><strong>Personal</strong>: Clean PDF, Cursive font, header title & info.</li>
            <li><strong>Teacher</strong>: Everything in Personal plus class tools, logo upload, merged/zip export.</li>
            <li>See full comparison: <a href="/compare-plans" className="underline">Compare plans</a>.</li>
          </ul>
        </section>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium">Contact & Support</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li>Questions or feedback? Visit <a href="/contact" className="underline">Contact</a> or see <a href="/faq" className="underline">FAQ</a>.</li>
          </ul>
        </section>
      </div>
    </main>
  )
}

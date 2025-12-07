import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Printing Guide · FreeNameTrace',
  description: 'How to print name tracing worksheets correctly on US Letter or A4 with perfect scaling.',
}

export default function PrintingGuidePage() {
  return (
    <main className="min-h-screen p-6 md:p-10 bg-[#FDFBF7] text-[#374151]">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold">Printing Guide</h1>
        <p className="mt-2 text-sm text-[#6B7280]">Follow these steps to ensure accurate line heights and spacing on paper.</p>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium">Paper & Scale</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li>Select <strong>US Letter</strong> or <strong>A4</strong> in the designer to match your printer paper.</li>
            <li>In the print dialog, set <strong>Scale: 100%</strong> and disable <strong>Fit to page</strong> or <strong>Shrink to fit</strong>.</li>
            <li>Use portrait orientation and borderless printing off.</li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-medium">Recommended Materials</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li>Standard classroom copy paper.</li>
            <li>Fine‑tip marker or pencil for clean strokes.</li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-medium">Example Settings</h2>
          <div className="bg-white rounded border border-charcoal/10 p-3">
            <img src="/images/printing-settings.png" alt="Printer settings example: scale 100%, US Letter/A4" className="w-full h-auto" />
            <p className="mt-2 text-xs text-[#6B7280]">If your print dialog looks different, search for “Scale” or “Actual size”.</p>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-medium">Short Video</h2>
          <div className="aspect-video bg-white rounded border border-charcoal/10 overflow-hidden">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/VIDEO_ID_PRINTING"
              title="Printing Guide"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-medium">Troubleshooting</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li>Lines look too tall or short: check the paper size in the designer and print scale at 100%.</li>
            <li>Content clipped: ensure portrait orientation and disable borderless.</li>
          </ul>
        </section>
      </div>
    </main>
  )
}

import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Printing Guide · FreeNameTrace',
  description: 'How to print name tracing worksheets correctly on US Letter or A4 with perfect scaling for US/UK classrooms.',
  keywords: ['print name tracing', 'US Letter 8.5x11', 'A4 printing', 'scale 100%', 'actual size', 'classroom printing guide']
}

export default function PrintingGuidePage() {
  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold text-charcoal">Printing Guide</h1>
        <p className="mt-2 text-sm text-charcoal/60">Follow these steps to ensure accurate line heights and spacing on paper.</p>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium text-charcoal">Paper & Scale</h2>
          <ul className="text-sm list-disc pl-5 space-y-1 text-charcoal/80">
            <li>Select <strong>US Letter</strong> or <strong>A4</strong> in the designer to match your printer paper.</li>
            <li>In the print dialog, set <strong>Scale: 100%</strong> and disable <strong>Fit to page</strong> or <strong>Shrink to fit</strong>.</li>
            <li>Use portrait orientation and borderless printing off.</li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-medium text-charcoal">Quick Checklist</h2>
          <div className="bg-white rounded-xl border border-charcoal/10 p-4 text-sm text-charcoal/80">
            <ul className="list-disc pl-5 space-y-1">
              <li>Designer paper matches printer paper (US Letter or A4).</li>
              <li>Scale set to 100% or Actual Size.</li>
              <li>Portrait orientation, borderless off.</li>
              <li>Print color for guide lines, or grayscale with high contrast.</li>
              <li>Use standard weight classroom paper.</li>
            </ul>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-medium text-charcoal">Recommended Materials</h2>
          <ul className="text-sm list-disc pl-5 space-y-1 text-charcoal/80">
            <li>Standard classroom copy paper.</li>
            <li>Fine‑tip marker or pencil for clean strokes.</li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-medium text-charcoal">Example Settings</h2>
          <div className="bg-white rounded-xl border border-charcoal/10 p-3">
            <img src="/images/printing-settings.png" alt="Printer settings example: scale 100%, US Letter/A4" className="w-full h-auto" />
            <p className="mt-2 text-xs text-charcoal/60">If your print dialog looks different, search for “Scale” or “Actual size”.</p>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-medium text-charcoal">Platform Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-charcoal/10 p-3">
              <div className="text-sm font-medium text-charcoal">Chrome / Edge</div>
              <ul className="mt-2 text-sm list-disc pl-5 space-y-1 text-charcoal/80">
                <li>Destination: your printer</li>
                <li>Scale: Custom 100%</li>
                <li>Margins: Default</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl border border-charcoal/10 p-3">
              <div className="text-sm font-medium text-charcoal">Safari (macOS)</div>
              <ul className="mt-2 text-sm list-disc pl-5 space-y-1 text-charcoal/80">
                <li>Scale: 100%</li>
                <li>Paper Size: US Letter or A4</li>
                <li>Uncheck “Scale to fit”</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl border border-charcoal/10 p-3">
              <div className="text-sm font-medium text-charcoal">Adobe Acrobat</div>
              <ul className="mt-2 text-sm list-disc pl-5 space-y-1 text-charcoal/80">
                <li>Page Sizing: Actual Size</li>
                <li>Orientation: Portrait</li>
                <li>Print in Color</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-medium text-charcoal">Short Video</h2>
          <div className="aspect-video bg-white rounded-xl border border-charcoal/10 overflow-hidden">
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
          <h2 className="text-lg font-medium text-charcoal">Troubleshooting</h2>
          <ul className="text-sm list-disc pl-5 space-y-1 text-charcoal/80">
            <li>Lines look too tall or short: check the paper size in the designer and print scale at 100%.</li>
            <li>Content clipped: ensure portrait orientation and disable borderless.</li>
            <li>PDF looks different: open in a desktop PDF viewer and print at Actual Size.</li>
            <li>Colors too light: switch to grayscale with high contrast or increase printer density.</li>
            <li>Class pack mis‑aligned: confirm each worksheet paper size before merging or batch printing.</li>
          </ul>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
          '@context':'https://schema.org',
          '@type':'HowTo',
          'name':'Print name tracing worksheets at exact scale',
          'step':[
            { '@type':'HowToStep', 'name':'Choose paper size', 'text':'Select US Letter or A4 in the designer to match your printer.' },
            { '@type':'HowToStep', 'name':'Open print dialog', 'text':'In your browser or PDF viewer, open the print dialog.' },
            { '@type':'HowToStep', 'name':'Set scale', 'text':'Set Scale to 100% or Actual Size. Disable Fit to page.' },
            { '@type':'HowToStep', 'name':'Check orientation', 'text':'Use Portrait orientation; borderless printing off.' },
            { '@type':'HowToStep', 'name':'Print', 'text':'Print on standard classroom paper with color or high‑contrast grayscale.' }
          ]
        })}} />
      </div>
    </main>
  )
}

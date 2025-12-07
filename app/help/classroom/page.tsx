import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Classroom Mode · FreeNameTrace',
  description: 'How teachers can batch-generate worksheets, adjust per student, and export PDFs.',
}

export default function ClassroomGuidePage() {
  return (
    <main className="min-h-screen p-6 md:p-10 bg-[#FDFBF7] text-[#374151]">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold">Classroom Mode (Teacher Pro)</h1>
        <p className="mt-2 text-sm text-[#6B7280]">A quick tour of batch generation, per‑student tuning, and export options.</p>

        <section className="mt-6 space-y-2">
          <h2 className="text-lg font-medium">Workflow</h2>
          <ol className="text-sm list-decimal pl-5 space-y-1">
            <li>Switch to <strong>Whole Class</strong> mode.</li>
            <li>Click <strong>Class Adjustments</strong> to open the panel.</li>
            <li>Paste a list of names (one per line).</li>
            <li>For each student, adjust <strong>Repetitions</strong> and <strong>Word Spacing (pt)</strong>.</li>
            <li>Preview updates instantly; export per student or all at once.</li>
          </ol>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-medium">Export Options</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li><strong>Export All</strong>: individual PDFs per student.</li>
            <li><strong>Export All (Merged PDF)</strong>: one multi‑page PDF.</li>
            <li><strong>Export Zip</strong>: zip archive containing all PDFs.</li>
          </ul>
          <div className="bg-white rounded border border-charcoal/10 p-3 mt-3">
            <img src="/images/class-adjustments.png" alt="Class Adjustments panel with list and preview" className="w-full h-auto" />
            <p className="mt-2 text-xs text-[#6B7280]">Use the left list to fine‑tune, and the right preview to confirm layout.</p>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-medium">Short Video</h2>
          <div className="aspect-video bg-white rounded border border-charcoal/10 overflow-hidden">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/VIDEO_ID_CLASSROOM"
              title="Classroom Mode Walkthrough"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-medium">Tips</h2>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li>Long names: reduce <strong>Repetitions</strong> or increase <strong>Word Spacing</strong> slightly.</li>
            <li>Kinder vs. Grade 1: spacing ranges differ; adjust within the suggested range per grade.</li>
            <li>Logo upload is Teacher‑only; keep it simple and high‑contrast.</li>
          </ul>
        </section>
      </div>
    </main>
  )
}

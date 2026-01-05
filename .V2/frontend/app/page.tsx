"use client"
import { useState } from 'react'
import { MetadataProvider, useMetadata } from '@state/MetadataContext'
import ControlPanel from '@components/ControlPanel'
import Preview from '@components/Preview'

export default function Page() {
  return (
    <MetadataProvider>
      <EditorShell />
    </MetadataProvider>
  )
}

function EditorShell() {
  const { metadata } = useMetadata()
  const [zoom, setZoom] = useState<number>(1)

  return (
    <main className="min-h-screen grid grid-cols-1 md:grid-cols-[340px_1fr]">
      <section className="border-r border-neutral-200 p-3 md:p-4 bg-[#fffaf2]">
        <ControlPanel />
      </section>
      <section className="p-3 md:p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm text-[#2c2c2c]/70">Real‑time Preview</div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-[#2c2c2c]/70">Zoom</label>
            <input type="range" min={0.5} max={2} step={0.1} value={zoom} onChange={(e) => setZoom(parseFloat(e.target.value))} />
            <span className="text-sm text-[#2c2c2c]/70">{Math.round(zoom * 100)}%</span>
          </div>
        </div>
        <Preview zoom={zoom} />
      </section>
    </main>
  )
}

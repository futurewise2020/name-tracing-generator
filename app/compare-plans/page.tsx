import React from 'react'
import type { Metadata } from 'next'
import { PLAN_FEATURES, PLAN_SUPPORT } from '../../src/lib/plans'

export const metadata: Metadata = {
  title: 'Compare Plans · FreeNameTrace',
  description: 'Feature comparison across Free, Personal, and Teacher plans for name tracing worksheets.',
}

export default function ComparePlansPage() {
  const Cell = ({ ok, variant }: { ok: boolean; variant: 'free' | 'personal' | 'teacher' }) => {
    const okStyle = variant === 'teacher' ? 'bg-violet-50 text-violet-700' : 'bg-emerald/10 text-emerald'
    const nopeStyle = 'bg-gray-100 text-charcoal/50'
    return (
      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold inline-block ${ok ? okStyle : nopeStyle}`}>{ok ? 'Included' : '—'}</span>
    )
  }
  const Row = ({ label, free, personal, teacher }: { label: string; free: boolean; personal: boolean; teacher: boolean }) => (
    <tr className="border-t">
      <td className="p-3 text-sm text-charcoal/80">{label}</td>
      <td className="p-3 text-center"><Cell ok={free} variant="free" /></td>
      <td className="p-3 text-center"><Cell ok={personal} variant="personal" /></td>
      <td className="p-3 text-center"><Cell ok={teacher} variant="teacher" /></td>
    </tr>
  )

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-charcoal/10 shadow-2xl">
        <div className="p-6 border-b">
          <h1 className="text-xl font-semibold text-charcoal">Plan Comparison</h1>
          <p className="text-sm text-charcoal/60 mt-2">Feature availability across Free, Personal, and Teacher tiers</p>
        </div>
        <div className="p-4">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left p-3 text-charcoal/70">Feature</th>
                <th className="text-center p-3 text-charcoal/70">Free</th>
                <th className="text-center p-3 text-charcoal/70">Personal</th>
                <th className="text-center p-3 text-charcoal/70">Teacher</th>
              </tr>
            </thead>
            <tbody>
              {PLAN_FEATURES.map(f => (
                <Row key={f.key} label={f.label} free={PLAN_SUPPORT.FREE[f.key]} personal={PLAN_SUPPORT.PERSONAL[f.key]} teacher={PLAN_SUPPORT.TEACHER[f.key]} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}

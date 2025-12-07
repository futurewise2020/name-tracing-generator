import React from 'react'
import { PLAN_FEATURES, PLAN_SUPPORT } from '../../src/lib/plans'
import { GUMROAD_IDS } from '../../src/lib/config'

export default function PricingPage() {
  const personalUrl = GUMROAD_IDS.PERSONAL ? `https://gumroad.com/l/${GUMROAD_IDS.PERSONAL}` : ''
  const teacherUrl = GUMROAD_IDS.TEACHER ? `https://gumroad.com/l/${GUMROAD_IDS.TEACHER}` : ''
  return (
    <main className="min-h-screen p-6 md:p-10 bg-[#FDFBF7] text-[#374151]">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Choose Your Plan</h1>
            <p className="mt-2 text-sm text-[#6B7280]">Start free. Upgrade anytime for more tools for parents and classrooms.</p>
          </div>
          <a href="/" className="px-4 py-2 rounded bg-emerald text-white text-sm">Create Worksheet</a>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg border border-charcoal/10 p-4">
            <div className="flex items-center justify-between">
              <div className="text-lg font-medium">Personal</div>
              <div className="text-emerald text-2xl font-semibold">$5</div>
            </div>
            <div className="mt-3 space-y-1 text-sm">
              {PLAN_FEATURES.map(f => (
                <div key={`p-${f.key}`} className="flex items-center justify-between"><span>{f.label}</span><span>{PLAN_SUPPORT.PERSONAL[f.key] ? '✅' : '❌'}</span></div>
              ))}
            </div>
            {personalUrl ? (
              <a href={personalUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block w-full text-center px-4 py-2 rounded bg-emerald text-white">Upgrade</a>
            ) : (
              <button className="mt-4 w-full px-4 py-2 rounded bg-emerald/60 text-white" disabled>Unavailable</button>
            )}
          </div>

          <div className="bg-white rounded-lg border border-charcoal/10 p-4">
            <div className="flex items-center justify-between">
              <div className="text-lg font-medium">Teacher</div>
              <div className="text-violet-600 text-2xl font-semibold">$19</div>
            </div>
            <div className="mt-3 space-y-1 text-sm">
              {PLAN_FEATURES.map(f => (
                <div key={`t-${f.key}`} className="flex items-center justify-between"><span>{f.label}</span><span>{PLAN_SUPPORT.TEACHER[f.key] ? '✅' : '❌'}</span></div>
              ))}
            </div>
            {teacherUrl ? (
              <a href={teacherUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block w-full text-center px-4 py-2 rounded bg-violet-600 text-white">Upgrade</a>
            ) : (
              <button className="mt-4 w-full px-4 py-2 rounded bg-violet-600/60 text-white" disabled>Unavailable</button>
            )}
          </div>
        </div>

        <div className="mt-6 text-sm">
          <a href="/compare-plans" className="underline">Compare plans</a>
        </div>
      </div>
    </main>
  )
}

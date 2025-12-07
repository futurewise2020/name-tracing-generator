import React from 'react'
import { PLAN_FEATURES, PLAN_SUPPORT } from '../../src/lib/plans'
import { GUMROAD_IDS } from '../../src/lib/config'
import { CreditCard } from 'lucide-react'

export default function PricingPage() {
  const personalUrl = GUMROAD_IDS.PERSONAL ? `https://gumroad.com/l/${GUMROAD_IDS.PERSONAL}` : ''
  const teacherUrl = GUMROAD_IDS.TEACHER ? `https://gumroad.com/l/${GUMROAD_IDS.TEACHER}` : ''
  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-charcoal">Choose Your Plan</h1>
            <p className="mt-2 text-sm text-charcoal/60">Start free. Upgrade anytime for more tools for parents and classrooms.</p>
          </div>
          <a href="/" className="px-4 py-2 rounded-xl border border-charcoal/20 hover:border-emerald hover:text-emerald text-sm">Create Worksheet</a>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-charcoal/10 bg-white p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-charcoal">Free</div>
              <div className="text-charcoal/60 text-xl font-semibold">$0</div>
            </div>
            <div className="mt-3 space-y-2">
              {PLAN_FEATURES.map(f => (
                <div key={`f-${f.key}`} className="flex items-center justify-between text-sm">
                  <span className="text-charcoal/80">{f.label}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${PLAN_SUPPORT.FREE[f.key] ? 'bg-emerald/10 text-emerald' : 'bg-gray-100 text-charcoal/50'}`}>{PLAN_SUPPORT.FREE[f.key] ? 'Included' : '—'}</span>
                </div>
              ))}
            </div>
            <a href="/" className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-charcoal/20 text-charcoal hover:border-emerald hover:text-emerald font-semibold">Get Started</a>
          </div>

          <div className="rounded-xl border border-charcoal/10 bg-white p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-charcoal">Personal</div>
              <div className="text-emerald text-xl font-semibold">$5</div>
            </div>
            <div className="mt-3 space-y-2">
              {PLAN_FEATURES.map(f => (
                <div key={`p-${f.key}`} className="flex items-center justify-between text-sm">
                  <span className="text-charcoal/80">{f.label}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${PLAN_SUPPORT.PERSONAL[f.key] ? 'bg-emerald/10 text-emerald' : 'bg-gray-100 text-charcoal/50'}`}>{PLAN_SUPPORT.PERSONAL[f.key] ? 'Included' : '—'}</span>
                </div>
              ))}
            </div>
            {personalUrl ? (
              <a href={personalUrl} target="_blank" rel="noopener noreferrer" className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-emerald text-white font-semibold"><CreditCard size={16} /> Upgrade</a>
            ) : (
              <button className="mt-4 w-full px-4 py-2 rounded-xl bg-emerald/60 text-white" disabled>Unavailable</button>
            )}
          </div>

          <div className="relative rounded-xl border border-charcoal/10 bg-white p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-charcoal">Teacher</div>
              <div className="text-violet-600 text-xl font-semibold">$19</div>
            </div>
            <div className="absolute -top-2 right-3 px-2 py-1 rounded-full bg-violet-600 text-white text-xs font-semibold shadow-md">Best for Classrooms</div>
            <div className="mt-3 space-y-2">
              {PLAN_FEATURES.map(f => (
                <div key={`t-${f.key}`} className="flex items-center justify-between text-sm">
                  <span className="text-charcoal/80">{f.label}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${PLAN_SUPPORT.TEACHER[f.key] ? 'bg-violet-50 text-violet-700' : 'bg-gray-100 text-charcoal/50'}`}>{PLAN_SUPPORT.TEACHER[f.key] ? 'Included' : '—'}</span>
                </div>
              ))}
            </div>
            {teacherUrl ? (
              <a href={teacherUrl} target="_blank" rel="noopener noreferrer" className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white font-semibold"><CreditCard size={16} /> Upgrade</a>
            ) : (
              <button className="mt-4 w-full px-4 py-2 rounded-xl bg-violet-600/60 text-white" disabled>Unavailable</button>
            )}
          </div>
        </div>

        <div className="mt-6 text-sm">
          <a href="/compare-plans" className="text-charcoal/60 hover:text-emerald underline">Compare plans</a>
        </div>

        <div className="mt-10 max-w-5xl mx-auto">
          <h2 className="text-lg font-semibold text-charcoal">Frequently Asked Questions</h2>
          <div className="mt-3 space-y-2">
            <details className="rounded-xl border border-charcoal/10 bg-white p-3">
              <summary className="cursor-pointer text-sm font-medium text-charcoal">What’s included in Personal vs Teacher?</summary>
              <div className="mt-2 text-sm text-charcoal/80">Personal unlocks clean PDFs, cursive, and custom headers; Teacher adds class batch tools, logo upload, merged and zip export.</div>
            </details>
            <details className="rounded-xl border border-charcoal/10 bg-white p-3">
              <summary className="cursor-pointer text-sm font-medium text-charcoal">How do I upgrade?</summary>
              <div className="mt-2 text-sm text-charcoal/80">Click Upgrade to purchase on Gumroad. Then open the app and enter your license key to unlock features.</div>
            </details>
            <details className="rounded-xl border border-charcoal/10 bg-white p-3">
              <summary className="cursor-pointer text-sm font-medium text-charcoal">Do PDFs match the on‑screen preview?</summary>
              <div className="mt-2 text-sm text-charcoal/80">Yes. The preview is raw SVG and export uses svg2pdf.js, ensuring strict WYSIWYG accuracy.</div>
            </details>
          </div>
        </div>
      </div>
    </main>
  )
}

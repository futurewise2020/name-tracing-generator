import React from 'react'
import { PLAN_FEATURES, PLAN_SUPPORT } from '../../src/lib/plans'
import { GUMROAD_IDS } from '../../src/lib/config'
import { CreditCard } from 'lucide-react'

export default function PricingPage() {
  const personalUrl = ''
  const teacherUrl = ''
  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-charcoal">All Features Are Free</h1>
            <p className="mt-2 text-sm text-charcoal/60">You now have access to all Pro tools. No upgrade required.</p>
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
              <div className="text-emerald text-xl font-semibold">$0</div>
            </div>
            <div className="mt-3 space-y-2">
              {PLAN_FEATURES.map(f => (
                <div key={`p-${f.key}`} className="flex items-center justify-between text-sm">
                  <span className="text-charcoal/80">{f.label}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${PLAN_SUPPORT.PERSONAL[f.key] ? 'bg-emerald/10 text-emerald' : 'bg-gray-100 text-charcoal/50'}`}>{PLAN_SUPPORT.PERSONAL[f.key] ? 'Included' : '—'}</span>
                </div>
              ))}
            </div>
            <a href="/" className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-emerald text-emerald font-semibold">Start Using</a>
          </div>

          <div className="relative rounded-xl border border-charcoal/10 bg-white p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-charcoal">Teacher</div>
              <div className="text-violet-600 text-xl font-semibold">$0</div>
            </div>
            <div className="absolute -top-2 right-3 px-2 py-1 rounded-full bg-violet-600 text-white text-xs font-semibold shadow-md">All Included</div>
            <div className="mt-3 space-y-2">
              {PLAN_FEATURES.map(f => (
                <div key={`t-${f.key}`} className="flex items-center justify-between text-sm">
                  <span className="text-charcoal/80">{f.label}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${PLAN_SUPPORT.TEACHER[f.key] ? 'bg-violet-50 text-violet-700' : 'bg-gray-100 text-charcoal/50'}`}>{PLAN_SUPPORT.TEACHER[f.key] ? 'Included' : '—'}</span>
                </div>
              ))}
            </div>
            <a href="/" className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-violet-600 text-violet-700 font-semibold">Start Using</a>
          </div>
        </div>

        <div className="mt-6 text-sm text-charcoal/60">No upgrade required. Everything is included for free.</div>

        <div className="mt-10 max-w-5xl mx-auto">
          <h2 className="text-lg font-semibold text-charcoal">Frequently Asked Questions</h2>
          <div className="mt-3 space-y-2">
            <details className="rounded-xl border border-charcoal/10 bg-white p-3">
              <summary className="cursor-pointer text-sm font-medium text-charcoal">Are all features free?</summary>
              <div className="mt-2 text-sm text-charcoal/80">Yes. You have full access to cursive fonts, clean PDFs, custom headers, class batch export, and more — at no cost.</div>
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

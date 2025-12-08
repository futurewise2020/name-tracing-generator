import { GUMROAD_PERMALINK } from '../lib/config'
import { PLAN_FEATURES, PLAN_SUPPORT } from '../lib/plans'
import { X, CreditCard } from 'lucide-react'

export interface PricingModalProps {
  onClose: () => void
}

export function PricingModal({ onClose }: PricingModalProps) {
  const purchaseUrl = ''
  const personalUrl = ''
  const teacherUrl = ''
  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-2xl rounded-2xl border border-charcoal/10 bg-white shadow-2xl p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="text-lg font-semibold text-charcoal">All Features Are Free</div>
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="p-2 rounded hover:bg-gray-100 text-charcoal/70"><X size={18} /></button>
          </div>
        </div>
        <div className="text-xs text-charcoal/60">You now have access to all Pro tools. No upgrade required.</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="rounded-xl border border-charcoal/10 p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium">Personal</div>
              <div className="text-emerald text-xl font-semibold">$0</div>
            </div>
            <div className="mt-3 space-y-2">
              {PLAN_FEATURES.map(f => (
                <div key={f.key} className="flex items-center justify-between text-sm">
                  <span className="text-charcoal/80">{f.label}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${PLAN_SUPPORT.PERSONAL[f.key] ? 'bg-emerald/10 text-emerald' : 'bg-gray-100 text-charcoal/50'}`}>{PLAN_SUPPORT.PERSONAL[f.key] ? 'Included' : '—'}</span>
                </div>
              ))}
            </div>
            <a href="/" className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-emerald text-emerald font-semibold">Start Using</a>
          </div>
          <div className="rounded-xl border border-charcoal/10 p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium">Teacher</div>
              <div className="text-violet-600 text-xl font-semibold">$0</div>
            </div>
            <div className="mt-3 space-y-2">
              {PLAN_FEATURES.map(f => (
                <div key={f.key} className="flex items-center justify-between text-sm">
                  <span className="text-charcoal/80">{f.label}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${PLAN_SUPPORT.TEACHER[f.key] ? 'bg-violet-50 text-violet-700' : 'bg-gray-100 text-charcoal/50'}`}>{PLAN_SUPPORT.TEACHER[f.key] ? 'Included' : '—'}</span>
                </div>
              ))}
            </div>
            <a href="/" className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-violet-600 text-violet-700 font-semibold">Start Using</a>
          </div>
        </div>
        <div className="mt-3 text-xs text-charcoal/60">Enjoy full access: cursive fonts, clean PDFs, custom headers, class batch export, and more.</div>
      </div>
    </div>
  )
}

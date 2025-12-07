import { GUMROAD_IDS } from '../lib/config'
import { PLAN_FEATURES, PLAN_SUPPORT } from '../lib/plans'

export interface PricingModalProps {
  onClose: () => void
}

export function PricingModal({ onClose }: PricingModalProps) {
  const personalUrl = GUMROAD_IDS.PERSONAL ? `https://gumroad.com/l/${GUMROAD_IDS.PERSONAL}` : ''
  const teacherUrl = GUMROAD_IDS.TEACHER ? `https://gumroad.com/l/${GUMROAD_IDS.TEACHER}` : ''
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4 z-50">
      <div className="card p-6 max-w-2xl w-full">
        <div className="flex items-center justify-between mb-4">
          <div className="text-xl font-semibold">Choose Your Plan</div>
          <a href="/compare-plans" className="text-xs underline">Compare plans</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card p-4">
            <div className="text-lg font-medium">Personal</div>
            <div className="text-emerald text-2xl font-semibold">$5</div>
            <div className="mt-2 text-sm space-y-1">
              {PLAN_FEATURES.map(f => (
                <div key={f.key} className="flex items-center justify-between"><span>{f.label}</span><span>{PLAN_SUPPORT.PERSONAL[f.key] ? '✅' : '❌'}</span></div>
              ))}
            </div>
            {personalUrl ? (
              <a href={personalUrl} target="_blank" rel="noopener noreferrer" className="mt-3 px-4 py-2 rounded bg-emerald text-white w-full text-center inline-block">Upgrade</a>
            ) : (
              <button className="mt-3 px-4 py-2 rounded bg-emerald/60 text-white w-full" disabled>Unavailable</button>
            )}
          </div>
          <div className="card p-4">
            <div className="text-lg font-medium">Teacher</div>
            <div className="text-violet-600 text-2xl font-semibold">$19</div>
            <div className="mt-2 text-sm space-y-1">
              {PLAN_FEATURES.map(f => (
                <div key={f.key} className="flex items-center justify-between"><span>{f.label}</span><span>{PLAN_SUPPORT.TEACHER[f.key] ? '✅' : '❌'}</span></div>
              ))}
            </div>
            {teacherUrl ? (
              <a href={teacherUrl} target="_blank" rel="noopener noreferrer" className="mt-3 px-4 py-2 rounded bg-violet-600 text-white w-full text-center inline-block">Upgrade</a>
            ) : (
              <button className="mt-3 px-4 py-2 rounded bg-violet-600/60 text-white w-full" disabled>Unavailable</button>
            )}
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded border border-charcoal/20">Close</button>
        </div>
        <div className="mt-2 text-xs text-charcoal/60">After purchase, click "Enter License" and paste your Gumroad license key to unlock.</div>
      </div>
    </div>
  )
}

export interface UpgradeModalProps {
  onClose: () => void
}

export function UpgradeModal({ onClose }: UpgradeModalProps) {
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
      <div className="card p-6 max-w-sm w-full">
        <div className="text-lg font-medium mb-2">Upgrade Bundle</div>
        <div className="text-sm mb-4">Teacher Tools (Custom Title & Logo Upload) are Pro features. Upgrade to unlock all.</div>
        <div className="flex gap-3">
          <a href="/pricing" className="px-4 py-2 rounded bg-emerald text-white">View Plans</a>
          <button onClick={onClose} className="px-4 py-2 rounded border border-charcoal/20">Later</button>
        </div>
      </div>
    </div>
  )
}

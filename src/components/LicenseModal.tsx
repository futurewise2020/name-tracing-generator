import { useState } from 'react'

export interface LicenseModalProps {
  onClose: () => void
  onVerified: (tier: 'PERSONAL' | 'TEACHER', key: string) => void
}

export function LicenseModal({ onClose, onVerified }: LicenseModalProps) {
  const [key, setKey] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/verify-license', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ license_key: key }),
      })
      const data = await res.json()
      if (data.success && (data.tier === 'PERSONAL' || data.tier === 'TEACHER')) {
        onVerified(data.tier, key)
        onClose()
      } else {
        setError(String(data.error || 'Invalid license key. Please check and try again.'))
      }
    } catch {
      setError('Verification failed. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4 z-50">
      <div className="card p-6 max-w-md w-full">
        <div className="text-lg font-medium mb-3">Enter License Key</div>
        <input value={key} onChange={(e) => setKey(e.target.value)} placeholder="Paste your Gumroad license key" className="px-3 py-2 rounded border border-charcoal/20 bg-white w-full" />
        {error && <div className="text-sm text-red-600 mt-2">{error}</div>}
        <div className="flex gap-3 mt-4">
          <button onClick={submit} disabled={loading || !key} className="px-4 py-2 rounded bg-emerald text-white disabled:opacity-60">{loading ? 'Verifying...' : 'Verify'}</button>
          <button onClick={onClose} className="px-4 py-2 rounded border border-charcoal/20">Cancel</button>
        </div>
      </div>
    </div>
  )
}

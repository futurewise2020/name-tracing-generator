import { useState } from 'react'
import { KeyRound, X } from 'lucide-react'
import { verifyLicense } from '../lib/gumroad'
import { verifyLicenseToken } from '../lib/licenseToken'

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
      const isToken = key.includes('.') && key.split('.').length === 3
      if (isToken) {
        const tok = await verifyLicenseToken(key)
        if (tok.success && (tok.tier === 'PERSONAL' || tok.tier === 'TEACHER')) {
          try {
            localStorage.setItem('nametrack_license', JSON.stringify({
              key,
              tier: tok.tier,
              date: new Date().toISOString()
            }))
          } catch {}
          onVerified(tok.tier, key)
          onClose()
          return
        } else {
          setError(tok.error || 'Invalid token.')
          return
        }
      }

      const res = await verifyLicense(key)
      if (res.success && (res.tier === 'PERSONAL' || res.tier === 'TEACHER')) {
        try {
          localStorage.setItem('nametrack_license', JSON.stringify({
            key: res.license_key,
            tier: res.tier,
            date: new Date().toISOString()
          }))
        } catch {}
        
        onVerified(res.tier, key)
        onClose()
      } else {
        setError(res.error || 'Invalid license key. Please check and try again.')
      }
    } catch {
      setError('Verification failed. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-md rounded-2xl border border-charcoal/10 bg-white shadow-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-lg font-semibold text-charcoal">
            <KeyRound size={18} className="text-emerald" />
            <span>Enter License Key</span>
          </div>
          <button onClick={onClose} className="p-2 rounded hover:bg-gray-100 text-charcoal/70">
            <X size={18} />
          </button>
        </div>
        <div className="mt-2 text-xs text-charcoal/60">Paste your Gumroad license to unlock Pro features.</div>
        <div className="mt-4">
          <input
            value={key}
            onChange={(e) => setKey(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !loading && key.trim()) submit() }}
            placeholder="Gumroad license key"
            className="w-full px-3 py-2 rounded-lg border border-charcoal/20 focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/20 text-sm"
          />
          {error && <div className="text-xs text-red-600 mt-2">{error}</div>}
        </div>
        <div className="mt-4 flex gap-2">
          <button
            onClick={submit}
            disabled={loading || !key.trim()}
            className="flex-1 py-2 rounded-xl bg-emerald text-white font-semibold disabled:opacity-60"
          >
            {loading ? 'Verifying…' : 'Verify & Unlock'}
          </button>
          <button onClick={onClose} className="px-4 py-2 rounded-xl border border-charcoal/20">Cancel</button>
        </div>
        <div className="mt-3 text-xs text-charcoal/60">Need help? Visit <a href="/help" className="text-emerald underline">Help Center</a>.</div>
      </div>
    </div>
  )
}

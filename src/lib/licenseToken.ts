export type LicenseTier = 'FREE' | 'PERSONAL' | 'TEACHER'
export interface LicenseTokenPayload { tier: LicenseTier; exp: number; email?: string; name?: string }
import { LICENSE_PUBLIC_KEY_PEM } from './config'

const te = new TextEncoder()

const base64urlToUint8 = (s: string): Uint8Array => {
  const p = s.replace(/-/g, '+').replace(/_/g, '/')
  const pad = p.length % 4 === 0 ? '' : '='.repeat(4 - (p.length % 4))
  const b = atob(p + pad)
  const a = new Uint8Array(b.length)
  for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i)
  return a
}

const pemToSpki = (pem: string): ArrayBuffer => {
  const clean = pem.replace(/-----BEGIN PUBLIC KEY-----/, '').replace(/-----END PUBLIC KEY-----/, '').replace(/\s+/g, '')
  const raw = atob(clean)
  const a = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i++) a[i] = raw.charCodeAt(i)
  return a.buffer
}

export async function verifyLicenseToken(token: string): Promise<{ success: boolean; tier: LicenseTier; error?: string; payload?: LicenseTokenPayload }>{
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return { success: false, tier: 'FREE', error: 'Invalid token format' }
    if (!LICENSE_PUBLIC_KEY_PEM) return { success: false, tier: 'FREE', error: 'System missing public key' }
    const header = JSON.parse(new TextDecoder().decode(base64urlToUint8(parts[0]))) as Record<string, unknown>
    const payload = JSON.parse(new TextDecoder().decode(base64urlToUint8(parts[1]))) as LicenseTokenPayload
    const sig = base64urlToUint8(parts[2])
    const data = te.encode(parts[0] + '.' + parts[1])
    const key = await crypto.subtle.importKey('spki', pemToSpki(LICENSE_PUBLIC_KEY_PEM), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify'])
    const ok = await crypto.subtle.verify({ name: 'RSASSA-PKCS1-v1_5' }, key, sig as unknown as BufferSource, data as unknown as BufferSource)
    if (!ok) return { success: false, tier: 'FREE', error: 'Invalid token signature' }
    if (!payload || (payload.tier !== 'PERSONAL' && payload.tier !== 'TEACHER')) return { success: false, tier: 'FREE', error: 'Invalid token payload' }
    const now = Math.floor(Date.now() / 1000)
    if (typeof payload.exp !== 'number' || payload.exp < now) return { success: false, tier: 'FREE', error: 'Token expired' }
    return { success: true, tier: payload.tier, payload }
  } catch {
    return { success: false, tier: 'FREE', error: 'Token verification failed' }
  }
}

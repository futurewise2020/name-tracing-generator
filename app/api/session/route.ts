import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import crypto from 'crypto'

async function verifyWithGumroad(license_key: string, productRef: string, access_token?: string) {
  const url = 'https://api.gumroad.com/v2/licenses/verify'
  const params = new URLSearchParams()
  params.set('license_key', license_key)
  const useId = /^\d+$/.test(productRef) || /={1,2}$/.test(productRef) || productRef.includes('_')
  if (useId) params.set('product_id', productRef)
  else params.set('product_permalink', productRef)
  if (access_token) params.set('access_token', access_token)
  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded',
    'Accept': 'application/json',
    'Accept-Encoding': 'identity',
    'User-Agent': 'FreeNameTrace/1.0 (+https://freenametrace.com)'
  }
  const attempts = [35000, 20000]
  for (let i = 0; i < attempts.length; i++) {
    try {
      const ac = new AbortController()
      const to = setTimeout(() => ac.abort(), attempts[i])
      const res = await fetch(url, { method: 'POST', headers, body: params.toString(), signal: ac.signal })
      clearTimeout(to)
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (i === attempts.length - 1) return { success: false, raw: data }
        await new Promise(r => setTimeout(r, 500 * (i + 1)))
        continue
      }
      const valid = Boolean((data as any)?.success)
      return { success: valid, raw: data }
    } catch (e: any) {
      const msgRaw = typeof e?.message === 'string' ? e.message : 'Network error contacting Gumroad'
      const msg = /aborted/i.test(msgRaw) ? 'Network timeout contacting Gumroad' : msgRaw
      if (i === attempts.length - 1) return { success: false, raw: { message: msg } }
      await new Promise(r => setTimeout(r, 600 * (i + 1)))
    }
  }
  return { success: false, raw: { message: 'Unknown network error' } }
}

interface SessionPayload { tier: 'PERSONAL' | 'TEACHER'; exp: number }

function verify(token: string, secret: string): SessionPayload | null {
  const parts = token.split('.')
  if (parts.length !== 2) return null
  const raw = parts[0]
  const sig = parts[1]
  const expect = crypto.createHmac('sha256', secret).update(raw).digest('hex')
  if (expect !== sig) return null
  try {
    const payload = JSON.parse(raw) as SessionPayload
    if (!payload || !payload.tier || !payload.exp) return null
    if (Date.now() > payload.exp) return null
    return payload
  } catch {
    return null
  }
}

export async function GET() {
  try {
    const secret = process.env.SESSION_SECRET || ''
    const c = cookies()
    const token = c.get('pro_session')?.value || ''
    if (!secret || !token) return NextResponse.json({ active: false, tier: 'FREE' })
    const payload = verify(token, secret)
    if (payload) {
      const near = payload.exp - Date.now() <= 3 * 24 * 60 * 60 * 1000
      if (!near) return NextResponse.json({ active: true, tier: payload.tier })
    }
    const refresh = c.get('pro_refresh')?.value || ''
    if (!refresh) return NextResponse.json({ active: !!payload, tier: payload ? payload.tier : 'FREE' })
    const parts = refresh.split('.')
    if (parts.length !== 2) return NextResponse.json({ active: !!payload, tier: payload ? payload.tier : 'FREE' })
    const raw = parts[0]
    const sig = parts[1]
    const expect = crypto.createHmac('sha256', secret).update(raw).digest('hex')
    if (expect !== sig) return NextResponse.json({ active: !!payload, tier: payload ? payload.tier : 'FREE' })
    let cfg: { license: string; productRef: string } | null = null
    try { cfg = JSON.parse(raw) } catch {}
    if (!cfg?.license || !cfg.productRef) return NextResponse.json({ active: !!payload, tier: payload ? payload.tier : 'FREE' })
    const k = crypto.createHash('sha256').update(secret).digest()
    const [ivB64, tagB64, ctB64] = cfg.license.split('.')
    if (!ivB64 || !tagB64 || !ctB64) return NextResponse.json({ active: !!payload, tier: payload ? payload.tier : 'FREE' })
    try {
      const iv = Buffer.from(ivB64, 'base64')
      const tag = Buffer.from(tagB64, 'base64')
      const ct = Buffer.from(ctB64, 'base64')
      const d = crypto.createDecipheriv('aes-256-gcm', k, iv)
      d.setAuthTag(tag)
      const license_key = Buffer.concat([d.update(ct), d.final()]).toString('utf8')
      const access_token = process.env.GUMROAD_ACCESS_TOKEN || ''
      const v = await verifyWithGumroad(license_key, cfg.productRef, access_token || undefined)
      const isValid = v.success && !(v.raw?.purchase?.refunded || v.raw?.purchase?.chargebacked || v.raw?.purchase?.cancelled || v.raw?.purchase?.subscription_cancelled)
      if (!isValid) return NextResponse.json({ active: !!payload, tier: payload ? payload.tier : 'FREE' })
      const variantsText = String(v.raw?.purchase?.variants || '').toLowerCase()
      const tierSel: 'PERSONAL' | 'TEACHER' = variantsText.includes('teacher') ? 'TEACHER' : 'PERSONAL'
      const newPayload = { tier: tierSel, exp: Date.now() + 90 * 24 * 60 * 60 * 1000 }
      const rawNew = JSON.stringify(newPayload)
      const h = crypto.createHmac('sha256', secret).update(rawNew).digest('hex')
      const newToken = `${rawNew}.${h}`
      const res = NextResponse.json({ active: true, tier: newPayload.tier })
      const isProd = process.env.NODE_ENV === 'production'
      res.cookies.set('pro_session', newToken, { httpOnly: true, secure: isProd, sameSite: 'lax', path: '/', maxAge: 90 * 24 * 60 * 60 })
      return res
    } catch {
      return NextResponse.json({ active: !!payload, tier: payload ? payload.tier : 'FREE' })
    }
  } catch {
    return NextResponse.json({ active: false, tier: 'FREE' })
  }
}

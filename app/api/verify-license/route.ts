import { NextResponse } from 'next/server'
import { GUMROAD_IDS } from '../../../src/lib/config'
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
  const attempts = [25000, 15000, 10000]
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
      const msg = typeof e?.message === 'string' ? e.message : 'Network error contacting Gumroad'
      if (i === attempts.length - 1) return { success: false, raw: { message: msg } }
      await new Promise(r => setTimeout(r, 500 * (i + 1)))
    }
  }
  return { success: false, raw: { message: 'Unknown network error' } }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const license_key = String(body?.license_key || '').trim()
    if (!license_key) return NextResponse.json({ success: false, tier: 'FREE' }, { status: 400 })
    const secret = process.env.SESSION_SECRET || ''
    const access_token = process.env.GUMROAD_ACCESS_TOKEN || ''
    const teacherId = process.env.GUMROAD_ID_TEACHER || GUMROAD_IDS.TEACHER
    const personalId = process.env.GUMROAD_ID_PERSONAL || GUMROAD_IDS.PERSONAL

    if (!teacherId && !personalId) {
      return NextResponse.json({ 
        success: false, 
        tier: 'FREE', 
        error: 'System Error: Product IDs not configured. Please check Vercel Environment Variables.' 
      })
    }

    let lastError: string | undefined

    const sign = (payload: { tier: 'PERSONAL' | 'TEACHER'; exp: number }): string => {
      if (!secret) return ''
      const raw = JSON.stringify(payload)
      const h = crypto.createHmac('sha256', secret).update(raw).digest('hex')
      return `${raw}.${h}`
    }
    const k = crypto.createHash('sha256').update(secret).digest()
    const enc = (plain: string): string => {
      const iv = crypto.randomBytes(12)
      const c = crypto.createCipheriv('aes-256-gcm', k, iv)
      const ct = Buffer.concat([c.update(plain, 'utf8'), c.final()])
      const tag = c.getAuthTag()
      return `${iv.toString('base64')}.${tag.toString('base64')}.${ct.toString('base64')}`
    }
    const setCookie = (res: NextResponse, token: string, days: number) => {
      if (!token) return
      const maxAge = days * 24 * 60 * 60
      const isProd = process.env.NODE_ENV === 'production'
      res.cookies.set('pro_session', token, { httpOnly: true, secure: isProd, sameSite: 'lax', path: '/', maxAge })
    }
    const setRefresh = (res: NextResponse, refresh: { license: string; productRef: string }, days: number) => {
      const raw = JSON.stringify(refresh)
      const h = crypto.createHmac('sha256', secret).update(raw).digest('hex')
      const token = `${raw}.${h}`
      const maxAge = days * 24 * 60 * 60
      const isProd = process.env.NODE_ENV === 'production'
      res.cookies.set('pro_refresh', token, { httpOnly: true, secure: isProd, sameSite: 'lax', path: '/', maxAge })
    }
    const isValidPurchase = (raw: any): boolean => {
      const p = raw?.purchase
      if (!p) return raw?.success === true
      const bad = Boolean(p.refunded || p.chargebacked || p.cancelled || p.subscription_cancelled)
      return !bad
    }
    const singleMode = (!teacherId || !personalId) || teacherId === personalId
    if (singleMode) {
      const ref = teacherId || personalId as string
      const v = await verifyWithGumroad(license_key, ref, access_token || undefined)
      if (v.success && isValidPurchase(v.raw)) {
        const variantsText = String(v.raw?.purchase?.variants || '').toLowerCase()
        const isTeacher = variantsText.includes('teacher')
        const tierSel: 'PERSONAL' | 'TEACHER' = isTeacher ? 'TEACHER' : 'PERSONAL'
        const payload = { tier: tierSel, exp: Date.now() + 90 * 24 * 60 * 60 * 1000 }
        const token = sign(payload)
        const res = NextResponse.json({ success: true, tier: payload.tier })
        setCookie(res, token, 90)
        setRefresh(res, { license: enc(license_key), productRef: ref }, 365)
        return res
      }
      lastError = (v.raw as any)?.message
    } else if (teacherId) {
      const t = await verifyWithGumroad(license_key, teacherId, access_token || undefined)
      if (t.success && isValidPurchase(t.raw)) {
        const payload = { tier: 'TEACHER' as const, exp: Date.now() + 90 * 24 * 60 * 60 * 1000 }
        const token = sign(payload)
        const res = NextResponse.json({ success: true, tier: 'TEACHER' })
        setCookie(res, token, 90)
        setRefresh(res, { license: enc(license_key), productRef: teacherId }, 365)
        return res
      }
      lastError = (t.raw as any)?.message
    }

    // Then Personal
    if (!singleMode && personalId) {
      const p = await verifyWithGumroad(license_key, personalId, access_token || undefined)
      if (p.success && isValidPurchase(p.raw)) {
        const payload = { tier: 'PERSONAL' as const, exp: Date.now() + 90 * 24 * 60 * 60 * 1000 }
        const token = sign(payload)
        const res = NextResponse.json({ success: true, tier: 'PERSONAL' })
        setCookie(res, token, 90)
        setRefresh(res, { license: enc(license_key), productRef: personalId }, 365)
        return res
      }
      lastError = (p.raw as any)?.message || lastError
    }

    const errorMsg = lastError || 'Invalid license key.'
    return NextResponse.json({ success: false, tier: 'FREE', error: errorMsg })
  } catch {
    return NextResponse.json({ success: false, tier: 'FREE', error: 'Verification failed. Please try again later.' })
  }
}
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

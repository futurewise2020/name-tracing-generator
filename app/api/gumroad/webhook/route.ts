import { NextResponse } from 'next/server'
import crypto from 'crypto'

interface GumroadPayload {
  email?: string
  full_name?: string
  license_key?: string
  seller_id?: string
  product_id?: string
  product_permalink?: string
  price?: number
  refunded?: boolean
  chargebacked?: boolean
  cancelled?: boolean
  subscription_cancelled?: boolean
  variants?: string
}

const b64u = (buf: Buffer) => buf.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')

const signToken = (payload: Record<string, unknown>): string => {
  const priv = process.env.LICENSE_PRIVATE_KEY_PEM || ''
  if (!priv) return ''
  const header = { alg: 'RS256', typ: 'JWT' }
  const h = b64u(Buffer.from(JSON.stringify(header)))
  const p = b64u(Buffer.from(JSON.stringify(payload)))
  const data = `${h}.${p}`
  const signer = crypto.createSign('RSA-SHA256')
  signer.update(data)
  const sig = signer.sign(priv)
  const s = b64u(sig)
  return `${data}.${s}`
}

async function sendEmail(to: string, token: string) {
  const api = process.env.RESEND_API_KEY || ''
  const from = process.env.EMAIL_FROM || 'noreply@freenametrace.com'
  if (!api) return
  const html = `<div style="font-family:system-ui,sans-serif"><h2>Your Pro Token</h2><p>Paste this token in the app:</p><pre style="white-space:pre-wrap">${token}</pre><p>Tier and expiry are encoded. Keep it private.</p></div>`
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${api}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to, subject: 'Your NameTrace Pro Token', html })
  }).catch(() => {})
}

export async function POST(req: Request) {
  try {
    let body: GumroadPayload = {}
    const ct = req.headers.get('content-type') || ''
    if (ct.includes('application/json')) {
      body = await req.json()
    } else if (ct.includes('application/x-www-form-urlencoded')) {
      const fd = await req.formData()
      fd.forEach((v, k) => ((body as any)[k] = typeof v === 'string' ? v : ''))
    } else {
      body = await req.json().catch(() => ({}))
    }

    const sellerOk = !!process.env.GUMROAD_SELLER_ID && body.seller_id === process.env.GUMROAD_SELLER_ID
    const knownProduct = (process.env.GUMROAD_ID_TEACHER || process.env.GUMROAD_ID_PERSONAL || '')
    const productOk = !!knownProduct && (body.product_id === knownProduct || body.product_permalink === (process.env.NEXT_PUBLIC_GUMROAD_PERMALINK || ''))
    if (!sellerOk || !productOk) {
      return NextResponse.json({ ok: false }, { status: 403 })
    }

    const bad = Boolean(body.refunded || body.chargebacked || body.cancelled || body.subscription_cancelled)
    if (bad) return NextResponse.json({ ok: false }, { status: 400 })

    const variant = String(body.variants || '').toLowerCase()
    const tier: 'PERSONAL' | 'TEACHER' = variant.includes('personal') ? 'PERSONAL' : 'TEACHER'
    const exp = Math.floor(Date.now() / 1000) + 3600 * 24 * 365
    const payload = { tier, exp, email: body.email, name: body.full_name }
    const token = signToken(payload)
    if (!token) return NextResponse.json({ ok: false }, { status: 500 })

    if (typeof body.email === 'string' && body.email.includes('@')) {
      await sendEmail(body.email, token)
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}

export const dynamic = 'force-dynamic'

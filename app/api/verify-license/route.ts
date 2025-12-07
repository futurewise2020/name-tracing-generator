import { NextResponse } from 'next/server'
import { GUMROAD_IDS } from '../../../src/lib/config'

async function verifyWithGumroad(license_key: string, productRef: string, access_token?: string) {
  const url = 'https://api.gumroad.com/v2/licenses/verify'
  const params = new URLSearchParams()
  params.set('license_key', license_key)
  if (/^\d+$/.test(productRef)) params.set('product_id', productRef)
  else params.set('product_permalink', productRef)
  if (access_token) params.set('access_token', access_token)
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) return { success: false, raw: data }
    const valid = Boolean((data as any)?.success)
    return { success: valid, raw: data }
  } catch (e) {
    return { success: false, raw: { message: 'Network error contacting Gumroad' } }
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const license_key = String(body?.license_key || '').trim()
    if (!license_key) return NextResponse.json({ success: false, tier: 'FREE' }, { status: 400 })

    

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

    // Try Teacher first
    let lastError: string | undefined
    let debugData: any = {}

    if (teacherId) {
      const t = await verifyWithGumroad(license_key, teacherId, access_token || undefined)
      if (t.success) return NextResponse.json({ success: true, tier: 'TEACHER' })
      lastError = (t.raw as any)?.message
      debugData.teacher = { id: teacherId, response: t.raw }
    }

    // Then Personal
    if (personalId) {
      const p = await verifyWithGumroad(license_key, personalId, access_token || undefined)
      if (p.success) return NextResponse.json({ success: true, tier: 'PERSONAL' })
      lastError = (p.raw as any)?.message || lastError
      debugData.personal = { id: personalId, response: p.raw }
    }

    const errorMsg = lastError || 'Invalid license key.'
    return NextResponse.json({ 
      success: false, 
      tier: 'FREE', 
      error: `${errorMsg} (Debug: ${JSON.stringify(debugData)})`
    })
  } catch {
    return NextResponse.json({ success: false, tier: 'FREE', error: 'Verification failed. Please try again later.' })
  }
}

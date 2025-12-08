import { GUMROAD_PERMALINK } from './config'

export interface LicenseVerificationResult {
  success: boolean
  tier: 'FREE' | 'PERSONAL' | 'TEACHER'
  error?: string
  license_key?: string
}

export async function verifyLicense(key: string): Promise<LicenseVerificationResult> {
  try {
    // If no permalink is configured, we can't verify properly.
    // However, if the user provided a key, we'll try to verify it against the hardcoded 'rtusnd' if config is missing,
    // just to be safe, though config should have it.
    const permalink = GUMROAD_PERMALINK || 'rtusnd'

    const res = await fetch('https://api.gumroad.com/v2/licenses/verify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        product_permalink: permalink,
        license_key: key,
        increment_uses_count: 'true',
      }),
    })

    const data = await res.json()

    if (!res.ok || !data.success) {
      return { success: false, tier: 'FREE', error: data.message || 'Invalid license key.' }
    }

    if (data.purchase.refunded || data.purchase.chargebacked || data.purchase.cancelled || data.purchase.subscription_cancelled) {
       return { success: false, tier: 'FREE', error: 'This license has been refunded or cancelled.' }
    }

    // Logic to determine Tier
    // If we are using a single product strategy, we likely want to unlock the full 'TEACHER' feature set
    // for any valid license, OR we check the variant name if the product has variants.
    // Let's check the variant name safely.
    const variant = (data.purchase.variants || '').toLowerCase()
    
    // If it explicitly says "personal", return PERSONAL. Otherwise default to TEACHER (Pro).
    // This ensures users get the best experience unless restricted.
    if (variant.includes('personal')) {
      return { success: true, tier: 'PERSONAL', license_key: key }
    }

    return { success: true, tier: 'TEACHER', license_key: key }

  } catch (error) {
    return { success: false, tier: 'FREE', error: 'Network error. Please check your internet connection.' }
  }
}

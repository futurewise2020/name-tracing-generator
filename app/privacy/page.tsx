import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy · FreeNameTrace',
  description: 'Transparent privacy practices: local storage, payments via Gumroad, no server-side storage of worksheet data.'
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen p-6 md:p-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-4 text-charcoal">Privacy Policy</h1>
          <p className="text-sm text-charcoal/60">Last Updated: December 2024</p>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">1. Information Collection</h2>
          <p className="leading-relaxed text-charcoal/80">
            FreeNameTrace is committed to protecting your privacy. We collect minimal information necessary to provide our services.
          </p>
          <ul className="list-disc list-inside ml-4 space-y-2 text-charcoal/80">
            <li>We do NOT store the names or data entered into the worksheet generator on our servers. All worksheet generation happens locally in your browser.</li>
            <li>If you purchase a Pro license, payment processing is handled securely by Gumroad. We do not store your credit card information.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">2. Local Storage</h2>
          <p className="leading-relaxed text-charcoal/80">
            We use your browser's Local Storage to save your preferences (such as font selection and grid settings) so you can pick up where you left off. This data stays on your device.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">3. Third-Party Services</h2>
          <p className="leading-relaxed text-charcoal/80">
            We use trusted third-party services for specific functions:
          </p>
          <ul className="list-disc list-inside ml-4 space-y-2 text-charcoal/80">
            <li><strong>Gumroad:</strong> For payment processing and license management.</li>
            <li><strong>Vercel:</strong> For website hosting and infrastructure.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">4. Cookies</h2>
          <p className="leading-relaxed text-charcoal/80">We do not use tracking cookies for worksheet content. Analytics cookies may be used to improve the website experience.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">5. Children's Privacy</h2>
          <p className="leading-relaxed text-charcoal/80">
            Our service is a tool intended for use by parents and educators. We do not knowingly collect personal information from children under the age of 13.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">6. Contact Us</h2>
          <p className="leading-relaxed text-charcoal/80">
            If you have questions about this Privacy Policy, please contact us through our support channels.
          </p>
        </section>
      </div>
    </main>
  )
}

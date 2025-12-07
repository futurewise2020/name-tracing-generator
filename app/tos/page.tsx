import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service · FreeNameTrace',
  description: 'Clear terms on usage, licensing, classroom permissions, prohibited activities, and refunds.'
}

export default function TermsPage() {
  return (
    <main className="min-h-screen p-6 md:p-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-4 text-charcoal">Terms of Service</h1>
          <p className="text-sm text-charcoal/60">Last Updated: December 2024</p>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">1. Acceptance of Terms</h2>
          <p className="leading-relaxed text-charcoal/80">
            By accessing and using FreeNameTrace ("the Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">2. Use License</h2>
          <p className="leading-relaxed text-charcoal/80">
            <strong>Personal Use:</strong> Users on the Free or Personal plan may generate worksheets for personal, non-commercial use only (e.g., for your own children).
          </p>
          <p className="leading-relaxed text-charcoal/80">
            <strong>Teacher/Professional Use:</strong> Users with a valid Teacher License may generate and distribute worksheets for their own classroom or tutoring students. Reselling the generated PDFs or the Service itself is strictly prohibited.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">3. Disclaimer</h2>
          <p className="leading-relaxed text-charcoal/80">
            The materials on FreeNameTrace are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">4. Limitations</h2>
          <p className="leading-relaxed text-charcoal/80">
            In no event shall FreeNameTrace or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the Service.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">5. License Keys</h2>
          <p className="leading-relaxed text-charcoal/80">Pro features are unlocked via license keys issued by Gumroad. Sharing or selling license keys is prohibited.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">6. Refunds</h2>
          <p className="leading-relaxed text-charcoal/80">Refunds are subject to Gumroad’s policy. For issues, contact support; we will strive to resolve problems promptly.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">7. Prohibited Activities</h2>
          <p className="leading-relaxed text-charcoal/80">Reverse engineering, scraping, or reselling the Service or generated materials is prohibited.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">8. Intellectual Property</h2>
          <p className="leading-relaxed text-charcoal/80">All trademarks and assets belong to their respective owners. Generated PDFs are licensed for permitted uses under your plan.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-charcoal">5. Contact</h2>
          <p className="leading-relaxed text-charcoal/80">
            If you have any questions about these Terms, please contact us via our support channels.
          </p>
        </section>
      </div>
    </main>
  )
}

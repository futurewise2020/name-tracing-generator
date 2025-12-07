import React from 'react'

export default function TermsPage() {
  return (
    <main className="min-h-screen p-6 md:p-12 bg-[#FDFBF7] text-[#374151] font-sans">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-4 text-charcoal">Terms of Service</h1>
          <p className="text-sm text-gray-500">Last Updated: December 2024</p>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">1. Acceptance of Terms</h2>
          <p className="leading-relaxed">
            By accessing and using FreeNameTrace ("the Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">2. Use License</h2>
          <p className="leading-relaxed">
            <strong>Personal Use:</strong> Users on the Free or Personal plan may generate worksheets for personal, non-commercial use only (e.g., for your own children).
          </p>
          <p className="leading-relaxed">
            <strong>Teacher/Professional Use:</strong> Users with a valid Teacher License may generate and distribute worksheets for their own classroom or tutoring students. Reselling the generated PDFs or the Service itself is strictly prohibited.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">3. Disclaimer</h2>
          <p className="leading-relaxed">
            The materials on FreeNameTrace are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">4. Limitations</h2>
          <p className="leading-relaxed">
            In no event shall FreeNameTrace or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the Service.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">5. Contact</h2>
          <p className="leading-relaxed">
            If you have any questions about these Terms, please contact us via our support channels.
          </p>
        </section>
      </div>
    </main>
  )
}

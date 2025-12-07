export default function FAQPage() {
  return (
    <main className="min-h-[60vh] p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold mb-4 text-charcoal">Frequently Asked Questions</h1>
        <div className="space-y-4 text-sm text-charcoal/80">
          <div>
            <div className="font-medium text-charcoal">Is the worksheet Zaner-Bloser compliant?</div>
            <p>Yes, grid lines and midline are calculated using strict absolute geometry in points.</p>
          </div>
          <div>
            <div className="font-medium text-charcoal">Can I export to PDF?</div>
            <p>Click Download PDF to export a vector PDF using jsPDF and svg2pdf.js.</p>
          </div>
          <div>
            <div className="font-medium text-charcoal">Do I need an account?</div>
            <p>No. The app runs client‑side. Your settings are saved in your browser’s Local Storage.</p>
          </div>
          <div>
            <div className="font-medium text-charcoal">How does licensing work?</div>
            <p>Purchase on Gumroad and enter your license key in the app to unlock Personal or Teacher features.</p>
          </div>
          <div>
            <div className="font-medium text-charcoal">Will my PDFs match the on‑screen preview?</div>
            <p>Yes. The preview is raw SVG and export uses svg2pdf.js for accurate WYSIWYG rendering.</p>
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
          '@context':'https://schema.org',
          '@type':'FAQPage',
          'mainEntity':[
            { '@type':'Question', 'name':'Is the worksheet Zaner-Bloser compliant?', 'acceptedAnswer':{ '@type':'Answer', 'text':'Yes, grid lines and midline are calculated using strict absolute geometry in points.' } },
            { '@type':'Question', 'name':'Can I export to PDF?', 'acceptedAnswer':{ '@type':'Answer', 'text':'Click Download PDF to export a vector PDF using jsPDF and svg2pdf.js.' } },
            { '@type':'Question', 'name':'Do I need an account?', 'acceptedAnswer':{ '@type':'Answer', 'text':'No. The app runs client-side and uses Local Storage to save preferences.' } },
            { '@type':'Question', 'name':'How does licensing work?', 'acceptedAnswer':{ '@type':'Answer', 'text':'Purchase on Gumroad and enter your license key to unlock features.' } },
            { '@type':'Question', 'name':'Will my PDFs match the on-screen preview?', 'acceptedAnswer':{ '@type':'Answer', 'text':'Yes. The preview is raw SVG and export uses svg2pdf.js for strict WYSIWYG.' } }
          ]
        })}} />
      </div>
    </main>
  )
}
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ · FreeNameTrace',
  description: 'Common questions about printing, licensing, classroom mode, and fonts.',
}

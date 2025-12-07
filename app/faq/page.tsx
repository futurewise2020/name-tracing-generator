export default function FAQPage() {
  return (
    <main className="min-h-[60vh] p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h1>
        <div className="space-y-4 text-sm">
          <div>
            <div className="font-medium">Is the worksheet Zaner-Bloser compliant?</div>
            <p>Yes, grid lines and midline are calculated using strict absolute geometry in points.</p>
          </div>
          <div>
            <div className="font-medium">Can I export to PDF?</div>
            <p>Click Download PDF to export a vector PDF using jsPDF and svg2pdf.js.</p>
          </div>
        </div>
      </div>
    </main>
  )
}

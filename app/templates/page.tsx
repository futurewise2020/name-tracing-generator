import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Templates & Keyword Ideas · FreeNameTrace',
  description: 'Common practice scenarios and long-tail keyword ideas for US/UK parents and teachers.',
  keywords: [
    'preschool name tracing',
    'kindergarten handwriting practice',
    'grade 1 writing lines',
    'cursive practice worksheets',
    'EYFS handwriting',
    'KS1 writing practice',
    'printable tracing sheets',
    'classroom worksheet generator'
  ],
}

export default function TemplatesPage() {
  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-semibold text-charcoal">Templates & Keyword Ideas</h1>
        <p className="mt-2 text-sm text-charcoal/60">Use these scenarios and phrases to find or describe practice sheets parents and teachers search for in the US/UK.</p>

        <section className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-charcoal/10 bg-white p-4">
            <div className="text-sm font-medium text-charcoal">Preschool (Pre‑K / EYFS)</div>
            <ul className="mt-2 text-sm list-disc pl-5 text-charcoal/80 space-y-1">
              <li>preschool name tracing printable</li>
              <li>pre‑k handwriting practice sheets</li>
              <li>EYFS letter tracing worksheets</li>
              <li>first name practice for toddlers</li>
            </ul>
          </div>
          <div className="rounded-xl border border-charcoal/10 bg-white p-4">
            <div className="text-sm font-medium text-charcoal">Kindergarten (Reception)</div>
            <ul className="mt-2 text-sm list-disc pl-5 text-charcoal/80 space-y-1">
              <li>kindergarten handwriting practice</li>
              <li>reception name tracing worksheets</li>
              <li>letter formation practice printable</li>
              <li>trace and write your name</li>
            </ul>
          </div>
          <div className="rounded-xl border border-charcoal/10 bg-white p-4">
            <div className="text-sm font-medium text-charcoal">Grade 1 (KS1)</div>
            <ul className="mt-2 text-sm list-disc pl-5 text-charcoal/80 space-y-1">
              <li>grade 1 handwriting lines</li>
              <li>KS1 writing practice sheets</li>
              <li>spelling practice trace and copy</li>
              <li>daily handwriting warm‑up</li>
            </ul>
          </div>
          <div className="rounded-xl border border-charcoal/10 bg-white p-4">
            <div className="text-sm font-medium text-charcoal">Cursive</div>
            <ul className="mt-2 text-sm list-disc pl-5 text-charcoal/80 space-y-1">
              <li>cursive name tracing worksheets</li>
              <li>beginner cursive letter practice</li>
              <li>joined handwriting practice printable</li>
              <li>classroom cursive warm‑ups</li>
            </ul>
          </div>
          <div className="rounded-xl border border-charcoal/10 bg-white p-4">
            <div className="text-sm font-medium text-charcoal">Montessori‑Friendly</div>
            <ul className="mt-2 text-sm list-disc pl-5 text-charcoal/80 space-y-1">
              <li>montessori handwriting practice</li>
              <li>trace and copy name cards</li>
              <li>printable tracing sheets pdf</li>
              <li>fine motor writing worksheets</li>
            </ul>
          </div>
          <div className="rounded-xl border border-charcoal/10 bg-white p-4">
            <div className="text-sm font-medium text-charcoal">Classroom Tools</div>
            <ul className="mt-2 text-sm list-disc pl-5 text-charcoal/80 space-y-1">
              <li>whole class worksheet generator</li>
              <li>batch name tracing printables</li>
              <li>merged pdf handwriting pack</li>
              <li>teacher resources printable</li>
            </ul>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-charcoal">How to Use</h2>
          <p className="mt-2 text-sm text-charcoal/80">Use these phrases in page titles, descriptions, and headings to match real search queries. Keep wording natural and helpful to parents and teachers.</p>
        </section>
      </div>
    </main>
  )
}

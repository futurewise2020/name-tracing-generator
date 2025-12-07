import { jsPDF } from 'jspdf'
import { svg2pdf } from 'svg2pdf.js'
import { WorksheetConfig, FONT_PHYSICS } from './config'

async function arrayBufferToBase64(buf: ArrayBuffer): Promise<string> {
  const bytes = new Uint8Array(buf)
  let binary = ''
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i])
  return btoa(binary)
}

async function embedFont(pdf: jsPDF, family: string, path: string): Promise<void> {
  try {
    const res = await fetch(path)
    if (!res.ok) return
    const buf = await res.arrayBuffer()
    const b64 = await arrayBufferToBase64(buf)
    const vfsName = `${family}.ttf`
    pdf.addFileToVFS(vfsName, b64)
    pdf.addFont(vfsName, family, 'normal')
  } catch {}
}

async function embedFontsForPdf(pdf: jsPDF, config: WorksheetConfig): Promise<void> {
  await Promise.all([
    embedFont(pdf, FONT_PHYSICS.PRINT.family, `/fonts/${FONT_PHYSICS.PRINT.file}`),
    embedFont(pdf, FONT_PHYSICS.CURSIVE.family, `/fonts/${FONT_PHYSICS.CURSIVE.file}`),
  ])
}

export async function downloadWorksheet(svgElementId: string, config: WorksheetConfig, filename: string = 'NameTrace-Worksheet.pdf'): Promise<void> {
  const el = document.getElementById(svgElementId) as SVGSVGElement | null
  if (!el) return
  const width = config.paper.widthPt
  const height = config.paper.heightPt
  const pdf = new jsPDF({ unit: 'pt', format: [width, height], orientation: 'portrait' })
  await embedFontsForPdf(pdf, config)
  await svg2pdf(el, pdf, { x: 0, y: 0, width, height })
  pdf.save(filename.endsWith('.pdf') ? filename : `${filename}.pdf`)
}

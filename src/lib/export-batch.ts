import { jsPDF } from 'jspdf'
import { svg2pdf } from 'svg2pdf.js'
import { WorksheetConfig, COLORS, LINE_STYLE, MARGINS, FONT_PHYSICS } from './config'
import { calculateLayout } from './engine'
import { applyOverride } from './overrides'

function svgFor(config: WorksheetConfig, name: string): SVGSVGElement {
  const width = config.paper.widthPt
  const height = config.paper.heightPt
  const layout = calculateLayout(config, name)
  const headerH = config.headerPt
  const footerH = config.footerPt
  const rightColX = width - MARGINS.x - headerH * 1.3
  const labelPad = headerH * 0.45
  const lineEndX = width - MARGINS.x - headerH * 0.25
  const nameY = headerH * 0.35
  const dateY = headerH * 0.60
  const scoreY = headerH * 0.85
  const infoCenterY = (nameY + scoreY) / 2
  const titleFs = headerH * 0.28
  const titleX = MARGINS.x + headerH * 0.75

  let s = ''
  s += `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`
  s += `<rect x="0" y="0" width="${width}" height="${height}" fill="${config.theme.cream}" />`
  s += `<g>`
  s += `<rect x="0" y="0" width="${width}" height="${headerH}" fill="${config.theme.cream}" />`
  if (config.logoDataUrl && config.pro) {
    const logoSize = headerH * config.headerLogoScale
    const lx = config.headerLogoAlign === 'left' ? MARGINS.x : width - MARGINS.x - logoSize
    const ly = infoCenterY - logoSize / 2
    s += `<image href="${config.logoDataUrl}" x="${lx}" y="${ly}" width="${logoSize}" height="${logoSize}" preserveAspectRatio="xMidYMid meet" />`
  }
  s += `<text fill="${COLORS.TEXT}" font-family="${config.titleFontFamily}" font-size="${titleFs}" font-weight="normal">`
  s += `<tspan x="${titleX}" y="${infoCenterY}">${config.title}</tspan>`
  s += `</text>`
  if (config.showHeaderInfo) {
    s += `<g>`
    s += `<text x="${rightColX}" y="${nameY}" fill="${COLORS.TEXT}" font-size="${headerH * 0.12}">Name:</text>`
    s += `<line x1="${rightColX + labelPad}" y1="${nameY}" x2="${lineEndX}" y2="${nameY}" stroke="${COLORS.TEXT}" stroke-width="1" />`
    s += `<text x="${rightColX}" y="${dateY}" fill="${COLORS.TEXT}" font-size="${headerH * 0.12}">Date:</text>`
    s += `<line x1="${rightColX + labelPad}" y1="${dateY}" x2="${lineEndX}" y2="${dateY}" stroke="${COLORS.TEXT}" stroke-width="1" />`
    s += `<text x="${rightColX}" y="${scoreY}" fill="${COLORS.TEXT}" font-size="${headerH * 0.12}">Score:</text>`
    s += `<line x1="${rightColX + labelPad}" y1="${scoreY}" x2="${lineEndX}" y2="${scoreY}" stroke="${COLORS.TEXT}" stroke-width="1" />`
    s += `</g>`
  }
  s += `</g>`
  for (const row of layout.rows) {
    s += `<g>`
    if (config.lineStyle === 'standard') {
      s += `<line x1="${MARGINS.x}" y1="${row.topY}" x2="${width - MARGINS.x}" y2="${row.topY}" stroke="${COLORS.TOP}" stroke-width="${LINE_STYLE.WEIGHT}" />`
      s += `<line x1="${MARGINS.x}" y1="${row.midY}" x2="${width - MARGINS.x}" y2="${row.midY}" stroke="${COLORS.MID}" stroke-width="${LINE_STYLE.WEIGHT}" stroke-dasharray="${LINE_STYLE.DASH_ARRAY[0]} ${LINE_STYLE.DASH_ARRAY[1]}" />`
      s += `<line x1="${MARGINS.x}" y1="${row.baseY}" x2="${width - MARGINS.x}" y2="${row.baseY}" stroke="${COLORS.BASE}" stroke-width="${LINE_STYLE.WEIGHT}" />`
    }
    s += `<text x="${MARGINS.x}" y="${row.textY}" fill="${COLORS.TRACE_TEXT}" font-family="${layout.metrics.family}" font-size="${row.fontSize}" font-weight="normal">`
    const words = layout.text.split(/\s+/).filter(Boolean)
    words.forEach((w, wi) => {
      const dx = wi === 0 ? 0 : config.wordSpacingPt
      s += `<tspan dx="${dx}">${w}</tspan>`
    })
    s += `</text>`
    s += `</g>`
  }
  s += `<g>`
  s += `<rect x="0" y="${height - footerH}" width="${width}" height="${footerH}" fill="${config.theme.cream}" />`
  if (!config.pro || config.showWatermark) {
    const wx = config.watermarkAlign === 'left' ? MARGINS.x : config.watermarkAlign === 'center' ? width / 2 : width - MARGINS.x
    const wa = config.watermarkAlign === 'left' ? 'start' : config.watermarkAlign === 'center' ? 'middle' : 'end'
    const ws = footerH * (config.watermarkScale || 0.12)
    const color = config.watermarkColor || COLORS.TEXT
    const op = typeof config.watermarkOpacity === 'number' ? config.watermarkOpacity : 0.6
    s += `<text x="${wx}" y="${height - footerH * 0.5}" text-anchor="${wa}" fill="${color}" opacity="${op}" font-size="${ws}">${config.watermark}</text>`
  }
  s += `</g>`
  s += `</svg>`
  const doc = new DOMParser().parseFromString(s, 'image/svg+xml')
  return doc.documentElement as unknown as SVGSVGElement
}

function sanitizeFileName(name: string): string {
  return name.trim().replace(/[^a-zA-Z0-9_\- ]+/g, '').replace(/\s+/g, '_') || 'Student'
}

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

async function embedFontsForPdfBatch(pdf: jsPDF): Promise<void> {
  await Promise.all([
    embedFont(pdf, FONT_PHYSICS.PRINT.family, `/fonts/${FONT_PHYSICS.PRINT.file}`),
    embedFont(pdf, FONT_PHYSICS.CURSIVE.family, `/fonts/${FONT_PHYSICS.CURSIVE.file}`),
    embedFont(pdf, 'RoundedTitle', `/fonts/RoundedTitle.ttf`),
  ])
}

export async function downloadWorksheetForName(name: string, globalConfig: WorksheetConfig): Promise<void> {
  const config = applyOverride(globalConfig, name)
  const el = svgFor(config, name)
  const width = config.paper.widthPt
  const height = config.paper.heightPt
  const pdf = new jsPDF({ unit: 'pt', format: [width, height], orientation: 'portrait' })
  await embedFontsForPdfBatch(pdf)
  await svg2pdf(el, pdf, { x: 0, y: 0, width, height })
  const safe = sanitizeFileName(name)
  pdf.save(`NameTrace-${safe}.pdf`)
}

export async function downloadClassIndividually(names: string[], config: WorksheetConfig, onProgress?: (current: number, total: number) => void): Promise<void> {
  const clean = names.map(n => n.trim()).filter(Boolean)
  const total = clean.length
  let current = 0
  for (const n of clean) {
    await downloadWorksheetForName(n, config)
    current++
    if (onProgress) onProgress(current, total)
  }
}

export async function downloadClassMerged(names: string[], globalConfig: WorksheetConfig, onProgress?: (current: number, total: number) => void): Promise<void> {
  const clean = names.map(n => n.trim()).filter(Boolean)
  if (clean.length === 0) return
  const sample = applyOverride(globalConfig, clean[0])
  const width = sample.paper.widthPt
  const height = sample.paper.heightPt
  const pdf = new jsPDF({ unit: 'pt', format: [width, height], orientation: 'portrait' })
  await embedFontsForPdfBatch(pdf)
  const total = clean.length
  let idx = 0
  for (const n of clean) {
    const cfg = applyOverride(globalConfig, n)
    if (idx > 0) pdf.addPage([cfg.paper.widthPt, cfg.paper.heightPt], 'portrait')
    const el = svgFor(cfg, n)
    await svg2pdf(el, pdf, { x: 0, y: 0, width: cfg.paper.widthPt, height: cfg.paper.heightPt })
    idx++
    if (onProgress) onProgress(idx, total)
  }
  pdf.save('NameTrace-Class.pdf')
}

interface JSZipLite {
  file(name: string, data: Blob | ArrayBuffer): void
  generateAsync(opts: { type: 'blob' }): Promise<Blob>
}

async function ensureJSZip(): Promise<JSZipLite | null> {
  const win = window as unknown as { JSZip?: JSZipLite }
  if (win.JSZip) return win.JSZip
  return await new Promise<JSZipLite | null>((resolve) => {
    const script = document.createElement('script')
    script.src = 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js'
    script.async = true
    script.onload = () => {
      const w = window as unknown as { JSZip?: JSZipLite }
      resolve(w.JSZip ?? null)
    }
    script.onerror = () => resolve(null)
    document.head.appendChild(script)
  })
}

export async function downloadClassZip(names: string[], config: WorksheetConfig, onProgress?: (current: number, total: number) => void): Promise<void> {
  const zip = await ensureJSZip()
  const clean = names.map(n => n.trim()).filter(Boolean)
  const total = clean.length
  let current = 0
  if (!zip) {
    // Fallback to sequential downloads
    for (const n of clean) {
      await downloadWorksheetForName(n, config)
      current++
      if (onProgress) onProgress(current, total)
    }
    return
  }
  for (const n of clean) {
    const cfg = applyOverride(config, n)
    const el = svgFor(cfg, n)
    const pdf = new jsPDF({ unit: 'pt', format: [cfg.paper.widthPt, cfg.paper.heightPt], orientation: 'portrait' })
    await embedFontsForPdfBatch(pdf)
    await svg2pdf(el, pdf, { x: 0, y: 0, width: cfg.paper.widthPt, height: cfg.paper.heightPt })
    const buf = pdf.output('arraybuffer')
    const safe = sanitizeFileName(n)
    zip.file(`NameTrace-${safe}.pdf`, buf)
    current++
    if (onProgress) onProgress(current, total)
  }
  const blob = await zip.generateAsync({ type: 'blob' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'NameTrace-Class.zip'
  document.body.appendChild(a)
  a.click()
  a.remove()
}

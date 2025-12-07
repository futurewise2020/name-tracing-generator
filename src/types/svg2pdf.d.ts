declare module 'svg2pdf.js' {
  import type { jsPDF } from 'jspdf'
  export interface SvgOptions {
    x?: number
    y?: number
    width?: number
    height?: number
    preserveAspectRatio?: string
    removeInvalid?: boolean
    filename?: string
  }
  export function svg2pdf(element: SVGElement, doc: jsPDF, options?: SvgOptions): Promise<void>
}

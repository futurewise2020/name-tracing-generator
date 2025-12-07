import { WorksheetConfig, MARGINS, FONT_PHYSICS } from './config'

export type PreflightStatus = 'OK' | 'WARN' | 'BLOCK'

export interface PreflightResult {
  status: PreflightStatus
  reasons: string[]
  suggestions: string[]
}

function charWidth(fontStyle: WorksheetConfig['fontStyle'], fontSize: number): number {
  const physics = fontStyle === 'print' ? FONT_PHYSICS.PRINT : FONT_PHYSICS.CURSIVE
  return fontSize * 0.55
}

export function preflight(config: WorksheetConfig, name: string): PreflightResult {
  const width = config.paper.widthPt
  const usable = width - MARGINS.x * 2
  const fontSize = config.grade === 'prek' ? 24 : config.grade === 'kinder' ? 20 : 16
  const cw = charWidth(config.fontStyle, fontSize)
  const nameWidth = Math.max(1, name.trim().length) * cw
  const reps = Math.max(1, config.density)
  const spacing = Math.max(0, config.wordSpacingPt)
  const textWidth = reps * nameWidth + (reps - 1) * spacing

  const reasons: string[] = []
  const suggestions: string[] = []
  let status: PreflightStatus = 'OK'

  const overflow = textWidth - usable
  if (overflow > 5) {
    status = 'BLOCK'
    reasons.push('overflow')
    suggestions.push('reduce_density')
    suggestions.push('reduce_spacing')
  } else if (overflow > 1) {
    status = 'WARN'
    reasons.push('near_overflow')
    suggestions.push('reduce_density')
  }

  if (spacing < 6) {
    status = status === 'BLOCK' ? 'BLOCK' : 'WARN'
    reasons.push('spacing_too_small')
    suggestions.push('increase_spacing')
  }

  return { status, reasons, suggestions }
}

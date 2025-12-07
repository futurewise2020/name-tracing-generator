import { WorksheetConfig } from './config'
import { GRADE_STANDARDS, MARGINS, FONT_PHYSICS } from './config'

export interface RowCoords {
  topY: number
  midY: number
  baseY: number
  textY: number
  fontSize: number
}

export interface LayoutResult {
  startY: number
  rowCount: number
  unitHeight: number
  rows: RowCoords[]
  text: string
  metrics: { fontSize: number; letterSpacing: number; family: string }
}

function mapGrade(key: WorksheetConfig['grade']) {
  if (key === 'prek') return GRADE_STANDARDS.PRE_K
  if (key === 'kinder') return GRADE_STANDARDS.KINDER
  return GRADE_STANDARDS.GRADE_1
}

export function calculateLayout(config: WorksheetConfig, name: string): LayoutResult {
  const paperHeight = config.paper.heightPt
  const grade = mapGrade(config.grade)
  const unitHeight = grade.writingHeight + grade.gap
  const drawableHeight = paperHeight - (config.headerPt + config.footerPt)
  const rowCount = Math.floor(drawableHeight / unitHeight)
  const startY = config.headerPt + (drawableHeight - rowCount * unitHeight) / 2
  const physics = config.fontStyle === 'print' ? FONT_PHYSICS.PRINT : FONT_PHYSICS.CURSIVE
  const safeExtra = (1 - grade.safeZone) * (grade.gap / grade.writingHeight) * physics.baselineRatio
  const effectiveSafe = grade.safeZone + safeExtra
  const targetVisualHeight = grade.writingHeight * effectiveSafe
  const computedFontSize = targetVisualHeight / physics.internalRatio
  const rows: RowCoords[] = []
  for (let i = 0; i < rowCount; i++) {
    const topY = startY + i * unitHeight
    const midY = topY + grade.writingHeight / 2
    const baseY = topY + grade.writingHeight
    const baselineY = baseY
    rows.push({ topY, midY, baseY, textY: baselineY, fontSize: computedFontSize })
  }
  const text = Array(config.density).fill(name).join(' ')
  const metrics = { fontSize: computedFontSize, letterSpacing: physics.letterSpacing, family: physics.family }
  return { startY, rowCount, unitHeight, rows, text, metrics }
}

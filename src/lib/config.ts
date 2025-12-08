export type PaperID = 'letter' | 'a4'

export interface PaperSize {
  id: PaperID
  widthPt: number
  heightPt: number
}

export type GradeLevel = 'prek' | 'kinder' | 'grade1'

export type LineStyle = 'standard' | 'clean'

export type FontStyle = 'print' | 'cursive'

export interface ThemeConfig {
  blueLine: string
  redLine: string
  cream: string
  charcoal: string
  emerald: string
}

export interface WorksheetConfig {
  paper: PaperSize
  grade: GradeLevel
  lineStyle: LineStyle
  fontStyle: FontStyle
  density: number
  wordSpacingPt: number
  pro: boolean
  title: string
  logoDataUrl?: string
  watermark: string
  watermarkColor?: string
  watermarkOpacity?: number
  watermarkAlign?: 'left' | 'center' | 'right'
  watermarkScale?: number
  marginPt: number
  headerPt: number
  footerPt: number
  theme: ThemeConfig
  fontFamilies: { print: string; cursive: string }
  titleFontFamily: string
  showHeaderInfo: boolean
  showWatermark: boolean
  headerTitleColor: string
  headerTitleScale: number
  headerLogoScale: number
  headerTitleAlign: 'left' | 'center'
  headerLogoAlign: 'left' | 'right'
  headerTitleMaxLines: number
  headerTitleAutoFit: boolean
  headerTitleMinScale: number
  headerTitleLetterSpacingPt: number
  headerTitleLineGapScale: number
}

export const PAPER_SIZES: Record<PaperID, PaperSize> = {
  letter: { id: 'letter', widthPt: 612, heightPt: 792 },
  a4: { id: 'a4', widthPt: 595.28, heightPt: 841.89 },
}

export const ROW_HEIGHT_PT: Record<GradeLevel, number> = {
  prek: 72,
  kinder: 54,
  grade1: 36,
}

export const THEME: ThemeConfig = {
  blueLine: '#2A6AF0',
  redLine: '#E34234',
  cream: '#FAF7F2',
  charcoal: '#374151',
  emerald: '#059669',
}

export const HEADER_PT = 100
export const FOOTER_PT = 40
export const MARGIN_PT = 36

export const ALL_FREE = (process.env.NEXT_PUBLIC_ALL_FREE === '1' || process.env.NEXT_PUBLIC_ALL_FREE === 'true')

export const DEFAULT_CONFIG: WorksheetConfig = {
  paper: PAPER_SIZES.letter,
  grade: 'prek',
  lineStyle: 'standard',
  fontStyle: 'print',
  density: 5,
  wordSpacingPt: 24,
  pro: ALL_FREE,
  title: 'Name Tracing Practice',
  watermark: 'freenametrace.com',
  watermarkColor: THEME.charcoal,
  watermarkOpacity: 0.6,
  watermarkAlign: 'right',
  watermarkScale: 0.12,
  marginPt: MARGIN_PT,
  headerPt: HEADER_PT,
  footerPt: FOOTER_PT,
  theme: THEME,
  fontFamilies: { print: 'KG_Dots, sans-serif', cursive: 'Learning_Curve, cursive' },
  titleFontFamily: 'RoundedTitle, system-ui, sans-serif',
  showHeaderInfo: ALL_FREE,
  showWatermark: false,
  headerTitleColor: THEME.charcoal,
  headerTitleScale: 0.28,
  headerLogoScale: 0.6,
  headerTitleAlign: 'center',
  headerLogoAlign: 'left',
  headerTitleMaxLines: 2,
  headerTitleAutoFit: true,
  headerTitleMinScale: 0.18,
  headerTitleLetterSpacingPt: 0,
  headerTitleLineGapScale: 1.2,
}

export const US_LETTER = { width: 612, height: 792 }
export const MARGINS = { x: 40, y: 50 }

export interface GradeStandard { label: string; writingHeight: number; gap: number; safeZone: number }
export const GRADE_STANDARDS: { PRE_K: GradeStandard; KINDER: GradeStandard; GRADE_1: GradeStandard } = {
  PRE_K: { label: 'Pre-K (1")', writingHeight: 72, gap: 36, safeZone: 0.85 },
  KINDER: { label: 'Kinder (3/4")', writingHeight: 54, gap: 27, safeZone: 0.85 },
  GRADE_1: { label: 'Grade 1 (1/2")', writingHeight: 36, gap: 18, safeZone: 0.82 },
}

export const WORD_SPACING_PT_SPEC: Record<GradeLevel, { min: number; max: number; step: number }> = {
  prek: { min: 12, max: 84, step: 1 },
  kinder: { min: 10, max: 72, step: 1 },
  grade1: { min: 6, max: 60, step: 1 },
}

export interface FontPhysics { family: string; file: string; internalRatio: number; baselineRatio: number; letterSpacing: number }
export const FONT_PHYSICS: { PRINT: FontPhysics; CURSIVE: FontPhysics } = {
  PRINT: { family: 'KG_Dots', file: 'KGPrimaryDots.ttf', internalRatio: 0.68, baselineRatio: 0.72, letterSpacing: 2 },
  CURSIVE: { family: 'Learning_Curve', file: 'LearningCurve.ttf', internalRatio: 0.55, baselineRatio: 0.65, letterSpacing: -1.5 },
}

export const COLORS = {
  TOP: '#BCCCDC',
  MID: '#F5B7B7',
  BASE: '#EF9A9A',
  TEXT: '#374151',
  TRACE_TEXT: '#6B7280',
  WATERMARK: '#D1D5DB',
}

export const LINE_STYLE = {
  WEIGHT: 0.75,
  DASH_ARRAY: [3, 2],
}

export const GUMROAD_IDS = {
  PERSONAL: process.env.GUMROAD_ID_PERSONAL || process.env.NEXT_PUBLIC_GUMROAD_ID_PERSONAL || 'ydjamu',
  TEACHER: process.env.GUMROAD_ID_TEACHER || process.env.NEXT_PUBLIC_GUMROAD_ID_TEACHER || 'zqokr',
}
export const GUMROAD_PERMALINK = process.env.NEXT_PUBLIC_GUMROAD_PERMALINK || ''
export const LICENSE_PUBLIC_KEY_PEM = process.env.NEXT_PUBLIC_LICENSE_PUBKEY_PEM || ''
export const PAYPAL_DONATE_BUTTON_ID = process.env.NEXT_PUBLIC_PAYPAL_BUTTON_ID || ''
export const DONATE_URL = (process.env.NEXT_PUBLIC_DONATE_URL && process.env.NEXT_PUBLIC_DONATE_URL.length > 0)
  ? process.env.NEXT_PUBLIC_DONATE_URL
  : (PAYPAL_DONATE_BUTTON_ID ? `https://www.paypal.com/donate/?hosted_button_id=${PAYPAL_DONATE_BUTTON_ID}` : '')

import { ROW_HEIGHT_PT, WorksheetConfig } from './config'

export interface LayoutInfo {
  bodyTopPt: number
  bodyHeightPt: number
  rowCount: number
}

export function computeLayout(config: WorksheetConfig): LayoutInfo {
  const bodyTopPt = config.headerPt
  const bodyHeightPt = config.paper.heightPt - config.headerPt - config.footerPt
  const rowHeight = ROW_HEIGHT_PT[config.grade]
  const rowCount = Math.floor(bodyHeightPt / rowHeight)
  return { bodyTopPt, bodyHeightPt, rowCount }
}

export function getRowY(config: WorksheetConfig, index: number): number {
  const { bodyTopPt } = computeLayout(config)
  const rowHeight = ROW_HEIGHT_PT[config.grade]
  return bodyTopPt + index * rowHeight
}

export function midY(config: WorksheetConfig, yTop: number): number {
  const rowHeight = ROW_HEIGHT_PT[config.grade]
  return yTop + rowHeight * 0.5
}

export function baseY(config: WorksheetConfig, yTop: number): number {
  const rowHeight = ROW_HEIGHT_PT[config.grade]
  return yTop + rowHeight
}

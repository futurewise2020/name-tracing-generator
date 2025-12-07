import { WorksheetConfig } from './config'

export type StudentOverride = Partial<Pick<WorksheetConfig, 'density' | 'wordSpacingPt' | 'fontStyle' | 'lineStyle' | 'grade'>>

type OverridesMap = Record<string, StudentOverride>

const KEY = 'worksheet_overrides'

function read(): OverridesMap {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return {}
    const obj = JSON.parse(raw) as OverridesMap
    return obj || {}
  } catch {
    return {}
  }
}

function write(map: OverridesMap): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(map))
  } catch {}
}

export function getOverrides(): OverridesMap {
  return read()
}

export function getOverride(name: string): StudentOverride | undefined {
  const map = read()
  return map[name]
}

export function setOverride(name: string, patch: StudentOverride): void {
  const map = read()
  const prev = map[name] || {}
  map[name] = { ...prev, ...patch }
  write(map)
}

export function clearOverride(name: string): void {
  const map = read()
  delete map[name]
  write(map)
}

export function clearAllOverrides(): void {
  write({})
}

export function applyOverride(global: WorksheetConfig, name: string): WorksheetConfig {
  const ov = getOverride(name)
  if (!ov) return { ...global }
  return { ...global, ...ov }
}

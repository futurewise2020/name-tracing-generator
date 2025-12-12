import { ChangeEvent, useState } from 'react'
import { Lock, Loader2 } from 'lucide-react'
import { DEFAULT_CONFIG, PAPER_SIZES, WorksheetConfig, WORD_SPACING_PT_SPEC } from '../lib/config'
import { downloadWorksheet } from '../lib/export'

export interface ControlsProps {
  config: WorksheetConfig
  onChange: (c: WorksheetConfig) => void
  text: string
  onTextChange: (t: string) => void
  onLockedClick: () => void
}

export function Controls({ config, onChange, text, onTextChange, onLockedClick }: ControlsProps) {
  const [isDownloading, setIsDownloading] = useState(false)
  const set = (patch: Partial<WorksheetConfig>) => onChange({ ...config, ...patch })

  const onDensity = (e: ChangeEvent<HTMLInputElement>) => set({ density: Number(e.target.value) })
  const onSpacing = (e: ChangeEvent<HTMLInputElement>) => set({ wordSpacingPt: Number(e.target.value) })
  const onLineStyle = (e: ChangeEvent<HTMLSelectElement>) => set({ lineStyle: e.target.value as WorksheetConfig['lineStyle'] })
  const onFontStyle = (e: ChangeEvent<HTMLSelectElement>) => set({ fontStyle: e.target.value as WorksheetConfig['fontStyle'] })
  const onGrade = (e: ChangeEvent<HTMLSelectElement>) => set({ grade: e.target.value as WorksheetConfig['grade'] })
  const onPaper = (e: ChangeEvent<HTMLSelectElement>) => set({ paper: PAPER_SIZES[e.target.value as keyof typeof PAPER_SIZES] })

  const onTitle = (e: ChangeEvent<HTMLInputElement>) => {
    if (!config.pro) return onLockedClick()
    set({ title: e.target.value })
  }

  const onLogo = (e: ChangeEvent<HTMLInputElement>) => {
    if (!config.pro) return onLockedClick()
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => set({ logoDataUrl: String(reader.result) })
    reader.readAsDataURL(file)
  }
  const onClearLogo = () => {
    if (!config.pro) return onLockedClick()
    set({ logoDataUrl: undefined })
  }

  const handleDownload = async () => {
    setIsDownloading(true)
    try {
      await downloadWorksheet('preview-svg', config)
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="card p-4">
      <div className="text-lg font-medium mb-3">Settings</div>

      <div className="grid grid-cols-1 gap-4">
        <label className="flex flex-col gap-2">
          <span>Practice Text</span>
          <input value={text} onChange={(e) => onTextChange(e.target.value)} className="px-3 py-2 rounded border border-charcoal/20 focus:outline-none focus:ring-2 focus:ring-emerald bg-white" />
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-2">
            <span>Density (repetitions per line)</span>
            <input type="range" min={1} max={10} value={config.density} onChange={onDensity} />
            <span className="text-sm">{config.density}</span>
          </label>
          <label className="flex flex-col gap-2">
            <span>Word Spacing (pt)</span>
            <input type="range" min={WORD_SPACING_PT_SPEC[config.grade].min} max={WORD_SPACING_PT_SPEC[config.grade].max} step={WORD_SPACING_PT_SPEC[config.grade].step} value={config.wordSpacingPt} onChange={onSpacing} />
            <span className="text-sm">{config.wordSpacingPt} pt</span>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-2">
            <span>Line Style</span>
            <select value={config.lineStyle} onChange={onLineStyle} className="px-3 py-2 rounded border border-charcoal/20 bg-white">
              <option value="standard">Standard (Blue/Red)</option>
              <option value="clean">Clean (No Lines)</option>
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span>Font Style</span>
            <select value={config.fontStyle} onChange={onFontStyle} className="px-3 py-2 rounded border border-charcoal/20 bg-white">
              <option value="print">Print</option>
              <option value="cursive">Cursive</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-2">
            <span>Grade Level</span>
            <select value={config.grade} onChange={onGrade} className="px-3 py-2 rounded border border-charcoal/20 bg-white">
              <option value="prek">Pre-K · 1 inch</option>
              <option value="kinder">Kinder · 3/4 inch</option>
              <option value="grade1">Grade 1 · 1/2 inch</option>
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span>Paper Size</span>
            <select value={config.paper.id} onChange={onPaper} className="px-3 py-2 rounded border border-charcoal/20 bg-white">
              <option value="letter">US Letter</option>
              <option value="a4">A4</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-2">
            <span className="flex items-center gap-2">Custom Title {!config.pro && <Lock size={16} />}</span>
            <input defaultValue={config.title} onChange={onTitle} disabled={!config.pro} className="px-3 py-2 rounded border border-charcoal/20 bg-white disabled:opacity-60" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="flex items-center gap-2">Upload Logo {!config.pro && <Lock size={16} />}</span>
            <input type="file" accept="image/*" onChange={onLogo} disabled={!config.pro} className="px-3 py-2 rounded border border-charcoal/20 bg-white disabled:opacity-60" />
            <button onClick={onClearLogo} disabled={!config.pro} className="mt-2 px-3 py-1.5 rounded border border-charcoal/20 bg-white disabled:opacity-60">Clear Logo</button>
          </label>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => set({ pro: !config.pro })} className="px-4 py-2 rounded bg-emerald text-white">
            Toggle {config.pro ? 'Pro' : 'Free'}
          </button>
          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex items-center gap-2 px-4 py-2 rounded border border-charcoal/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Downloading...</span>
              </>
            ) : (
              'Download PDF'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

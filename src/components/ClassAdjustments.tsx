import { useMemo, useState } from 'react'
import { WorksheetConfig, WORD_SPACING_PT_SPEC } from '../lib/config'
import { preflight } from '../lib/preflight'
import { getOverride, setOverride, applyOverride } from '../lib/overrides'
import { downloadWorksheetForName, downloadClassIndividually, downloadClassMerged, downloadClassZip } from '../lib/export-batch'
import { TracingPDF } from './TracingPDF'

export interface ClassAdjustmentsProps {
  config: WorksheetConfig
  names: string[]
  onClose: () => void
}

export function ClassAdjustments({ config, names, onClose }: ClassAdjustmentsProps) {
  const rows = useMemo(() => names, [names])
  const [busy, setBusy] = useState(false)
  const [selected, setSelected] = useState<string>(rows[0] || '')
  const [progress, setProgress] = useState<{current: number; total: number}>({ current: 0, total: 0 })

  const onChangeNum = (name: string, key: 'density' | 'wordSpacingPt', v: number) => {
    setOverride(name, { [key]: v })
  }
  const onChangeSel = (name: string, key: 'fontStyle' | 'lineStyle' | 'grade', v: string) => {
    setOverride(name, { [key]: v as any })
  }

  const exportAll = async () => {
    if (busy) return
    setBusy(true)
    setProgress({ current: 0, total: rows.length })
    try {
      await downloadClassIndividually(rows, config, (cur, tot) => setProgress({ current: cur, total: tot }))
    } finally {
      setBusy(false)
      setTimeout(() => setProgress({ current: 0, total: 0 }), 600)
    }
  }

  const exportMerged = async () => {
    if (busy) return
    setBusy(true)
    setProgress({ current: 0, total: rows.length })
    try {
      await downloadClassMerged(rows, config, (cur, tot) => setProgress({ current: cur, total: tot }))
    } finally {
      setBusy(false)
      setTimeout(() => setProgress({ current: 0, total: 0 }), 600)
    }
  }

  const exportZip = async () => {
    if (busy) return
    setBusy(true)
    setProgress({ current: 0, total: rows.length })
    try {
      await downloadClassZip(rows, config, (cur, tot) => setProgress({ current: cur, total: tot }))
    } finally {
      setBusy(false)
      setTimeout(() => setProgress({ current: 0, total: 0 }), 600)
    }
  }

  const effConfig = applyOverride(config, selected)

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-6 overscroll-contain">
      <div className="bg-white w-[1280px] max-w-[98vw] rounded-lg border border-charcoal/10 p-5 max-h-[95vh] overflow-hidden shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm font-medium">Class Adjustments</div>
          <button className="px-3 py-1.5 rounded border border-charcoal/20" onClick={onClose}>Close</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-[560px_1fr] gap-5 h-[80vh]">
          <div className="h-full overflow-y-auto min-w-[520px]">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-charcoal/60">
                <th className="text-left p-2">Name</th>
                <th className="text-left p-2">Density</th>
                <th className="text-left p-2">Spacing</th>
                <th className="text-left p-2">Export</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((n) => {
                const ov = getOverride(n)
                const eff = applyOverride(config, n)
                const pf = preflight(eff, n)
                return (
                  <tr key={n} className={`border-t border-charcoal/10 ${selected === n ? 'bg-emerald/5' : ''}`} onClick={() => setSelected(n)}>
                    <td className="p-2 cursor-pointer"><span className="mr-2">{pf.status === 'OK' ? '✅' : '⚠️'}</span>{n}</td>
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => onChangeNum(n, 'density', Math.max(1, (ov?.density ?? eff.density) - 1))}>-</button>
                        <span className="text-xs w-6 text-center">{ov?.density ?? eff.density}</span>
                        <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => onChangeNum(n, 'density', Math.min(10, (ov?.density ?? eff.density) + 1))}>+</button>
                      </div>
                    </td>
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => {
                          const spec = WORD_SPACING_PT_SPEC[eff.grade]
                          const val = Math.max(spec.min, (ov?.wordSpacingPt ?? eff.wordSpacingPt) - spec.step)
                          onChangeNum(n, 'wordSpacingPt', val)
                        }}>-</button>
                        <span className="text-xs w-10 text-center">{ov?.wordSpacingPt ?? eff.wordSpacingPt} pt</span>
                        <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => {
                          const spec = WORD_SPACING_PT_SPEC[eff.grade]
                          const val = Math.min(spec.max, (ov?.wordSpacingPt ?? eff.wordSpacingPt) + spec.step)
                          onChangeNum(n, 'wordSpacingPt', val)
                        }}>+</button>
                      </div>
                    </td>
                    <td className="p-2">
                      <button className="px-3 py-1.5 rounded border border-charcoal/20" onClick={() => downloadWorksheetForName(n, config)}>Export</button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          </div>
          <div className="bg-[#FDFBF7] rounded border border-charcoal/10 p-4 h-full overflow-auto">
            {selected && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">Preview: {selected}</div>
                </div>
                <div className="flex items-center justify-center min-h-[560px]">
                  <div className="inline-block">
                    <TracingPDF config={effConfig} text={selected} />
                  </div>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button className="px-3 py-1.5 rounded border border-charcoal/20" onClick={() => downloadWorksheetForName(selected, config)}>Export This</button>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-xs text-charcoal/60">Adjust per student and export individually or all.</div>
          <div className="flex items-center gap-2">
            {progress.total > 0 && (
              <span className="text-xs text-charcoal/60">{progress.current}/{progress.total}</span>
            )}
            <button className="px-3 py-1.5 rounded border border-charcoal/20" onClick={exportAll} disabled={busy}>{busy ? 'Exporting…' : 'Export All'}</button>
            <button className="px-3 py-1.5 rounded border border-charcoal/20" onClick={exportMerged} disabled={busy}>Export All (Merged PDF)</button>
            <button className="px-3 py-1.5 rounded border border-charcoal/20" onClick={exportZip} disabled={busy}>Export Zip</button>
          </div>
        </div>
      </div>
    </div>
  )
}

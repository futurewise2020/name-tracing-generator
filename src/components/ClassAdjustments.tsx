import { useMemo, useState } from 'react'
import { X, Users, Download, Loader2 } from 'lucide-react'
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
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-6 overscroll-contain">
      <div className="w-[1280px] max-w-[98vw] rounded-2xl border border-charcoal/10 bg-white shadow-2xl p-5 max-h-[95vh] overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-charcoal">
            <Users size={16} className="text-emerald" />
            <span>Class Adjustments</span>
          </div>
          <button className="p-2 rounded hover:bg-gray-100 text-charcoal/70" onClick={onClose}><X size={18} /></button>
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
                        <button className="px-3 py-1.5 rounded-xl border border-charcoal/20 hover:border-emerald hover:text-emerald" onClick={() => downloadWorksheetForName(n, config)}>
                          Export
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div className="bg-[#FDFBF7] rounded-xl border border-charcoal/10 p-4 h-full overflow-auto">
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
                  <button className="px-3 py-1.5 rounded-xl border border-charcoal/20 hover:border-emerald hover:text-emerald" onClick={() => downloadWorksheetForName(selected, config)}>
                    Export This
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="mt-3 space-y-2">
          {progress.total > 0 && (
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div style={{ width: `${Math.round((progress.current / progress.total) * 100)}%` }} className="h-full bg-emerald" />
            </div>
          )}
          <div className="flex items-center justify-between">
            <div className="text-xs text-charcoal/60">Adjust per student and export individually or all.</div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 rounded-xl bg-emerald text-white disabled:opacity-60 flex items-center gap-1" onClick={exportAll} disabled={busy}>
                {busy ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />} Export All
              </button>
              <button className="px-3 py-1.5 rounded-xl border border-charcoal/20 hover:border-violet-600 hover:text-violet-700" onClick={exportMerged} disabled={busy}>Export All (Merged)</button>
              <button className="px-3 py-1.5 rounded-xl border border-charcoal/20 hover:border-charcoal/40" onClick={exportZip} disabled={busy}>Export Zip</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

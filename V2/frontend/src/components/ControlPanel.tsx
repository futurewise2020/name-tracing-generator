"use client"
import { useMetadata } from '@state/MetadataContext'
import { TEMPLATES } from '@lib/templates'
import { PAPER_SIZES, THEME } from '@lib/config'
import type { PaperId, InputType, FontKind, LineStyle } from '@lib/metadata'

// 中文注释：ControlPanel 作为左侧控制面板，包含可折叠的配置分组。所有控件的变更通过 MetadataContext 映射为 IMetadataConfig 的属性更新，从而驱动右侧预览的实时渲染。
export default function ControlPanel() {
  const { metadata, set, reset, setTemplate } = useMetadata()
  return (
    <div className="space-y-3">
      <details className="panel" open>
        <summary className="panel-header">
          <span style={{ color: THEME.charcoal, fontWeight: 600 }}>Template</span>
          <span className="text-xs" style={{ color: 'rgba(44,44,44,0.6)' }}>Choose a preset layout</span>
        </summary>
        <div className="panel-body">
          <div className="row">
            <label className="label">Template</label>
            <select className="input" value={metadata.templateId} onChange={e => setTemplate(e.target.value as keyof typeof TEMPLATES)}>
              {Object.values(TEMPLATES).map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>
        </div>
      </details>
      <details className="panel" open>
        <summary className="panel-header">
          <span style={{ color: THEME.charcoal, fontWeight: 600 }}>Layout Physics</span>
          <span className="text-xs" style={{ color: 'rgba(44,44,44,0.6)' }}>Paper, rows, exclusions</span>
        </summary>
        <div className="panel-body">
          <div className="row">
            <label className="label">Paper Size</label>
            <select className="input" value={metadata.paper} onChange={e => set('paper', e.target.value as PaperId)}>
              <option value="US_LETTER">US Letter</option>
              <option value="A4">A4</option>
            </select>
          </div>
          <div className="row">
            <label className="label">Base Row Height (pt)</label>
            <input className="input" type="number" min={24} max={96} step={2} value={metadata.baseRowHeightPt} onChange={e => set('baseRowHeightPt', parseFloat(e.target.value))} />
          </div>
          <div className="row">
            <label className="label">Max Rows</label>
            <input className="input" type="number" min={1} max={20} step={1} value={metadata.maxRows} onChange={e => set('maxRows', parseInt(e.target.value))} />
          </div>
          <div className="row-2">
            <div>
              <label className="label">Exclude Top (pt)</label>
              <input className="input" type="number" min={0} max={120} step={2} value={metadata.excludePaddingTopPt} onChange={e => set('excludePaddingTopPt', parseFloat(e.target.value))} />
            </div>
            <div>
              <label className="label">Exclude Bottom (pt)</label>
              <input className="input" type="number" min={0} max={120} step={2} value={metadata.excludePaddingBottomPt} onChange={e => set('excludePaddingBottomPt', parseFloat(e.target.value))} />
            </div>
          </div>
          <div className="row-2">
            <div>
              <label className="label">Exclude Left (pt)</label>
              <input className="input" type="number" min={0} max={120} step={2} value={metadata.excludePaddingLeftPt} onChange={e => set('excludePaddingLeftPt', parseFloat(e.target.value))} />
            </div>
            <div>
              <label className="label">Exclude Right (pt)</label>
              <input className="input" type="number" min={0} max={120} step={2} value={metadata.excludePaddingRightPt} onChange={e => set('excludePaddingRightPt', parseFloat(e.target.value))} />
            </div>
          </div>
        </div>
      </details>

      <details className="panel" open>
        <summary className="panel-header">
          <span style={{ color: THEME.charcoal, fontWeight: 600 }}>Content & Styling</span>
          <span className="text-xs" style={{ color: 'rgba(44,44,44,0.6)' }}>Input, font, lines, color</span>
        </summary>
        <div className="panel-body">
          <div className="row">
            <label className="label">Input Type</label>
            <select className="input" value={metadata.inputType} onChange={e => set('inputType', e.target.value as InputType)}>
              <option value="NAME_LIST">Name List</option>
              <option value="NUMBER_RANGE">Number Range</option>
              <option value="TEXT_BLOCK">Text Block</option>
            </select>
          </div>
          <div className="row">
            <label className="label">Default Font</label>
            <select className="input" value={metadata.defaultFont} onChange={e => set('defaultFont', e.target.value as FontKind)}>
              <option value="PRINT">Print</option>
              <option value="CURSIVE">Cursive</option>
            </select>
          </div>
          <div className="row">
            <label className="label">Line Style</label>
            <select className="input" value={metadata.lineStyle} onChange={e => set('lineStyle', e.target.value as LineStyle)}>
              <option value="STANDARD">Standard (Blue/Red)</option>
              <option value="DOTTED_MIDLINE">Dotted Midline</option>
            </select>
          </div>
          <div className="row">
            <label className="label">Default Color</label>
            <input className="input" type="color" value={metadata.defaultColor} onChange={e => set('defaultColor', e.target.value)} />
          </div>
        </div>
      </details>

      <details className="panel" open>
        <summary className="panel-header">
          <span style={{ color: THEME.charcoal, fontWeight: 600 }}>Theming & Background</span>
          <span className="text-xs" style={{ color: 'rgba(44,44,44,0.6)' }}>Assets and watermark</span>
        </summary>
        <div className="panel-body">
          <div className="row">
            <label className="label">Theme Asset URL</label>
            <input className="input" type="url" placeholder="https://example.com/asset.svg" value={metadata.themeAssetUrl} onChange={e => set('themeAssetUrl', e.target.value)} />
          </div>
          <div className="row">
            <label className="label">Watermark</label>
            <select className="input" value={metadata.watermark ? 'on' : 'off'} onChange={e => set('watermark', e.target.value === 'on')}>
              <option value="off">Off</option>
              <option value="on">On</option>
            </select>
          </div>
        </div>
      </details>

      <details className="panel" open>
        <summary className="panel-header">
          <span style={{ color: THEME.charcoal, fontWeight: 600 }}>User Input</span>
          <span className="text-xs" style={{ color: 'rgba(44,44,44,0.6)' }}>Names / Numbers / Text</span>
        </summary>
        <div className="panel-body">
          <textarea className="textarea" placeholder="Enter names, a number range (e.g., 1-20), or free text" value={metadata.userInput} onChange={e => set('userInput', e.target.value)} />
          <div className="mt-2 flex items-center gap-8">
            <button className="btn" onClick={() => reset()}>Reset</button>
          </div>
        </div>
      </details>
    </div>
  )
}

"use client"
import { useMemo } from 'react'
import { useMetadata } from '@state/MetadataContext'
import { PAPER_SIZES, HEADER_PT, FOOTER_PT, THEME } from '@lib/config'
import { TEMPLATES, ComponentRegistry, type RectPt } from '@lib/templates'

// 中文注释：Preview 组件负责将 IMetadataConfig 映射为 SVG 预览。纸张尺寸与 Sandwich 布局（Header/Body/Footer）采用 pt 单位，行网格与中线位置严格计算。zoom 仅影响预览缩放，不改变元数据。
export default function Preview({ zoom }: { zoom: number }) {
  const { metadata } = useMetadata()

  const size = metadata.paper === 'US_LETTER' ? PAPER_SIZES.US_LETTER : PAPER_SIZES.A4
  const bodyTop = HEADER_PT + metadata.excludePaddingTopPt
  const bodyBottom = size.heightPt - FOOTER_PT - metadata.excludePaddingBottomPt
  const bodyLeft = metadata.excludePaddingLeftPt
  const bodyRight = size.widthPt - metadata.excludePaddingRightPt
  const bodyHeight = Math.max(0, bodyBottom - bodyTop)
  const bodyWidth = Math.max(0, bodyRight - bodyLeft)

  const tpl = TEMPLATES[metadata.templateId]
  const effective = { ...metadata, ...(tpl.defaults || {}) }

  return (
    <div className="svg-frame" style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
      <svg width={size.widthPt} height={size.heightPt} viewBox={`0 0 ${size.widthPt} ${size.heightPt}`} xmlns="http://www.w3.org/2000/svg">
        <rect x={0} y={0} width={size.widthPt} height={size.heightPt} fill="#ffffff" />

        {/* Header Slot */}
        {tpl.slots.header.map((c, i) => {
          const rect: RectPt = { x: 0 + (c.rect.x || 0), y: 0 + (c.rect.y || 0), width: c.rect.width || size.widthPt, height: c.rect.height || HEADER_PT }
          switch (c.kind) {
            case 'TitleBar': return <g key={`h-${i}`}>{ComponentRegistry.TitleBar({ rect, props: c.props })}</g>
            case 'InfoBox': return <g key={`h-${i}`}>{ComponentRegistry.InfoBox({ rect, props: c.props })}</g>
            default: return null
          }
        })}

        {/* Footer Slot */}
        {tpl.slots.footer.map((c, i) => {
          const rect: RectPt = { x: 0 + (c.rect.x || 0), y: size.heightPt - FOOTER_PT + (c.rect.y || 0), width: c.rect.width || size.widthPt, height: c.rect.height || FOOTER_PT }
          switch (c.kind) {
            case 'FooterBar': return <g key={`f-${i}`}>{ComponentRegistry.FooterBar({ rect, props: c.props })}</g>
            default: return null
          }
        })}

        {/* Body Slot */}
        {tpl.slots.body.map((c, i) => {
          const rect: RectPt = { x: bodyLeft + (c.rect.x || 0), y: bodyTop + (c.rect.y || 0), width: c.rect.width || bodyWidth, height: c.rect.height || bodyHeight }
          switch (c.kind) {
            case 'WorksheetBody': return <g key={`b-${i}`}>{ComponentRegistry.WorksheetBody({ rect, props: c.props, metadata: effective })}</g>
            default: return null
          }
        })}

        {/* Theme asset placeholder */}
        {effective.themeAssetUrl ? (
          <text x={bodyLeft + 8} y={bodyTop + 16} fontSize={12} fill={effective.defaultColor}>Theme: {effective.themeAssetUrl}</text>
        ) : null}

        {/* Simulated content rendering (placeholder) */}
        {effective.userInput && (
          <text x={bodyLeft + 8} y={bodyTop + 32} fontSize={14} fill={effective.defaultColor}>
            {effective.inputType === 'NAME_LIST' ? 'Names: ' : effective.inputType === 'NUMBER_RANGE' ? 'Range: ' : 'Text: '} {effective.userInput}
          </text>
        )}
      </svg>
    </div>
  )
}

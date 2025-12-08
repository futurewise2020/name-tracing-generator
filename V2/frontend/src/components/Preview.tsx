"use client"
import { useMemo } from 'react'
import { useMetadata } from '@state/MetadataContext'
import { PAPER_SIZES, HEADER_PT, FOOTER_PT, THEME } from '@lib/config'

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

  const rows = useMemo(() => {
    const count = Math.min(metadata.maxRows, Math.floor(bodyHeight / metadata.baseRowHeightPt))
    return Array.from({ length: count }, (_, i) => ({
      yTop: bodyTop + i * metadata.baseRowHeightPt,
      yMid: bodyTop + i * metadata.baseRowHeightPt + metadata.baseRowHeightPt * 0.5,
      yBase: bodyTop + i * metadata.baseRowHeightPt + metadata.baseRowHeightPt
    }))
  }, [bodyTop, bodyHeight, metadata.baseRowHeightPt, metadata.maxRows])

  return (
    <div className="svg-frame" style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
      <svg width={size.widthPt} height={size.heightPt} viewBox={`0 0 ${size.widthPt} ${size.heightPt}`} xmlns="http://www.w3.org/2000/svg">
        <rect x={0} y={0} width={size.widthPt} height={size.heightPt} fill="#ffffff" />

        {/* Header Zone */}
        <rect x={0} y={0} width={size.widthPt} height={HEADER_PT} fill={THEME.cream} />
        <text x={size.widthPt / 2} y={HEADER_PT * 0.6} textAnchor="middle" fontSize={HEADER_PT * 0.28} fill={THEME.charcoal}>NameTrace Pro • Preview</text>

        {/* Footer Zone */}
        <rect x={0} y={size.heightPt - FOOTER_PT} width={size.widthPt} height={FOOTER_PT} fill={THEME.cream} />
        {metadata.watermark && (
          <text x={size.widthPt - 12} y={size.heightPt - FOOTER_PT * 0.5} textAnchor="end" fontSize={FOOTER_PT * 0.5} fill={THEME.charcoal} opacity={0.5}>freenametrace.com</text>
        )}

        {/* Body Grid with exclusions */}
        <rect x={bodyLeft} y={bodyTop} width={bodyWidth} height={bodyHeight} fill="none" stroke={THEME.charcoal} opacity={0.06} />
        {rows.map((r, idx) => (
          <g key={`row-${idx}`}> 
            {/* Top Line (Blue) */}
            <line x1={bodyLeft} y1={r.yTop} x2={bodyRight} y2={r.yTop} stroke={THEME.blueLine} strokeWidth={1} />
            {/* Mid Line (Red dashed, 50%) */}
            <line x1={bodyLeft} y1={r.yMid} x2={bodyRight} y2={r.yMid} stroke={THEME.redLine} strokeWidth={1} strokeDasharray={metadata.lineStyle === 'DOTTED_MIDLINE' ? '4 4' : '0'} />
            {/* Base Line (Red) */}
            <line x1={bodyLeft} y1={r.yBase} x2={bodyRight} y2={r.yBase} stroke={THEME.redLine} strokeWidth={1} />
          </g>
        ))}

        {/* Theme asset placeholder */}
        {metadata.themeAssetUrl ? (
          <text x={bodyLeft + 8} y={bodyTop + 16} fontSize={12} fill={metadata.defaultColor}>Theme: {metadata.themeAssetUrl}</text>
        ) : null}

        {/* Simulated content rendering (placeholder) */}
        {metadata.userInput && (
          <text x={bodyLeft + 8} y={bodyTop + 32} fontSize={14} fill={metadata.defaultColor}>
            {metadata.inputType === 'NAME_LIST' ? 'Names: ' : metadata.inputType === 'NUMBER_RANGE' ? 'Range: ' : 'Text: '} {metadata.userInput}
          </text>
        )}
      </svg>
    </div>
  )
}

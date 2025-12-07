import { memo } from 'react'
import { WorksheetConfig } from '../lib/config'
import { computeLayout, getRowY, midY, baseY } from '../lib/worksheet'

export interface WorksheetPreviewProps {
  config: WorksheetConfig
  text: string
}

export const WorksheetPreview = memo(function WorksheetPreview({ config, text }: WorksheetPreviewProps) {
  const { bodyTopPt, rowCount } = computeLayout(config)
  const width = config.paper.widthPt
  const height = config.paper.heightPt
  const margin = config.marginPt
  const fontFamily = config.fontStyle === 'print' ? config.fontFamilies.print : config.fontFamilies.cursive

  return (
    <div className="card p-4">
      <div className="text-lg font-medium mb-2">{config.title}</div>
      <div className="overflow-auto">
        <svg id="preview-svg" width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <rect x={0} y={0} width={width} height={height} fill={config.theme.cream} />

          <rect x={0} y={0} width={width} height={config.headerPt} fill={config.theme.cream} />
          <rect x={0} y={height - config.footerPt} width={width} height={config.footerPt} fill={config.theme.cream} />

          {Array.from({ length: rowCount }).map((_, i) => {
            const yTop = getRowY(config, i)
            const yMid = midY(config, yTop)
            const yBase = baseY(config, yTop)
            return (
              <g key={i}>
                {config.lineStyle === 'standard' && (
                  <>
                    <line x1={margin} y1={yTop} x2={width - margin} y2={yTop} stroke={config.theme.blueLine} strokeWidth={2} />
                    <line x1={margin} y1={yMid} x2={width - margin} y2={yMid} stroke={config.theme.redLine} strokeWidth={2} strokeDasharray="6 6" />
                    <line x1={margin} y1={yBase} x2={width - margin} y2={yBase} stroke={config.theme.redLine} strokeWidth={2} />
                  </>
                )}

                {Array.from({ length: config.density }).map((_, repIndex) => {
                  const xStart = margin
                  const yText = yMid - 6
                  const words = text.split(/\s+/).filter(Boolean)
                  const spacing = config.wordSpacingPt
                  return (
                    <text key={repIndex} x={xStart} y={yText} fill={config.theme.charcoal} fontFamily={fontFamily} fontSize={ROW_FONT_SIZE(config)}>
                      {words.map((w, wi) => (
                        <tspan key={wi} dx={wi === 0 ? 0 : spacing}>{w}</tspan>
                      ))}
                    </text>
                  )
                })}
              </g>
            )
          })}

          {(!config.pro || config.showWatermark) && (
            <text
              x={config.watermarkAlign === 'left' ? margin : config.watermarkAlign === 'center' ? width / 2 : width - margin}
              y={height - 12}
              textAnchor={config.watermarkAlign === 'left' ? 'start' : config.watermarkAlign === 'center' ? 'middle' : 'end'}
              fill={config.watermarkColor || config.theme.charcoal}
              opacity={typeof config.watermarkOpacity === 'number' ? config.watermarkOpacity : 0.6}
              fontSize={config.footerPt * (config.watermarkScale || 0.12)}
            >
              {config.watermark}
            </text>
          )}
        </svg>
      </div>
    </div>
  )
})

function ROW_FONT_SIZE(config: WorksheetConfig): number {
  const h = config.paper.heightPt
  const scale = 1
  if (config.grade === 'prek') return 24 * scale
  if (config.grade === 'kinder') return 20 * scale
  return 16 * scale
}

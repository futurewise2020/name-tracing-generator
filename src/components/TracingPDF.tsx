import { memo } from 'react'
import { WorksheetConfig } from '../lib/config'
import { calculateLayout } from '../lib/engine'
import { COLORS, MARGINS, LINE_STYLE } from '../lib/config'

export interface TracingPDFProps {
  config: WorksheetConfig
  text: string
}

export const TracingPDF = memo(function TracingPDF({ config, text }: TracingPDFProps) {
  const width = config.paper.widthPt
  const height = config.paper.heightPt
  const layout = calculateLayout(config, text)
  const fontSize = layout.metrics.fontSize
  const headerH = config.headerPt
  const footerH = config.footerPt
  const labelFs = headerH * 0.12
  const rightColX = width - MARGINS.x - headerH * 1.3
  const labelPad = headerH * 0.45
  const lineEndX = width - MARGINS.x - headerH * 0.25
  const lineLen = headerH * 0.75
  const nameY = headerH * 0.35
  const dateY = headerH * 0.60
  const scoreY = headerH * 0.85
  const infoTopY = nameY
  const infoBottomY = scoreY
  const infoCenterY = (infoTopY + infoBottomY) / 2
  let titleFs = headerH * config.headerTitleScale
  const logoSize = headerH * config.headerLogoScale
  const titleX = config.headerTitleAlign === 'center' ? width / 2 : MARGINS.x + headerH * 0.75
  const maxWBase = config.headerTitleAlign === 'center' ? (width - 2 * MARGINS.x - headerH * 0.15) : Math.max(0, rightColX - titleX - headerH * 0.15)
  let titleCharW = titleFs * 0.55
  const makeTitleLines = (t: string, maxW: number, chW: number) => {
    const words = t.split(/\s+/).filter(Boolean)
    const lines: string[] = []
    let line = ''
    for (const w of words) {
      const test = line ? line + ' ' + w : w
      if (test.length * chW <= maxW) line = test
      else {
        if (line) lines.push(line)
        if (w.length * chW <= maxW) line = w
        else {
          let chunk = ''
          for (const ch of w) {
            const testChunk = chunk + ch
            if (testChunk.length * chW <= maxW) chunk = testChunk
            else {
              if (chunk) lines.push(chunk)
              chunk = ch
            }
          }
          line = chunk
        }
      }
    }
    if (line) lines.push(line)
    return lines
  }
  let titleMaxW = maxWBase
  let titleLines = makeTitleLines(config.title, titleMaxW, titleCharW)
  if (config.headerTitleAutoFit) {
    while (titleLines.length > config.headerTitleMaxLines && titleFs > headerH * config.headerTitleMinScale) {
      titleFs = Math.max(headerH * config.headerTitleMinScale, Number((titleFs - headerH * 0.02).toFixed(2)))
      titleCharW = titleFs * 0.55
      titleLines = makeTitleLines(config.title, titleMaxW, titleCharW)
    }
  }
  if (!config.headerTitleAutoFit && titleLines.length > config.headerTitleMaxLines) {
    const limited = titleLines.slice(0, config.headerTitleMaxLines)
    const last = limited[limited.length - 1] || ''
    const maxChars = Math.floor(maxWBase / titleCharW)
    const clipped = last.length > maxChars ? last.slice(0, Math.max(0, maxChars - 1)) + '…' : last
    limited[limited.length - 1] = clipped
    titleLines = limited
  }
  const titleLineGap = titleFs * config.headerTitleLineGapScale
  const titleStartY = infoCenterY - ((titleLines.length - 1) * titleLineGap) / 2

  return (
    <div className="p-4">
      <div className="text-lg font-medium mb-2">{config.title}</div>
      <div className="overflow-auto relative">
        <div className="inline-block bg-white rounded-lg border border-charcoal/10 shadow-2xl">
          <svg id="preview-svg" width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
            <rect x={0} y={0} width={width} height={height} fill="#FFFFFF" />
          <g>
            <rect x={0} y={0} width={width} height={headerH} fill="#FFFFFF" />
            {config.logoDataUrl && config.pro && (
              <image href={config.logoDataUrl} x={config.headerLogoAlign === 'left' ? MARGINS.x : width - MARGINS.x - logoSize} y={infoCenterY - logoSize / 2} width={logoSize} height={logoSize} preserveAspectRatio="xMidYMid meet" />
            )}
            <text fill={config.headerTitleColor} fontFamily={config.titleFontFamily} fontSize={titleFs} fontWeight="normal" textAnchor={config.headerTitleAlign === 'center' ? 'middle' : 'start'} style={{ letterSpacing: `${config.headerTitleLetterSpacingPt}pt` }}>
              {titleLines.map((ln, i) => (
                <tspan key={i} x={titleX} y={titleStartY + i * titleLineGap}>{ln}</tspan>
              ))}
            </text>
            {config.showHeaderInfo && (
              <g>
                <text x={rightColX} y={nameY} fill={COLORS.TEXT} fontSize={labelFs}>Name:</text>
                <line x1={rightColX + labelPad} y1={nameY} x2={lineEndX} y2={nameY} stroke={COLORS.TEXT} strokeWidth={1} />
                <text x={rightColX} y={dateY} fill={COLORS.TEXT} fontSize={labelFs}>Date:</text>
                <line x1={rightColX + labelPad} y1={dateY} x2={lineEndX} y2={dateY} stroke={COLORS.TEXT} strokeWidth={1} />
                <text x={rightColX} y={scoreY} fill={COLORS.TEXT} fontSize={labelFs}>Score:</text>
                <line x1={rightColX + labelPad} y1={scoreY} x2={lineEndX} y2={scoreY} stroke={COLORS.TEXT} strokeWidth={1} />
              </g>
            )}
          </g>

          {layout.rows.map((row, i) => (
            <g key={i}>
              {config.lineStyle === 'standard' && (
                <>
                  <line x1={MARGINS.x} y1={row.topY} x2={width - MARGINS.x} y2={row.topY} stroke={COLORS.TOP} strokeWidth={LINE_STYLE.WEIGHT} />
                  <line x1={MARGINS.x} y1={row.midY} x2={width - MARGINS.x} y2={row.midY} stroke={COLORS.MID} strokeWidth={LINE_STYLE.WEIGHT} strokeDasharray={`${LINE_STYLE.DASH_ARRAY[0]} ${LINE_STYLE.DASH_ARRAY[1]}`} />
                  <line x1={MARGINS.x} y1={row.baseY} x2={width - MARGINS.x} y2={row.baseY} stroke={COLORS.BASE} strokeWidth={LINE_STYLE.WEIGHT} />
                </>
              )}
              <text x={MARGINS.x} y={row.textY} fill={COLORS.TRACE_TEXT} fontFamily={layout.metrics.family} fontSize={row.fontSize} fontWeight="normal" style={{ letterSpacing: `${layout.metrics.letterSpacing}pt`, lineHeight: '1' }}>
                {layout.text.split(/\s+/).filter(Boolean).map((w, wi) => (
                  <tspan key={wi} dx={wi === 0 ? 0 : config.wordSpacingPt}>{w}</tspan>
                ))}
              </text>
            </g>
          ))}

            <g>
              <rect x={0} y={height - footerH} width={width} height={footerH} fill="#FFFFFF" />
              {(!config.pro || config.showWatermark) && (
                <text
                  x={config.watermarkAlign === 'left' ? MARGINS.x : config.watermarkAlign === 'center' ? width / 2 : width - MARGINS.x}
                  y={height - footerH * 0.5}
                  textAnchor={config.watermarkAlign === 'left' ? 'start' : config.watermarkAlign === 'center' ? 'middle' : 'end'}
                  fill={config.watermarkColor || COLORS.TEXT}
                  opacity={typeof config.watermarkOpacity === 'number' ? config.watermarkOpacity : 0.6}
                  fontSize={footerH * (config.watermarkScale || 0.12)}
                >
                  {config.watermark}
                </text>
              )}
            </g>
          </svg>
        </div>
      </div>
    </div>
  )
})


import type { IMetadataConfig, LineStyle } from '@lib/metadata'
import { THEME, HEADER_PT, FOOTER_PT } from '@lib/config'
import type { ReactElement } from 'react'

// 中文注释：模板系统的核心类型。TemplateDefinition 描述一个页面模板的槽位与默认参数；TemplateComponentRef 描述具体组件以及在槽位中的绝对矩形；ComponentRegistry 负责将组件渲染为 SVG。

export type TemplateId = 'classic' | 'playful'
export type Align = 'left' | 'center' | 'right'

export interface RectPt { x: number; y: number; width: number; height: number }

export interface TitleBarProps { text: string; align: Align; color: string; fontScale: number }
export interface InfoBoxProps { fields: Array<'Name'|'Date'>; color: string }
export interface WorksheetBodyProps { lineStyle?: LineStyle }
export interface FooterBarProps { text: string; align: Align; opacity: number }

export type TemplateComponentKind = 'TitleBar' | 'InfoBox' | 'WorksheetBody' | 'FooterBar'

export type TemplateComponentRef =
  | { kind: 'TitleBar'; rect: RectPt; props: TitleBarProps }
  | { kind: 'InfoBox'; rect: RectPt; props: InfoBoxProps }
  | { kind: 'WorksheetBody'; rect: RectPt; props: WorksheetBodyProps }
  | { kind: 'FooterBar'; rect: RectPt; props: FooterBarProps }

export interface TemplateDefinition {
  id: TemplateId
  name: string
  description: string
  defaults?: Partial<IMetadataConfig>
  slots: {
    header: TemplateComponentRef[]
    body: TemplateComponentRef[]
    footer: TemplateComponentRef[]
  }
}

// 中文注释：组件渲染注册表。每个组件根据传入的矩形（pt）与元数据，返回 SVG 的 <g> 片段，实现模块化与主题扩展。
export const ComponentRegistry = {
  TitleBar: ({ rect, props }: { rect: RectPt; props: TitleBarProps }): ReactElement => {
    const x = props.align === 'left' ? rect.x + 12 : props.align === 'right' ? rect.x + rect.width - 12 : rect.x + rect.width / 2
    const anchor = props.align === 'left' ? 'start' : props.align === 'right' ? 'end' : 'middle'
    return (
      <g>
        <rect x={rect.x} y={rect.y} width={rect.width} height={rect.height} fill={THEME.cream} />
        <text x={x} y={rect.y + rect.height * 0.6} textAnchor={anchor} fontSize={rect.height * props.fontScale} fill={props.color}>{props.text}</text>
      </g>
    )
  },
  InfoBox: ({ rect, props }: { rect: RectPt; props: InfoBoxProps }): ReactElement => {
    const boxW = Math.min(160, rect.width / 3)
    return (
      <g>
        {props.fields.map((f, i) => (
          <g key={`info-${f}`}> 
            <rect x={rect.x + 12 + i * (boxW + 12)} y={rect.y + rect.height * 0.55} width={boxW} height={rect.height * 0.3} rx={8} ry={8} fill="#fff" stroke={props.color} strokeOpacity={0.3} />
            <text x={rect.x + 22 + i * (boxW + 12)} y={rect.y + rect.height * 0.55 + 16} fontSize={12} fill={props.color} opacity={0.7}>{f}</text>
          </g>
        ))}
      </g>
    )
  },
  WorksheetBody: ({ rect, props, metadata }: { rect: RectPt; props: WorksheetBodyProps; metadata: IMetadataConfig }): ReactElement => {
    const rows: Array<{ yTop: number; yMid: number; yBase: number }> = []
    const rowH = metadata.baseRowHeightPt
    const count = Math.min(metadata.maxRows, Math.floor(rect.height / rowH))
    for (let i = 0; i < count; i++) {
      const yTop = rect.y + i * rowH
      rows.push({ yTop, yMid: yTop + rowH * 0.5, yBase: yTop + rowH })
    }
    const style = props.lineStyle ?? metadata.lineStyle
    return (
      <g>
        <rect x={rect.x} y={rect.y} width={rect.width} height={rect.height} fill="none" stroke={THEME.charcoal} opacity={0.06} />
        {rows.map((r, idx) => (
          <g key={`row-${idx}`}>
            <line x1={rect.x} y1={r.yTop} x2={rect.x + rect.width} y2={r.yTop} stroke={THEME.blueLine} strokeWidth={1} />
            <line x1={rect.x} y1={r.yMid} x2={rect.x + rect.width} y2={r.yMid} stroke={THEME.redLine} strokeWidth={1} strokeDasharray={style === 'DOTTED_MIDLINE' ? '4 4' : '0'} />
            <line x1={rect.x} y1={r.yBase} x2={rect.x + rect.width} y2={r.yBase} stroke={THEME.redLine} strokeWidth={1} />
          </g>
        ))}
      </g>
    )
  },
  FooterBar: ({ rect, props }: { rect: RectPt; props: FooterBarProps }): ReactElement => {
    const x = props.align === 'left' ? rect.x + 12 : props.align === 'right' ? rect.x + rect.width - 12 : rect.x + rect.width / 2
    const anchor = props.align === 'left' ? 'start' : props.align === 'right' ? 'end' : 'middle'
    return (
      <g>
        <rect x={rect.x} y={rect.y} width={rect.width} height={rect.height} fill={THEME.cream} />
        <text x={x} y={rect.y + rect.height * 0.6} textAnchor={anchor} fontSize={rect.height * 0.5} fill={THEME.charcoal} opacity={props.opacity}>{props.text}</text>
      </g>
    )
  }
} as const

// 中文注释：提供两个示例模板，用于演示槽位与组件组合。后续可从 CMS 动态加载。
export const TEMPLATES: Record<TemplateId, TemplateDefinition> = {
  classic: {
    id: 'classic',
    name: 'Classic Worksheet',
    description: 'Header title, standard grid body, watermark footer',
    defaults: { lineStyle: 'STANDARD' },
    slots: {
      header: [
        { kind: 'TitleBar', rect: { x: 0, y: 0, width: 0, height: HEADER_PT }, props: { text: 'NameTrace Pro', align: 'center', color: THEME.charcoal, fontScale: 0.28 } }
      ],
      body: [
        { kind: 'WorksheetBody', rect: { x: 0, y: HEADER_PT, width: 0, height: 0 }, props: { lineStyle: 'STANDARD' } }
      ],
      footer: [
        { kind: 'FooterBar', rect: { x: 0, y: 0, width: 0, height: FOOTER_PT }, props: { text: 'freenametrace.com', align: 'right', opacity: 0.5 } }
      ]
    }
  },
  playful: {
    id: 'playful',
    name: 'Playful Animals',
    description: 'Title + info boxes, dotted midline grid, watermark footer',
    defaults: { lineStyle: 'DOTTED_MIDLINE' },
    slots: {
      header: [
        { kind: 'TitleBar', rect: { x: 0, y: 0, width: 0, height: HEADER_PT }, props: { text: 'Animals Practice', align: 'left', color: THEME.charcoal, fontScale: 0.24 } },
        { kind: 'InfoBox', rect: { x: 0, y: 0, width: 0, height: HEADER_PT }, props: { fields: ['Name','Date'], color: THEME.charcoal } }
      ],
      body: [
        { kind: 'WorksheetBody', rect: { x: 0, y: HEADER_PT, width: 0, height: 0 }, props: { lineStyle: 'DOTTED_MIDLINE' } }
      ],
      footer: [
        { kind: 'FooterBar', rect: { x: 0, y: 0, width: 0, height: FOOTER_PT }, props: { text: 'freenametrace.com', align: 'right', opacity: 0.5 } }
      ]
    }
  }
}

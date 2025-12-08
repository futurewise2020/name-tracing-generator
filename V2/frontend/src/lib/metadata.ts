// 中文注释：IMetadataConfig 为前端可视化编辑器的核心参数模型（占位符），用于描述纸张、行高、行数、主题排除区、输入类型、字体、线条风格、颜色、主题资源与水印，以及用户输入数据。所有编辑动作均直接更新此对象，驱动右侧预览实时渲染。
export type PaperId = 'A4' | 'US_LETTER'
export type InputType = 'NAME_LIST' | 'NUMBER_RANGE' | 'TEXT_BLOCK'
export type FontKind = 'CURSIVE' | 'PRINT'
export type LineStyle = 'STANDARD' | 'DOTTED_MIDLINE'

export interface IMetadataConfig {
  paper: PaperId
  baseRowHeightPt: number
  maxRows: number
  excludePaddingTopPt: number
  excludePaddingLeftPt: number
  excludePaddingRightPt: number
  excludePaddingBottomPt: number
  inputType: InputType
  defaultFont: FontKind
  lineStyle: LineStyle
  defaultColor: string
  themeAssetUrl: string
  watermark: boolean
  userInput: string
}

export const defaultMetadata: IMetadataConfig = {
  paper: 'US_LETTER',
  baseRowHeightPt: 72,
  maxRows: 8,
  excludePaddingTopPt: 0,
  excludePaddingLeftPt: 0,
  excludePaddingRightPt: 0,
  excludePaddingBottomPt: 0,
  inputType: 'NAME_LIST',
  defaultFont: 'PRINT',
  lineStyle: 'STANDARD',
  defaultColor: '#2c2c2c',
  themeAssetUrl: '',
  watermark: false,
  userInput: ''
}

"use client"
import { createContext, useContext, useReducer, ReactNode } from 'react'
import { IMetadataConfig, defaultMetadata } from '@lib/metadata'

// 中文注释：MetadataContext 负责集中管理编辑器的元数据状态（IMetadataConfig）。左侧控制面板通过派发事件更新该状态，右侧预览订阅此状态并进行即时重渲染。此处使用 useReducer 保证单向数据流与类型安全。
type Action = { type: 'SET', key: keyof IMetadataConfig, value: IMetadataConfig[keyof IMetadataConfig] } | { type: 'RESET' }

function reducer(state: IMetadataConfig, action: Action): IMetadataConfig {
  if (action.type === 'RESET') return { ...defaultMetadata }
  return { ...state, [action.key]: action.value } as IMetadataConfig
}

interface Ctx {
  metadata: IMetadataConfig
  set: (key: keyof IMetadataConfig, value: IMetadataConfig[keyof IMetadataConfig]) => void
  reset: () => void
}

const MetadataContext = createContext<Ctx | null>(null)

export function MetadataProvider({ children }: { children: ReactNode }) {
  const [metadata, dispatch] = useReducer(reducer, defaultMetadata)
  const set = (key: keyof IMetadataConfig, value: IMetadataConfig[keyof IMetadataConfig]) => dispatch({ type: 'SET', key, value })
  const reset = () => dispatch({ type: 'RESET' })
  return (
    <MetadataContext.Provider value={{ metadata, set, reset }}>
      {children}
    </MetadataContext.Provider>
  )
}

export function useMetadata() {
  const ctx = useContext(MetadataContext)
  if (!ctx) throw new Error('MetadataContext missing')
  return ctx
}

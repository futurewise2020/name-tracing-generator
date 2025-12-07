"use client"
import React from 'react'
import { useEffect, useMemo, useState } from 'react'
import { Lock, User, School, Baby, Pencil, Type, Grid3X3, FileText, Minus, Plus, Check } from 'lucide-react'
import { TracingPDF } from '../src/components/TracingPDF'
import { ClassAdjustments } from '../src/components/ClassAdjustments'
import { PricingModal } from '../src/components/PricingModal'
import { LicenseModal } from '../src/components/LicenseModal'
import { DEFAULT_CONFIG, WorksheetConfig, PAPER_SIZES, WORD_SPACING_PT_SPEC } from '../src/lib/config'

type UserMode = 'SINGLE' | 'BATCH'
type Tier = 'FREE' | 'PERSONAL' | 'TEACHER'

export default function Page() {
  const [config, setConfig] = useState<WorksheetConfig>({ ...DEFAULT_CONFIG })
  const [text, setText] = useState<string>('Practice writing carefully')
  const [mounted, setMounted] = useState<boolean>(false)
  const [userMode, setUserMode] = useState<UserMode>('SINGLE')
  const [nameList, setNameList] = useState<string>('')
  const [tier, setTier] = useState<Tier>('FREE')
  const [userTier, setUserTier] = useState<'FREE'|'TEACHER'>('FREE')
  const [openPricing, setOpenPricing] = useState<boolean>(false)
  const [openLicense, setOpenLicense] = useState<boolean>(false)
  const [openClassAdjust, setOpenClassAdjust] = useState<boolean>(false)

  const openUpsell = () => setOpenPricing(true)
  const closeUpsell = () => setOpenPricing(false)

  const previewKey = useMemo(() => JSON.stringify({ config, text }), [config, text])

  useEffect(() => {
    setMounted(true)
    try {
      const rawConfig = localStorage.getItem('worksheet_config')
      const rawText = localStorage.getItem('worksheet_text')
      const rawTier = localStorage.getItem('worksheet_tier')
      const rawUserTier = localStorage.getItem('worksheet_userTier')
      if (rawConfig) {
        const parsed = JSON.parse(rawConfig) as Partial<WorksheetConfig & { paper?: { id?: string } }>
        const pid = parsed.paper?.id === 'a4' ? 'a4' : 'letter'
        const nextConfig: WorksheetConfig = {
          ...DEFAULT_CONFIG,
          ...parsed,
          paper: PAPER_SIZES[pid],
          theme: DEFAULT_CONFIG.theme,
        }
        setConfig(nextConfig)
      }
      if (typeof rawText === 'string' && rawText.length > 0) setText(rawText)
      if (rawTier === 'PERSONAL' || rawTier === 'TEACHER') setTier(rawTier as Tier)
      if (rawUserTier === 'TEACHER') setUserTier('TEACHER')
      else setUserTier('FREE')
    } catch {}
  }, [])

  useEffect(() => {
    if (!mounted) return
    try {
      const { theme, ...rest } = config as any
      const toStore = { ...rest, paper: { id: config.paper.id } }
      localStorage.setItem('worksheet_config', JSON.stringify(toStore))
      localStorage.setItem('worksheet_text', text)
      localStorage.setItem('worksheet_tier', tier)
      localStorage.setItem('worksheet_userTier', userTier)
    } catch {}
  }, [config, text, tier, userTier, mounted])

  useEffect(() => {
    setConfig(prev => ({ ...prev, pro: tier !== 'FREE', showHeaderInfo: tier !== 'FREE' }))
  }, [tier])

  useEffect(() => {
    const r = WORD_SPACING_PT_SPEC[config.grade]
    setConfig(prev => ({ ...prev, wordSpacingPt: Math.min(r.max, Math.max(r.min, prev.wordSpacingPt)) }))
  }, [config.grade])

  if (!mounted) return null
  return (<div className="min-h-screen p-4 md:p-8 bg-[#FDFBF7] text-[#374151]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[520px_1fr] gap-6">
        <aside className="bg-white rounded-lg border border-charcoal/10 p-4 space-y-6 md:max-h-[calc(100vh-96px)] md:overflow-y-auto">
          <div className="flex items-center justify-between">
            <div className="text-lg font-semibold">FreeNameTrace</div>
          <div className="flex items-center gap-2">
            <span className={`text-xs px-2 py-1 rounded ${tier === 'TEACHER' ? 'bg-violet-600' : 'bg-emerald'} text-white`}>{tier}</span>
            {userTier !== 'TEACHER' && (
              <>
                <button className="px-3 py-1.5 rounded-lg text-xs bg-amber-500 text-white" onClick={() => setOpenPricing(true)}>⚡ Upgrade to Pro</button>
                <a href="/compare-plans" className="px-3 py-1.5 rounded-lg text-xs border border-charcoal/20">Compare plans</a>
                <button className="px-3 py-1.5 rounded-lg text-xs border border-charcoal/20" onClick={() => setOpenLicense(true)}>Enter License</button>
              </>
            )}
          </div>
          
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(userTier !== 'TEACHER' && tier !== 'PERSONAL') && (
              <button onClick={() => { setTier('FREE') }} className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm border ${tier === 'FREE' ? 'border-emerald bg-emerald/10 text-emerald' : 'border-charcoal/10'}`}>
                <span className="flex items-center gap-2"><User size={16} /> Personal (Free)</span>
                {tier === 'FREE' && <Check size={16} />}
              </button>
            )}
            {userTier !== 'TEACHER' && (
              <button onClick={() => { (tier !== 'FREE') ? setTier('PERSONAL') : setOpenPricing(true) }} className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm border ${tier === 'PERSONAL' ? 'border-emerald bg-emerald/10 text-emerald' : 'border-charcoal/10'}`}>
                <span className="flex items-center gap-2"><User size={16} /> Personal (Pro) {(tier === 'FREE') && <Lock size={14} />}</span>
                {tier === 'PERSONAL' && <Check size={16} />}
              </button>
            )}
            <button onClick={() => { userTier === 'TEACHER' ? setTier('TEACHER') : setOpenPricing(true) }} className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm border ${tier === 'TEACHER' ? 'border-violet-600 bg-violet-600/10 text-violet-700' : 'border-charcoal/10'}`}>
              <span className="flex items-center gap-2"><School size={16} /> Teacher (Pro) {userTier !== 'TEACHER' && <Lock size={14} />}</span>
              {tier === 'TEACHER' && <Check size={16} />}
            </button>
          </div>

          {userTier === 'TEACHER' && (
            <div className="text-xs px-2 py-1 rounded bg-violet-600 text-white inline-flex items-center gap-2">
              <School size={14} /> Teacher Pro Activated
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setUserMode('SINGLE')} className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm border ${userMode === 'SINGLE' ? 'border-emerald bg-emerald/10 text-emerald' : 'border-charcoal/10'}`}>
              <span className="flex items-center gap-2"><User size={16} /> Single Student</span>
              {userMode === 'SINGLE' && <Check size={16} />}
            </button>
            <button onClick={() => userTier === 'TEACHER' ? setUserMode('BATCH') : setOpenPricing(true)} className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm border ${userMode === 'BATCH' ? 'border-violet-600 bg-violet-600/10 text-violet-700' : 'border-charcoal/10'}`}>
              <span className="flex items-center gap-2"><School size={16} /> Whole Class {userTier !== 'TEACHER' && <Lock size={14} />}</span>
              {userMode === 'BATCH' && <Check size={16} />}
            </button>
          </div>
          {userMode === 'BATCH' && (
            <div className="flex items-center justify-end">
              <button onClick={() => setOpenClassAdjust(true)} className="mt-2 px-3 py-1.5 rounded border border-charcoal/20">Class Adjustments</button>
            </div>
          )}

          <details className="card p-3">
            <summary className="cursor-pointer text-sm">Basic Settings</summary>
            <div className="mt-3 space-y-4">
              <div className="space-y-3">
                <div className="text-sm font-medium flex items-center gap-2"><FileText size={16} /> Paper Size</div>
                <div className="grid grid-cols-2 gap-2">
                  <button className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm border ${config.paper.id === 'letter' ? 'border-emerald bg-emerald/10 text-emerald' : 'border-charcoal/10'}`} onClick={() => setConfig({ ...config, paper: PAPER_SIZES.letter })}><span>US Letter</span>{config.paper.id === 'letter' && <Check size={16} />}</button>
                  <button className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm border ${config.paper.id === 'a4' ? 'border-emerald bg-emerald/10 text-emerald' : 'border-charcoal/10'}`} onClick={() => setConfig({ ...config, paper: PAPER_SIZES.a4 })}><span>A4</span>{config.paper.id === 'a4' && <Check size={16} />}</button>
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-sm font-medium flex items-center gap-2"><Baby size={16} /> Grade Level</div>
                <div className="grid grid-cols-3 gap-2">
                  <button className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm border ${config.grade === 'prek' ? 'border-emerald bg-emerald/10 text-emerald' : 'border-charcoal/10'}`} onClick={() => setConfig({ ...config, grade: 'prek' })}><span>Pre-K</span>{config.grade === 'prek' && <Check size={16} />}</button>
                  <button className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm border ${config.grade === 'kinder' ? 'border-emerald bg-emerald/10 text-emerald' : 'border-charcoal/10'}`} onClick={() => setConfig({ ...config, grade: 'kinder' })}><span>Kinder</span>{config.grade === 'kinder' && <Check size={16} />}</button>
                  <button className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm border ${config.grade === 'grade1' ? 'border-emerald bg-emerald/10 text-emerald' : 'border-charcoal/10'}`} onClick={() => setConfig({ ...config, grade: 'grade1' })}><span>G1</span>{config.grade === 'grade1' && <Check size={16} />}</button>
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-sm font-medium flex items-center gap-2"><Pencil size={16} /> Font Style</div>
                <div className="grid grid-cols-2 gap-2">
                  <button className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm border ${config.fontStyle === 'print' ? 'border-emerald bg-emerald/10 text-emerald' : 'border-charcoal/10'}`} onClick={() => setConfig({ ...config, fontStyle: 'print' })}><span>Print</span>{config.fontStyle === 'print' && <Check size={16} />}</button>
                  <div className="relative">
                    <button className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm border ${config.fontStyle === 'cursive' ? 'border-emerald bg-emerald/10 text-emerald' : 'border-charcoal/10'}`} onClick={() => {
                      if (userTier === 'FREE' && tier === 'FREE') { alert('Upgrade to Pro'); return }
                      setConfig({ ...config, fontStyle: 'cursive' })
                    }}>
                      <span className="flex items-center gap-2">Cursive {(userTier === 'FREE' && tier === 'FREE') && <Lock size={14} />}</span>
                      {config.fontStyle === 'cursive' && <Check size={16} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </details>

          {userMode === 'SINGLE' ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm"><Type size={16} /> Student Name</div>
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter student name" className="w-full text-3xl text-center bg-transparent border-0 border-b border-charcoal/20 focus:outline-none focus:border-emerald" />
            </div>
          ) : (
            <div className="relative">
              {userTier !== 'TEACHER' && (
                <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center z-10">
                  <div className="space-y-3 text-center">
                    <div className="text-sm">Upgrade to Teacher Pro</div>
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => setOpenPricing(true)} className="px-4 py-2 rounded bg-violet-600 text-white">View Plans</button>
                      <a href="/compare-plans" className="px-4 py-2 rounded border border-charcoal/20 bg-white">Compare plans</a>
                    </div>
                  </div>
                </div>
              )}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm"><Type size={16} /> Paste Student Names (One per line)</div>
                <textarea value={nameList} onChange={(e) => setNameList(e.target.value)} rows={6} className="px-3 py-2 rounded border border-charcoal/20 bg-white w-full" />
                <div className="text-xs text-charcoal/60">We will generate a separate page for each student instantly.</div>
              </div>
            </div>
          )}

          

          <details className="card p-3">
            <summary className="cursor-pointer text-sm">Advanced Settings</summary>
            <div className="mt-3 space-y-3">
              <div className="space-y-3">
                <div className="text-sm font-medium flex items-center gap-2"><Grid3X3 size={16} /> Grid Lines</div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Show Lines</span>
                  <button onClick={() => setConfig({ ...config, lineStyle: config.lineStyle === 'standard' ? 'clean' : 'standard' })} className={`w-12 h-6 rounded-full relative transition-colors ${config.lineStyle === 'standard' ? 'bg-emerald' : 'bg-charcoal/20'}`} aria-label="Toggle lines">
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${config.lineStyle === 'standard' ? 'translate-x-6' : 'translate-x-0'}`}></span>
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-sm font-medium flex items-center gap-2"><Type size={16} /> Text Layout</div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Repetitions per line</span>
                    <div className="flex items-center gap-2">
                      <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, density: Math.max(1, config.density - 1) })}><Minus size={14} /></button>
                      <span className="text-xs w-6 text-center">{config.density}</span>
                      <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, density: Math.min(10, config.density + 1) })}><Plus size={14} /></button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Word Spacing (pt)</span>
                    <div className="flex items-center gap-2">
                      <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, wordSpacingPt: Math.max(WORD_SPACING_PT_SPEC[config.grade].min, config.wordSpacingPt - WORD_SPACING_PT_SPEC[config.grade].step) })}><Minus size={14} /></button>
                      <span className="text-xs w-10 text-center">{config.wordSpacingPt} pt</span>
                      <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, wordSpacingPt: Math.min(WORD_SPACING_PT_SPEC[config.grade].max, config.wordSpacingPt + WORD_SPACING_PT_SPEC[config.grade].step) })}><Plus size={14} /></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </details>

          

          {tier === 'FREE' ? (
            <div className="card p-3">
              <div className="flex items-center gap-2 text-sm font-medium mb-2">Custom Header <Lock size={16} /></div>
              <div className="text-xs text-charcoal/60">Upgrade to Personal or Teacher to edit Title, show Header Info, and upload Logo.</div>
              <div className="mt-3">
                <button onClick={() => setOpenPricing(true)} className="px-4 py-2 rounded-lg text-sm bg-amber-500 text-white">Upgrade</button>
              </div>
            </div>
          ) : (
            <div>
            <details className="card p-3">
              <summary className="cursor-pointer text-sm">Custom Header</summary>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm">Title</span>
                </div>
                <input defaultValue={config.title} onChange={(e) => setConfig({ ...config, title: e.target.value })} className="px-3 py-2 rounded border border-charcoal/20 bg-white w-full" />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm">Title Color</span>
                  <input type="color" value={config.headerTitleColor} onChange={(e) => setConfig({ ...config, headerTitleColor: e.target.value })} />
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm">Title Letter Spacing (pt)</span>
                  <div className="flex items-center gap-2">
                    <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, headerTitleLetterSpacingPt: Number((config.headerTitleLetterSpacingPt - 0.5).toFixed(2)) })}>-</button>
                    <span className="text-xs w-16 text-center">{config.headerTitleLetterSpacingPt} pt</span>
                    <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, headerTitleLetterSpacingPt: Number((config.headerTitleLetterSpacingPt + 0.5).toFixed(2)) })}>+</button>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm">Title Size</span>
                  <div className="flex items-center gap-2">
                    <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, headerTitleScale: Math.max(0.18, Number((config.headerTitleScale - 0.02).toFixed(2))) })}>-</button>
                    <span className="text-xs w-12 text-center">{Math.round(config.headerTitleScale * 100)}%</span>
                    <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, headerTitleScale: Math.min(0.5, Number((config.headerTitleScale + 0.02).toFixed(2))) })}>+</button>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm">Title Line Gap (×)</span>
                  <div className="flex items-center gap-2">
                    <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, headerTitleLineGapScale: Math.max(0.8, Number((config.headerTitleLineGapScale - 0.05).toFixed(2))) })}>-</button>
                    <span className="text-xs w-12 text-center">{config.headerTitleLineGapScale.toFixed(2)}×</span>
                    <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, headerTitleLineGapScale: Math.min(2, Number((config.headerTitleLineGapScale + 0.05).toFixed(2))) })}>+</button>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm">Title Align</span>
                  <select value={config.headerTitleAlign} onChange={(e) => setConfig({ ...config, headerTitleAlign: e.target.value as 'left' | 'center' })} className="px-3 py-2 rounded border border-charcoal/20 bg-white">
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                  </select>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm">Title Max Lines</span>
                  <select value={config.headerTitleMaxLines} onChange={(e) => setConfig({ ...config, headerTitleMaxLines: Number(e.target.value) })} className="px-3 py-2 rounded border border-charcoal/20 bg-white">
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                    <option value={4}>4</option>
                  </select>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm">Title Auto Fit</span>
                  <button onClick={() => setConfig({ ...config, headerTitleAutoFit: !config.headerTitleAutoFit })} className={`w-12 h-6 rounded-full relative transition-colors ${config.headerTitleAutoFit ? 'bg-emerald' : 'bg-charcoal/20'}`} aria-label="Toggle title autofit">
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${config.headerTitleAutoFit ? 'translate-x-6' : 'translate-x-0'}`}></span>
                  </button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm">Title Min Size</span>
                  <div className="flex items-center gap-2">
                    <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, headerTitleMinScale: Math.max(0.12, Number((config.headerTitleMinScale - 0.02).toFixed(2))) })}>-</button>
                    <span className="text-xs w-12 text-center">{Math.round(config.headerTitleMinScale * 100)}%</span>
                    <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, headerTitleMinScale: Math.min(0.5, Number((config.headerTitleMinScale + 0.02).toFixed(2))) })}>+</button>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm">Header Info (Name / Date / Score)</span>
                  <button onClick={() => setConfig({ ...config, showHeaderInfo: !config.showHeaderInfo })} className={`w-12 h-6 rounded-full relative transition-colors ${config.showHeaderInfo ? 'bg-emerald' : 'bg-charcoal/20'}`} aria-label="Toggle header info">
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${config.showHeaderInfo ? 'translate-x-6' : 'translate-x-0'}`}></span>
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm">Upload School Logo</span>
                  {tier !== 'TEACHER' && <Lock size={16} />}
                </div>
                <input type="file" accept="image/*" onChange={(e) => {
                  if (tier !== 'TEACHER') { setOpenPricing(true); return }
                  const file = e.target.files?.[0]
                  if (!file) return
                  const reader = new FileReader()
                  reader.onload = () => setConfig({ ...config, logoDataUrl: String(reader.result) })
                  reader.readAsDataURL(file)
                }} disabled={tier !== 'TEACHER'} className="px-3 py-2 rounded border border-charcoal/20 bg-white disabled:opacity-60 w-full" />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm">Clear Logo</span>
                  <button disabled={tier !== 'TEACHER'} onClick={() => {
                    if (tier !== 'TEACHER') { setOpenPricing(true); return }
                    setConfig({ ...config, logoDataUrl: undefined })
                  }} className="px-3 py-1.5 rounded border border-charcoal/20 bg-white disabled:opacity-60">Remove</button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm">Logo Size</span>
                  <div className="flex items-center gap-2">
                    <button disabled={tier !== 'TEACHER'} className="px-2 py-1 rounded border border-charcoal/20 disabled:opacity-60" onClick={() => {
                      if (tier !== 'TEACHER') { setOpenPricing(true); return }
                      setConfig({ ...config, headerLogoScale: Math.max(0.4, Number((config.headerLogoScale - 0.05).toFixed(2))) })
                    }}>-</button>
                    <span className="text-xs w-12 text-center">{Math.round(config.headerLogoScale * 100)}%</span>
                    <button disabled={tier !== 'TEACHER'} className="px-2 py-1 rounded border border-charcoal/20 disabled:opacity-60" onClick={() => {
                      if (tier !== 'TEACHER') { setOpenPricing(true); return }
                      setConfig({ ...config, headerLogoScale: Math.min(1, Number((config.headerLogoScale + 0.05).toFixed(2))) })
                    }}>+</button>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm">Logo Align</span>
                  <select disabled={tier !== 'TEACHER'} value={config.headerLogoAlign} onChange={(e) => {
                    if (tier !== 'TEACHER') { setOpenPricing(true); return }
                    setConfig({ ...config, headerLogoAlign: e.target.value as 'left' | 'right' })
                  }} className="px-3 py-2 rounded border border-charcoal/20 bg-white disabled:opacity-60">
                    <option value="left">Left</option>
                    <option value="right">Right</option>
                  </select>
                </div>
              </div>
            </details>
            <details className="card p-3 mt-3">
              <summary className="cursor-pointer text-sm">Footer & Watermark</summary>
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Show Brand Watermark</span>
                  <button onClick={() => setConfig({ ...config, showWatermark: !config.showWatermark })} className={`w-12 h-6 rounded-full relative transition-colors ${config.showWatermark ? 'bg-emerald' : 'bg-charcoal/20'}`} aria-label="Toggle watermark">
                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${config.showWatermark ? 'translate-x-6' : 'translate-x-0'}`}></span>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Align</span>
                  <select value={config.watermarkAlign} onChange={(e) => setConfig({ ...config, watermarkAlign: e.target.value as 'left' | 'center' | 'right' })} className={`px-3 py-2 rounded border border-charcoal/20 bg-white`}>
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                    <option value="right">Right</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Color</span>
                  <input type="color" value={config.watermarkColor || '#374151'} onChange={(e) => setConfig({ ...config, watermarkColor: e.target.value })} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Opacity</span>
                  <div className="flex items-center gap-2">
                    <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, watermarkOpacity: Number(Math.max(0.2, Number((config.watermarkOpacity || 0.6) - 0.05)).toFixed(2)) })}>-</button>
                    <span className="text-xs w-12 text-center">{Number(config.watermarkOpacity || 0.6).toFixed(2)}</span>
                    <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, watermarkOpacity: Number(Math.min(1, Number((config.watermarkOpacity || 0.6) + 0.05)).toFixed(2)) })}>+</button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Size</span>
                  <div className="flex items-center gap-2">
                    <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, watermarkScale: Number(Math.max(0.08, Number((config.watermarkScale || 0.12) - 0.01)).toFixed(2)) })}>-</button>
                    <span className="text-xs w-12 text-center">{Math.round(100 * Number(config.watermarkScale || 0.12))}%</span>
                    <button className="px-2 py-1 rounded border border-charcoal/20" onClick={() => setConfig({ ...config, watermarkScale: Number(Math.min(0.24, Number((config.watermarkScale || 0.12) + 0.01)).toFixed(2)) })}>+</button>
                  </div>
                </div>
                <div className="text-xs text-charcoal/60">freenametrace.com</div>
              </div>
            </details>
            </div>
          )}

          <div className="pt-2">
            {tier === 'FREE' && (
              <button 
                className="w-full px-4 py-2 rounded-lg text-sm bg-emerald text-white hover:bg-emerald/90 transition-colors" 
                onClick={async () => {
                  try {
                    const { downloadWorksheet } = await import('../src/lib/export')
                    await downloadWorksheet('preview-svg', config)
                  } catch (e) {
                    console.error('Download error:', e)
                    alert('Failed to generate PDF. Please try again.')
                  }
                }}
              >
                Download PDF (Watermarked)
              </button>
            )}
            {tier === 'PERSONAL' && (
              <button 
                className="w-full px-4 py-2 rounded-lg text-sm bg-emerald text-white hover:bg-emerald/90 transition-colors" 
                onClick={async () => {
                  try {
                    const { downloadWorksheet } = await import('../src/lib/export')
                    await downloadWorksheet('preview-svg', config)
                  } catch (e) {
                    console.error('Download error:', e)
                    alert('Failed to generate PDF. Please try again.')
                  }
                }}
              >
                Download PDF (Clean)
              </button>
            )}
            {tier === 'TEACHER' && (
              <button className="w-full px-4 py-2 rounded-lg text-sm bg-violet-600 text-white" onClick={() => {
                if (userMode === 'SINGLE') {
                  import('../src/lib/export').then(m => m.downloadWorksheet('preview-svg', config))
                } else {
                  const rows = nameList.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
                  for (const n of rows) {
                    setText(n)
                    setTimeout(() => import('../src/lib/export').then(m => m.downloadWorksheet('preview-svg', config)), 50)
                  }
                }
              }}>Download {userMode === 'SINGLE' ? 'PDF' : 'Class Batch'}</button>
            )}
          </div>
        </aside>

        <section className="order-1 md:order-none flex items-center justify-center min-h-[560px]">
          <TracingPDF key={previewKey} config={config} text={text} />
        </section>
      </div>

      {openPricing && (
        <PricingModal onClose={closeUpsell} />
      )}
      {openLicense && (
        <LicenseModal onClose={() => setOpenLicense(false)} onVerified={(verifiedTier, key) => {
          if (verifiedTier === 'TEACHER') { setTier('TEACHER'); setUserTier('TEACHER') }
          else { setTier('PERSONAL'); setUserTier('FREE') }
          try {
            localStorage.setItem('worksheet_license_key', key)
            localStorage.setItem('worksheet_tier', verifiedTier)
          } catch {}
        }} />
      )}
      {openClassAdjust && userMode === 'BATCH' && (
        <ClassAdjustments config={config} names={nameList.split(/\r?\n/).map(s => s.trim()).filter(Boolean)} onClose={() => setOpenClassAdjust(false)} />
      )}
    </div>)
}

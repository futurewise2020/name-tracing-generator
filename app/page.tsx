"use client"
import React from 'react'
import { useEffect, useMemo, useState, useRef } from 'react'
import { 
  Lock, User, School, Baby, Pencil, Type, Grid3X3, FileText, 
  Minus, Plus, Check, ChevronDown, Download, Palette, Layout, Settings,
  LogOut, CreditCard
} from 'lucide-react'
import { TracingPDF } from '../src/components/TracingPDF'
import { ClassAdjustments } from '../src/components/ClassAdjustments'
import { PricingModal } from '../src/components/PricingModal'
import { LicenseModal } from '../src/components/LicenseModal'
import { DEFAULT_CONFIG, WorksheetConfig, PAPER_SIZES, WORD_SPACING_PT_SPEC, ALL_FREE, DONATE_URL } from '../src/lib/config'

type UserMode = 'SINGLE' | 'BATCH'
type Tier = 'FREE' | 'PERSONAL' | 'TEACHER'

export default function Page() {
  const [config, setConfig] = useState<WorksheetConfig>({ ...DEFAULT_CONFIG })
  const [text, setText] = useState<string>('Practice writing carefully')
  const [mounted, setMounted] = useState<boolean>(false)
  const [userMode, setUserMode] = useState<UserMode>('SINGLE')
  const [nameList, setNameList] = useState<string>('')
  const [tier, setTier] = useState<Tier>(ALL_FREE ? 'TEACHER' : 'FREE')
  const [userTier, setUserTier] = useState<'FREE'|'TEACHER'>(ALL_FREE ? 'TEACHER' : 'FREE')
  const [openPricing, setOpenPricing] = useState<boolean>(false)
  const [openLicense, setOpenLicense] = useState<boolean>(false)
  const [openClassAdjust, setOpenClassAdjust] = useState<boolean>(false)
  const [logoFileName, setLogoFileName] = useState<string>('')
  const logoInputRef = useRef<HTMLInputElement | null>(null)

  const openUpsell = () => setOpenPricing(true)
  const closeUpsell = () => setOpenPricing(false)

  const previewKey = useMemo(() => JSON.stringify({ config, text }), [config, text])

  useEffect(() => {
    setMounted(true)
    try {
      const rawConfig = localStorage.getItem('worksheet_config')
      const rawText = localStorage.getItem('worksheet_text')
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
    } catch {}

    if (!ALL_FREE) {
      try {
        const savedLicense = localStorage.getItem('nametrack_license')
        if (savedLicense) {
          const parsed = JSON.parse(savedLicense)
          if (parsed.tier === 'TEACHER' || parsed.tier === 'PERSONAL') {
            setTier(parsed.tier)
            setUserTier(parsed.tier === 'TEACHER' ? 'TEACHER' : 'FREE')
          }
        }
      } catch {}
    } else {
      setTier('TEACHER')
      setUserTier('TEACHER')
    }
  }, [])

  useEffect(() => {
    if (!mounted) return
    try {
      const { theme, ...rest } = config as any
      const toStore = { ...rest, paper: { id: config.paper.id } }
      localStorage.setItem('worksheet_config', JSON.stringify(toStore))
      localStorage.setItem('worksheet_text', text)
    } catch {}
  }, [config, text, mounted])

  useEffect(() => {
    setConfig(prev => ({ ...prev, pro: tier !== 'FREE', showHeaderInfo: tier !== 'FREE' }))
  }, [tier])

  useEffect(() => {
    const r = WORD_SPACING_PT_SPEC[config.grade]
    setConfig(prev => ({ ...prev, wordSpacingPt: Math.min(r.max, Math.max(r.min, prev.wordSpacingPt)) }))
  }, [config.grade])

  if (!mounted) return null
  
  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col md:flex-row text-[#374151] font-sans">
       {/* Left Sidebar - Controls */}
       <aside className="w-full md:w-[400px] bg-white border-r border-charcoal/10 flex flex-col h-auto md:h-[calc(100vh-3.5rem)] md:sticky md:top-14 z-30 shadow-xl md:shadow-none order-2 md:order-1">
          {/* Scrollable Controls */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
             {/* Header / Status */}
             <div className="p-4 border-b border-charcoal/5 bg-gray-50/50">
                {/* Tier Status & Upgrade */}
                <div className="flex items-center justify-between mb-3">
                   <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${tier === 'TEACHER' ? 'bg-violet-100 text-violet-700' : tier === 'PERSONAL' ? 'bg-emerald/10 text-emerald' : 'bg-gray-200 text-gray-600'}`}>
                        {tier === 'TEACHER' ? 'TEACHER PRO' : tier === 'PERSONAL' ? 'PERSONAL PRO' : 'FREE PLAN'}
                      </span>
                   </div>
                   {!ALL_FREE && tier === 'FREE' && (
                     <button onClick={() => setOpenPricing(true)} className="text-xs font-semibold text-emerald hover:underline flex items-center gap-1">
                       <CreditCard size={12} /> Upgrade to Pro
                     </button>
                   )}
                </div>
                
                {/* Mode Switcher */}
                <div className="flex p-1 bg-gray-200/60 rounded-lg">
                   <button 
                      onClick={() => setUserMode('SINGLE')}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${userMode === 'SINGLE' ? 'bg-white shadow-sm text-charcoal' : 'text-charcoal/60 hover:text-charcoal'}`}
                   >
                      Single Student
                   </button>
                   <button 
                      onClick={() => userTier === 'TEACHER' ? setUserMode('BATCH') : (!ALL_FREE && setOpenPricing(true))}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center justify-center gap-1 ${userMode === 'BATCH' ? 'bg-white shadow-sm text-charcoal' : 'text-charcoal/60 hover:text-charcoal'}`}
                   >
                      Class Mode {userTier !== 'TEACHER' && <Lock size={10} />}
                   </button>
                </div>
             </div>

             <div className="p-4 space-y-4">
                {/* 1. Content Input */}
                <section>
                   {userMode === 'SINGLE' ? (
                      <div className="space-y-2">
                         <label className="text-xs font-bold text-charcoal/50 uppercase tracking-wider">Student Name</label>
                         <input 
                            value={text} 
                            onChange={(e) => setText(e.target.value)} 
                            className="w-full text-lg px-3 py-2 bg-white border border-charcoal/20 rounded-lg focus:outline-none focus:border-emerald focus:ring-1 focus:ring-emerald/20 transition-all"
                            placeholder="Enter name..." 
                         />
                      </div>
                   ) : (
                      <div className="space-y-2">
                         <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-charcoal/50 uppercase tracking-wider">Student List</label>
                            <span className="text-xs text-charcoal/40">{nameList.split('\n').filter(Boolean).length} students</span>
                         </div>
                         <textarea 
                            value={nameList} 
                            onChange={(e) => setNameList(e.target.value)} 
                            rows={6} 
                            className="w-full px-3 py-2 bg-white border border-charcoal/20 rounded-lg focus:outline-none focus:border-emerald text-sm"
                            placeholder="Paste names here (one per line)..."
                         />
                         {userTier !== 'TEACHER' && (
                             <div className="p-3 bg-violet-50 rounded-lg border border-violet-100 text-xs text-violet-800 flex items-center gap-2 cursor-pointer hover:bg-violet-100 transition-colors" onClick={() => setOpenPricing(true)}>
                                <Lock size={12} /> Unlock Class Mode to generate 30+ worksheets at once.
                             </div>
                         )}
                         {userTier === 'TEACHER' && (
                           <div className="flex justify-end">
                             <button onClick={() => setOpenClassAdjust(true)} className="text-xs text-violet-600 hover:underline">Adjust Layout for Long Names</button>
                           </div>
                         )}
                      </div>
                   )}
                </section>

                <hr className="border-charcoal/5" />

                {/* 2. Layout Settings (Collapsible) */}
                <details className="group" open>
                   <summary className="flex items-center justify-between cursor-pointer py-2 select-none text-sm font-medium text-charcoal hover:text-emerald transition-colors">
                      <div className="flex items-center gap-2"><Layout size={16} /> Layout & Paper</div>
                      <ChevronDown size={14} className="group-open:rotate-180 transition-transform duration-200" />
                   </summary>
                   <div className="pt-2 pb-4 space-y-4 animate-in fade-in slide-in-from-top-2">
                      {/* Paper Size */}
                      <div className="grid grid-cols-2 gap-2">
                         {['letter', 'a4'].map((size) => (
                            <button 
                               key={size}
                               onClick={() => setConfig({ ...config, paper: PAPER_SIZES[size as 'letter'|'a4'] })}
                               className={`px-3 py-2 text-sm border rounded-lg transition-all flex items-center justify-center gap-2 ${config.paper.id === size ? 'border-emerald bg-emerald/5 text-emerald font-medium' : 'border-charcoal/10 hover:border-charcoal/30'}`}
                            >
                               {size === 'letter' ? 'US Letter' : 'A4 Paper'}
                            </button>
                         ))}
                      </div>

                      {/* Grade Level */}
                      <div className="space-y-1.5">
                         <div className="text-xs text-charcoal/60">Row Height (Grade Level)</div>
                         <div className="grid grid-cols-3 gap-2">
                            {['prek', 'kinder', 'grade1'].map((g) => (
                               <button 
                                  key={g}
                                  onClick={() => setConfig({ ...config, grade: g as any })}
                                  className={`px-2 py-2 text-xs border rounded-lg transition-all text-center ${config.grade === g ? 'border-emerald bg-emerald/5 text-emerald font-medium' : 'border-charcoal/10 hover:border-charcoal/30'}`}
                               >
                                  {g === 'prek' ? 'Pre-K (1")' : g === 'kinder' ? 'Kinder (3/4")' : 'Grade 1 (1/2")'}
                               </button>
                            ))}
                         </div>
                      </div>
                   </div>
                </details>

                <hr className="border-charcoal/5" />

                {/* 3. Typography & Lines */}
                <details className="group" open>
                   <summary className="flex items-center justify-between cursor-pointer py-2 select-none text-sm font-medium text-charcoal hover:text-emerald transition-colors">
                      <div className="flex items-center gap-2">
                        <Palette size={16} />
                        <span>Styling</span>
                        {tier === 'FREE' && <Lock size={12} className="text-amber-500" />}
                      </div>
                      <ChevronDown size={14} className="group-open:rotate-180 transition-transform duration-200" />
                   </summary>
                   <div className="pt-2 pb-4 space-y-4">
                      {/* Font Style */}
                      <div className="space-y-1.5">
                         <div className="text-xs text-charcoal/60">Font Style</div>
                         <div className="grid grid-cols-2 gap-2">
                            <button 
                               onClick={() => setConfig({ ...config, fontStyle: 'print' })}
                               className={`px-3 py-2 text-sm border rounded-lg flex items-center justify-center gap-2 ${config.fontStyle === 'print' ? 'border-emerald bg-emerald/5 text-emerald font-medium' : 'border-charcoal/10'}`}
                            >
                               Print
                            </button>
                            <button 
                               onClick={() => {
                                  if (!ALL_FREE && userTier === 'FREE' && tier === 'FREE') setOpenPricing(true)
                                  else setConfig({ ...config, fontStyle: 'cursive' })
                               }}
                               className={`px-3 py-2 text-sm border rounded-lg flex items-center justify-center gap-2 ${config.fontStyle === 'cursive' ? 'border-emerald bg-emerald/5 text-emerald font-medium' : 'border-charcoal/10'}`}
                            >
                               Cursive {(userTier === 'FREE' && tier === 'FREE') && <Lock size={12} />}
                            </button>
                         </div>
                      </div>

                      {/* Density Slider */}
                      <div className="space-y-2">
                          <div className="flex items-center justify-between">
                             <span id="label-density" className="text-xs text-charcoal/60">Trace Repetitions</span>
                             <span className="text-xs font-medium">{config.density}x</span>
                          </div>
                          <input 
                             type="range" min="1" max="10" step="1"
                             aria-labelledby="label-density"
                             value={config.density}
                             onChange={(e) => setConfig({ ...config, density: parseInt(e.target.value) })}
                             className="w-full accent-emerald h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2"
                          />
                      </div>
                      
                      {/* Word Spacing */}
                      <div className="space-y-2">
                          <div className="flex items-center justify-between">
                             <span className="text-xs text-charcoal/60">Word Spacing</span>
                             <span className="text-xs font-medium">{config.wordSpacingPt}pt</span>
                          </div>
                          <div className="flex items-center gap-2">
                              <button
                                aria-label="Decrease word spacing"
                                className="p-1 rounded border hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2"
                                onClick={() => setConfig({ ...config, wordSpacingPt: Math.max(WORD_SPACING_PT_SPEC[config.grade].min, config.wordSpacingPt - WORD_SPACING_PT_SPEC[config.grade].step) })}
                              >
                                <Minus size={14}/>
                              </button>
                              <div className="flex-1 text-center text-xs text-charcoal/40">Adjust gap</div>
                              <button
                                aria-label="Increase word spacing"
                                className="p-1 rounded border hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2"
                                onClick={() => setConfig({ ...config, wordSpacingPt: Math.min(WORD_SPACING_PT_SPEC[config.grade].max, config.wordSpacingPt + WORD_SPACING_PT_SPEC[config.grade].step) })}
                              >
                                <Plus size={14}/>
                              </button>
                          </div>
                      </div>

                      {/* Grid Lines Toggle */}
                      <div className="flex items-center justify-between">
                         <span id="label-grid-lines" className="text-sm text-charcoal/80">Show Grid Lines</span>
                         <button 
                            role="switch"
                            aria-checked={config.lineStyle === 'standard'}
                            aria-labelledby="label-grid-lines"
                            onClick={() => setConfig({ ...config, lineStyle: config.lineStyle === 'standard' ? 'clean' : 'standard' })}
                            className={`w-10 h-6 rounded-full relative transition-colors focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 ${config.lineStyle === 'standard' ? 'bg-emerald' : 'bg-gray-300'}`}
                         >
                            <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${config.lineStyle === 'standard' ? 'translate-x-4' : 'translate-x-0'}`} />
                         </button>
                      </div>
                   </div>
                </details>

                <hr className="border-charcoal/5" />

                {/* 4. Pro Settings */}
                <details className="group" open={ALL_FREE || tier !== 'FREE'}>
                   <summary
                     onClick={(e) => { if (!ALL_FREE && tier === 'FREE') { e.preventDefault(); setOpenPricing(true) } }}
                     className={`flex items-center justify-between py-2 select-none text-sm font-medium transition-colors ${(ALL_FREE || tier !== 'FREE') ? 'text-charcoal hover:text-emerald cursor-pointer' : 'text-charcoal/40 cursor-not-allowed'}`}
                   >
                      <div className="flex items-center gap-2">
                        <Settings size={16} />
                        <span>Advanced / Pro</span>
                        {tier === 'FREE' && <Lock size={12} className="text-amber-500" />}
                      </div>
                      <ChevronDown size={14} className="group-open:rotate-180 transition-transform duration-200" />
                   </summary>
                   <div className="pt-2 pb-4 space-y-4">
                      {/* Watermark Toggle */}
                      <div className="flex items-center justify-between">
                         <span id="label-watermark" className="text-sm text-charcoal/80">Show Watermark</span>
                         <button 
                            role="switch"
                            aria-checked={config.showWatermark}
                            aria-labelledby="label-watermark"
                            onClick={() => setConfig({ ...config, showWatermark: !config.showWatermark })}
                            className={`w-10 h-6 rounded-full relative transition-colors focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 ${config.showWatermark ? 'bg-emerald' : 'bg-gray-300'}`}
                         >
                            <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${config.showWatermark ? 'translate-x-4' : 'translate-x-0'}`} />
                         </button>
                      </div>
                      
                      {/* Header Title Input */}
                      <div className="space-y-1.5">
                         <div className="flex items-center justify-between">
                            <span className="text-xs text-charcoal/60">School / Worksheet Title</span>
                            {tier === 'FREE' && <Lock size={12} className="text-amber-500" />}
                         </div>
                         <input 
                            disabled={!ALL_FREE && tier === 'FREE'}
                            value={config.title}
                            onChange={(e) => setConfig({ ...config, title: e.target.value })}
                            onClick={() => !ALL_FREE && tier === 'FREE' && setOpenPricing(true)}
                            className="w-full px-3 py-2 text-sm border border-charcoal/20 rounded-lg disabled:bg-gray-50 disabled:cursor-not-allowed"
                         />
                         <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
                           <div className="space-y-1">
                             <div className="text-xs text-charcoal/60">Title Color</div>
                             <input
                               type="color"
                               disabled={!ALL_FREE && tier === 'FREE'}
                               value={config.headerTitleColor}
                               onChange={(e) => setConfig({ ...config, headerTitleColor: e.target.value })}
                               className="h-9 w-full border border-charcoal/20 rounded"
                             />
                           </div>
                           <div className="space-y-1">
                             <div className="flex items-center justify-between text-xs text-charcoal/60">
                               <span id="label-title-size">Title Size</span>
                               <span className="text-charcoal/70">{Math.round(config.headerTitleScale * 100)}%</span>
                             </div>
                             <input
                               type="range"
                               aria-labelledby="label-title-size"
                               disabled={tier === 'FREE'}
                               min={18}
                               max={50}
                               step={2}
                               value={Math.round(config.headerTitleScale * 100)}
                               onChange={(e) => setConfig({ ...config, headerTitleScale: Math.max(0.18, Math.min(0.5, Number(e.target.value) / 100)) })}
                               className="w-full accent-emerald focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 rounded"
                             />
                           </div>
                           <div className="space-y-1">
                             <div className="text-xs text-charcoal/60">Title Align</div>
                             <div className="flex bg-gray-200/60 p-1 rounded-lg">
                               <button
                                 disabled={!ALL_FREE && tier === 'FREE'}
                                 onClick={() => setConfig({ ...config, headerTitleAlign: 'left' })}
                                 className={`flex-1 py-1.5 text-xs font-semibold rounded-md ${config.headerTitleAlign === 'left' ? 'bg-white shadow-sm text-charcoal' : 'text-charcoal/60'}`}
                               >
                                 Left
                               </button>
                               <button
                               disabled={!ALL_FREE && tier === 'FREE'}
                                 onClick={() => setConfig({ ...config, headerTitleAlign: 'center' })}
                                 className={`flex-1 py-1.5 text-xs font-semibold rounded-md ${config.headerTitleAlign === 'center' ? 'bg-white shadow-sm text-charcoal' : 'text-charcoal/60'}`}
                               >
                                 Center
                               </button>
                             </div>
                           </div>
                         </div>
                       </div>
                      
                   <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                         <span className="text-xs text-charcoal/60">School Logo</span>
                         {tier !== 'TEACHER' && <Lock size={12} className="text-amber-500" />}
                      </div>
                         <div className="flex items-center gap-3">
                           <button
                             onClick={() => {
                               if (!ALL_FREE && tier !== 'TEACHER') { setOpenPricing(true); return }
                               logoInputRef.current?.click()
                             }}
                             className={`px-3 py-2 text-sm rounded-lg border ${tier !== 'TEACHER' ? 'border-charcoal/20 text-charcoal/40 bg-gray-50 cursor-not-allowed' : 'border-charcoal/20 bg-white hover:border-emerald hover:text-emerald'}`}
                           >
                             Upload Logo
                           </button>
                           <span className="text-xs text-charcoal/60">{logoFileName || 'No file selected'}</span>
                           {config.logoDataUrl && (
                             <button onClick={() => { setConfig({ ...config, logoDataUrl: undefined }); setLogoFileName('') }} className="text-xs text-red-600">
                               Clear
                             </button>
                           )}
                           <input
                             ref={logoInputRef}
                             type="file"
                             accept="image/*"
                             className="sr-only"
                             onChange={(e) => {
                               if (!ALL_FREE && tier !== 'TEACHER') { setOpenPricing(true); return }
                               const file = e.target.files?.[0]
                               if (!file) return
                               setLogoFileName(file.name)
                               const reader = new FileReader()
                               reader.onload = () => setConfig({ ...config, logoDataUrl: String(reader.result) })
                               reader.readAsDataURL(file)
                             }}
                           />
                         </div>
                         {config.logoDataUrl && (
                           <div className="mt-2">
                             <img src={config.logoDataUrl} alt="Logo preview" className="h-10 w-auto rounded border border-charcoal/20 bg-white" />
                           </div>
                         )}
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <span id="label-header-info" className="text-sm text-charcoal/80">Header Info (Name / Date / Score)</span>
                        <button
                          role="switch"
                          aria-checked={config.showHeaderInfo}
                          aria-labelledby="label-header-info"
                          onClick={() => setConfig({ ...config, showHeaderInfo: !config.showHeaderInfo })}
                          className={`w-10 h-6 rounded-full relative transition-colors focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 ${config.showHeaderInfo ? 'bg-emerald' : 'bg-gray-300'}`}
                        >
                          <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${config.showHeaderInfo ? 'translate-x-4' : 'translate-x-0'}`} />
                        </button>
                      </div>
                  </div>
                </details>

             </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-charcoal/10 bg-white space-y-3 z-20">
             {(!ALL_FREE && tier === 'FREE') ? (
                 <button 
                    onClick={async () => {
                       try {
                          const { downloadWorksheet } = await import('../src/lib/export')
                          await downloadWorksheet('preview-svg', config)
                       } catch (e) {
                          alert('Download failed. Please try again.')
                       }
                    }}
                    className="w-full py-3 bg-emerald text-white rounded-xl font-bold shadow-lg shadow-emerald/20 hover:bg-emerald/90 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                 >
                    <Download size={18} /> Download PDF (Free)
                 </button>
             ) : (
                <button 
                   onClick={async () => {
                      if (!ALL_FREE) {
                        try {
                          const res = await fetch('/api/session', { cache: 'no-store' })
                          const data = await res.json()
                          if (!(data.active && (data.tier === 'TEACHER' || data.tier === 'PERSONAL'))) {
                            setTier('FREE')
                            setUserTier('FREE')
                            alert('License inactive. Please verify your license.')
                            return
                          }
                        } catch {}
                      }
                      if (userMode === 'BATCH') {
                         const rows = nameList.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
                         if (rows.length === 0) return alert('Please enter at least one name.')
                          
                         // We need a better way to handle batch downloads without blocking UI
                         // For now, we'll iterate with a delay to allow state updates to propagate
                         // NOTE: This is a bit hacky because React state updates are async. 
                         // A proper solution requires the export function to take 'text' as an argument instead of reading from DOM or state.
                         // However, downloadWorksheet reads from DOM ID 'preview-svg'.
                         // So we must update state -> wait for render -> download.
                          
                         alert('Starting batch download. Please do not close the window.')
                          
                         for (let i = 0; i < rows.length; i++) {
                            const name = rows[i]
                            setText(name)
                            // Wait for render
                            await new Promise(resolve => setTimeout(resolve, 500)) 
                            
                            const { downloadWorksheet } = await import('../src/lib/export')
                            // We use a custom filename for each
                            await downloadWorksheet('preview-svg', { ...config, title: config.title }, `worksheet-${name.replace(/[^a-z0-9]/gi, '_')}`)
                         }
                          
                         setText(rows[0] || 'Done') // Reset to first or default
                      } else {
                         const { downloadWorksheet } = await import('../src/lib/export')
                         await downloadWorksheet('preview-svg', config)
                      }
                   }}
                   className="w-full py-3 bg-violet-600 text-white rounded-xl font-bold shadow-lg shadow-violet-600/20 hover:bg-violet-700 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                >
                   <Download size={18} /> {userMode === 'BATCH' ? 'Download Class Batch' : 'Download PDF (Pro)'}
                </button>
             )}
             
            <div className="flex items-center justify-center gap-4 text-xs text-charcoal/40">
               {!ALL_FREE && <button onClick={() => setOpenLicense(true)} className="hover:text-charcoal transition-colors">Enter License Key</button>}
               <a href="/help" className="hover:text-charcoal transition-colors">Help</a>
               {ALL_FREE && DONATE_URL && <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-emerald transition-colors">Donate</a>}
            </div>
          </div>
       </aside>

       {/* Right Main Area - Preview */}
       <main className="flex-1 bg-[#F0F2F5] relative overflow-hidden flex flex-col order-1 md:order-2 h-[50vh] md:h-screen">
          {/* Top Bar (Desktop) */}
         <div className="hidden md:flex items-center justify-between px-6 py-3 bg-white/50 backdrop-blur border-b border-charcoal/5 absolute top-0 left-0 right-0 z-10">
             <div className="text-xs text-charcoal/50 font-medium">Preview Mode • {config.paper.id === 'letter' ? 'US Letter' : 'A4'}</div>
             <div className="flex items-center gap-2">
                <button onClick={() => setConfig({...config, paper: PAPER_SIZES.letter})} className={`p-1.5 rounded hover:bg-white/80 transition-all ${config.paper.id === 'letter' ? 'text-charcoal ring-1 ring-charcoal/10 bg-white' : 'text-charcoal/40'}`} title="US Letter">
                   <div className="w-4 h-5 border border-current rounded-sm" />
                </button>
                <button onClick={() => setConfig({...config, paper: PAPER_SIZES.a4})} className={`p-1.5 rounded hover:bg-white/80 transition-all ${config.paper.id === 'a4' ? 'text-charcoal ring-1 ring-charcoal/10 bg-white' : 'text-charcoal/40'}`} title="A4">
                   <div className="w-3.5 h-5 border border-current rounded-sm" />
                </button>
             </div>
          </div>

          {ALL_FREE && (
            <div className="px-4 md:px-6 py-2 bg-emerald/10 text-emerald border-b border-emerald/20 flex items-center justify-between z-10">
              <div className="text-xs md:text-sm font-semibold">Limited‑Time Free Access — All Pro tools are unlocked</div>
              {DONATE_URL && (
                <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className="ml-3 px-3 py-1 text-xs md:text-sm rounded-lg border border-emerald text-emerald hover:bg-emerald/10">Donate</a>
              )}
            </div>
          )}

          <div className="flex-1 overflow-auto p-4 md:p-12 flex items-start justify-center pt-4 md:pt-20">
          <div className="w-full max-w-[612px] bg-white shadow-2xl shadow-charcoal/10 rounded-sm ring-1 ring-charcoal/5 transition-all duration-300 ease-in-out">
            <TracingPDF key={previewKey} config={config} text={text} />
          </div>
          </div>
       </main>

       {/* Modals */}
       {!ALL_FREE && openPricing && <PricingModal onClose={closeUpsell} />}
       {!ALL_FREE && openLicense && <LicenseModal onClose={() => setOpenLicense(false)} onVerified={async () => {
          try {
            const res = await fetch('/api/session', { cache: 'no-store' })
            const data = await res.json()
            if (data.active && (data.tier === 'TEACHER' || data.tier === 'PERSONAL')) {
              setTier(data.tier)
              setUserTier(data.tier === 'TEACHER' ? 'TEACHER' : 'FREE')
            } else {
              setTier('FREE')
              setUserTier('FREE')
            }
          } catch {
            setTier('FREE')
            setUserTier('FREE')
          }
        }} />}
       {openClassAdjust && userMode === 'BATCH' && (
         <ClassAdjustments config={config} names={nameList.split(/\r?\n/).map(s => s.trim()).filter(Boolean)} onClose={() => setOpenClassAdjust(false)} />
       )}
    </div>
  )
}

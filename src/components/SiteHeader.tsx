"use client"
import Link from 'next/link'
import { GUMROAD_IDS } from '../lib/config'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const personalUrl = `https://gumroad.com/l/${GUMROAD_IDS.PERSONAL}`
  const teacherUrl = `https://gumroad.com/l/${GUMROAD_IDS.TEACHER}`

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-charcoal/10">
      <div className="w-full px-4 md:px-6 h-14 flex items-center justify-between">
        {/* Left: Branding */}
        <Link href="/" className="text-lg font-bold text-charcoal flex items-center gap-2">
          <span className="text-emerald">✦</span>
          <span>FreeNameTrace</span>
        </Link>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
           <div className="hidden md:flex items-center gap-4 mr-2">
             <Link href="/help" className="text-sm text-charcoal/80 hover:text-charcoal">Help</Link>
             <Link href="/glossary" className="text-sm text-charcoal/80 hover:text-charcoal">Glossary</Link>
             <Link href="/templates" className="text-sm text-charcoal/80 hover:text-charcoal">Templates</Link>
           </div>
           
           <a href={personalUrl} target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald/10 text-emerald hover:bg-emerald/20 transition-colors">
            Get Pro ($5)
           </a>

           <button 
             onClick={() => setMenuOpen(!menuOpen)}
             className="p-2 rounded-md hover:bg-gray-100 text-charcoal/80"
             aria-label="Menu"
           >
             {menuOpen ? <X size={20} /> : <Menu size={20} />}
           </button>
        </div>
      </div>

      {/* Mobile/Dropdown Menu */}
          {menuOpen && (
            <div className="absolute top-14 right-0 w-64 bg-white border border-charcoal/10 shadow-xl rounded-bl-xl p-2 flex flex-col gap-1 z-50">
          <a href={personalUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-sm text-charcoal hover:bg-emerald/5 hover:text-emerald rounded-lg flex items-center justify-between">
            <span>Upgrade to Personal</span>
            <span className="font-semibold text-emerald">$5</span>
          </a>
          <a href={teacherUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-sm text-charcoal hover:bg-violet-50 hover:text-violet-600 rounded-lg flex items-center justify-between">
            <span>Upgrade to Teacher</span>
            <span className="font-semibold text-violet-600">$19</span>
          </a>
          <div className="h-px bg-charcoal/10 my-1"></div>
          <Link href="/help" className="px-4 py-2 text-sm text-charcoal hover:bg-gray-50 rounded-lg">Help Center</Link>
          <Link href="/glossary" className="px-4 py-2 text-sm text-charcoal hover:bg-gray-50 rounded-lg">Glossary</Link>
          <Link href="/templates" className="px-4 py-2 text-sm text-charcoal hover:bg-gray-50 rounded-lg">Templates</Link>
          <Link href="/contact" className="px-4 py-2 text-sm text-charcoal hover:bg-gray-50 rounded-lg">Contact Support</Link>
            </div>
          )}
    </header>
  )
}

"use client"

import * as React from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation' // Pakai usePathname juga biar lebih akurat
import { Home, Users, FileText, ClipboardList, LogOut, Settings, ChevronDown, Briefcase } from 'lucide-react'

// ... (Bagian atas SidebarAdmin sama, langsung ke komponen JobPostsMenu di bawah) ...

export function SidebarAdmin() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r px-4 py-6 flex flex-col"> {/* Lebar saya update jadi w-64 biar lega */}
      <div className="mb-8 flex items-center gap-2">
        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">SI</div>
        <div>
          <div className="text-sm font-semibold">Solomon Indo</div>
          <div className="text-xs text-gray-500">Admin HR</div>
        </div>
      </div>

      <nav className="space-y-1">
        <Link href="/hr" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-50">
          <Home className="h-4 w-4 text-gray-600" />
          <span className="text-sm text-gray-700">Dashboard</span>
        </Link>

        <ApplicantsMenu />

        {/* MENU JOB POST YANG SUDAH DIPERBAIKI */}
        <JobPostsMenu />
        
        <Link href="/hr/talent-pool" className={`flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-50 ${usePathname()?.startsWith('/hr/talent-pool') ? 'bg-blue-50 text-blue-700' : ''}`}>
          <ClipboardList className="h-4 w-4 text-gray-600" />
          <span className="text-sm text-gray-700">Talent Pool</span>
        </Link>
      </nav>

      <div className="mt-auto pt-6">
        <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-50 text-sm text-gray-700">
          <Settings className="h-4 w-4" /> Account Settings
        </Link>
        <button className="mt-3 flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-50 text-sm text-red-600 w-full text-left">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </aside>
  )
}

// ... (ApplicantsMenu tetap sama) ...

function ApplicantsMenu() {
    // ... (Code ApplicantsMenu kamu yang lama) ...
    // Biar ringkas saya skip tulis ulang, pakai yang kamu kirim sudah oke
    // Cuma pastikan import ikon Users ada.
    const searchParams = useSearchParams()
    const view = searchParams?.get('view') || ''
    const applicantsViews = ['all', 'new', 'in-review', 'shortlisted']
  
    const [open, setOpen] = React.useState(applicantsViews.includes(view))
  
    React.useEffect(() => {
      if (applicantsViews.includes(view)) setOpen(true)
    }, [view])
  
    const linkClass = (v: string) => {
      const isActive = view === v
      return `block rounded px-3 py-2 text-sm ml-9 ${isActive ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`
    }
  
    return (
      <div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center justify-between w-full px-3 py-2 rounded hover:bg-gray-50 group"
          aria-expanded={open}
        >
          <div className="flex items-center gap-3">
            <Users className="h-4 w-4 text-gray-600 group-hover:text-gray-900" />
            <span className="text-sm text-gray-700 font-medium group-hover:text-gray-900">Applicants</span>
          </div>
          <ChevronDown className={`h-4 w-4 text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
  
        {open && (
          <div className="mt-1 space-y-1">
            <Link href="/hr/candidates?view=all" className={linkClass('all')}>All Applicants</Link>
            <Link href="/hr/candidates?view=new" className={linkClass('new')}>New Applications</Link>
            <Link href="/hr/candidates?view=in-review" className={linkClass('in-review')}>In Review</Link>
            <Link href="/hr/candidates?view=shortlisted" className={linkClass('shortlisted')}>Shortlisted</Link>
          </div>
        )}
      </div>
    )
}


// --- INI PERBAIKAN LOGIKA SIDEBAR JOB POSTS ---
function JobPostsMenu() {
  const searchParams = useSearchParams()
  // Ambil tab dari URL. Jika kosong, anggap sedang tidak aktif atau default.
  const tab = searchParams?.get('tab') || '' 
  
  const jobTabs = ['all', 'draft', 'closed'] // Kita sederhanakan sesuai screenshot kamu

  // Buka menu otomatis jika salah satu tab sedang aktif
  const [open, setOpen] = React.useState(jobTabs.includes(tab))

  React.useEffect(() => {
    if (jobTabs.includes(tab)) setOpen(true)
  }, [tab])

  // Logic warna biru
  const linkClass = (t: string) => {
    // Jika t='all', dia aktif kalau tab='all' ATAU tab kosong (halaman awal jobs)
    const isActive = tab === t || (t === 'all' && tab === '')
    
    // Style: Kalau aktif background biru muda + text biru tua (lebih modern dari block biru solid)
    return `block rounded px-3 py-2 text-sm ml-9 transition-colors ${
      isActive 
        ? 'bg-blue-50 text-blue-700 font-medium' 
        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
    }`
  }

  return (
    <div className="mt-1">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center justify-between w-full px-3 py-2 rounded hover:bg-gray-50 group"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          {/* Ikon Briefcase lebih cocok untuk Job Post */}
          <Briefcase className="h-4 w-4 text-gray-600 group-hover:text-gray-900" />
          <span className="text-sm text-gray-700 font-medium group-hover:text-gray-900">Job Posts</span>
        </div>
        <ChevronDown className={`h-4 w-4 text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="mt-1 space-y-1">
          {/* Link All Posts */}
          <Link href="/hr/jobs?tab=all" className={linkClass('all')}>
            All Posts
          </Link>
          
          {/* Link Draft Jobs */}
          <Link href="/hr/jobs?tab=draft" className={linkClass('draft')}>
            Draft Jobs
          </Link>
          
          {/* Link Closed Jobs */}
          <Link href="/hr/jobs?tab=closed" className={linkClass('closed')}>
            Closed Jobs
          </Link>
        </div>
      )}
    </div>
  )
}

export default SidebarAdmin
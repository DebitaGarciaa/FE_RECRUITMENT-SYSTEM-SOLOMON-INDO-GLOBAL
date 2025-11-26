'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Home, Users, ClipboardList, LogOut, Settings, ChevronDown, Briefcase } from 'lucide-react';

export default function SidebarAdmin() {
  const pathname = usePathname(); 

  // Dashboard aktif jika path-nya persis '/hr/dashboard'
  const isDashboardActive = pathname === '/hr/dashboard';

  return (
    <aside className="w-64 h-full bg-white border-r flex flex-col flex-shrink-0 z-30">
      
      {/* HEADER LOGO */}
      <div className="p-6 flex items-center gap-3 border-b border-gray-100 h-16">
        <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">SI</div>
        <div>
          <div className="text-sm font-bold text-gray-900 leading-none">Solomon Indo</div>
          <div className="text-[10px] font-medium text-blue-600 mt-1">HR Admin Portal</div>
        </div>
      </div>

      {/* SCROLLABLE MENU AREA */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1 custom-scrollbar">
        
        {/* 1. DASHBOARD MENU */}
        <Link 
          href="/hr/dashboard" 
          className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 group mb-2
            ${isDashboardActive 
              ? 'bg-blue-50 text-blue-700 font-medium shadow-sm' 
              : 'hover:bg-gray-50 text-gray-600 hover:text-gray-900'
            }`}
        >
          <Home className={`h-4.5 w-4.5 transition-colors ${isDashboardActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-600'}`} />
          <span className="text-sm">Dashboard</span>
        </Link>

        {/* 2. APPLICANTS MENU (Dropdown) */}
        <ApplicantsMenu />
        
        {/* 3. JOB POSTS MENU (Dropdown) */}
        <JobPostsMenu />
        
        {/* 4. TALENT POOL MENU */}
        <Link 
          href="/hr/talent-pool" 
          className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 group mt-1
            ${pathname?.startsWith('/hr/talent-pool') 
              ? 'bg-blue-50 text-blue-700 font-medium shadow-sm' 
              : 'hover:bg-gray-50 text-gray-600 hover:text-gray-900'
            }`}
        >
          <ClipboardList className={`h-4.5 w-4.5 transition-colors ${pathname?.startsWith('/hr/talent-pool') ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-600'}`} />
          <span className="text-sm">Talent Pool</span>
        </Link>
      </div>

      {/* FOOTER (SETTINGS & LOGOUT) */}
      <div className="p-4 border-t bg-gray-50/50">
        <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-white hover:shadow-sm text-sm text-gray-600 transition-all mb-1">
          <Settings className="h-4.5 w-4.5 text-gray-400" /> Account Settings
        </Link>
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-red-50 text-sm text-red-600 w-full text-left transition-colors font-medium hover:shadow-sm">
          <LogOut className="h-4.5 w-4.5" /> Logout
        </button>
      </div>
    </aside>
  );
}

// --- KOMPONEN DROPDOWN DIPERBAIKI STYLINGNYA ---

function ApplicantsMenu() {
    const searchParams = useSearchParams();
    const view = searchParams?.get('view') || 'new';
    const pathname = usePathname();
    
    // Logika sudah benar: Aktif jika path diawali dengan /hr/candidates
    const isCandidatesPage = pathname?.startsWith('/hr/candidates');
    const [open, setOpen] = React.useState(true);

    const linkClass = (v: string) => {
      // Sub-menu hanya aktif jika view cocok DAN kita persis di halaman list (bukan detail)
      const isExactPage = pathname === '/hr/candidates';
      const isActive = isExactPage && view === v;
      return `block rounded-md px-3 py-2 text-sm ml-9 transition-colors border-l-2 ${isActive ? 'border-blue-600 text-blue-700 bg-blue-50/50 font-medium' : 'border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`;
    };
  
    return (
      <div className="mb-1">
        <button 
          onClick={() => setOpen((v) => !v)} 
          className={`flex items-center justify-between w-full px-3 py-2.5 rounded-md transition-all duration-200 group
            ${isCandidatesPage 
                ? 'bg-blue-50 text-blue-700 font-medium shadow-sm'  // <--- PERBAIKAN DISINI: Tambah bg-blue-50
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
        >
          <div className="flex items-center gap-3">
            <Users className={`h-4.5 w-4.5 transition-colors ${isCandidatesPage ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-600'}`} />
            <span className="text-sm">Applicants</span>
          </div>
          <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>
        
        {/* Animasi dropdown simpel */}
        {open && (
          <div className="mt-1 space-y-0.5 animate-in slide-in-from-top-1 duration-200">
            <Link href="/hr/candidates?view=all" className={linkClass('all')}>All Applicants</Link>
            <Link href="/hr/candidates?view=new" className={linkClass('new')}>New Applications</Link>
            <Link href="/hr/candidates?view=on-progres" className={linkClass('on-progres')}>On Progress</Link>
            <Link href="/hr/candidates?view=hired" className={linkClass('hired')}>Hired</Link>
          </div>
        )}
      </div>
    );
}

function JobPostsMenu() {
  const searchParams = useSearchParams();
  const tab = searchParams?.get('tab') || 'all';
  const pathname = usePathname();

  // Logika sudah benar: Aktif jika path diawali dengan /hr/jobs (termasuk /new, /edit)
  const isJobsPage = pathname?.startsWith('/hr/jobs');
  const [open, setOpen] = React.useState(true);

  const linkClass = (t: string) => {
    const isExactPage = pathname === '/hr/jobs';
    const isActive = isExactPage && tab === t;
    return `block rounded-md px-3 py-2 text-sm ml-9 transition-colors border-l-2 ${isActive ? 'border-blue-600 text-blue-700 bg-blue-50/50 font-medium' : 'border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`;
  };

  return (
    <div className="mb-1">
      <button 
        onClick={() => setOpen(v => !v)} 
        className={`flex items-center justify-between w-full px-3 py-2.5 rounded-md transition-all duration-200 group
            ${isJobsPage 
                ? 'bg-blue-50 text-blue-700 font-medium shadow-sm' // <--- PERBAIKAN DISINI: Tambah bg-blue-50
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
      >
        <div className="flex items-center gap-3">
          <Briefcase className={`h-4.5 w-4.5 transition-colors ${isJobsPage ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-600'}`} />
          <span className="text-sm">Job Posts</span>
        </div>
        <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="mt-1 space-y-0.5 animate-in slide-in-from-top-1 duration-200">
          <Link href="/hr/jobs?tab=all" className={linkClass('all')}>All Posts</Link>
          <Link href="/hr/jobs?tab=draft" className={linkClass('draft')}>Draft Jobs</Link>
          <Link href="/hr/jobs?tab=closed" className={linkClass('closed')}>Closed Jobs</Link>
        </div>
      )}
    </div>
  );
}
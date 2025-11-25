'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Home, Users, ClipboardList, LogOut, Settings, ChevronDown, Briefcase } from 'lucide-react';

export default function SidebarAdmin() {
  const pathname = usePathname(); // Hook untuk cek URL aktif

  // REVISI: Dashboard aktif jika path-nya '/hr/dashboard' (bukan '/hr' saja)
  const isDashboardActive = pathname === '/hr/dashboard';

  return (
    <aside className="w-64 h-full bg-white border-r flex flex-col flex-shrink-0">
      
      {/* HEADER LOGO */}
      <div className="p-6 flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">SI</div>
        <div>
          <div className="text-sm font-bold text-gray-900">Solomon Indo</div>
          <div className="text-xs text-gray-500">Admin HR</div>
        </div>
      </div>

      {/* SCROLLABLE MENU AREA */}
      <div className="flex-1 overflow-y-auto px-4 space-y-1 custom-scrollbar">
        
        {/* 1. DASHBOARD MENU */}
        <Link 
          href="/hr/dashboard" 
          className={`flex items-center gap-3 px-3 py-2 rounded transition-colors group 
            ${isDashboardActive 
              ? 'bg-blue-50 text-blue-700 font-medium' 
              : 'hover:bg-blue-50 hover:text-blue-700 text-gray-700'
            }`}
        >
          <Home className={`h-4 w-4 ${isDashboardActive ? 'text-blue-700' : 'text-gray-500 group-hover:text-blue-700'}`} />
          <span className="text-sm">Dashboard</span>
        </Link>

        <ApplicantsMenu />
        <JobPostsMenu />
        
        {/* 4. TALENT POOL MENU */}
        <Link 
          href="/hr/talent-pool" 
          className={`flex items-center gap-3 px-3 py-2 rounded transition-colors group
            ${pathname?.startsWith('/hr/talent-pool') 
              ? 'bg-blue-50 text-blue-700 font-medium' 
              : 'hover:bg-blue-50 hover:text-blue-700 text-gray-700'
            }`}
        >
          <ClipboardList className={`h-4 w-4 ${pathname?.startsWith('/hr/talent-pool') ? 'text-blue-700' : 'text-gray-500 group-hover:text-blue-700'}`} />
          <span className="text-sm">Talent Pool</span>
        </Link>
      </div>

      {/* FOOTER (SETTINGS & LOGOUT) */}
      <div className="p-4 border-t mt-auto bg-white">
        <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 text-sm text-gray-700 transition-colors">
          <Settings className="h-4 w-4" /> Account Settings
        </Link>
        <button className="mt-1 flex items-center gap-3 px-3 py-2 rounded hover:bg-red-50 text-sm text-red-600 w-full text-left transition-colors font-medium">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </aside>
  );
}

function ApplicantsMenu() {
    const searchParams = useSearchParams();
    const view = searchParams?.get('view') || 'new';
    
    const pathname = usePathname();
    // REVISI: Menggunakan startsWith agar sub-halaman seperti input-disc-test tetap membuat menu ini aktif
    const isCandidatesPage = pathname?.startsWith('/hr/candidates');

    const [open, setOpen] = React.useState(true);

    const linkClass = (v: string) => {
      // Sub-menu aktif hanya jika view param cocok DAN kita sedang di halaman list utama
      // Jika sedang di halaman detail (input test), sub-menu tidak perlu highlight, tapi parent (Applicants) tetap biru.
      const isExactPage = pathname === '/hr/candidates';
      const isActive = isExactPage && view === v;
      return `block rounded px-3 py-2 text-sm ml-9 transition-colors ${isActive ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`;
    };
  
    return (
      <div className="mt-1">
        <button onClick={() => setOpen((v) => !v)} className={`flex items-center justify-between w-full px-3 py-2 rounded hover:bg-blue-50 group transition-colors ${isCandidatesPage ? 'text-blue-700 font-medium' : 'text-gray-700'}`}>
          <div className="flex items-center gap-3">
            <Users className={`h-4 w-4 ${isCandidatesPage ? 'text-blue-700' : 'text-gray-500 group-hover:text-blue-700'}`} />
            <span className="text-sm">Applicants</span>
          </div>
          <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        {open && (
          <div className="mt-1 space-y-1">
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
  const isJobsPage = pathname?.startsWith('/hr/jobs');

  const [open, setOpen] = React.useState(true);

  const linkClass = (t: string) => {
    const isExactPage = pathname === '/hr/jobs';
    const isActive = isExactPage && tab === t;
    return `block rounded px-3 py-2 text-sm ml-9 transition-colors ${isActive ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`;
  };

  return (
    <div className="mt-1">
      <button onClick={() => setOpen(v => !v)} className={`flex items-center justify-between w-full px-3 py-2 rounded hover:bg-blue-50 group transition-colors ${isJobsPage ? 'text-blue-700 font-medium' : 'text-gray-700'}`}>
        <div className="flex items-center gap-3">
          <Briefcase className={`h-4 w-4 ${isJobsPage ? 'text-blue-700' : 'text-gray-500 group-hover:text-blue-700'}`} />
          <span className="text-sm">Job Posts</span>
        </div>
        <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="mt-1 space-y-1">
          <Link href="/hr/jobs?tab=all" className={linkClass('all')}>All Posts</Link>
          <Link href="/hr/jobs?tab=draft" className={linkClass('draft')}>Draft Jobs</Link>
          <Link href="/hr/jobs?tab=closed" className={linkClass('closed')}>Closed Jobs</Link>
        </div>
      )}
    </div>
  );
}
"use client"

import * as React from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Home, Users, FileText, ClipboardList, LogOut, Settings, ChevronDown } from 'lucide-react'

export function SidebarAdmin() {
  return (
    <aside className="w-56 min-h-screen bg-white border-r px-4 py-6 flex flex-col">
      <div className="mb-8 flex items-center gap-2">
        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">SI</div>
        <div>
          <div className="text-sm font-semibold">Solomon Indo</div>
          <div className="text-xs text-gray-500">Admin</div>
        </div>
      </div>

      <nav className="space-y-1">
        <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-50">
          <Home className="h-4 w-4 text-gray-600" />
          <span className="text-sm text-gray-700">Dashboard</span>
        </Link>

        {/* Applicants (collapsible) */}
        <ApplicantsMenu />

        <JobPostsMenu />
        <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-50">
          <ClipboardList className="h-4 w-4 text-gray-600" />
          <span className="text-sm text-gray-700">Talent Pool</span>
        </Link>
      </nav>

      <div className="mt-auto pt-6">
        <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-50 text-sm text-gray-700">
          <Settings className="h-4 w-4" /> Account Settings
        </Link>
        <button className="mt-3 flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-50 text-sm text-red-600">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </aside>
  )
}

function ApplicantsMenu() {
  const searchParams = useSearchParams()
  const view = searchParams?.get('view') || ''
  const applicantsViews = ['all', 'new', 'in-review', 'shortlisted']

  const [open, setOpen] = React.useState(applicantsViews.includes(view))

  React.useEffect(() => {
    if (applicantsViews.includes(view)) setOpen(true)
  }, [view])

  const linkClass = (v: string) => {
    const isActive = view === v
    return `block rounded px-3 py-2 text-sm ${isActive ? 'bg-blue-600 text-white font-medium' : 'text-gray-600 hover:bg-gray-50'}`
  }

  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-between w-full px-3 py-2 rounded hover:bg-gray-50"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <Users className="h-4 w-4 text-gray-600" />
          <span className="text-sm text-gray-700">Applicants</span>
        </div>
        <ChevronDown className={`h-4 w-4 text-gray-600 transform transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="mt-1 space-y-1 px-2">
          <Link href="/hr/candidates?view=all" className={linkClass('all')}>All Applicants</Link>
          <Link href="/hr/candidates?view=new" className={linkClass('new')}>New Applications</Link>
          <Link href="/hr/candidates?view=in-review" className={linkClass('in-review')}>In Review</Link>
          <Link href="/hr/candidates?view=shortlisted" className={linkClass('shortlisted')}>Shortlisted</Link>
        </div>
      )}
    </div>
  )
}

function JobPostsMenu() {
  const searchParams = useSearchParams()
  const tab = searchParams?.get('tab') || ''
  const jobTabs = ['active', 'draft', 'closed', 'templates']

  const [open, setOpen] = React.useState(jobTabs.includes(tab))

  React.useEffect(() => {
    if (jobTabs.includes(tab)) setOpen(true)
  }, [tab])

  const linkClass = (t: string) => {
    const isActive = tab === t
    return `block rounded px-3 py-2 text-sm ${isActive ? 'bg-blue-600 text-white font-medium' : 'text-gray-600 hover:bg-gray-50'}`
  }

  return (
    <div className="mt-3">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center justify-between w-full px-3 py-2 rounded hover:bg-gray-50"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <FileText className="h-4 w-4 text-gray-600" />
          <span className="text-sm text-gray-700">Job Posts</span>
        </div>
        <ChevronDown className={`h-4 w-4 text-gray-600 transform transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="mt-1 space-y-1 px-2">
          <Link href="/hr/jobs?tab=active" className={linkClass('active')}>Active Jobs</Link>
          <Link href="/hr/jobs?tab=draft" className={linkClass('draft')}>Draft Jobs</Link>
          <Link href="/hr/jobs?tab=closed" className={linkClass('closed')}>Closed Jobs</Link>
          <Link href="/hr/jobs?tab=templates" className={linkClass('templates')}>Job Templates</Link>
        </div>
      )}
    </div>
  )
}

export default SidebarAdmin

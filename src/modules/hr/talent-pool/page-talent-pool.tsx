"use client"

import * as React from 'react'
import Link from 'next/link'
import { Search, MoreHorizontal, ChevronLeft, ChevronRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu'
import SidebarAdmin from '@/components/custom/sidebar-admin'

// --- DATA SAMPLE FINAL (3 data agar rapi dan pagination aktif) ---
type Candidate = {
  id: number
  name: string
  lastPosition: string
  lastStatus: string
  education: string
  location: string
}

const SAMPLE: Candidate[] = [
  { id: 1, name: 'Sarah Johnson', lastPosition: 'Senior Developer', lastStatus: 'Hired', education: 'S1 Computer Science', location: 'Jakarta' },
  { id: 2, name: 'David Kim', lastPosition: 'Marketing Lead', lastStatus: 'Rejected', education: 'S1 Marketing', location: 'Surabaya' },
  { id: 3, name: 'Ahmad Fikri', lastPosition: 'Backend Engineer', lastStatus: 'Interview', education: 'S1 Information Systems', location: 'Jakarta' },
]

export default function PageTalentPool() {
  // --- STATE MANAGEMENT ---
  const [query, setQuery] = React.useState('')
  const [positionFilter, setPositionFilter] = React.useState('')
  const [educationFilter, setEducationFilter] = React.useState('')
  const [locationFilter, setLocationFilter] = React.useState('')
  
  // Pagination State
  const [currentPage, setCurrentPage] = React.useState(1)
  const itemsPerPage = 2 

  // --- LOGIC FILTERING ---
  const filteredCandidates = SAMPLE.filter((candidate) => {
    const matchQuery = candidate.name.toLowerCase().includes(query.toLowerCase()) || 
                       candidate.lastPosition.toLowerCase().includes(query.toLowerCase())
    
    const matchPosition = positionFilter ? candidate.lastPosition === positionFilter : true
    const matchEducation = educationFilter ? candidate.education.includes(educationFilter) : true
    const matchLocation = locationFilter ? candidate.location === locationFilter : true

    return matchQuery && matchPosition && matchEducation && matchLocation
  })

  // --- LOGIC PAGINATION ---
  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentData = filteredCandidates.slice(startIndex, endIndex)

  // Reset ke halaman 1 kalau filter berubah
  React.useEffect(() => {
    setCurrentPage(1)
  }, [query, positionFilter, educationFilter, locationFilter])

  return (
    <div className="flex min-h-screen w-full bg-gray-50">
      
      {/* Sidebar */}
      <div className="hidden w-64 flex-col border-r bg-white md:flex">
        <SidebarAdmin />
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        
        {/* Header */}
        <div className="border-b bg-white px-8 py-6">
          <div className="max-w-6xl">
            <h1 className="text-2xl font-bold text-gray-900">Talent Pool Database</h1>
            <p className="mt-1 text-sm text-gray-500">
              Search the historical database of all candidates who have ever applied.
            </p>
          </div>
        </div>

        {/* Filter Area & Table */}
        <div className="p-8">
          <div className="max-w-6xl">
            
            {/* Filter Card */}
            <div className="mb-6 rounded-lg border bg-white p-5 shadow-sm">
              <div className="space-y-4">
                {/* Search Input */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input 
                    className="pl-10" 
                    placeholder="Search by name or keywords..." 
                    value={query} 
                    onChange={(e) => setQuery(e.target.value)} 
                  />
                </div>

                {/* Dropdown Filters */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <select 
                    className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                    value={positionFilter}
                    onChange={(e) => setPositionFilter(e.target.value)}
                  >
                    <option value="">Position Applied: All</option>
                    <option value="Senior Developer">Senior Developer</option>
                    <option value="Marketing Lead">Marketing Lead</option>
                    <option value="Backend Engineer">Backend Engineer</option>
                  </select>

                  <select 
                    className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                    value={educationFilter}
                    onChange={(e) => setEducationFilter(e.target.value)}
                  >
                    <option value="">Education/Major: All</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Information Systems">Information Systems</option>
                  </select>

                  <select 
                    className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                  >
                    <option value="">Location: All</option>
                    <option value="Jakarta">Jakarta</option>
                    <option value="Surabaya">Surabaya</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2 pt-2">
                  <input type="checkbox" id="previousHires" className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"/>
                  <label htmlFor="previousHires" className="text-sm font-medium text-gray-700">Show previous hires only</label>
                </div>
              </div>
            </div>

            {/* --- TABLE SECTION --- */}
            <div className="overflow-hidden rounded-lg border bg-white shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-gray-50/50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <th className="px-6 py-4">Candidate Name</th>
                    <th className="px-6 py-4">Last Position Applied</th>
                    <th className="px-6 py-4">Last Status</th>
                    <th className="px-6 py-4">Education</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {currentData.length > 0 ? (
                    currentData.map((c) => (
                      <tr key={c.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">
                          {c.name}
                          <div className="text-xs text-gray-400 font-normal">{c.location}</div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{c.lastPosition}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
                            ${c.lastStatus === 'Hired' ? 'bg-green-100 text-green-800' : 
                              c.lastStatus === 'Rejected' ? 'bg-red-100 text-red-800' : 
                              'bg-blue-100 text-blue-800'}`}>
                            {c.lastStatus}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{c.education}</td>
                        <td className="px-6 py-4 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-gray-100">
                                <MoreHorizontal className="h-4 w-4 text-gray-500" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {/* FIX TERAKHIR: Tulisan Disabled dihilangkan */}
                              <DropdownMenuItem className="cursor-not-allowed">
                                <div className="w-full text-gray-500">View Full Profile</div>
                              </DropdownMenuItem>
                              <DropdownMenuItem className="cursor-not-allowed">
                                <div className="w-full text-gray-500">View History</div>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                        No candidates found based on your filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              
              {/* --- PAGINATION FOOTER --- */}
              <div className="flex items-center justify-between border-t px-6 py-4 bg-gray-50/30">
                 <div className="text-sm text-gray-500">
                    Showing <span className="font-medium">{filteredCandidates.length === 0 ? 0 : startIndex + 1}</span> to{' '}
                    <span className="font-medium">{Math.min(endIndex, filteredCandidates.length)}</span> of{' '}
                    <span className="font-medium">{filteredCandidates.length}</span> results
                 </div>
                 <div className="flex gap-2">
                    {/* Tombol Previous */}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="h-8 px-3"
                    >
                      <ChevronLeft className="mr-1 h-4 w-4" /> Previous
                    </Button>
                    
                    {/* Angka Halaman */}
                    <div className="flex gap-1">
                       {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                         <Button
                           key={page}
                           variant={currentPage === page ? "default" : "outline"}
                           size="sm"
                           onClick={() => setCurrentPage(page)}
                           className={`h-8 w-8 p-0 ${currentPage === page ? 'bg-blue-600 hover:bg-blue-700 border-blue-600' : ''}`}
                         >
                           {page}
                         </Button>
                       ))}
                    </div>

                    {/* Tombol Next */}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages || totalPages === 0}
                      className="h-8 px-3"
                    >
                      Next <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}
"use client"

import * as React from 'react'
import { Search, MoreHorizontal, ChevronLeft, ChevronRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu'
import SidebarAdmin from '@/components/custom/sidebar-admin'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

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
  const [query, setQuery] = React.useState('')
  const [positionFilter, setPositionFilter] = React.useState('')
  const [educationFilter, setEducationFilter] = React.useState('')
  const [locationFilter, setLocationFilter] = React.useState('')
  const [currentPage, setCurrentPage] = React.useState(1)
  const itemsPerPage = 5

  const filteredCandidates = SAMPLE.filter((candidate) => {
    const matchQuery = candidate.name.toLowerCase().includes(query.toLowerCase()) || candidate.lastPosition.toLowerCase().includes(query.toLowerCase())
    const matchPosition = positionFilter ? candidate.lastPosition === positionFilter : true
    const matchEducation = educationFilter ? candidate.education.includes(educationFilter) : true
    const matchLocation = locationFilter ? candidate.location === locationFilter : true
    return matchQuery && matchPosition && matchEducation && matchLocation
  })

  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentData = filteredCandidates.slice(startIndex, endIndex)

  React.useEffect(() => { setCurrentPage(1) }, [query, positionFilter, educationFilter, locationFilter])

  return (
    <div className="flex h-screen overflow-hidden bg-blue-50">
      
      <SidebarAdmin />

      <main className="flex-1 overflow-y-auto p-8">
        <div className="space-y-6">
        
        <div>
            <h1 className="text-3xl font-bold text-gray-900">Talent Pool Database</h1>
            <p className="text-gray-600 mt-1">Search the historical database of all candidates who have ever applied.</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-5">
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input className="pl-10" placeholder="Search by name or keywords..." value={query} onChange={(e) => setQuery(e.target.value)} />
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <select className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500" value={positionFilter} onChange={(e) => setPositionFilter(e.target.value)}>
                  <option value="">Position: All</option><option value="Senior Developer">Senior Developer</option><option value="Marketing Lead">Marketing Lead</option><option value="Backend Engineer">Backend Engineer</option>
                </select>
                <select className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500" value={educationFilter} onChange={(e) => setEducationFilter(e.target.value)}>
                  <option value="">Education: All</option><option value="Computer Science">Computer Science</option><option value="Marketing">Marketing</option><option value="Information Systems">Information Systems</option>
                </select>
                <select className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500" value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
                  <option value="">Location: All</option><option value="Jakarta">Jakarta</option><option value="Surabaya">Surabaya</option>
                </select>
              </div>
            </div>
        </div>

        <Card className="shadow-lg border border-gray-100 bg-white">
            <CardHeader className="grid grid-cols-[1.5fr_1.5fr_1fr_1.5fr_0.5fr] gap-4 font-semibold text-gray-700 border-b pb-3 px-6">
                <div>Candidate Name</div><div>Last Position</div><div>Last Status</div><div>Education</div><div className="text-right">Actions</div>
            </CardHeader>
            <CardContent className="divide-y p-0">
              {currentData.length > 0 ? (
                currentData.map((c, index) => (
                  <div key={c.id} className={`grid grid-cols-[1.5fr_1.5fr_1fr_1.5fr_0.5fr] gap-4 py-3 px-6 text-gray-800 items-center ${index % 2 === 1 ? 'bg-blue-50/30' : 'bg-white'}`}>
                    <div><p className="font-medium text-gray-900">{c.name}</p><p className="text-xs text-gray-400">{c.location}</p></div>
                    <div className="text-gray-600">{c.lastPosition}</div>
                    <div><span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${c.lastStatus === 'Hired' ? 'bg-green-100 text-green-800' : c.lastStatus === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>{c.lastStatus}</span></div>
                    <div className="text-gray-600">{c.education}</div>
                    <div className="flex justify-end"><DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" className="h-8 w-8 p-0 hover:bg-gray-100"><MoreHorizontal className="h-4 w-4 text-gray-500" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem className="cursor-not-allowed opacity-50">View Full Profile</DropdownMenuItem></DropdownMenuContent></DropdownMenu></div>
                  </div>
                ))
              ) : (<div className="py-12 text-center text-gray-500">No candidates found.</div>)}
            </CardContent>
             <div className="flex items-center justify-between border-t px-6 py-4 bg-gray-50/30 rounded-b-lg">
                 <div className="text-sm text-gray-500">Showing {filteredCandidates.length === 0 ? 0 : startIndex + 1} to {Math.min(endIndex, filteredCandidates.length)} of {filteredCandidates.length} results</div>
                 <div className="flex gap-2">
                   <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="h-8 px-3"><ChevronLeft className="mr-1 h-4 w-4" /> Previous</Button>
                   <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0} className="h-8 px-3">Next <ChevronRight className="ml-1 h-4 w-4" /></Button>
                 </div>
             </div>
        </Card>
        </div>
      </main>
    </div>
  )
}
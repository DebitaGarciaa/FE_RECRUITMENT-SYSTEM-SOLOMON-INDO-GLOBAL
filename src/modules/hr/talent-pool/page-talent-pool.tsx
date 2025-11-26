'use client'

import * as React from 'react'
import { Search, MoreHorizontal, ChevronLeft, ChevronRight, User, History } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Pastikan path ini benar! (Asumsi folder 'components' ada di direktori yang sama)
import { TalentPoolDetailModal } from './components/talent-pool-detail-modal'; 

// --- REVISI TIPE CANDIDATE (Konsisten dengan data Applicant) ---
type Candidate = {
  id: number
  name: string
  lastPosition: string 
  lastStatus: string 
  education: string
  location: string 
  appliedDate: string 
  division: string    
}

// --- REVISI DATA SAMPLE (Dilengkapi appliedDate dan division) ---
const SAMPLE: Candidate[] = [
  { id: 1, name: 'Sarah Johnson', lastPosition: 'Senior Developer', lastStatus: 'Hired', education: 'S1 Computer Science', location: 'Jakarta', appliedDate: '15 Jan 2024', division: 'IT' },
  { id: 2, name: 'David Kim', lastPosition: 'Marketing Lead', lastStatus: 'Rejected', education: 'S1 Marketing', location: 'Surabaya', appliedDate: '20 Feb 2024', division: 'Marketing' },
  { id: 3, name: 'Ahmad Fikri', lastPosition: 'Backend Engineer', lastStatus: 'Interview', education: 'S1 Information Systems', location: 'Jakarta', appliedDate: '01 Mar 2024', division: 'IT' },
  { id: 4, name: 'Diana Prince', lastPosition: 'Marketing Analyst', lastStatus: 'Hired', education: 'S1 Management', location: 'Surabaya', appliedDate: '05 Apr 2024', division: 'Marketing' },
  { id: 5, name: 'Clark Kent', lastPosition: 'UX Researcher', lastStatus: 'Test', education: 'S1 Psychology', location: 'Bandung', appliedDate: '10 Mei 2024', division: 'Product' },
  { id: 6, name: 'Bruce Wayne', lastPosition: 'Product Owner', lastStatus: 'Interview', education: 'S2 Business', location: 'Jakarta', appliedDate: '15 Jun 2024', division: 'Product' },
  { id: 7, name: 'Lois Lane', lastPosition: 'Journalist', lastStatus: 'Rejected', education: 'S1 Communication', location: 'Jakarta', appliedDate: '20 Jul 2024', division: 'HR' },
  { id: 8, name: 'Harley Quinn', lastPosition: 'Psychologist', lastStatus: 'CV Review', education: 'S3 Psychology', location: 'Surabaya', appliedDate: '25 Aug 2024', division: 'HR' },
  { id: 9, name: 'Victor Stone', lastPosition: 'Data Scientist', lastStatus: 'CV Review', education: 'S2 Engineering', location: 'Bandung', appliedDate: '01 Sep 2024', division: 'IT' },
  { id: 10, name: 'Pamela Isley', lastPosition: 'Research Analyst', lastStatus: 'Test', education: 'S1 Biology', location: 'Jakarta', appliedDate: '05 Okt 2024', division: 'Marketing' },
]

const getBadgeStyle = (status?: string) => {
  const baseStyle = "w-20 justify-center font-normal";
  switch (status) {
    case 'Hired': return `${baseStyle} bg-green-50 text-green-700 border-green-200 hover:bg-green-100`;
    case 'Rejected': return `${baseStyle} bg-red-50 text-red-700 border-red-200 hover:bg-red-100`;
    case 'Interview': case 'Test': return `${baseStyle} bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100`;
    default: return `${baseStyle} bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200`;
  }
};

export default function PageTalentPool() {
  const [query, setQuery] = React.useState('')
  const [positionFilter, setPositionFilter] = React.useState('')
  const [educationFilter, setEducationFilter] = React.useState('')
  const [locationFilter, setLocationFilter] = React.useState('')
  const [currentPage, setCurrentPage] = React.useState(1)
  const itemsPerPage = 5

  // --- STATE MODAL ---
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [selectedCandidate, setSelectedCandidate] = React.useState<Candidate | null>(null)

  const openCandidateDetails = (candidate: Candidate) => {
    setSelectedCandidate(candidate)
    setIsModalOpen(true)
  }

  const closeCandidateDetails = () => {
    setIsModalOpen(false)
    setSelectedCandidate(null)
  }
  // --------------------

  const filteredCandidates = SAMPLE.filter((candidate) => {
    const matchQuery = candidate.name.toLowerCase().includes(query.toLowerCase()) ||
                       candidate.lastPosition.toLowerCase().includes(query.toLowerCase())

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
    // DIV UTAMA: Menggunakan h-full dan flex-1 untuk adaptasi Layout
    <div className="p-8 flex flex-col flex-1 h-full"> 
      
      {/* DIV KONTEN: Mengandung Header, Filter, dan Card */}
      <div className="flex flex-col flex-1 gap-6 min-h-0">
        
        {/* HEADER */}
        <div className="shrink-0">
          <h1 className="text-3xl font-bold text-gray-900">Talent Pool Database</h1>
          <p className="text-gray-600 mt-1">Search the historical database of all candidates who have ever applied.</p>
        </div>

        {/* FILTER */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-5 shrink-0">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input className="pl-10" placeholder="Search by name or keywords..." value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <select className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={positionFilter} onChange={(e) => setPositionFilter(e.target.value)}>
                <option value="">Position: All</option>
                <option value="Senior Developer">Senior Developer</option>
                <option value="Marketing Lead">Marketing Lead</option>
                <option value="Backend Engineer">Backend Engineer</option>
              </select>

              <select className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={educationFilter} onChange={(e) => setEducationFilter(e.target.value)}>
                <option value="">Education: All</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Marketing">Marketing</option>
                <option value="Information Systems">Information Systems</option>
              </select>

              <select className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
                <option value="">Location: All</option>
                <option value="Jakarta">Jakarta</option>
                <option value="Surabaya">Surabaya</option>
                <option value="Bandung">Bandung</option> 
              </select>
            </div>
          </div>
        </div>

        {/* CARD TABEL: flex-1 (mengambil sisa ruang) */}
        <Card className="shadow-lg border border-gray-100 bg-white flex flex-col flex-1 rounded-lg overflow-hidden p-0 min-h-0">

          {/* DIV SCROLL: flex-1 overflow-y-auto (membuat scroll internal) */}
          <div className="flex-1 overflow-y-auto min-h-0">
            <Table className="w-full">

              <TableHeader className="sticky top-0 z-10 bg-gray-50/95 backdrop-blur shadow-sm">
                <TableRow className="hover:bg-transparent">
                  {/* NAME: 26% */}
                  <TableHead className="w-[26%] font-semibold text-gray-700 h-12 first:pl-6">NAME</TableHead>
                  
                  {/* LAST POSITION APPLIED: 20% */}
                  <TableHead className="w-[20%] font-semibold text-gray-700 h-12">LAST POSITION APPLIED</TableHead>
                  
                  {/* LAST STATUS: 17% (Rata Tengah) */}
                  <TableHead className="w-[17%] font-semibold text-gray-700 h-12 text-center">LAST STATUS</TableHead>
                  
                  {/* EDUCATION: 27% */}
                  <TableHead className="w-[27%] font-semibold text-gray-700 h-12">EDUCATION</TableHead>
                  
                  {/* ACTIONS: 10% */}
                  <TableHead className="w-[10%] text-right font-semibold text-gray-700 h-12 last:pr-6">ACTIONS</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {currentData.length > 0 ? currentData.map((c) => (
                  <TableRow key={c.id} className="transition-all duration-200 border-b border-gray-100 hover:bg-blue-50/50">
                    
                    {/* NAME */}
                    <TableCell className="w-[26%] font-medium first:pl-6">
                      <p className="font-medium text-gray-900">{c.name}</p>
                    </TableCell>

                    {/* LAST POSITION APPLIED */}
                    <TableCell className="w-[20%] text-gray-600">{c.lastPosition}</TableCell>

                    {/* LAST STATUS (Rata Tengah) */}
                    <TableCell className="w-[17%] text-center">
                        <Badge variant="outline" className={getBadgeStyle(c.lastStatus)}>{c.lastStatus}</Badge>
                    </TableCell>

                    {/* EDUCATION */}
                    <TableCell className="w-[27%] text-gray-600">{c.education}</TableCell>

                    {/* ACTIONS */}
                    <TableCell className="w-[10%] text-right last:pr-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 rounded-md">
                            <MoreHorizontal className="h-4 w-4 text-gray-400" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => openCandidateDetails(c)}>
                            <User className="mr-2 h-4 w-4" /> View Full Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem><History className="mr-2 h-4 w-4" /> View Application History</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-32 text-center">
                      <div className="flex flex-col items-center justify-center text-gray-500">
                        <div className="bg-gray-100 p-4 rounded-full mb-3">
                          <Search className="h-8 w-8 text-gray-400" />
                        </div>
                        <p className="text-lg font-medium text-gray-900">No candidates found</p>
                        <p className="text-sm mt-1">Try adjusting your search or filters.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>

            </Table>
          </div>

          {/* PAGINASI */}
          <div className="flex items-center justify-between border-t px-6 py-4 bg-gray-50/30 shrink-0">
            <div className="text-sm text-gray-500">
              Showing {filteredCandidates.length === 0 ? 0 : startIndex + 1} to {Math.min(endIndex, filteredCandidates.length)} of {filteredCandidates.length} results
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1} className="h-8 px-3">
                <ChevronLeft className="mr-1 h-4 w-4" /> Previous
              </Button>

              <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages || totalPages === 0} className="h-8 px-3">
                Next <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </div>

        </Card>
      </div> {/* <-- DIV PENUTUP: Untuk flex-col flex-1 gap-6 min-h-0 */}

      {/* --- MODAL TALENT POOL YANG TERHUBUNG --- */}
      <TalentPoolDetailModal
        isOpen={isModalOpen}
        onClose={closeCandidateDetails}
        candidate={selectedCandidate}
      />
      {/* ----------------------------------------- */}

    </div> // <-- DIV PENUTUP: Untuk p-8 flex flex-col flex-1 h-full
  )
}
'use client';
import * as React from 'react';
import { Search, MoreHorizontal, Trash2, Edit, XCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import SidebarAdmin from '@/components/custom/sidebar-admin';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { JobDetailsModal } from './components/job-details-modal'; 

const STATUS_OPTIONS = ['Open', 'Closed', 'Draft'];

// DATA MASTER (SAMA DENGAN FORM AGAR KONSISTEN)
const MASTER_JOB_DATA = [
  { division: 'FINANCE ACCOUNTING TAX', positions: ['Finance Manager', 'Finance Staff'] },
  { division: 'CREATIVE & BRAND', positions: ['Brand & Creative Manager', 'Content Creator Lead', 'Content Creator', 'Graphic Design Lead', 'Graphic Designer', 'Copywriter', 'Socmed Specialist', 'Brand Activation'] },
  { division: 'MARKETING', positions: ['Marketing Manager', 'Marketplace Lead', 'TikTok Tokopedia Lead', 'Marketplace Specialist', 'Marketplace Admin Freelance (optional)', 'CRM Supervisor', 'Customer Sevice CRM', 'CRM Staff', 'Freelance (optional)', 'Advertiser', 'Host Live Supervisor', 'Host Live', 'Host Live Freelance'] },
  { division: 'COMMERCIAL BUSINESS', positions: ['Account Manager', 'Sales staff', 'Admin Sales'] },
  { division: 'HCGA', positions: ['HCGA Manager', 'HCGA'] },
  { division: 'PRODUCT INNOVATION DEVELOPMENT', positions: ['PID Supervisor', 'Product Designer'] },
  { division: 'INFORMATION TECHNOLOGY', positions: ['IT Supervisor', 'Website Developer', 'IT Support'] },
  { division: 'E-COMMERCE', positions: ['E-Commerce Manager', 'Marketplace Specialist', 'Host Live Freelance'] },
  { division: 'SUPPLY CHAIN MANAGEMENT', positions: ['SCM Manager', 'SCM Supervisor', 'Warehouse Staff', 'Admin Warehouse', 'Admin Logistik'] },
  { division: 'KOL & AFFILIATE', positions: ['KOL Affiliate Manager', 'KOL Specialist', 'Affiliate Specialist'] },
];

// UPDATE TIPE DATA: Menambahkan publishDate
type JobVacancy = {
  id: number;
  position: string;
  category: string;
  employmentType?: string;
  quota?: string;
  description?: string;
  requirements?: string;
  status?: string;
  createdAt?: string;
  publishDate?: string; // Kolom untuk "Posted Date"
};

export function JobPostManagement() {
  const router = useRouter();
  const [jobRows, setJobRows] = React.useState<JobVacancy[]>([]);
  const [isViewModalOpen, setIsViewModalOpen] = React.useState(false);
  const [currentJob, setCurrentJob] = React.useState<JobVacancy | null>(null);

  // STATE UNTUK FILTER CASCADING
  const [selectedDivision, setSelectedDivision] = React.useState<string>('');
  const [selectedPosition, setSelectedPosition] = React.useState<string>('');

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem('job_vacancies');
      const list = raw ? (JSON.parse(raw) as JobVacancy[]) : [];
      setJobRows(list);
    } catch (e) {
      console.error('Failed to parse job_vacancies from localStorage', e);
      setJobRows([]);
    }
  }, []);

  // Logic Filter Position berdasarkan Division
  const filteredPositionsForFilter = MASTER_JOB_DATA.find(d => d.division === selectedDivision)?.positions || [];

  // Helper Format Tanggal
  function formatDate(dateString?: string) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  // UPDATE STATUS LOGIC
  function updateJobStatus(id: number, newStatus: 'Open' | 'Closed' | 'Draft', additionalUpdates = {}) {
    const updated = jobRows.map(r => r.id === id ? { ...r, status: newStatus, ...additionalUpdates } : r);
    setJobRows(updated);
    try {
      localStorage.setItem('job_vacancies', JSON.stringify(updated));
      // Feedback user disesuaikan di fungsi pemanggil
    } catch (e) {
      console.error('Failed to update localStorage', e);
    }
  }

  // LOGIC PUBLISH: Set Status Open + Isi Publish Date
  function handlePublish(id: number) {
    updateJobStatus(id, 'Open', { publishDate: new Date().toISOString() });
    alert(`Job ID ${id} has been successfully PUBLISHED.`);
  }

  function handleClose(id: number) {
    if (!confirm('Are you sure you want to close this job posting and archive it?')) return;
    updateJobStatus(id, 'Closed');
    alert(`Job ID ${id} has been CLOSED.`);
  }

  function handleDelete(id: number) {
    if (!confirm('Delete this job posting?')) return;
    const filtered = jobRows.filter(r => r.id !== id);
    setJobRows(filtered);
    try {
      localStorage.setItem('job_vacancies', JSON.stringify(filtered));
      alert(`Job ID ${id} deleted.`);
    } catch (e) {
      console.error('Failed to update localStorage', e);
    }
  }

  function handleView(job: JobVacancy) {
    setCurrentJob(job);
    setIsViewModalOpen(true);
  }

  function handleEdit(id: number) {
    router.push(`/hr/jobs/new?jobId=${id}`); 
  }

  return (
    <div className="flex gap-6">
      <SidebarAdmin />
      <div className="flex-1 space-y-6">
      
      <JobDetailsModal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} jobData={currentJob} />
      
      <h1 className="text-3xl font-bold">Job Post Management</h1>
      <p className="text-gray-600">Create, edit, and manage all company job vacancies.</p>

      {/* KONTROL UTAMA */}
      <div className="flex justify-between items-center space-x-4 p-4 bg-white rounded-lg shadow-sm border">
        
        <div className="flex items-center space-x-4">
          {/* Search Input */}
          <div className="relative w-72">
            <Input
              placeholder="Search..."
              className="pl-8"
            />
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          </div>

          {/* FILTER: DIVISION (Cascading 1) */}
          <Select onValueChange={(val) => { setSelectedDivision(val); setSelectedPosition(''); }}>
            <SelectTrigger className="w-[200px] text-sm">
              <SelectValue placeholder="Select Division" />
            </SelectTrigger>
            <SelectContent>
              {MASTER_JOB_DATA.map(d => (
                <SelectItem key={d.division} value={d.division}>
                  {d.division}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* FILTER: POSITION (Cascading 2 - Tergantung Division) */}
          <Select 
            disabled={!selectedDivision}
            onValueChange={setSelectedPosition}
            value={selectedPosition}
          >
            <SelectTrigger className="w-[200px] text-sm">
              <SelectValue placeholder={selectedDivision ? "Select Position" : "Select Div First"} />
            </SelectTrigger>
            <SelectContent>
               {filteredPositionsForFilter.map(pos => (
                  <SelectItem key={pos} value={pos}>{pos}</SelectItem>
               ))}
            </SelectContent>
          </Select>
          
          <Select>
            <SelectTrigger className="w-[120px] text-sm">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map(status => (
                <SelectItem key={status} value={status.toLowerCase()}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <Button 
          className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap"
          onClick={() => router.push('/hr/jobs/new')} 
        >
          + Add New Job
        </Button>
      </div>

      {/* TABEL DATA */}
      <Card className="shadow-lg">
        {/* HEADER UPDATED: Added Posted Date */}
        <CardHeader className="grid grid-cols-7 gap-4 font-semibold text-gray-700 border-b pb-3">
          <div>Position</div>
          <div>Status</div>
          <div>Category</div>
          <div>Quota Field</div>
          <div>Posted Date</div> {/* MENGACU PADA PUBLISH DATE */}
          <div>Total Applicants</div>
          <div>Actions</div>
        </CardHeader>

        <CardContent className="divide-y p-0">
          {jobRows && jobRows.length > 0 ? (
            jobRows.map((row, index) => (
              <div key={row.id} className={`grid grid-cols-7 gap-4 py-3 px-6 text-gray-800 items-center ${index % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}>
                <div className="font-medium truncate" title={row.position}>{row.position}</div>
                <div className={row.status === 'Open' ? 'font-medium text-green-600' : (row.status === 'Closed' ? 'text-red-500' : 'text-gray-500')}>{row.status}</div>
                <div className="truncate" title={row.category}>{row.category}</div>
                <div>{row.quota}</div>
                
                {/* TAMPILKAN POSTED DATE (Bukan Created At) */}
                <div className="text-sm text-gray-600">
                  {row.publishDate ? formatDate(row.publishDate) : '-'}
                </div>

                <div>-</div>
                
                <div className="flex items-center justify-end space-x-2">
                  <Button size="sm" variant="outline" onClick={() => handleView(row)}>View</Button>

                  <Button 
                    size="sm" 
                    className="bg-green-100 text-green-700 hover:bg-green-200 disabled:bg-gray-100 disabled:text-gray-500" 
                    onClick={() => handlePublish(row.id)}
                    disabled={row.status === 'Open'} // Disable jika sudah Open
                  >
                    Publish
                  </Button>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="p-2">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(row.id)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      
                      {row.status !== 'Closed' && (
                        <>
                          <DropdownMenuItem onClick={() => handleClose(row.id)} className="text-orange-600 focus:text-orange-700">
                            <XCircle className="mr-2 h-4 w-4" />
                            Close & Archive
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                        </>
                      )}
                      
                      <DropdownMenuItem onClick={() => handleDelete(row.id)}>
                        <Trash2 className="mr-2 h-4 w-4 text-red-500" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 px-6 text-center text-gray-500">
                No active job postings found. Click + Add New Job to start.
            </div>
          )}
        </CardContent>
      </Card>
      
      <div className="flex justify-end items-center space-x-2 text-sm text-gray-600">
        <Button variant="outline" size="sm" disabled>Previous</Button>
        <span className="px-2 font-medium">1</span>
        <Button variant="outline" size="sm" disabled>Next</Button>
      </div>
    </div>
    </div>
  );
}
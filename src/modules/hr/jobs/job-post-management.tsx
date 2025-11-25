'use client';

import * as React from 'react';
import { 
  Search, MoreHorizontal, Trash2, Edit, Users, Copy, Lock, UploadCloud, RotateCcw, AlertCircle, FileText 
} from 'lucide-react'; 
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner'; 

// HAPUS IMPORT SIDEBAR KARENA SUDAH DI-HANDLE LAYOUT
// import SidebarAdmin from '@/components/custom/sidebar-admin'; 

import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge'; 
import {
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow,
} from "@/components/ui/table"; 
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog"; 

import { JobDetailsModal } from './components/job-details-modal'; 

const STATUS_OPTIONS = ['Open', 'Closed', 'Draft'];

// SINKRONISASI DATA MASTER (Agar filter sesuai dengan input form baru)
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
  publishDate?: string;
  hired?: number;           
  applicantCount?: number; 
};

export function JobPostManagement() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get('tab'); 

  const [jobRows, setJobRows] = React.useState<JobVacancy[]>([]);
  const [isViewModalOpen, setIsViewModalOpen] = React.useState(false);
  const [currentJob, setCurrentJob] = React.useState<JobVacancy | null>(null);

  const [deleteDialog, setDeleteDialog] = React.useState<{isOpen: boolean, job: JobVacancy | null}>({isOpen: false, job: null});
  const [reopenDialog, setReopenDialog] = React.useState<{isOpen: boolean, job: JobVacancy | null}>({isOpen: false, job: null});
  const [resetQuota, setResetQuota] = React.useState(true); 

  const [selectedDivision, setSelectedDivision] = React.useState<string>('');
  const [selectedPosition, setSelectedPosition] = React.useState<string>('');
  const [searchQuery, setSearchQuery] = React.useState<string>(''); 

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem('job_vacancies');
      let list = raw ? (JSON.parse(raw) as JobVacancy[]) : [];
      list = list.map(job => ({
        ...job,
        hired: job.hired ?? 0, 
        applicantCount: job.applicantCount ?? 0 
      }));
      setJobRows(list);
    } catch (e) {
      console.error('Failed to parse job_vacancies from localStorage', e);
      setJobRows([]);
    }
  }, []);

  function formatDate(dateString?: string) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function updateLocalStorage(updatedRows: JobVacancy[]) {
    setJobRows(updatedRows);
    localStorage.setItem('job_vacancies', JSON.stringify(updatedRows));
  }

  function handlePublish(id: number) {
    const job = jobRows.find(r => r.id === id);
    if(!job) return;
    const updatedRows = jobRows.map(r => r.id === id ? { ...r, status: 'Open', publishDate: new Date().toISOString() } : r);
    updateLocalStorage(updatedRows);
    toast.success(`Success: Job listing '${job.position}' has been published.`);
  }

  function handleClose(id: number) {
    const job = jobRows.find(r => r.id === id);
    if(!job) return;
    const updatedRows = jobRows.map(r => r.id === id ? { ...r, status: 'Closed' } : r);
    updateLocalStorage(updatedRows);
    toast.success(`Success: Job listing '${job.position}' has been closed.`);
  }

  function handleDuplicate(job: JobVacancy) {
    const newJob = {
      ...job,
      id: Date.now(),
      position: `${job.position} (Copy)`,
      status: 'Draft',
      createdAt: new Date().toISOString(),
      publishDate: undefined,
      hired: 0, 
      applicantCount: 0 
    };
    const updatedList = [newJob, ...jobRows];
    updateLocalStorage(updatedList);
    toast.success(`Success: Job duplicated. New draft '${newJob.position}' has been created.`);
  }

  function onReopenClick(job: JobVacancy) {
    setResetQuota(true); 
    setReopenDialog({ isOpen: true, job });
  }

  function confirmReopen() {
    if (!reopenDialog.job) return;
    const updatedRows = jobRows.map(r => r.id === reopenDialog.job!.id ? { 
      ...r, 
      status: 'Open', 
      publishDate: new Date().toISOString(),
      quota: resetQuota ? '0' : r.quota,
      hired: 0, 
      applicantCount: r.applicantCount 
    } : r);
    updateLocalStorage(updatedRows);
    setReopenDialog({ isOpen: false, job: null });
    if (resetQuota) {
      toast.success(`Success: Job reopened. Hired count reset to 0, Quota reset to 0.`);
    } else {
      toast.success(`Success: Job reopened. Hired count reset to 0.`);
    }
  }

  function onDeleteClick(job: JobVacancy) {
    setDeleteDialog({ isOpen: true, job });
  }

  function confirmDelete() {
    if (!deleteDialog.job) return;
    const filtered = jobRows.filter(r => r.id !== deleteDialog.job!.id);
    updateLocalStorage(filtered);
    setDeleteDialog({ isOpen: false, job: null });
    toast.success(`Success: Job post '${deleteDialog.job.position}' has been deleted.`);
  }

  function handleView(job: JobVacancy) {
    setCurrentJob(job);
    setIsViewModalOpen(true);
  }

  function handleEdit(id: number) {
    router.push(`/hr/jobs/new?jobId=${id}`); 
  }

  const filteredData = jobRows.filter((job) => {
    const matchDivision = selectedDivision && selectedDivision !== 'all' ? job.category === selectedDivision : true;
    const matchPosition = selectedPosition && selectedPosition !== 'all' ? job.position === selectedPosition : true;
    
    let matchTab = true;
    if (currentTab === 'draft') matchTab = job.status === 'Draft';
    else if (currentTab === 'closed') matchTab = job.status === 'Closed';
    else if (currentTab === 'active') matchTab = job.status === 'Open'; 

    const searchLower = searchQuery.toLowerCase();
    const matchSearch = job.position.toLowerCase().includes(searchLower) || job.category.toLowerCase().includes(searchLower);

    return matchDivision && matchPosition && matchTab && matchSearch;
  });

  const renderHiredQuota = (hired: number = 0, quotaStr?: string) => {
    const quota = parseInt(quotaStr || '0', 10);
    const percentage = quota > 0 ? Math.min((hired / quota) * 100, 100) : 0;
    
    return (
      <div className="w-full max-w-[120px]">
        <div className="text-sm font-medium mb-1 text-gray-900">
          {hired} <span className="text-gray-500">/ {quota}</span>
        </div>
        <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600 rounded-full transition-all duration-500" style={{ width: `${percentage}%` }} />
        </div>
      </div>
    );
  };

  const getBadgeStyle = (status?: string) => {
    const baseStyle = "w-20 justify-center font-normal"; 
    switch (status) {
      case 'Open':
        return `${baseStyle} bg-green-50 text-green-700 border-green-200 hover:bg-green-100`;
      case 'Closed':
        return `${baseStyle} bg-red-50 text-red-700 border-red-200 hover:bg-red-100`;
      default: 
        return `${baseStyle} bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200`;
    }
  };

  return (
    // HAPUS WRAPPER SIDEBAR LAMA
    // Gunakan p-6 atau p-8 untuk memberi jarak dari sidebar Layout
    <div className="flex flex-col h-full p-6 md:p-8 w-full max-w-[1600px] mx-auto space-y-6">
        
        {/* --- MODALS --- */}
        <JobDetailsModal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} jobData={currentJob} />
        
        <Dialog open={reopenDialog.isOpen} onOpenChange={(open) => !open && setReopenDialog({isOpen: false, job: null})}>
          <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto bg-blue-100 p-3 rounded-full mb-2"><UploadCloud className="h-6 w-6 text-blue-600" /></div>
            <DialogTitle className="text-center text-xl">Re-open Job Post?</DialogTitle>
            <DialogDescription className="text-center pt-2">
              You will reopen <span className="font-semibold text-black">'{reopenDialog.job?.position}'</span>. 
              This will start a new hiring cycle.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center space-x-2 py-4 justify-center">
            <Checkbox id="reset-quota" checked={resetQuota} onCheckedChange={(checked) => setResetQuota(checked as boolean)} />
            <Label htmlFor="reset-quota" className="text-sm font-medium leading-none">Yes, reset quota target to 0</Label>
          </div>
          <DialogFooter className="sm:justify-center gap-2">
              <Button variant="outline" onClick={() => setReopenDialog({isOpen: false, job: null})}>Cancel</Button>
              <Button className="bg-blue-600 hover:bg-blue-700" onClick={confirmReopen}>Confirm & Re-open</Button>
          </DialogFooter>
        </DialogContent>
        </Dialog>

        <Dialog open={deleteDialog.isOpen} onOpenChange={(open) => !open && setDeleteDialog({isOpen: false, job: null})}>
            <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto bg-red-100 p-3 rounded-full mb-2"><AlertCircle className="h-6 w-6 text-red-600" /></div>
            <DialogTitle className="text-center text-xl">Are you absolutely sure?</DialogTitle>
            <DialogDescription className="text-center pt-2">
              This action cannot be undone. It will permanently delete <span className="font-semibold text-black">'{deleteDialog.job?.position}'</span>.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center gap-2 pt-4">
              <Button variant="outline" onClick={() => setDeleteDialog({isOpen: false, job: null})}>Cancel</Button>
              <Button variant="destructive" className="bg-red-600 hover:bg-red-700" onClick={confirmDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
        </Dialog>

        {/* HEADER & FILTERS */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Job Post Management</h1>
            <div className="flex items-center gap-3">
                <Button variant="outline" className="bg-white border-gray-200 text-gray-700 hover:bg-gray-50 gap-2">
                    <FileText className="h-4 w-4" />
                    Generate Report
                </Button>
                <Button 
                    className="bg-[#1583e2] hover:bg-[#1583e2]/90 text-white gap-2 shadow-sm" 
                    onClick={() => router.push('/hr/jobs/new')}
                >
                    + Post New Job
                </Button>
            </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="relative w-full md:w-auto">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <Input 
                placeholder="" 
                className="pl-9 w-full md:w-[50px] focus:w-[200px] transition-all duration-300 bg-white border-gray-200" 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
                title="Search jobs"
              />
            </div>
            <Select onValueChange={(val) => { setSelectedDivision(val); setSelectedPosition('all'); }}>
              <SelectTrigger className="w-full md:min-w-[200px] flex-1 bg-white border-gray-200 text-gray-600">
                <div className="flex items-center gap-2">
                    <span className="text-gray-500">Division:</span>
                    <SelectValue placeholder="All" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                {MASTER_JOB_DATA.map(d => (<SelectItem key={d.division} value={d.division}>{d.division}</SelectItem>))}
              </SelectContent>
            </Select>
            <Select onValueChange={(val) => setSearchQuery(val === 'all' ? '' : val)}> 
              <SelectTrigger className="w-full md:min-w-[150px] flex-1 bg-white border-gray-200 text-gray-600">
                <div className="flex items-center gap-2">
                    <span className="text-gray-500">Status:</span>
                    <SelectValue placeholder="All" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                {STATUS_OPTIONS.map(status => (<SelectItem key={status} value={status.toLowerCase()}>{status}</SelectItem>))}
              </SelectContent>
            </Select>
        </div>

        {/* --- TABLE CONTAINER --- */}
        <div className="flex-1 min-h-0 w-full">
          
          <Card className="shadow-sm border border-gray-200 bg-white h-full flex flex-col rounded-lg overflow-hidden p-0">
            
            <div className="flex-1 overflow-y-auto overflow-x-hidden relative scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent"> 
              
              <Table className="w-full table-fixed">
                <TableHeader className="sticky top-0 z-20 bg-gray-50/95 backdrop-blur shadow-sm">
                  <TableRow className="hover:bg-transparent border-b border-gray-200">
                    <TableHead className="w-[20%] font-semibold text-gray-700 h-12 first:pl-6">Position</TableHead>
                    <TableHead className="w-[10%] font-semibold text-gray-700 h-12">Status</TableHead>
                    <TableHead className="w-[20%] font-semibold text-gray-700 h-12">Category</TableHead>
                    <TableHead className="w-[15%] font-semibold text-gray-700 h-12">Hired (Quota)</TableHead>
                    <TableHead className="w-[15%] font-semibold text-gray-700 h-12">Posted Date</TableHead>
                    <TableHead className="w-[10%] font-semibold text-gray-700 h-12 text-center">Applicants</TableHead>
                    <TableHead className="w-[10%] text-right font-semibold text-gray-700 h-12 last:pr-6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                
                <TableBody>
                  {filteredData && filteredData.length > 0 ? (
                    filteredData.map((row) => (
                      <TableRow 
                          key={row.id} 
                          className="group relative transition-all duration-200 border-b border-gray-100 last:border-0 hover:bg-blue-50/50 hover:shadow-md hover:z-10"
                      >
                        <TableCell className="font-medium text-gray-900 first:pl-6 truncate" title={row.position}>
                          {row.position}
                        </TableCell>
                        
                        <TableCell>
                          <Badge variant="outline" className={getBadgeStyle(row.status)}>
                            {row.status}
                          </Badge>
                        </TableCell>
                        
                        <TableCell className="text-gray-500 truncate" title={row.category}>
                          {row.category}
                        </TableCell>
                        
                        <TableCell>
                          {renderHiredQuota(row.hired, row.quota)}
                        </TableCell>
                        
                        <TableCell className="text-gray-500 truncate">
                          {row.publishDate ? formatDate(row.publishDate) : '-'}
                        </TableCell>
                        
                        <TableCell className="font-medium text-gray-900 text-center">
                          {row.applicantCount || 0}
                        </TableCell>
                        
                        <TableCell className="text-right last:pr-6">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 rounded-md">
                                <MoreHorizontal className="h-4 w-4 text-gray-400" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-[200px]">
                              <DropdownMenuItem onClick={() => handleView(row)}><Users className="mr-2 h-4 w-4" /> View Applicants</DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleEdit(row.id)}><Edit className="mr-2 h-4 w-4" /> Edit Job Post</DropdownMenuItem>
                              {row.status === 'Draft' && (
                                 <DropdownMenuItem onClick={() => handlePublish(row.id)} className="text-green-600 focus:text-green-700"><UploadCloud className="mr-2 h-4 w-4" /> Publish Job Post</DropdownMenuItem>
                              )}
                              {row.status === 'Open' && (
                                <DropdownMenuItem onClick={() => handleClose(row.id)} className="text-orange-600 focus:text-orange-700"><Lock className="mr-2 h-4 w-4" /> Change Status to Closed</DropdownMenuItem>
                              )}
                              {row.status === 'Closed' && (
                                <DropdownMenuItem onClick={() => onReopenClick(row)} className="text-blue-600 focus:text-blue-700"><RotateCcw className="mr-2 h-4 w-4" /> Re-open Job Post</DropdownMenuItem>
                              )}
                              <DropdownMenuItem onClick={() => handleDuplicate(row)}><Copy className="mr-2 h-4 w-4" /> Duplicate Job Post</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => onDeleteClick(row)} className="text-red-600 focus:text-red-700"><Trash2 className="mr-2 h-4 w-4" /> Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} className="h-32 text-center">
                        <div className="flex flex-col items-center justify-center text-gray-500">
                           <div className="bg-gray-100 p-4 rounded-full mb-3"><Search className="h-8 w-8 text-gray-400" /></div>
                           <p className="text-lg font-medium text-gray-900">No job postings found</p>
                           <p className="text-sm mt-1">{currentTab ? `No ${currentTab} jobs match your criteria.` : 'Try adjusting your search or filters.'}</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>

    </div>
  );
}
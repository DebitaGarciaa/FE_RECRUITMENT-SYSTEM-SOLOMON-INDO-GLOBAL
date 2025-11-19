'use client';

import * as React from 'react';
import { 
  Search, 
  MoreHorizontal, 
  Trash2, 
  Edit, 
  XCircle, 
  Users, 
  Copy, 
  Lock, 
  UploadCloud,
  RotateCcw,
  AlertCircle 
} from 'lucide-react'; 
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner'; 

import SidebarAdmin from '@/components/custom/sidebar-admin';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"; 

import { JobDetailsModal } from './components/job-details-modal'; 

const STATUS_OPTIONS = ['Open', 'Closed', 'Draft'];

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
  const [searchQuery, setSearchQuery] = React.useState<string>(''); // State untuk Search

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

  const filteredPositionsForFilter = MASTER_JOB_DATA.find(d => d.division === selectedDivision)?.positions || [];

  function formatDate(dateString?: string) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-GB', { 
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  function updateLocalStorage(updatedRows: JobVacancy[]) {
    setJobRows(updatedRows);
    localStorage.setItem('job_vacancies', JSON.stringify(updatedRows));
  }

  // --- ACTIONS ---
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

  const getPageTitle = () => {
    if (currentTab === 'draft') return 'Draft Jobs';
    if (currentTab === 'closed') return 'Closed Jobs';
    if (currentTab === 'active') return 'Active Jobs';
    return 'Job Post Management'; 
  }

  const filteredData = jobRows.filter((job) => {
    const matchDivision = selectedDivision && selectedDivision !== 'all' 
      ? job.category === selectedDivision 
      : true;

    const matchPosition = selectedPosition && selectedPosition !== 'all' 
      ? job.position === selectedPosition 
      : true;
    
    let matchTab = true;
    if (currentTab === 'draft') matchTab = job.status === 'Draft';
    else if (currentTab === 'closed') matchTab = job.status === 'Closed';
    else if (currentTab === 'active') matchTab = job.status === 'Open'; 

    const searchLower = searchQuery.toLowerCase();
    const matchSearch = 
      job.position.toLowerCase().includes(searchLower) || 
      job.category.toLowerCase().includes(searchLower);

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
          <div 
            className="h-full bg-blue-600 rounded-full transition-all duration-500" 
            style={{ width: `${percentage}%` }} 
          />
        </div>
      </div>
    );
  };

  return (
    <div className="flex gap-6">
      <SidebarAdmin />
      <div className="flex-1 space-y-6">
      <JobDetailsModal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} jobData={currentJob} />
      
      {/* DIALOGS */}
      <Dialog open={reopenDialog.isOpen} onOpenChange={(open) => !open && setReopenDialog({isOpen: false, job: null})}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto bg-blue-100 p-3 rounded-full mb-2">
              <UploadCloud className="h-6 w-6 text-blue-600" />
            </div>
            <DialogTitle className="text-center text-xl">Re-open Job Post?</DialogTitle>
            <DialogDescription className="text-center pt-2">
              You will reopen <span className="font-semibold text-black">'{reopenDialog.job?.position}'</span>. 
              This will start a new hiring cycle (Hired count resets to 0). Total applicants history will be preserved.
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
            <div className="mx-auto bg-red-100 p-3 rounded-full mb-2">
              <AlertCircle className="h-6 w-6 text-red-600" />
            </div>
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

      <div>
        <h1 className="text-3xl font-bold">{getPageTitle()}</h1>
        <p className="text-gray-600">Create, edit, and manage {currentTab || 'all'} company job vacancies.</p>
      </div>

      {/* CONTROL BAR */}
      <div className="flex justify-between items-center space-x-4 p-4 bg-white rounded-lg shadow-sm border">
        <div className="flex items-center space-x-4">
          {/* SEARCH INPUT */}
          <div className="relative w-72">
            <Input 
              placeholder="Search jobs or divisions..." 
              className="pl-8" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          </div>
          
          {/* SELECT DIVISION */}
          <Select onValueChange={(val) => { setSelectedDivision(val); setSelectedPosition('all'); }}>
            <SelectTrigger className="w-[200px] text-sm"><SelectValue placeholder="Select Division" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="font-semibold text-blue-600">All Divisions</SelectItem>
              {MASTER_JOB_DATA.map(d => (<SelectItem key={d.division} value={d.division}>{d.division}</SelectItem>))}
            </SelectContent>
          </Select>

          {/* SELECT POSITION */}
          <Select 
            disabled={!selectedDivision || selectedDivision === 'all'} 
            onValueChange={setSelectedPosition} 
            value={selectedPosition}
          >
            <SelectTrigger className="w-[200px] text-sm"><SelectValue placeholder={selectedDivision && selectedDivision !== 'all' ? "Select Position" : "All Positions"} /></SelectTrigger>
            <SelectContent>
               <SelectItem value="all" className="font-semibold text-blue-600">All Positions</SelectItem>
               {filteredPositionsForFilter.map(pos => (<SelectItem key={pos} value={pos}>{pos}</SelectItem>))}
            </SelectContent>
          </Select>
          
          {/* SELECT STATUS (STATIC FILTER) */}
          <Select>
            <SelectTrigger className="w-[120px] text-sm"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map(status => (<SelectItem key={status} value={status.toLowerCase()}>{status}</SelectItem>))}
            </SelectContent>
          </Select>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap" onClick={() => router.push('/hr/jobs/new')}>+ Add New Job</Button>
      </div>

      {/* TABLE */}
      <Card className="shadow-lg">
        <CardHeader className="grid grid-cols-7 gap-4 font-semibold text-gray-700 border-b pb-3">
          <div>Position</div>
          <div>Status</div>
          <div>Category</div>
          <div>Hired (Quota)</div>
          <div>Posted Date</div>
          <div>Total Applicants</div>
          <div className="text-right">Actions</div>
        </CardHeader>

        <CardContent className="divide-y p-0">
          {filteredData && filteredData.length > 0 ? (
            filteredData.map((row, index) => (
              <div key={row.id} className={`grid grid-cols-7 gap-4 py-3 px-6 text-gray-800 items-center ${index % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}>
                <div className="font-medium truncate" title={row.position}>{row.position}</div>
                <div className={row.status === 'Open' ? 'font-medium text-green-600' : (row.status === 'Closed' ? 'text-red-500' : 'text-gray-500')}>{row.status}</div>
                <div className="truncate" title={row.category}>{row.category}</div>
                <div>{renderHiredQuota(row.hired, row.quota)}</div>
                <div className="text-sm text-gray-600">{row.publishDate ? formatDate(row.publishDate) : '-'}</div>
                <div className="pl-4 font-medium">{row.applicantCount || 0}</div>
                
                <div className="flex items-center justify-end">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><MoreHorizontal className="h-4 w-4" /></Button>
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
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 px-6 text-center text-gray-500">
               {currentTab ? `No ${currentTab} job postings found.` : 'No active job postings found matching your filters.'}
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
'use client';

import * as React from 'react';
import { 
  Search, MoreHorizontal, Trash2, Edit, Users, Copy, Lock, UploadCloud, RotateCcw, AlertCircle, FileText, Plus 
} from 'lucide-react'; 
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner'; 

import { GenerateReportModal } from '@/modules/hr/dashboard/components/generate-report-modal'; 
import { JobDetailsModal } from './components/job-details-modal'; 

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

// 🔥 IMPORT SERVICE
import { hrJobService, JobVacancyResponse } from '@/services/hr/job-service';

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

export function JobPostManagement() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get('tab'); 

  // STATE TYPE DISESUAIKAN DENGAN RESPONSE SERVICE
  const [jobRows, setJobRows] = React.useState<JobVacancyResponse[]>([]);
  const [loading, setLoading] = React.useState(true);
  
  const [isViewModalOpen, setIsViewModalOpen] = React.useState(false);
  const [currentJob, setCurrentJob] = React.useState<JobVacancyResponse | null>(null);

  const [deleteDialog, setDeleteDialog] = React.useState<{isOpen: boolean, job: JobVacancyResponse | null}>({isOpen: false, job: null});
  const [reopenDialog, setReopenDialog] = React.useState<{isOpen: boolean, job: JobVacancyResponse | null}>({isOpen: false, job: null});
  const [resetQuota, setResetQuota] = React.useState(true); 

  const [isReportModalOpen, setIsReportModalOpen] = React.useState(false); 

  // FILTER STATES
  const [selectedDivision, setSelectedDivision] = React.useState<string>('all');
  const [selectedStatus, setSelectedStatus] = React.useState<string>('all'); 
  const [searchQuery, setSearchQuery] = React.useState<string>(''); 

  // FETCH DATA DARI API
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const data = await hrJobService.getAllJobs();
      setJobRows(data);
    } catch (error) {
      toast.error("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchJobs();
  }, []);

  function handleGenerateReport() {
      setIsReportModalOpen(true);
  }

  function formatDate(dateString?: string) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  // --- ACTIONS ---

  async function handlePublish(id: string) {
    try {
      await hrJobService.updateStatus(id, 'PUBLISHED');
      toast.success(`Success: Job listing has been published.`);
      fetchJobs(); 
    } catch (error) {
      toast.error("Failed to publish job");
    }
  }

  async function handleClose(id: string) {
    try {
      await hrJobService.updateStatus(id, 'CLOSED');
      toast.success(`Success: Job listing has been closed.`);
      fetchJobs();
      if (currentJob && currentJob.job_vacancy_id === id) {
        setIsViewModalOpen(false);
      }
    } catch (error) {
      toast.error("Failed to close job");
    }
  }

  // 🔥 FIX: ACTION DUPLICATE PAKE ENDPOINT BARU BE
  async function handleDuplicate(job: JobVacancyResponse) {
    try {
        // Panggil service duplicateJob (tidak perlu kirim payload manual lagi)
        await hrJobService.duplicateJob(job.job_vacancy_id);
        
        toast.success(`Success: Job '${job.position}' has been duplicated.`);
        fetchJobs(); // Refresh tabel agar muncul data baru
    } catch (error) {
        console.error(error);
        toast.error("Failed to duplicate job");
    }
  }

  function onReopenClick(job: JobVacancyResponse) {
    setResetQuota(true); 
    setReopenDialog({ isOpen: true, job });
  }

  async function confirmReopen() {
    if (!reopenDialog.job) return;
    try {
        await hrJobService.updateStatus(reopenDialog.job.job_vacancy_id, 'PUBLISHED');
        toast.success(`Success: Job reopened.`);
        setReopenDialog({ isOpen: false, job: null });
        fetchJobs();
    } catch (error) {
        toast.error("Failed to reopen job");
    }
  }

  function onDeleteClick(job: JobVacancyResponse) {
    setDeleteDialog({ isOpen: true, job });
  }

  async function confirmDelete() {
    if (!deleteDialog.job) return;
    try {
        await hrJobService.deleteJob(deleteDialog.job.job_vacancy_id);
        toast.success(`Success: Job post deleted.`);
        setDeleteDialog({ isOpen: false, job: null });
        if(currentJob && currentJob.job_vacancy_id === deleteDialog.job.job_vacancy_id) {
            setIsViewModalOpen(false);
        }
        fetchJobs();
    } catch (error) {
        toast.error("Failed to delete job");
    }
  }

  function handleView(job: JobVacancyResponse) {
    setCurrentJob(job);
    setIsViewModalOpen(true);
  }

  function handleEdit(id: string) {
    router.push(`/hr/jobs/new?jobId=${id}`); 
  }

  const getPageTitle = () => {
    if (currentTab === 'draft') return 'Draft Jobs';
    if (currentTab === 'closed') return 'Closed Jobs';
    if (currentTab === 'active') return 'Active Jobs';
    return 'Job Post Management'; 
  }

  // 🔥 FIX FILTER LOGIC (MAPPING UI "Open" -> BE "PUBLISHED")
  const filteredData = jobRows.filter((job) => {
    // Normalisasi status dari BE
    const rawStatus = job.status ? job.status.toUpperCase() : 'DRAFT';
    
    // Filter by Tab
    let matchTab = true;
    if (currentTab === 'draft') matchTab = rawStatus === 'DRAFT';
    else if (currentTab === 'closed') matchTab = rawStatus === 'CLOSED';
    else if (currentTab === 'active') matchTab = rawStatus === 'PUBLISHED' || rawStatus === 'OPEN'; 

    // Filter by Division
    const matchDivision = selectedDivision && selectedDivision !== 'all' 
        ? job.categories === selectedDivision 
        : true;

    // Filter by Status Dropdown (UI Filter)
    let matchStatusFilter = true;
    if (selectedStatus && selectedStatus !== 'all') {
        const selected = selectedStatus.toLowerCase(); 
        
        if (selected === 'open') {
            // Jika user pilih "Open", cocokkan dengan PUBLISHED
            matchStatusFilter = rawStatus === 'PUBLISHED' || rawStatus === 'OPEN';
        } else {
            // "Closed" atau "Draft"
            matchStatusFilter = rawStatus === selected.toUpperCase();
        }
    }

    const searchLower = searchQuery.toLowerCase();
    const matchSearch = job.position.toLowerCase().includes(searchLower) || (job.categories || '').toLowerCase().includes(searchLower);

    return matchDivision && matchTab && matchStatusFilter && matchSearch;
  });

  const renderHiredQuota = (hired: number = 0, quota: number = 0) => {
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
    const baseStyle = "w-20 justify-center font-normal shadow-none border"; 
    // Normalisasi agar switch case aman
    const s = status ? status.toUpperCase() : '';
    
    switch (s) {
      case 'PUBLISHED': 
      case 'OPEN':      
        return `${baseStyle} bg-green-50 text-green-700 border-green-200 hover:bg-green-100`;
      case 'CLOSED':
        return `${baseStyle} bg-red-50 text-red-700 border-red-200 hover:bg-red-100`;
      case 'DRAFT':
        return `${baseStyle} bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200`;
      default: 
        return `${baseStyle} bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200`;
    }
  };

  const FilterTrigger = ({ label, placeholder }: { label: string, placeholder?: string }) => (
    <SelectTrigger className="h-10 text-sm bg-white border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors rounded-md shadow-sm px-3 w-full focus:ring-0 focus:ring-offset-0">
        <div className="flex items-center gap-2 w-full truncate">
          <span className="text-gray-500 font-normal shrink-0">{label}:</span>
          <span className="truncate text-gray-900 font-medium block flex-1 text-left">
              <SelectValue placeholder={placeholder || "All"} />
          </span>
        </div>
    </SelectTrigger>
  );

  return (
    <div className="flex flex-col h-full bg-slate-50/50">
        
        {/* MODAL & DIALOGS */}
        <JobDetailsModal 
            isOpen={isViewModalOpen} 
            onClose={() => setIsViewModalOpen(false)} 
            jobData={currentJob as any} 
            onEdit={(id) => handleEdit(String(id))}
            onDelete={(id) => { if (currentJob) onDeleteClick(currentJob); }}
            onStatusChange={(id, currentStatus) => {
                if (!currentJob) return;
                // Cek status, kalau CLOSED -> Reopen, kalau PUBLISHED -> Close
                if (currentStatus === 'CLOSED') onReopenClick(currentJob);
                else handleClose(String(id));
            }}
        />
        <GenerateReportModal isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} reportType="JobPost" />
        
        <Dialog open={reopenDialog.isOpen} onOpenChange={(open) => !open && setReopenDialog({isOpen: false, job: null})}>
          <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto bg-blue-100 p-3 rounded-full mb-2"><UploadCloud className="h-6 w-6 text-blue-600" /></div>
            <DialogTitle className="text-center text-xl">Re-open Job Post?</DialogTitle>
            <DialogDescription className="text-center pt-2">
              You will reopen <span className="font-semibold text-black">'{reopenDialog.job?.position}'</span>. 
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

        {/* HEADER PAGE */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-20 px-6 py-4 md:px-8 shrink-0">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">{getPageTitle()}</h1>
                    <p className="text-gray-500 text-sm mt-1">Create, edit, and manage {currentTab || 'all'} company job vacancies.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button onClick={() => router.push('/hr/jobs/new')} className="gap-2 bg-blue-600 hover:bg-blue-700 text-white border-transparent">
                        <Plus className="h-4 w-4" /> Post New Job
                    </Button>
                    <Button variant="outline" onClick={handleGenerateReport} className="gap-2">
                        <FileText className="h-4 w-4" /> Generate Report
                    </Button>
                </div>
            </div>
        </div>

        {/* TABLE CONTENT */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
            
            {/* FILTER BAR */}
            <div className="flex flex-col md:flex-row items-center gap-4 w-full">
                <div className="relative flex-1 w-full">
                  <Input 
                    placeholder="Search jobs..." 
                    className="pl-9 h-10 w-full bg-white border-gray-200 transition-all rounded-md shadow-sm focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-blue-500" 
                    value={searchQuery} 
                    onChange={(e) => setSearchQuery(e.target.value)} 
                  />
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                </div>
                <div className="w-full md:w-auto md:min-w-[200px]">
                    <Select value={selectedDivision} onValueChange={setSelectedDivision}>
                      <FilterTrigger label="Division" />
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        {MASTER_JOB_DATA.map(d => (<SelectItem key={d.division} value={d.division}>{d.division}</SelectItem>))}
                      </SelectContent>
                    </Select>
                </div>
                <div className="w-full md:w-auto md:min-w-[200px]">
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}> 
                      <FilterTrigger label="Status" />
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        {STATUS_OPTIONS.map(status => (<SelectItem key={status} value={status.toLowerCase()}>{status}</SelectItem>))}
                      </SelectContent>
                    </Select>
                </div>
            </div>

            {/* --- TABLE CONTAINER --- */}
            <div className="flex-1 min-h-0 w-full">
              <Card className="shadow-sm border border-gray-200 bg-white h-full flex flex-col rounded-lg overflow-hidden p-0">
                
                <div className="flex-1 overflow-y-auto overflow-x-auto relative scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent"> 
                  
                  <Table className="w-full table-fixed min-w-[1000px] lg:min-w-full">
                    <TableHeader className="sticky top-0 z-20 bg-gray-50/95 backdrop-blur shadow-sm">
                      <TableRow className="hover:bg-transparent border-b border-gray-200">
                        <TableHead className="w-[20%] font-semibold text-gray-700 h-12 first:pl-6">Position</TableHead>
                        <TableHead className="w-[10%] font-semibold text-gray-700 h-12">Status</TableHead>
                        <TableHead className="w-[20%] font-semibold text-gray-700 h-12">Divisions</TableHead>
                        <TableHead className="w-[15%] font-semibold text-gray-700 h-12">Hired (Quota)</TableHead>
                        <TableHead className="w-[15%] font-semibold text-gray-700 h-12">Posted Date</TableHead>
                        <TableHead className="w-[10%] font-semibold text-gray-700 h-12 text-center">Applicants</TableHead>
                        <TableHead className="w-[10%] text-right font-semibold text-gray-700 h-12 last:pr-6">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    
                    <TableBody>
                      {loading ? (
                          <TableRow>
                             <TableCell colSpan={7} className="h-32 text-center">Loading jobs...</TableCell>
                          </TableRow>
                      ) : filteredData && filteredData.length > 0 ? (
                        filteredData.map((row) => (
                          <TableRow 
                              key={row.job_vacancy_id} 
                              className="group relative transition-all duration-200 border-b border-gray-100 last:border-0 hover:bg-blue-50/50 hover:shadow-md hover:z-10"
                          >
                            <TableCell className="font-medium text-gray-900 first:pl-6 truncate block" title={row.position}>
                              {row.position}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className={getBadgeStyle(row.status)}>
                                {row.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-gray-500 truncate block" title={row.categories}>
                              {row.categories}
                            </TableCell>
                            <TableCell>
                              {renderHiredQuota(row.quota_count, row.quota)}
                            </TableCell>
                            <TableCell className="text-gray-500 truncate block">
                              {row.created_at ? formatDate(row.created_at) : '-'}
                            </TableCell>
                            <TableCell className="font-medium text-gray-900 text-center">
                              {row._count?.job_applications || 0}
                            </TableCell>
                            <TableCell className="text-right last:pr-6">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 rounded-md">
                                    <MoreHorizontal className="h-4 w-4 text-gray-400" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-[200px]">
                                  <DropdownMenuItem onClick={() => handleView(row)}><Users className="mr-2 h-4 w-4" /> View Job Details</DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleEdit(row.job_vacancy_id)}><Edit className="mr-2 h-4 w-4" /> Edit Job Post</DropdownMenuItem>
                                  
                                  {/* Logic Status Action */}
                                  {(!row.status || row.status === 'DRAFT') && (
                                        <DropdownMenuItem onClick={() => handlePublish(row.job_vacancy_id)} className="text-green-600 focus:text-green-700"><UploadCloud className="mr-2 h-4 w-4" /> Publish Job Post</DropdownMenuItem>
                                  )}
                                  {(row.status === 'PUBLISHED' || row.status === 'OPEN') && (
                                    <DropdownMenuItem onClick={() => handleClose(row.job_vacancy_id)} className="text-orange-600 focus:text-orange-700"><Lock className="mr-2 h-4 w-4" /> Change Status to Closed</DropdownMenuItem>
                                  )}
                                  {(row.status === 'CLOSED') && (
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
    </div>
  );
}
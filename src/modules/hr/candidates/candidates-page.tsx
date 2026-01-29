//src/modules/hr/candidates/candidates-page.tsx :
'use client';

import * as React from 'react';
import {
  Search, MoreHorizontal, SkipForward, XCircle, User, Check, ChevronsUpDown, SlidersHorizontal, ArrowLeft
} from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner'; 

import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils"
import {
  Command, CommandGroup, CommandInput, CommandItem, CommandList,
} from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import {
  Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger, SheetFooter, SheetClose
} from "@/components/ui/sheet"
import { Badge } from '@/components/ui/badge';

import { StatusModal } from './components/status-modal';
import { SkipStageSelectionModal } from './components/skip-selection-modal';
import { CandidateDetailsModal } from './components/candidate-details-modal';

// SERVICE
import { hrApplicantService, AdminApplicant, ApplicantGroup } from '@/services/hr/applicant-service';
import { hrJobService } from '@/services/hr/job-service'; // 🔥 IMPORT JOB SERVICE
import { format } from 'date-fns';


const RAW_API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
const FILE_BASE_URL = RAW_API_URL.replace(/\/api\/v1\/?$/, "").replace(/\/$/, "");

const fixUrl = (path: any) => {
    if (!path || path === "-" || path === "") return null;
    if (typeof path === 'string' && path.startsWith("http")) return path;
    let cleanPath = typeof path === 'string' && path.startsWith("/") ? path.substring(1) : path;
    cleanPath = cleanPath.replace(/^api\/v1\//, "");
    return `${FILE_BASE_URL}/${cleanPath}`;
};

// --- MOCK DATA FOR FILTERS ---
const POSITIONS = ['IT Support', 'Content Creator', 'Finance Staff', 'Senior Developer', 'Backend Engineer', 'Sales Executive', 'Legal Staff'];
const DIVISIONS = ['Technology', 'Marketing', 'Finance', 'Human Resources', 'General Affair', 'Design'];
const LOCATIONS = ['Jakarta', 'Surabaya', 'Bandung', 'Remote', 'Malang', 'Yogyakarta'];
const EDUCATIONS = ['High School', 'Associate Degree', 'Bachelor Degree', 'Master Degree', 'Doctorate'];
const GENDERS = ['Male', 'Female'];

const getStatusColor = (status: string) => {
  if (!status) return 'text-gray-700 bg-gray-50 border-gray-200 hover:bg-gray-100';
  const s = status.toLowerCase();
  if (s.includes('interview')) return 'text-yellow-700 bg-yellow-50 border-yellow-200 hover:bg-yellow-100';
  if (s.includes('test')) return 'text-orange-700 bg-orange-50 border-orange-200 hover:bg-orange-100';
  if (s.includes('review') || s.includes('screening')) return 'text-blue-700 bg-blue-50 border-blue-200 hover:bg-blue-100';
  if (s.includes('hired') || s.includes('offering')) return 'text-green-700 bg-green-50 border-green-200 hover:bg-green-100';
  if (s.includes('rejected')) return 'text-red-700 bg-red-50 border-red-200 hover:bg-red-100';
  return 'text-gray-700 bg-gray-50 border-gray-200 hover:bg-gray-100';
};

export function CandidatesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const viewParam = searchParams?.get('view') || 'new';
  
  // 🔥 AMBIL JOB ID DARI URL
  const filterJobId = searchParams?.get('jobId');

  const [candidates, setCandidates] = React.useState<AdminApplicant[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  // Modal States
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isSkipSelectorOpen, setIsSkipSelectorOpen] = React.useState(false);
  
  const [selectedCandidate, setSelectedCandidate] = React.useState<any | null>(null);
  
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);
  const [modalActionType, setModalActionType] = React.useState<'approve' | 'reject' | 'skip'>('approve');
  const [targetStage, setTargetStage] = React.useState('HR Interview');
  
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // --- BASIC FILTERS ---
  const [searchQuery, setSearchQuery] = React.useState('');
  const [openPosition, setOpenPosition] = React.useState(false);
  const [selectedPosition, setSelectedPosition] = React.useState('all');
  const [positionSearch, setPositionSearch] = React.useState("");
  const [selectedStatus, setSelectedStatus] = React.useState('all');

  // --- ADVANCED FILTERS (SHEET) ---
  const [isMoreFilterOpen, setIsMoreFilterOpen] = React.useState(false);
  const [selectedDivision, setSelectedDivision] = React.useState('all');
  const [selectedLocation, setSelectedLocation] = React.useState('all');
  const [selectedEducation, setSelectedEducation] = React.useState('all');
  const [selectedGender, setSelectedGender] = React.useState('all');

  // 🔥 FETCH DATA (LOGIC FILTER JOB ID DISINI)
  const fetchData = React.useCallback(async () => {
    setIsLoading(true);
    try {
      let rawData = [];

      if (filterJobId) {
        // --- A. JIKA ADA JOB ID -> PANGGIL ENDPOINT SPESIFIK ---
        console.log("🔍 Fetching applicants for Job ID:", filterJobId);
        const jobApplicants = await hrJobService.getJobApplicants(filterJobId);
        
        // Mapping response 'jobApplicants' ke format 'AdminApplicant' agar tabel tidak error
        rawData = jobApplicants.map((item: any) => ({
            applicationId: item.application_id || item.id,
            candidateName: item.candidate?.name || item.candidate_name || "Unknown Candidate",
            positionApplied: item.job?.position || item.position_applied || "Selected Job", // Sesuaikan field BE
            appliedDate: item.applied_at || item.created_at,
            status: item.status,
            // Simpan data asli untuk detail
            ...item 
        }));

      } else {
        // --- B. JIKA TIDAK ADA JOB ID -> PANGGIL SEMUA (DEFAULT) ---
        let apiGroup: ApplicantGroup = 'new';
        if (viewParam === 'all') apiGroup = 'all';
        else if (viewParam === 'hired') apiGroup = 'hired';
        else if (viewParam === 'on progres') apiGroup = 'on-progress';
        
        rawData = await hrApplicantService.getApplicants(apiGroup);
      }
      
      // Hapus duplikat (Safety)
      const uniqueData = Array.from(
          new Map(rawData.map((item: any) => [
              item.applicationId, // Gunakan ID unik
              item
          ])).values()
      ) as AdminApplicant[];

      setCandidates(uniqueData);
    } catch (error) {
      console.error("Failed fetching candidates", error);
      toast.error("Failed to load candidates");
    } finally {
      setIsLoading(false);
    }
  }, [viewParam, filterJobId]); // Trigger ulang jika jobId atau view berubah

  React.useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Reset filter job ID (kembali ke semua)
  const clearJobFilter = () => {
    router.push('/hr/candidates'); // Hapus query param
  };

  const openModal = (candidate: AdminApplicant, type: 'approve' | 'reject') => {
    setSelectedCandidate(candidate);
    setModalActionType(type);
    
    if (type === 'approve') {
       if (candidate.status === 'CV Review') setTargetStage('Technical Test');
       else if (candidate.status === 'Technical Test') setTargetStage('HR Interview');
       else setTargetStage('User Interview'); 
    } else {
       setTargetStage('Rejected');
    }

    setIsModalOpen(true);
  };

  const openProfile = async (candidate: AdminApplicant) => {
    try {
        const loadingId = toast.loading("Mengambil data kandidat...");

        const detailData = await hrApplicantService.getApplicantDetail(candidate.applicationId);
        
        console.log("🔥 DATA LENGKAP BACKEND:", detailData);

        const pInfo = detailData.personalInfo || detailData.personal_info || detailData.candidateProfile || {};
        
        let foundDob = detailData.dob || detailData.birthDate || detailData.birth_date || detailData.dateOfBirth || pInfo.dob || pInfo.birthDate || null;

        let foundDomicile = detailData.domicile || detailData.address || detailData.location || detailData.city || detailData.kabupaten || pInfo.domicile || pInfo.address || null;
        if (typeof foundDomicile === 'object' && foundDomicile !== null) {
            foundDomicile = foundDomicile.city || foundDomicile.kabupaten || foundDomicile.street || JSON.stringify(foundDomicile);
        }
        let rawEdu = detailData.lastEducation || detailData.last_education || detailData.education;
        let finalEduLevel = "-", finalEduInst = "-", finalEduMajor = "-";
        if (rawEdu && typeof rawEdu === 'object') {
            finalEduLevel = rawEdu.level || rawEdu.degree || "-";
            finalEduInst = rawEdu.institution || rawEdu.university || rawEdu.school || "-";
            finalEduMajor = rawEdu.major || rawEdu.department || "-";
        } else {
            finalEduLevel = rawEdu || detailData.level || "-";
            finalEduInst = detailData.institution || detailData.university || "-";
            finalEduMajor = detailData.major || detailData.department || "-";
        }
        const rawCv = detailData.cvUrl || detailData.cvPath || detailData.cv_path || detailData.file_path || detailData.resume || pInfo.cv_url;
        const rawCl = detailData.coverLetterUrl || detailData.coverLetterPath || detailData.cover_letter_path || pInfo.cover_letter_url;

        const discSts = detailData.discStatus || detailData.disc_status || detailData.testStatus?.disc || "PENDING";
        const istSts  = detailData.istStatus  || detailData.ist_status  || detailData.testStatus?.ist  || "PENDING";

        const completeData = {
            ...candidate, 
            ...detailData, 
            discStatus: discSts,
            istStatus: istSts,
            dob: foundDob,
            domicile: foundDomicile,
            pob: detailData.pob || detailData.birthPlace || detailData.birth_place || pInfo.pob || null,
            gender: detailData.gender || detailData.sex || pInfo.gender || "-",
            email: detailData.email || detailData.candidateEmail || pInfo.email || "-",
            phone: detailData.phone || detailData.candidatePhone || pInfo.phone || "-",
            cvUrl: fixUrl(rawCv), 
            coverLetterUrl: fixUrl(rawCl),
            lastEducation: finalEduLevel,
            institution: finalEduInst,
            major: finalEduMajor,
        };

        toast.dismiss(loadingId);
        setSelectedCandidate(completeData);
        setIsProfileOpen(true);

    } catch (error) {
        console.error("Gagal ambil detail:", error);
        toast.dismiss();
        toast.error("Gagal load data detail.");
        setSelectedCandidate(candidate); 
        setIsProfileOpen(true);
    }
  }

  const startSkipFlow = (candidate: AdminApplicant) => {
    setSelectedCandidate(candidate);
    setIsSkipSelectorOpen(true);
  };

  const handleStageSelected = (stage: string) => {
    setTargetStage(stage);
    setModalActionType('skip');
    setIsModalOpen(true);
  };

  const handleConfirmAction = async (notes?: string) => {
    if (!selectedCandidate) return;

    setIsSubmitting(true);
    try {
        let action: 'APPROVE' | 'REJECT' | 'SKIP' = 'APPROVE'; 
        let targetStageToSend: string | undefined = undefined;

        if (modalActionType === 'reject') {
            action = 'REJECT';
        } else if (modalActionType === 'skip') {
            action = 'SKIP';
            targetStageToSend = targetStage; 
        } else {
            action = 'APPROVE';
        }

        await hrApplicantService.updateStatus(
            selectedCandidate.applicationId, 
            action, 
            notes, 
            targetStageToSend
        );
        
        toast.success(`Success! Candidate updated with action: ${action}`);
        
        setIsModalOpen(false);
        setIsSkipSelectorOpen(false);
        fetchData(); 

    } catch (error) {
        console.error("Update failed", error);
        toast.error("Failed to update status");
    } finally {
        setIsSubmitting(false);
    }
  };

  const resetMoreFilters = () => {
    setSelectedDivision('all');
    setSelectedLocation('all');
    setSelectedEducation('all');
    setSelectedGender('all');
    setIsMoreFilterOpen(false);
  };

  const viewConfig = React.useMemo(() => {
    // Jika sedang filter Job ID, judulnya beda
    if (filterJobId) return { title: 'Filtered Applicants', description: 'Showing candidates for specific job vacancy.' };

    switch (viewParam) {
      case 'all': return { title: 'All Applicants', description: 'Master list showing every applicant regardless of status.' };
      case 'new': return { title: 'New Applications', description: 'Inbox showing newly submitted applicants.' };
      case 'on progres': return { title: 'On Progress', description: 'Candidates currently being processed.' };
      case 'hired': return { title: 'Hired', description: 'Finalists who are in offering or hired.' };
      default: return { title: 'New Applications', description: 'Inbox showing newly submitted applicants.' };
    }
  }, [viewParam, filterJobId]);

  // Logic Filter Frontend (tetap jalan untuk search manual di hasil API)
  const filteredCandidates = React.useMemo(() => {
    return candidates.filter(c => {
      // 1. Basic Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const nameMatch = c.candidateName?.toLowerCase().includes(q);
        const posMatch = c.positionApplied?.toLowerCase().includes(q);
        if (!nameMatch && !posMatch) return false;
      }
      
      // 2. Position Filter
      if (selectedPosition !== 'all' && c.positionApplied !== selectedPosition) return false;
      
      // 3. Status Filter
      if (selectedStatus !== 'all' && c.status !== selectedStatus) return false;

      // 4. Advanced Filters
      const cand = c as any; 
      
      if (selectedDivision !== 'all') {
         const div = cand.division || cand.category;
         if (div && div !== selectedDivision) return false;
      }

      if (selectedLocation !== 'all') {
         const loc = cand.location || cand.domicile;
         if (loc && typeof loc === 'string' && !loc.includes(selectedLocation)) return false;
      }

      if (selectedEducation !== 'all') {
         const edu = cand.lastEducation || cand.educationLevel;
         if (edu && edu !== selectedEducation) return false;
      }

      if (selectedGender !== 'all') {
         const gen = cand.gender;
         if (gen && gen !== selectedGender) return false;
      }

      return true;
    });
  }, [candidates, searchQuery, selectedPosition, selectedStatus, selectedDivision, selectedLocation, selectedEducation, selectedGender]);

  return (
    <div className="flex flex-col h-full bg-slate-50/50">
      {selectedCandidate && (
        <>
            <StatusModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                candidateName={selectedCandidate.candidateName || selectedCandidate.name}
                actionType={modalActionType}
                targetStage={targetStage}
                onConfirm={handleConfirmAction}
                isLoading={isSubmitting}      
            />
            
            <SkipStageSelectionModal
                isOpen={isSkipSelectorOpen}
                onClose={() => setIsSkipSelectorOpen(false)}
                candidateName={selectedCandidate.candidateName || selectedCandidate.name}
                onStageSelect={handleStageSelected}
            />
            
            <CandidateDetailsModal
                isOpen={isProfileOpen}
                onClose={() => setIsProfileOpen(false)}
                candidate={selectedCandidate}
                onApprove={() => { setIsProfileOpen(false); openModal(selectedCandidate, 'approve'); }}
                onReject={() => { setIsProfileOpen(false); openModal(selectedCandidate, 'reject'); }}
                onSkip={() => { setIsProfileOpen(false); startSkipFlow(selectedCandidate); }}
            />
        </>
      )}
      
      {/* HEADER */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20 px-5 py-4 md:px-8 shrink-0">
        <div className="flex w-full justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            {/* Tampilkan tombol Back jika sedang filter Job ID */}
            {filterJobId && (
                <Button variant="ghost" size="icon" onClick={clearJobFilter}>
                    <ArrowLeft className="h-5 w-5 text-gray-500" />
                </Button>
            )}
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">{viewConfig.title}</h1>
                <p className="text-gray-500 text-sm mt-1">{viewConfig.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
        {/* BASIC FILTERS BAR */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 shrink-0">
          <div className="relative w-full">
            <Input placeholder="Search candidates..." className="pl-9 h-10 w-full bg-white" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          </div>
          
          <Popover open={openPosition} onOpenChange={setOpenPosition}>
            <PopoverTrigger asChild>
              <Button variant="outline" role="combobox" className="w-full h-10 justify-between bg-white px-3 font-normal">
                <span className="truncate">{selectedPosition === 'all' ? "Position: All" : `Position: ${selectedPosition}`}</span>
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0">
              <Command>
                <CommandInput placeholder="Search position..." value={positionSearch} onValueChange={setPositionSearch} />
                <CommandList>
                    <CommandGroup>
                        <CommandItem value="all" onSelect={() => { setSelectedPosition("all"); setOpenPosition(false); }}> <Check className={cn("mr-2 h-4 w-4", selectedPosition === "all" ? "opacity-100" : "opacity-0")} /> All</CommandItem>
                        {POSITIONS.map((pos) => (
                            <CommandItem key={pos} value={pos} onSelect={() => { setSelectedPosition(pos); setOpenPosition(false); }}> <Check className={cn("mr-2 h-4 w-4", selectedPosition === pos ? "opacity-100" : "opacity-0")} /> {pos}</CommandItem>
                        ))}
                    </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full h-10 justify-between bg-white px-3 font-normal">
                <span>{selectedStatus === 'all' ? "Status: All" : `Status: ${selectedStatus}`}</span>
                <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[200px]">
              {['all', 'CV Review', 'Technical Test', 'HR Interview', 'Offering', 'Hired', 'Rejected'].map((status) => (
                <DropdownMenuItem key={status} onClick={() => setSelectedStatus(status)}>
                  <Check className={cn("mr-2 h-4 w-4", selectedStatus === status ? "opacity-100" : "opacity-0")} /> {status === 'all' ? 'All' : status}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* ADVANCED FILTERS TRIGGER (LONG BOXES) */}
          <Sheet open={isMoreFilterOpen} onOpenChange={setIsMoreFilterOpen}>
            <SheetTrigger asChild>
                <Button variant="outline" className="w-full h-10 bg-white font-normal text-slate-700 hover:bg-slate-50"><SlidersHorizontal className="mr-2 h-4 w-4" /> More Filter</Button>
            </SheetTrigger>
            
            <SheetContent side="right" className="w-[400px] sm:w-[450px] p-0 flex flex-col h-full bg-white">
                <div className="p-6 border-b border-gray-100">
                    <SheetHeader>
                        <SheetTitle className="text-xl font-semibold text-slate-900">Advanced Filters</SheetTitle>
                        <SheetDescription className="text-slate-500">Apply detailed search criteria to find the perfect candidates</SheetDescription>
                    </SheetHeader>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Division */}
                    <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">Division</Label>
                        <Select value={selectedDivision} onValueChange={setSelectedDivision}>
                            <SelectTrigger className="h-11 w-full bg-white border-gray-200 focus:ring-slate-900 shadow-sm">
                                <SelectValue placeholder="Select Division" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Division: All</SelectItem>
                                {DIVISIONS.map(d=><SelectItem key={d} value={d}>{d}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Location */}
                    <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">Location</Label>
                        <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                            <SelectTrigger className="h-11 w-full bg-white border-gray-200 focus:ring-slate-900 shadow-sm">
                                <SelectValue placeholder="Select Location" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Location: All</SelectItem>
                                {LOCATIONS.map(l=><SelectItem key={l} value={l}>{l}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Education Level */}
                    <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">Education Level</Label>
                        <Select value={selectedEducation} onValueChange={setSelectedEducation}>
                            <SelectTrigger className="h-11 w-full bg-white border-gray-200 focus:ring-slate-900 shadow-sm">
                                <SelectValue placeholder="Select Education" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Education: All</SelectItem>
                                {EDUCATIONS.map(e=><SelectItem key={e} value={e}>{e}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Gender */}
                    <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">Gender</Label>
                        <Select value={selectedGender} onValueChange={setSelectedGender}>
                            <SelectTrigger className="h-11 w-full bg-white border-gray-200 focus:ring-slate-900 shadow-sm">
                                <SelectValue placeholder="Select Gender" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Gender: All</SelectItem>
                                {GENDERS.map(g=><SelectItem key={g} value={g}>{g}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="p-6 border-t border-gray-100 flex gap-3 bg-white">
                    <SheetClose asChild>
                        <Button variant="outline" className="flex-1 h-11 border-gray-200 text-slate-700 hover:bg-slate-50" onClick={resetMoreFilters}>
                            Cancel
                        </Button>
                    </SheetClose>
                    <SheetClose asChild>
                        <Button type="submit" className="flex-1 h-11 bg-slate-900 hover:bg-slate-800 text-white">
                            Apply Filters
                        </Button>
                    </SheetClose>
                </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex-1 min-h-0 w-full">
          <Card className="shadow-sm border border-gray-200 bg-white rounded-lg overflow-hidden p-0">
            <div className="flex-1 overflow-auto">
              <Table>
                <TableHeader className="bg-gray-50">
                  <TableRow>
                    <TableHead className="w-[30%] pl-6">Candidate Name</TableHead>
                    <TableHead className="w-[25%]">Position Applied</TableHead>
                    <TableHead className="w-[15%]">Applied Date</TableHead>
                    <TableHead className="w-[20%]">Status</TableHead>
                    <TableHead className="w-[10%] text-right pr-6">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    <TableRow><TableCell colSpan={5} className="h-32 text-center text-gray-500">Loading candidates...</TableCell></TableRow>
                  ) : filteredCandidates.length > 0 ? (
                    filteredCandidates.map((candidate) => (
                      <TableRow key={candidate.applicationId} className="hover:bg-slate-50 cursor-pointer">
                        <TableCell className="font-medium text-gray-900 pl-6">{candidate.candidateName}</TableCell>
                        <TableCell className="text-gray-600">{candidate.positionApplied}</TableCell>
                        <TableCell className="text-gray-500">{candidate.appliedDate ? format(new Date(candidate.appliedDate), 'dd MMM yyyy') : '-'}</TableCell>
                        <TableCell><Badge className={cn("rounded-full font-normal shadow-none", getStatusColor(candidate.status))}>{candidate.status}</Badge></TableCell>
                        <TableCell className="text-right pr-6">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild><Button variant="ghost" size="sm" className="h-8 w-8 p-0"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => openProfile(candidate)}><User className="mr-2 h-4 w-4" /> View Profile</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => openModal(candidate, 'approve')}><Check className="mr-2 h-4 w-4 text-green-600" /> Approve Stage</DropdownMenuItem>
                              <DropdownMenuItem onClick={() => startSkipFlow(candidate)}><SkipForward className="mr-2 h-4 w-4 text-blue-600" /> Skip Stage</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => openModal(candidate, 'reject')} className="text-red-600"><XCircle className="mr-2 h-4 w-4" /> Reject</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow><TableCell colSpan={5} className="h-32 text-center text-gray-500">No candidates found {filterJobId ? "for this job." : ""}</TableCell></TableRow>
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


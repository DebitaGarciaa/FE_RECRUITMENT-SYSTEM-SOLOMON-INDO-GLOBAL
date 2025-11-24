"use client"

import * as React from 'react';
import { Search, MoreHorizontal, SkipForward, XCircle, User, Check, RefreshCw } from 'lucide-react'; 
import { useSearchParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card'; 
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import SidebarAdmin from '@/components/custom/sidebar-admin'; 
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { StatusModal } from './components/status-modal'; 
import { SkipStageSelectionModal } from './components/skip-selection-modal'; 
import CandidateDetailsModal from './components/candidate-details-modal';

// --- MOCK DATA & CONSTANTS ---
const POSITIONS = ['IT Support', 'Content Creator', 'Finance Staff', 'Senior Developer', 'Backend Engineer'];
const DIVISIONS = ['Technology', 'Marketing', 'Finance', 'Human Resources'];
const LOCATIONS = ['Surabaya', 'Jakarta', 'Bandung', 'Remote', 'Yogyakarta', 'Semarang', 'Malang'];

const CANDIDATE_DATA = [
    { id: 1, name: "John Doe", isReapplicant: true, position: "IT Support", division: "Technology", appliedDate: "2 Nov 2025", status: "CV Review", education: "Bachelor", domicile: "Jakarta" },
    { id: 2, name: "Jane Smith", isReapplicant: false, position: "Senior Developer", division: "Technology", appliedDate: "1 Nov 2025", status: "Technical Test", education: "Master", domicile: "Surabaya" },
    { id: 3, name: "Alex Riza", isReapplicant: false, position: "Finance Staff", division: "Finance", appliedDate: "1 Nov 2025", status: "HR Interview", education: "Associate", domicile: "Bandung" },
];

const getStatusColor = (status: string) => {
    if (status.includes('Interview')) return 'text-yellow-700 bg-yellow-50 border-yellow-200';
    if (status.includes('Test')) return 'text-orange-700 bg-orange-50 border-orange-200';
    if (status.includes('Review')) return 'text-blue-700 bg-blue-50 border-blue-200';
    if (status.includes('Hired')) return 'text-green-700 bg-green-50 border-green-200';
    if (status.includes('Rejected')) return 'text-red-700 bg-red-50 border-red-200';
    return 'text-gray-700 bg-gray-50 border-gray-200';
};

export function CandidatesPage() {
    const searchParams = useSearchParams();
    const viewParam = searchParams?.get('view') || 'new'; 

    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [isSkipSelectorOpen, setIsSkipSelectorOpen] = React.useState(false); 
    const [selectedCandidate, setSelectedCandidate] = React.useState(CANDIDATE_DATA[0]);
    const [isProfileOpen, setIsProfileOpen] = React.useState(false);
    const [modalActionType, setModalActionType] = React.useState<'approve' | 'reject' | 'skip'>('approve');
    const [targetStage, setTargetStage] = React.useState('HR Interview'); 

    const [searchQuery, setSearchQuery] = React.useState('');
    const [selectedStatus, setSelectedStatus] = React.useState('all');
    const [selectedPosition, setSelectedPosition] = React.useState('all');
    const [selectedDivision, setSelectedDivision] = React.useState('all');
    const [selectedLocation, setSelectedLocation] = React.useState('all');

    const openModal = (candidate: typeof CANDIDATE_DATA[0], type: 'approve' | 'reject') => {
        setSelectedCandidate(candidate);
        setModalActionType(type);
        setTargetStage('HR Interview'); 
        setIsModalOpen(true);
    };

    const openProfile = (candidate: typeof CANDIDATE_DATA[0]) => {
        setSelectedCandidate(candidate);
        setIsProfileOpen(true);
    }

    const startSkipFlow = (candidate: typeof CANDIDATE_DATA[0]) => {
        setSelectedCandidate(candidate);
        setIsSkipSelectorOpen(true); 
    };
    
    const handleStageSelected = (stage: string) => {
        setTargetStage(stage); 
        setModalActionType('skip'); 
        setIsModalOpen(true); 
    };

    const viewConfig = React.useMemo(() => {
        switch (viewParam) {
            case 'all': return { title: 'All Applicants', description: 'Master list showing every applicant regardless of status.', filter: () => true };
            case 'new': return { title: 'New Applications', description: 'Inbox showing newly submitted applicants.', filter: (c: any) => ['Submitted', 'CV Review'].includes(c.status) };
            case 'on progres': return { title: 'On Progress', description: 'Candidates currently being processed.', filter: (c: any) => !['Submitted', 'CV Review', 'Offering', 'Hired', 'Rejected'].includes(c.status) };
            case 'hired': return { title: 'Hired', description: 'Finalists who are in offering or hired.', filter: (c: any) => ['Offering', 'Hired'].includes(c.status) };
            default: return { title: 'New Applications', description: 'Inbox showing newly submitted applicants.', filter: (c: any) => ['Submitted', 'CV Review'].includes(c.status) };
        }
    }, [viewParam]);

    const filteredCandidates = React.useMemo(() => {
        return CANDIDATE_DATA.filter(c => {
            if (!viewConfig.filter(c)) return false;
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase();
                if (!(`${c.name} ${c.position} ${c.domicile}`.toLowerCase().includes(q))) return false;
            }
            if (selectedPosition !== 'all' && c.position !== selectedPosition) return false;
            if (selectedStatus !== 'all' && c.status !== selectedStatus) return false;
            if (selectedDivision !== 'all' && c.division !== selectedDivision) return false;
            if (selectedLocation !== 'all' && c.domicile.toLowerCase() !== selectedLocation.toLowerCase()) return false;
            return true;
        });
    }, [viewConfig, searchQuery, selectedPosition, selectedStatus, selectedDivision, selectedLocation]);

    // REVISI TRIGGER: Lebar fix 145px, no ring
    const FilterTrigger = ({ label, placeholder }: { label: string, placeholder?: string }) => (
        <SelectTrigger className="w-[145px] h-10 text-sm bg-white border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors rounded-md shadow-sm px-3 shrink-0 focus:ring-0 focus:ring-offset-0">
            <div className="flex items-center gap-1.5 truncate w-full">
                <span className="text-gray-500 font-normal shrink-0">{label}:</span>
                <span className="truncate text-gray-900 font-medium block">
                    <SelectValue placeholder={placeholder || "All"} />
                </span>
            </div>
        </SelectTrigger>
    );

    return (
        <div className="flex h-screen overflow-hidden bg-blue-50">
            <SidebarAdmin />
            
            <main className="flex-1 overflow-y-auto p-8">
                <div className="space-y-6 max-w-7xl mx-auto">
            
                {/* Modals */}
                <StatusModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} candidateName={selectedCandidate.name} actionType={modalActionType} targetStage={targetStage} />
                <SkipStageSelectionModal isOpen={isSkipSelectorOpen} onClose={() => setIsSkipSelectorOpen(false)} candidateName={selectedCandidate.name} onStageSelect={handleStageSelected} />
                <CandidateDetailsModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} candidate={selectedCandidate} onApprove={(c) => { setIsProfileOpen(false); openModal(c as any, 'approve'); }} onReject={(c) => { setIsProfileOpen(false); openModal(c as any, 'reject'); }} onSkip={(c) => { setIsProfileOpen(false); startSkipFlow(c as any); }} />
                
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">{viewConfig.title}</h1>
                    <p className="text-gray-600 mt-1">{viewConfig.description}</p>
                </div>

                {/* --- FILTER TOOLBAR --- */}
                <div className="flex flex-row flex-nowrap items-center gap-3 w-full mb-6 overflow-x-auto pb-2 no-scrollbar">
                    
                    {/* SEARCH INPUT: 
                        - flex-1: Mengisi sisa ruang agar barisan filter SAMA PANJANG dengan tabel.
                        - min-w-[200px]: Mencegah search bar menjadi terlalu kecil di layar sempit.
                    */}
                    <div className="relative flex-1 min-w-[200px]">
                        <Input 
                            placeholder="Search candidates..." 
                            className="pl-9 h-10 w-full bg-white border-gray-200 transition-all rounded-md shadow-sm focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-blue-500" 
                            value={searchQuery} 
                            onChange={(e) => setSearchQuery(e.target.value)} 
                        />
                        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    </div>
                    
                    {/* Dropdowns (Fixed Width) */}
                    <Select value={selectedPosition} onValueChange={setSelectedPosition}>
                        <FilterTrigger label="Position" />
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <DropdownMenuSeparator />
                            {POSITIONS.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                        </SelectContent>
                    </Select>

                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                        <FilterTrigger label="Status" />
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <DropdownMenuSeparator />
                            <SelectItem value="CV Review">CV Review</SelectItem>
                            <SelectItem value="Technical Test">Technical Test</SelectItem>
                            <SelectItem value="HR Interview">HR Interview</SelectItem>
                            <SelectItem value="Offering">Offering</SelectItem>
                            <SelectItem value="Hired">Hired</SelectItem>
                            <SelectItem value="Rejected">Rejected</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select value={selectedDivision} onValueChange={setSelectedDivision}>
                        <FilterTrigger label="Division" />
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <DropdownMenuSeparator />
                            {DIVISIONS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                        </SelectContent>
                    </Select>

                    <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                        <FilterTrigger label="Location" />
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <DropdownMenuSeparator />
                            {LOCATIONS.map(l => <SelectItem key={l} value={l.toLowerCase()}>{l}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>

                {/* Candidate List Card */}
                <Card className="shadow-lg border border-gray-100 bg-white overflow-hidden rounded-xl">
                    
                    <CardContent className="p-0">
                        {/* HEADER TABEL: 
                            - py-2: Padding vertikal kecil agar rapat ke atas (judul tidak terlalu turun).
                            - h-auto: Menghilangkan tinggi fix agar fleksibel.
                        */}
                        <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr_0.5fr] gap-4 border-b border-gray-100 px-6 py-2 text-sm font-semibold text-gray-900 items-center bg-white"> 
                            <div>Candidate Name</div>
                            <div>Position Applied</div>
                            <div>Applied Date</div>
                            <div>Status</div>
                            <div className="text-center">Action</div>
                        </div>

                        {filteredCandidates.length > 0 ? (
                            filteredCandidates.map((candidate) => (
                                // ISI TABEL: h-10 agar konsisten
                                <div key={candidate.id} className="grid grid-cols-[2fr_1.5fr_1fr_1fr_0.5fr] gap-4 px-6 h-10 text-sm text-gray-800 hover:bg-gray-50 transition-colors items-center border-b border-gray-50 last:border-0">
                                    
                                    <div className="flex items-center gap-3">
                                        <span className="font-bold text-gray-900">{candidate.name}</span>
                                        
                                        {/* Badge Re-applicant */}
                                        {candidate.isReapplicant && (
                                            <span className="inline-flex items-center gap-1 px-2 h-5 rounded text-[10px] font-medium bg-gray-50 text-gray-500 border border-gray-200 leading-none">
                                                <RefreshCw className="h-3 w-3" /> Re-applicant
                                            </span>
                                        )}
                                    </div>

                                    <div className="font-medium text-gray-600">{candidate.position}</div>
                                    <div className="text-gray-500">{candidate.appliedDate}</div>
                                    <div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(candidate.status)}`}>
                                            {candidate.status}
                                        </span>
                                    </div>

                                    <div className="flex justify-center items-center">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0 text-gray-400 hover:text-gray-700">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="w-48">
                                                <DropdownMenuItem onClick={() => openProfile(candidate)}><User className="mr-2 h-4 w-4" /> View Profile</DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem onClick={() => openModal(candidate, 'approve')}><Check className="mr-2 h-4 w-4 text-green-600" /> Approve Stage</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => startSkipFlow(candidate)}><SkipForward className="mr-2 h-4 w-4 text-blue-600" /> Skip Stage</DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem onClick={() => openModal(candidate, 'reject')} className="text-red-600 focus:text-red-600 focus:bg-red-50"><XCircle className="mr-2 h-4 w-4" /> Reject</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-12 text-center">
                                <div className="mx-auto h-12 w-12 text-gray-300 mb-3">
                                    <Search className="h-full w-full" />
                                </div>
                                <h3 className="text-lg font-medium text-gray-900">No candidates found</h3>
                                <p className="text-gray-500 mt-1">Try adjusting your filters or search terms.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
                </div>
            </main>
        </div>
    );
}
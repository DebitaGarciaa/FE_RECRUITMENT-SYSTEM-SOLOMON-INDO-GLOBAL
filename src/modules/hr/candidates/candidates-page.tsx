// src/modules/hr/candidates/candidates-page.tsx

"use client"

import * as React from 'react';
// FIX: Tambah ikon yang hilang (Download, User, History)
import { Search, MoreHorizontal, SkipForward, XCircle, User, Check } from 'lucide-react'; 
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import SidebarAdmin from '@/components/custom/sidebar-admin';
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
    DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { StatusModal } from './components/status-modal'; 
import { SkipStageSelectionModal } from './components/skip-selection-modal'; // <-- IMPORT MODAL BARU
import CandidateDetailsModal from './components/candidate-details-modal';


// Data statis & fungsi (Tidak Berubah)
const EDUCATION_LEVELS = ['High School', 'Associate', 'Bachelor', 'Master', 'Doctorate'];
const DOMICILE_OPTIONS = ['Surabaya', 'Jakarta', 'Bandung', 'Other'];

const CANDIDATE_DATA = [
    { id: 1, name: "John Doe", position: "IT Support", appliedDate: "2 Nov 2025", status: "CV Review", education: "Bachelor", domicile: "Jakarta" },
    { id: 2, name: "Jane Smith", position: "Content Creator", appliedDate: "2 Nov 2025", status: "Technical Test", education: "Master", domicile: "Surabaya" },
    { id: 3, name: "Alex Riza", position: "Finance Staff", appliedDate: "1 Nov 2025", status: "HR Interview", education: "Associate", domicile: "Bandung" },
];

const getStatusColor = (status: string) => {
    if (status.includes('Interview')) return 'text-yellow-600';
    if (status.includes('Test')) return 'text-orange-600';
    if (status.includes('Review')) return 'text-blue-600';
    return 'text-gray-600';
};


export function CandidatesPage() {
    
    // Read view from query string to determine which subpage to show
    const searchParams = useSearchParams();
    const viewParam = searchParams?.get('view') || 'new'; // default to 'new' (New Applications inbox)

    // MODAL STATE & HANDLERS
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [isSkipSelectorOpen, setIsSkipSelectorOpen] = React.useState(false); // STATE BARU
    const [selectedCandidate, setSelectedCandidate] = React.useState(CANDIDATE_DATA[0]);
    const [isProfileOpen, setIsProfileOpen] = React.useState(false);
    const [modalActionType, setModalActionType] = React.useState<'approve' | 'reject' | 'skip'>('approve');
    const [targetStage, setTargetStage] = React.useState('HR Interview'); // STATE BARU UNTUK TAHAP TARGET
    const candidateToReview = CANDIDATE_DATA[0]; 

    // 1. HANDLER UTAMA UNTUK APPROVE/REJECT
    const openModal = (candidate: typeof CANDIDATE_DATA[0], type: 'approve' | 'reject') => {
        setSelectedCandidate(candidate);
        setModalActionType(type);
        setTargetStage('HR Interview'); // Set target stage default
        setIsModalOpen(true);
    };

    const openProfile = (candidate: typeof CANDIDATE_DATA[0]) => {
        setSelectedCandidate(candidate);
        setIsProfileOpen(true);
    }

    // 2. HANDLER UNTUK MEMULAI ALUR SKIP (LANGKAH 1)
    const startSkipFlow = (candidate: typeof CANDIDATE_DATA[0]) => {
        setSelectedCandidate(candidate);
        setIsSkipSelectorOpen(true); // Buka modal pemilih tahap
    };
    
    // 3. HANDLER FINAL UNTUK MENGAMBIL TAHAP TERPILIH (LANGKAH 2)
    const handleStageSelected = (stage: string) => {
        setTargetStage(stage); // Simpan tahap yang dipilih
        setModalActionType('skip'); // Tipe aksinya adalah 'skip'
        setIsModalOpen(true); // Buka modal konfirmasi akhir
    };

    // Status filter used only on All Applicants view
    const [selectedStatus, setSelectedStatus] = React.useState<string>('all');
    const [searchQuery, setSearchQuery] = React.useState<string>('');

    // Map view param to title/description and filter rules
    const viewConfig = React.useMemo(() => {
        switch (viewParam) {
            case 'all':
                return {
                    title: 'All Applicants',
                    description: 'Master list showing every applicant regardless of status.',
                    showStatusFilter: true,
                    filter: (c: typeof CANDIDATE_DATA[0]) => true,
                };
            case 'new':
                return {
                    title: 'New Applications',
                    description: 'Inbox showing newly submitted applicants for initial screening.',
                    showStatusFilter: false,
                    filter: (c: typeof CANDIDATE_DATA[0]) => ['Submitted', 'CV Review'].includes(c.status),
                };
            case 'in-review':
                return {
                    title: 'In Review',
                    description: 'Candidates currently being processed (tests/interviews).',
                    showStatusFilter: false,
                    filter: (c: typeof CANDIDATE_DATA[0]) => ['Technical Test', 'Interview', 'HR Interview', 'DISC Test', 'IST Test'].includes(c.status),
                };
            case 'shortlisted':
                return {
                    title: 'Shortlisted',
                    description: 'Finalists who are in offering or already hired.',
                    showStatusFilter: false,
                    filter: (c: typeof CANDIDATE_DATA[0]) => ['Offering', 'Hired'].includes(c.status),
                };
            default:
                return {
                    title: 'New Applications',
                    description: 'Inbox showing newly submitted applicants for initial screening.',
                    showStatusFilter: false,
                    filter: (c: typeof CANDIDATE_DATA[0]) => ['Submitted', 'CV Review'].includes(c.status),
                };
        }
    }, [viewParam]);

    // Derived list based on view, status filter (if any) and search
    const filteredCandidates = React.useMemo(() => {
        return CANDIDATE_DATA.filter(c => {
            // view-level filter
            if (!viewConfig.filter(c)) return false;
            // status filter only applies on 'all'
            if (viewConfig.showStatusFilter && selectedStatus !== 'all') {
                if (c.status.toLowerCase() !== selectedStatus.toLowerCase()) return false;
            }
            // search
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase();
                if (!(`${c.name} ${c.position} ${c.domicile} ${c.education}`.toLowerCase().includes(q))) return false;
            }
            return true;
        });
    }, [viewConfig, selectedStatus, searchQuery]);


    return (
        <div className="min-h-screen bg-gray-50 flex">
            <SidebarAdmin />
            <main className="flex-1 p-8">
                <div className="space-y-6">
            
            {/* STATUS MODAL (Konfirmasi Akhir) */}
            <StatusModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                candidateName={selectedCandidate.name}
                actionType={modalActionType} 
                targetStage={targetStage} 
            />

            {/* SKIP SELECTION MODAL (Pemilih Tahap) */}
            <SkipStageSelectionModal
                isOpen={isSkipSelectorOpen}
                onClose={() => setIsSkipSelectorOpen(false)}
                candidateName={selectedCandidate.name}
                onStageSelect={handleStageSelected} 
            />

            <CandidateDetailsModal
                isOpen={isProfileOpen}
                onClose={() => setIsProfileOpen(false)}
                candidate={selectedCandidate}
                onApprove={(c) => {
                    setIsProfileOpen(false);
                    openModal(c as any, 'approve');
                }}
                onReject={(c) => {
                    setIsProfileOpen(false);
                    openModal(c as any, 'reject');
                }}
                onSkip={(c) => {
                    setIsProfileOpen(false);
                    startSkipFlow(c as any);
                }}
            />
            
            <h1 className="text-3xl font-bold">{viewConfig.title}</h1>
            <p className="text-gray-600">{viewConfig.description}</p>

            {/* CONTROL PANEL: Filter & Search Bar */}
            <div className="flex justify-between items-center space-x-4 p-4 bg-white rounded-lg shadow-sm border">
                
                {/* LEFT: Search & Dropdown Filters */}
                <div className="flex items-center space-x-4">
                    
                    {/* Search Input */}
                    <div className="relative w-72">
                        <Input placeholder="Search by Keyword, Name, or Last Job..." className="pl-8" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                    </div>

                    {/* Filter 1: Domicile */}
                    <Select>
                        <SelectTrigger className="w-[150px] text-sm"><SelectValue placeholder="Domicile" /></SelectTrigger>
                        <SelectContent>
                            {DOMICILE_OPTIONS.map(dom => (<SelectItem key={dom} value={dom.toLowerCase()}>{dom}</SelectItem>))}
                        </SelectContent>
                    </Select>

                    {/* Filter 2: Education */}
                    <Select>
                        <SelectTrigger className="w-[180px] text-sm"><SelectValue placeholder="Latest Education" /></SelectTrigger>
                        <SelectContent>
                            {EDUCATION_LEVELS.map(edu => (<SelectItem key={edu} value={edu.toLowerCase()}>{edu}</SelectItem>))}
                        </SelectContent>
                    </Select>

                    {/* Status filter only on All Applicants (view=all) */}
                    {viewConfig.showStatusFilter && (
                        <Select>
                            <SelectTrigger className="w-[120px] text-sm">
                                <SelectValue>{selectedStatus === 'all' ? 'Status: All' : selectedStatus}</SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all" onClick={() => setSelectedStatus('all')}>All</SelectItem>
                                <SelectItem value="CV Review" onClick={() => setSelectedStatus('CV Review')}>CV Review</SelectItem>
                                <SelectItem value="Technical Test" onClick={() => setSelectedStatus('Technical Test')}>Technical Test</SelectItem>
                                <SelectItem value="HR Interview" onClick={() => setSelectedStatus('HR Interview')}>HR Interview</SelectItem>
                                <SelectItem value="Offering" onClick={() => setSelectedStatus('Offering')}>Offering</SelectItem>
                                <SelectItem value="Hired" onClick={() => setSelectedStatus('Hired')}>Hired</SelectItem>
                                <SelectItem value="Rejected" onClick={() => setSelectedStatus('Rejected')}>Rejected</SelectItem>
                            </SelectContent>
                        </Select>
                    )}
                </div>
                
            </div>


            {/* TABLE DATA CANDIDATES (Structured Placeholder) */}
            <Card className="shadow-lg">
                <CardHeader className="grid grid-cols-[1.5fr_1fr_1fr_1fr_0.2fr] gap-4 font-semibold text-gray-700 border-b pb-3 px-6"> 
                    {/* Header Kolom */}
                    <div>Name & Domicile</div>
                    <div>Position</div>
                    <div>Applied Date</div>
                    <div>Status</div>
                    <div className="text-center">Actions</div>
                </CardHeader>
                <CardContent className="divide-y p-0">
                    {filteredCandidates.map((candidate, index) => (
                        <div key={candidate.id} className={`grid grid-cols-[1.5fr_1fr_1fr_1fr_0.2fr] gap-4 py-3 px-6 text-gray-800 ${index % 2 === 1 ? 'bg-gray-50' : 'bg-white'} items-center`}>
                            
                            {/* ... Data Cells ... */}
                            <div>
                                <p className="font-semibold">{candidate.name}</p>
                                <p className="text-xs text-gray-500">{candidate.domicile} - {candidate.education}</p>
                            </div>
                            
                            {/* 2. Position */}
                            <div>{candidate.position}</div>
                            
                            {/* 3. Applied Date */}
                            <div>{candidate.appliedDate}</div>

                            {/* 4. Status */}
                            <div><span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(candidate.status)} bg-opacity-10`}>{candidate.status}</span></div>

                            {/* 5. Actions (View, Approve, Dropdown) */}
                            <div className="flex justify-center items-center space-x-2">
                                
                                {/* Actions rendered only inside dropdown (three dots) to match design */}
                                {/* Aksi 3: Dropdown Menu (Secondary Actions) */}
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        
                                        <DropdownMenuItem onClick={() => openProfile(candidate)}>
                                            <User className="mr-2 h-4 w-4" />
                                            View Profile
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => openModal(candidate, 'approve')}>
                                            <Check className="mr-2 h-4 w-4 text-green-600" />
                                            Approve
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => openModal(candidate, 'reject')} className="text-red-600">
                                            <XCircle className="mr-2 h-4 w-4" />
                                            Reject
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={() => startSkipFlow(candidate)}>
                                            <SkipForward className="mr-2 h-4 w-4" />
                                            Skip Stage
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
                </div>
            </main>
        </div>
    );
}
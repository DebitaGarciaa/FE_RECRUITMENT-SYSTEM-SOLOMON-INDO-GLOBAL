'use client';

import * as React from 'react';
import { 
  Search, 
  MoreHorizontal, 
  User, 
  Check, 
  ChevronsUpDown,
  ChevronLeft,
  ChevronRight,
  Loader2
} from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuTrigger, 
  DropdownMenuContent, 
  DropdownMenuItem 
} from '@/components/ui/dropdown-menu';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { cn } from "@/lib/utils"
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import { TalentPoolDetailModal } from './components/talent-pool-detail-modal'; 
import { talentPoolService, TalentPoolCandidate } from '@/services/hr/talent-pool-service';
import { toast } from 'sonner';

const getBadgeStyle = (status?: string) => {
  const baseStyle = "px-3 py-1 rounded-full text-xs font-medium border shadow-none capitalize";
  const s = status?.toLowerCase() || '';
  
  if (s.includes('hired') || s.includes('accepted')) return `${baseStyle} bg-green-50 text-green-700 border-green-200`;
  if (s.includes('reject')) return `${baseStyle} bg-red-50 text-red-700 border-red-200`;
  if (s.includes('interview')) return `${baseStyle} bg-blue-50 text-blue-700 border-blue-200`;
  if (s.includes('test')) return `${baseStyle} bg-indigo-50 text-indigo-700 border-indigo-200`;
  if (s.includes('review') || s.includes('screening')) return `${baseStyle} bg-yellow-50 text-yellow-700 border-yellow-200`;
  return `${baseStyle} bg-gray-100 text-gray-700 border-gray-200`;
};

const resolveLocation = (data: any): string => {
    if (!data) return '';
    if (data === '-') return '';
    if (data === 'N/A') return '';
    if (typeof data === 'string') {
        return data; 
    }
    if (typeof data === 'object') {
        return data.city || data.kabupaten || data.kota || data.domicile || data.address || data.name || '';
    }
    return '';
};

export default function TalentPoolPage() {
  const [query, setQuery] = React.useState('');
  
  const [openPosition, setOpenPosition] = React.useState(false);
  const [positionFilter, setPositionFilter] = React.useState('All'); 
  const [positionSearch, setPositionSearch] = React.useState("");

  const [statusFilter, setStatusFilter] = React.useState('All');

  const [openDivision, setOpenDivision] = React.useState(false);
  const [divisionFilter, setDivisionFilter] = React.useState('All'); 
  const [divisionSearch, setDivisionSearch] = React.useState("");

  const [openLocation, setOpenLocation] = React.useState(false);
  const [locationFilter, setLocationFilter] = React.useState('All'); 
  const [locationSearch, setLocationSearch] = React.useState("");
  
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 8; 

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  
  const [candidates, setCandidates] = React.useState<TalentPoolCandidate[]>([]);
  const [selectedCandidate, setSelectedCandidate] = React.useState<TalentPoolCandidate | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  // --- GANTI BAGIAN useEffect DI talent-pool-page.tsx DENGAN INI ---

  React.useEffect(() => {
    const fetchData = async () => {
        setIsLoading(true);
        try {
            const data = await talentPoolService.getTalentPool();
            
            console.log("🔥 DATA LIST DARI BE:", data);

            const mappedData = data.map((item: any, index: number) => {
                
                // 1. CARI ID ASLI (PENYEBAB UTAMA MASALAHMU ADA DI SINI!)
                // Backend kamu pakai 'applicationId' (CamelCase).
                // Kode lama kamu pakai 'application_id' (SnakeCase).
                // KITA PAKAI SEMUANYA BIAR AMAN!
                const realId = item.applicationId || item.id || item.application_id || item._id || item.uuid;

                // Debugging: Kalau ID tidak ketemu, lapor di console
                if (!realId) {
                    console.error(`❌ Baris ke-${index} GAWAT: Tidak ada ID! Cek data:`, item);
                }

                // 2. Mapping Nama & Posisi
                const foundName = item.candidate?.name || item.name || item.candidate_name || 'Unknown';
                const foundPosition = item.job_vacancy?.position || item.lastPosition || item.position || '-';
                
                // 3. Mapping Lokasi
                const locCandidate = resolveLocation(item.candidate?.domicile);
                const locProfile = resolveLocation(item.candidate?.profile?.domicile);
                const locRoot = resolveLocation(item.location);
                const finalLocation = locCandidate || locProfile || locRoot || '-';

                // 4. Mapping Status
                const foundDivision = item.job_vacancy?.category || item.division || '-';

                return {
                    ...item,
                    // 🔥 PENTING: Pakai realId. 
                    // SAYA SUDAH HAPUS `temp-${index}`. JANGAN DITAMBAH LAGI.
                    id: realId, 
                    
                    name: foundName,
                    lastPosition: foundPosition,
                    lastStatus: item.lastStatus || item.status || 'Applied',
                    appliedDate: item.appliedDate || item.applied_at || item.created_at,
                    location: finalLocation,
                    division: foundDivision,
                };
            });

            // 5. FILTER DATA VALID
            // Hapus data yang ID-nya masih kosong/null biar gak bikin error Modal
            const validData = mappedData.filter((c: any) => c.id);
            
            console.log(`✅ Data Valid Siap Tampil: ${validData.length} item.`);
            setCandidates(validData);

        } catch (error) {
            console.error("Error fetching talent pool", error);
            toast.error("Failed to load talent pool data.");
        } finally {
            setIsLoading(false);
        }
    };

    fetchData();
  }, []);
  const uniquePositions = React.useMemo(() => Array.from(new Set(candidates.map(c => c.lastPosition))).sort(), [candidates]);
  const uniqueDivisions = React.useMemo(() => Array.from(new Set(candidates.map(c => c.division || '-'))).sort(), [candidates]);
  const uniqueLocations = React.useMemo(() => Array.from(new Set(candidates.map(c => c.location || '-'))).sort(), [candidates]);

  const openCandidateDetails = (candidate: TalentPoolCandidate) => {
    setSelectedCandidate(candidate);
    setIsModalOpen(true);
  };

  const closeCandidateDetails = () => {
    setIsModalOpen(false);
    setSelectedCandidate(null);
  };

  const filteredCandidates = React.useMemo(() => {
    return candidates.filter((candidate) => {
        const searchLower = query.toLowerCase();
        
        const cName = candidate.name ? candidate.name.toLowerCase() : '';
        const cPos = candidate.lastPosition ? candidate.lastPosition.toLowerCase() : '';
        const cDiv = candidate.division ? candidate.division.toLowerCase() : '';
        const cLoc = candidate.location ? candidate.location.toLowerCase() : '';

        const matchQuery = cName.includes(searchLower) || cPos.includes(searchLower) || cDiv.includes(searchLower);

        const matchPosition = positionFilter === 'All' ? true : candidate.lastPosition === positionFilter;
        const matchStatus = statusFilter === 'All' ? true : candidate.lastStatus === statusFilter;
        const matchDivision = divisionFilter === 'All' ? true : (candidate.division || '-') === divisionFilter;
        const matchLocation = locationFilter === 'All' ? true : (candidate.location || '-') === locationFilter;

        return matchQuery && matchPosition && matchStatus && matchDivision && matchLocation;
    });
  }, [candidates, query, positionFilter, statusFilter, divisionFilter, locationFilter]);

  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = filteredCandidates.slice(startIndex, endIndex);

  React.useEffect(() => { setCurrentPage(1) }, [query, positionFilter, statusFilter, divisionFilter, locationFilter]);

  return (
    <div className="flex flex-col h-full bg-slate-50/50">
      
      {}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20 px-6 py-5 md:px-8 shrink-0">
        <div className="flex w-full justify-between items-center gap-4">
           <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">Talent Pool Database</h1>
              <p className="text-gray-500 text-sm mt-1">Manage and review historical candidate applications.</p>
           </div>
        </div>
      </div>

      {}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
        
        {}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 shrink-0">
          
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input 
              className="pl-9 h-10 border-gray-200 focus-visible:ring-blue-500 bg-white shadow-sm w-full" 
              placeholder="Search..." 
              value={query} 
              onChange={(e) => setQuery(e.target.value)} 
            />
          </div>

          <Popover open={openPosition} onOpenChange={setOpenPosition}>
            <PopoverTrigger asChild>
              <Button variant="outline" role="combobox" className="w-full justify-between bg-white border-gray-200 shadow-sm font-normal px-3 h-10">
                <span className="truncate">{positionFilter === 'All' ? "Position: All" : positionFilter}</span>
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0" align="start">
              <Command shouldFilter={false}>
                <CommandInput placeholder="Type position..." value={positionSearch} onValueChange={setPositionSearch} className="h-9"/>
                <CommandList>
                  <CommandGroup>
                      <CommandItem value="All" onSelect={() => { setPositionFilter("All"); setOpenPosition(false); }}>
                          <Check className={cn("mr-2 h-4 w-4", positionFilter === "All" ? "opacity-100" : "opacity-0")} /> All
                      </CommandItem>
                      {uniquePositions.map((pos) => (
                          <CommandItem key={pos} value={pos} onSelect={() => { setPositionFilter(pos); setOpenPosition(false); }}>
                            <Check className={cn("mr-2 h-4 w-4", positionFilter === pos ? "opacity-100" : "opacity-0")} /> {pos}
                          </CommandItem>
                      ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full justify-between bg-white border-gray-200 shadow-sm font-normal px-3 h-10">
                <span className="truncate">{statusFilter === 'All' ? "Status: All" : statusFilter}</span>
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[200px]" align="start">
              {['All', 'Applied', 'CV Screening', 'Interview', 'Test', 'Hired', 'Rejected'].map((status) => (
                <DropdownMenuItem key={status} onClick={() => setStatusFilter(status)} className="cursor-pointer">
                  <Check className={cn("mr-2 h-4 w-4", statusFilter === status ? "opacity-100" : "opacity-0")} /> {status}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Popover open={openDivision} onOpenChange={setOpenDivision}>
            <PopoverTrigger asChild>
              <Button variant="outline" role="combobox" className="w-full justify-between bg-white border-gray-200 shadow-sm font-normal px-3 h-10">
                <span className="truncate">{divisionFilter === 'All' ? "Division: All" : divisionFilter}</span>
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0" align="start">
              <Command shouldFilter={false}>
                <CommandInput placeholder="Type division..." value={divisionSearch} onValueChange={setDivisionSearch} className="h-9"/>
                <CommandList>
                  <CommandGroup>
                      <CommandItem value="All" onSelect={() => { setDivisionFilter("All"); setOpenDivision(false); }}>
                          <Check className={cn("mr-2 h-4 w-4", divisionFilter === "All" ? "opacity-100" : "opacity-0")} /> All
                      </CommandItem>
                      {uniqueDivisions.map((div) => (
                          <CommandItem key={div} value={div} onSelect={() => { setDivisionFilter(div); setOpenDivision(false); }}>
                            <Check className={cn("mr-2 h-4 w-4", divisionFilter === div ? "opacity-100" : "opacity-0")} /> {div}
                          </CommandItem>
                      ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

          <Popover open={openLocation} onOpenChange={setOpenLocation}>
            <PopoverTrigger asChild>
              <Button variant="outline" role="combobox" className="w-full justify-between bg-white border-gray-200 shadow-sm font-normal px-3 h-10">
                <span className="truncate">{locationFilter === 'All' ? "Location: All" : locationFilter}</span>
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0" align="start">
              <Command shouldFilter={false}>
                <CommandInput placeholder="Type location..." value={locationSearch} onValueChange={setLocationSearch} className="h-9"/>
                <CommandList>
                  <CommandGroup>
                      <CommandItem value="All" onSelect={() => { setLocationFilter("All"); setOpenLocation(false); }}>
                          <Check className={cn("mr-2 h-4 w-4", locationFilter === "All" ? "opacity-100" : "opacity-0")} /> All
                      </CommandItem>
                      {uniqueLocations.map((loc) => (
                          <CommandItem key={loc} value={loc} onSelect={() => { setLocationFilter(loc); setOpenLocation(false); }}>
                            <Check className={cn("mr-2 h-4 w-4", locationFilter === loc ? "opacity-100" : "opacity-0")} /> {loc}
                          </CommandItem>
                      ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

        </div>

        {}
        <div className="flex-1 min-h-0 w-full">
            <Card className="shadow-sm border border-gray-200 bg-white flex flex-col h-full rounded-lg overflow-hidden p-0">

                <div className="flex-1 overflow-y-auto overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
                    
                    <Table className="w-full text-left border-collapse">
                        <TableHeader className="sticky top-0 z-10 bg-gray-50/50 backdrop-blur shadow-sm border-b border-gray-100">
                            <TableRow className="hover:bg-transparent border-none">
                                <TableHead className="py-4 pl-6 pr-4 font-semibold text-xs text-gray-500 uppercase tracking-wider w-[20%]">Name</TableHead>
                                <TableHead className="py-4 px-4 font-semibold text-xs text-gray-500 uppercase tracking-wider w-[20%]">Last Position</TableHead>
                                <TableHead className="py-4 px-4 font-semibold text-xs text-gray-500 uppercase tracking-wider text-center w-[15%]">Status</TableHead>
                                <TableHead className="py-4 px-4 font-semibold text-xs text-gray-500 uppercase tracking-wider w-[20%]">Division</TableHead>
                                <TableHead className="py-4 px-4 font-semibold text-xs text-gray-500 uppercase tracking-wider w-[15%]">Location</TableHead>
                                <TableHead className="py-4 pl-4 pr-6 text-right font-semibold text-xs text-gray-500 uppercase tracking-wider w-[10%]">Action</TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-48 text-center text-gray-500">
                                        <div className="flex justify-center items-center gap-2">
                                            <Loader2 className="h-5 w-5 animate-spin" /> Loading data...
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ) : currentData.length > 0 ? currentData.map((c, index) => (
                            <TableRow key={c.id ? c.id : `fallback-${index}`} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                                
                                <TableCell className="py-3 pl-6 pr-4 whitespace-nowrap">
                                    <span className="font-medium text-gray-900 text-sm">{c.name}</span>
                                </TableCell>

                                <TableCell className="py-3 px-4 whitespace-nowrap">
                                    <span className="text-gray-600 text-sm">{c.lastPosition}</span>
                                </TableCell>

                                <TableCell className="py-3 px-4 text-center whitespace-nowrap">
                                    <Badge className={getBadgeStyle(c.lastStatus)}>{c.lastStatus}</Badge>
                                </TableCell>

                                <TableCell className="py-3 px-4 whitespace-nowrap">
                                    <span className="text-gray-600 text-sm">{c.division || '-'}</span>
                                </TableCell>
                                
                                <TableCell className="py-3 px-4 whitespace-nowrap">
                                    <span className="text-gray-600 text-sm">{c.location}</span>
                                </TableCell>

                                <TableCell className="py-3 pl-4 pr-6 text-right whitespace-nowrap">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gray-600">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-[160px]">
                                            <DropdownMenuItem onClick={() => openCandidateDetails(c)} className="cursor-pointer">
                                                <User className="mr-2 h-4 w-4" /> View Profile
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>

                            </TableRow>
                            )) : (
                            <TableRow>
                                <TableCell colSpan={6} className="h-48 text-center">
                                <div className="flex flex-col items-center justify-center text-gray-500">
                                    <Search className="h-10 w-10 text-gray-300 mb-3" />
                                    <p className="text-lg font-medium text-gray-900">No candidates found</p>
                                    <p className="text-sm mt-1 text-gray-400">Try adjusting your filters.</p>
                                </div>
                                </TableCell>
                            </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>

                {}
                <div className="flex items-center justify-between border-t px-6 py-4 bg-gray-50/50 shrink-0">
                    <div className="text-xs text-gray-500 font-medium">
                         Showing {filteredCandidates.length === 0 ? 0 : startIndex + 1} to {Math.min(endIndex, filteredCandidates.length)} of {filteredCandidates.length} results
                    </div>
                    <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1} className="h-8 px-3 bg-white border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-50">
                        <ChevronLeft className="mr-1 h-4 w-4" /> Previous
                    </Button>

                    <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages || totalPages === 0} className="h-8 px-3 bg-white border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-50">
                        Next <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                    </div>
                </div>

            </Card>
        </div>

      </div>

      <TalentPoolDetailModal
        isOpen={isModalOpen}
        onClose={closeCandidateDetails}
        candidate={selectedCandidate}
      />
    </div>
  );
}
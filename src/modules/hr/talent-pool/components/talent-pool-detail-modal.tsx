'use client';

import * as React from 'react';
import { 
    Download, Loader2, Save, User, GraduationCap, X, 
    Eye, FileText, Briefcase, Phone, Mail, MapPin, 
    Calendar, BarChart3, ExternalLink 
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { talentPoolService, TalentPoolCandidate } from '@/services/hr/talent-pool-service';

const parseDiscScore = (data: any) => {
    console.log("--- DEBUG START ---");
    console.log("Raw Data dari Modal:", data);

    // 1. Ambil sumber data (BE lu kirim di disc_answers)
    let source = data.disc_answers || data.testResults?.discResults || data.pSelections;
    
    // 2. Jika BE kirim string, kita paksa jadi Object
    if (typeof source === 'string') {
        try { source = JSON.parse(source); } catch (e) { console.error("Gagal Parse JSON"); return null; }
    }

    console.log("Source Data (setelah parse):", source);

    if (!source) {
        console.warn("Source Kosong!");
        return null;
    }

    // 3. Masuk ke dalam array "answers" sesuai struktur JSON lu
    // JSON lu: { "answers": [ {most: "D"...}, ... ] }
    const arrayJawaban = source.answers || (Array.isArray(source) ? source : []);
    
    console.log("Array Jawaban yang ditemukan:", arrayJawaban);

    if (arrayJawaban.length > 0) {
        const stats = { D: 0, I: 0, S: 0, C: 0 };
        
        arrayJawaban.forEach((item: any, idx: number) => {
            // Kita cek property 'most' atau 'MOST'
            const val = item.most || item.MOST;
            if (val) {
                const key = val.toUpperCase() as keyof typeof stats;
                if (stats[key] !== undefined) stats[key]++;
            }
        });
        
        console.log("Hasil Hitung Akhir:", stats);
        return stats;
    }
    
    console.warn("Array Jawaban Kosong!");
    return null; 
};

export function TalentPoolDetailModal({ isOpen, onClose, candidate }: { isOpen: boolean; onClose: () => void; candidate: any }) {
    const router = useRouter();
    const [fullData, setFullData] = React.useState<TalentPoolCandidate | null>(null);
    const [isLoading, setIsLoading] = React.useState(false);
    const [discStats, setDiscStats] = React.useState<any>(null);
    const [noteInput, setNoteInput] = React.useState('');
    const [isSavingNote, setIsSavingNote] = React.useState(false);

    React.useEffect(() => {
        if (!isOpen || !candidate?.id) return;
        const fetchDetail = async () => {
        setIsLoading(true);
        try {
            // Mengambil detail kandidat berdasarkan ID (applicationId)
            const data = await talentPoolService.getCandidateDetail(candidate.id);
            
            if (data) {
                // 🔥 DEBUG: Cek di console apakah data DISC ada di dalam object ini
                console.log("🔥 DATA DARI BACKEND:", data);

                const score = parseDiscScore(data);
                setDiscStats(score); // Jika score tidak null, UI akan menampilkan angka
                setFullData(data);
                setNoteInput(data.notes || data.hr_notes || '');
            }
        } catch (error) {
            console.error("Gagal ambil detail:", error);
        } finally {
            setIsLoading(false);
        }
    };

    fetchDetail();
}, [isOpen, candidate]);

    const handleDownload = (path?: string) => {
        if (!path) return toast.error("File tidak tersedia");
        const url = path.startsWith('http') ? path : `${process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1','')}/${path}`;
        window.open(url, '_blank');
    };

    if (!isOpen || !candidate) return null;

    // --- MAPPING DATA DISPLAY ---
    if (!isOpen || !candidate) return null;

    // --- MAPPING DATA DISPLAY (FIXED VERSION) ---
    const display: {
        email: string;
        phone: string;
        location: string;
        education: string;
        major: string;
        institution: string;
        istUrl: string | undefined;
        isIstDone: boolean; // Definisi ini yang menghilangkan error TS di image_6add90
    } = {
        email: fullData?.email || (fullData as any)?.personalInfo?.email || '-',
        phone: fullData?.phone || (fullData as any)?.phone_number || (fullData as any)?.personalInfo?.phone || '-',
        location: fullData?.location || fullData?.city || (fullData as any)?.personalInfo?.domicile || '-',
        
        // 🔥 Fix Education: Menangani Object dan String agar tidak crash
        education: typeof fullData?.education === 'object' 
            ? (fullData.education.level || fullData.education.degree) 
            : (fullData?.education || (fullData as any)?.education_level || (fullData as any)?.lastEducation || '-'),
            
        major: fullData?.major || (fullData as any)?.education?.major || '-',
        institution: fullData?.institution || (fullData as any)?.education?.institution || '-',
        
        // Mapping File IST
        istUrl: fullData?.testResults?.istFilePath || (fullData as any)?.ist_file_path || (fullData as any)?.documents?.find((d: any) => d.type === 'IST')?.document_path,
        
        // 🔥 Penentuan status READY/EMPTY untuk UI
        isIstDone: !!(fullData?.testResults?.istFilePath || (fullData as any)?.ist_file_path)
    };

    return (
        // ... sisa kodingan return kamu
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md" onClick={onClose}>
            <div className="relative w-[1100px] h-[90vh] bg-white rounded-2xl shadow-2xl flex overflow-hidden border border-slate-200" onClick={e => e.stopPropagation()}>
                
                {/* --- SIDEBAR PROFIL --- */}
                <aside className="w-[350px] bg-slate-50 border-r border-slate-200 flex flex-col p-8 overflow-y-auto">
                    <div className="mb-10 text-center flex flex-col items-center">
                        <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-xl uppercase">
                            {(fullData?.name || candidate.name).charAt(0)}
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 leading-tight">{fullData?.name || candidate.name}</h2>
                        <p className="text-sm text-slate-500 font-medium mt-1 uppercase tracking-wider">{fullData?.lastPosition || candidate.lastPosition}</p>
                        <div className="mt-4 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[10px] font-black uppercase tracking-widest">{candidate.lastStatus}</div>
                    </div>

                    <div className="space-y-6 flex-1 text-sm">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Mail className="w-3 h-3"/> Email Address</label>
                            <div className="text-slate-800 font-bold truncate">{display.email}</div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Phone className="w-3 h-3"/> Phone Number</label>
                            <div className="text-slate-800 font-bold">{display.phone}</div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><MapPin className="w-3 h-3"/> Location</label>
                            <div className="text-slate-800 font-bold">{display.location}</div>
                        </div>
                        
                        <div className="pt-6 border-t border-slate-200">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block flex items-center gap-2"><GraduationCap className="w-3 h-3"/> Education</label>
                            <div className="p-4 bg-white rounded-xl border border-slate-200">
                                <div className="text-sm font-black text-slate-800 leading-tight">{display.education}</div>
                                <div className="text-[11px] text-slate-500 font-bold mt-1 uppercase">{display.major}</div>
                                <div className="text-[11px] text-slate-400 mt-0.5">{display.institution}</div>
                            </div>
                        </div>
                    </div>

                    <button onClick={() => handleDownload(fullData?.cvUrl || fullData?.cv_file_path)} className="mt-8 w-full py-3 bg-white border-2 border-slate-200 rounded-xl text-xs font-black text-slate-700 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-sm">
                        <FileText className="w-4 h-4"/> DOWNLOAD CV
                    </button>
                </aside>

                {/* --- MAIN CONTENT (ASESSMENT & NOTES) --- */}
                <main className="flex-1 flex flex-col bg-white">
                    <div className="flex justify-end p-6 border-b">
                        <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full border transition-colors shadow-sm"><X className="w-5 h-5 text-slate-400"/></button>
                    </div>

                    <div className="flex-1 overflow-y-auto px-12 pb-12">
                        {isLoading ? (
                            <div className="h-full flex items-center justify-center flex-col gap-4 text-slate-400">
                                <Loader2 className="w-12 h-12 animate-spin text-blue-600"/><span className="text-xs font-black tracking-widest uppercase">Syncing Profiles...</span>
                            </div>
                        ) : (
                            <div className="space-y-10 mt-8">
                                <div>
                                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                                        <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div> Assessment Summary
                                    </h3>
                                    
                                    <div className="grid grid-cols-2 gap-6">
                                        {/* DISC CARD */}
                                        <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col shadow-sm">
                                            <div className="flex justify-between items-center mb-6">
                                                <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">DISC Score</span>
                                                {discStats ? <span className="text-[9px] font-black bg-green-100 text-green-700 px-2 py-1 rounded-md uppercase">DONE</span> : <span className="text-[9px] font-black bg-slate-200 text-slate-500 px-2 py-1 rounded-md uppercase">EMPTY</span>}
                                            </div>
                                            {discStats ? (
                                                <div className="space-y-6">
                                                    <div className="flex justify-between gap-2">
                                                        {['D','I','S','C'].map(k => (
                                                            <div key={k} className="flex-1 text-center bg-white border border-slate-100 rounded-xl p-3 shadow-sm">
                                                                <div className="text-[10px] text-slate-400 font-black mb-1">{k}</div>
                                                                <div className={`text-xl font-black ${k==='D'?'text-red-500':k==='I'?'text-amber-500':k==='S'?'text-green-500':'text-blue-500'}`}>{discStats[k]}</div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <button onClick={() => router.push(`/hr/candidates/test/disc-test?applicationId=${candidate.id}&candidateName=${candidate.name}&mode=view`)} className="w-full py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black text-blue-600 hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
                                                        <Eye className="w-3 h-3"/> VIEW DETAIL RESULT
                                                    </button>
                                                </div>
                                            ) : <p className="text-[11px] text-slate-400 italic text-center py-6">No record found.</p>}
                                        </div>

                                        {/* IST CARD */}
                                        <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col shadow-sm">
                                            <div className="flex justify-between items-center mb-6">
                                                <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">IST Intelligence</span>
                                                {display.isIstDone ? <span className="text-[9px] font-black bg-green-100 text-green-700 px-2 py-1 rounded-md uppercase">READY</span> : <span className="text-[9px] font-black bg-slate-200 text-slate-500 px-2 py-1 rounded-md uppercase">EMPTY</span>}
                                            </div>
                                            {display.isIstDone ? (
                                                <div className="flex-1 flex flex-col justify-between">
                                                    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-100 mb-6 truncate">
                                                        <div className="p-2 bg-red-50 text-red-500 rounded-lg flex-shrink-0"><FileText className="w-6 h-6"/></div>
                                                        <div className="text-[11px] font-black text-slate-800 uppercase tracking-tight truncate">Report_IST.pdf</div>
                                                    </div>
                                                    <button onClick={() => handleDownload(display.istUrl)} className="w-full py-3 bg-slate-900 text-white text-[10px] font-black rounded-xl hover:bg-black transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-200">
                                                        <Download className="w-4 h-4"/> DOWNLOAD IST REPORT
                                                    </button>
                                                </div>
                                            ) : <p className="text-[11px] text-slate-400 italic text-center py-6">No report uploaded.</p>}
                                        </div>
                                    </div>
                                </div>

                                {/* HR Notes */}
                                <div className="pt-10 border-t border-slate-100">
                                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                                        <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div> HR Evaluation Review
                                    </h3>
                                    <div className="relative">
                                        <textarea className="w-full h-40 p-6 border border-slate-200 rounded-2xl bg-slate-50 text-sm font-medium focus:bg-white outline-none resize-none transition-all shadow-inner" placeholder="Type review here..." value={noteInput} onChange={e => setNoteInput(e.target.value)}/>
                                        <button onClick={() => talentPoolService.saveNotes(candidate.id, noteInput).then(() => toast.success("Saved!"))} className="absolute bottom-4 right-4 px-6 py-2 bg-blue-600 text-white text-[10px] font-black rounded-xl shadow-xl hover:bg-blue-700 transition-all flex items-center gap-2">
                                            <Save className="w-4 h-4"/> SAVE NOTES
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default TalentPoolDetailModal;
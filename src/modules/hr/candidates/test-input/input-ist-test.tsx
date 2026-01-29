//src/modules/hr/candidates/test-input/input-ist-test.tsx :
"use client"

import * as React from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { hrApplicantService } from '@/services/hr/applicant-service'
import { CheckCircle, ArrowLeft, FileText, Download, Lock, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

// Helper untuk memastikan URL file valid
const getFileUrl = (path: string | null) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'http://localhost:3001';
    return `${baseUrl}/${path.replace(/^\//, '')}`;
};

export default function InputIstTest() {
    const router = useRouter()
    const searchParams = useSearchParams()

    const candidateName = searchParams?.get('candidateName') || 'Unknown'
    const applicationId = searchParams?.get('applicationId') || ''
    const mode = searchParams?.get('mode') || 'input'
    const isReadOnly = mode === 'view'

    const [file, setFile] = React.useState<File | null>(null)
    const [existingFileUrl, setExistingFileUrl] = React.useState<string | null>(null)
    const [notes, setNotes] = React.useState('')
    const [isSaving, setIsSaving] = React.useState(false)
    const [error, setError] = React.useState('')
    const [isLoading, setIsLoading] = React.useState(true)
    const [isCompleted, setIsCompleted] = React.useState(false)

    const inputRef = React.useRef<HTMLInputElement | null>(null)

    React.useEffect(() => {
        const loadData = async () => {
            if (!applicationId) { 
                setIsLoading(false); 
                return; 
            }
            try {
                const detail = await hrApplicantService.getApplicantDetail(applicationId);
                
                // 1. Ambil Notes (QuickNotes diprioritaskan)
                if (detail.testResults?.quickNotes) {
                    setNotes(detail.testResults.quickNotes);
                } else if (detail.hr_notes) {
                    setNotes(detail.hr_notes);
                }

                // 2. Ambil File URL dengan Logika Prioritas
                let rawUrl = detail.testResults?.istFilePath || detail.ist_file_path;
                
                // Cek di dalam array documents jika field utama kosong
                if (!rawUrl && detail.documents && Array.isArray(detail.documents)) {
                    const istDoc = detail.documents.find((d: any) => 
                        d.document_type === 'IST' || d.type === 'IST'
                    );
                    if (istDoc) rawUrl = istDoc.document_path || istDoc.fileUrl;
                }

                if (rawUrl) {
                    setExistingFileUrl(getFileUrl(rawUrl));
                }

                // 3. Tentukan apakah status sudah selesai (View Mode)
                // Jika isReadOnly true dari URL, atau jika file sudah ada di DB
                if (isReadOnly || rawUrl) {
                    setIsCompleted(true);
                }

            } catch (err) {
                console.error("Error loading IST data:", err);
                setError("Gagal memuat data hasil tes.");
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, [applicationId, isReadOnly]);

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files && e.target.files[0]
        if (f) { 
            setFile(f); 
            setError(''); 
        }
    }

    const handleSave = async () => {
        if (!applicationId || !file) {
            toast.error("Pilih file terlebih dahulu");
            return;
        }
        setIsSaving(true);
        setError('');
        try {
            await hrApplicantService.saveIstResult(applicationId, file, notes);
            toast.success("Hasil tes IST berhasil disimpan");
            setIsCompleted(true); 
            // Opsional: router.back() setelah delay jika ingin otomatis kembali
        } catch (e: any) {
            console.error(e)
            setError(e.message || "Gagal mengunggah dokumen.");
            toast.error("Gagal mengunggah dokumen");
        } finally {
            setIsSaving(false);
        }
    }

    // Tampilan Sukses / Sudah Terisi (Hanya jika user baru saja input)
    if (isCompleted && !isReadOnly && !file) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[70vh] p-6 text-center">
                <div className="bg-green-100 p-6 rounded-full mb-6">
                    <CheckCircle className="w-16 h-16 text-green-600" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">IST Test Records Found</h1>
                <p className="text-gray-600 max-w-md mb-8">
                    Data tes IST untuk <strong>{candidateName}</strong> sudah tersedia. 
                    Anda dapat melihat atau mengubahnya melalui mode View.
                </p>
                <div className="flex gap-4">
                    <button onClick={() => router.back()} className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
                        <ArrowLeft className="w-4 h-4" /> Kembali
                    </button>
                    {existingFileUrl && (
                        <a href={existingFileUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
                            <Download className="w-4 h-4" /> Lihat Dokumen
                        </a>
                    )}
                </div>
            </div>
        )
    }

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-gray-500">
                <Loader2 className="w-10 h-10 animate-spin mb-4" />
                <p>Memuat data kandidat...</p>
            </div>
        );
    }

    return (
        <div className="p-6 md:p-8 w-full max-w-5xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                    {isReadOnly ? "View IST Result" : "Input IST Test Result"}
                    {isReadOnly && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm border rounded font-normal flex items-center gap-1">
                            <Lock className="w-3 h-3" /> Read Only
                        </span>
                    )}
                </h1>
                <p className="text-gray-600 mt-1">Kandidat: <span className="font-bold text-slate-900">{candidateName}</span></p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <div className={`rounded-lg p-6 border mb-8 ${isReadOnly ? 'bg-gray-50 border-gray-200' : 'bg-blue-50 border-blue-100'}`}>
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-full ${isReadOnly ? 'bg-gray-200' : 'bg-blue-100'}`}>
                            <FileText className={`w-6 h-6 ${isReadOnly ? 'text-gray-600' : 'text-blue-600'}`} />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">
                                {isReadOnly ? "Dokumen Terunggah" : "Unggah Dokumen Tes"}
                            </h2>
                            <p className="text-sm text-gray-500">
                                {isReadOnly ? "Hasil tes yang telah diunggah sebelumnya." : "Format yang didukung: PDF, Excel, atau Gambar (Maks 5MB)."}
                            </p>
                        </div>
                    </div>

                    <div className="mt-6">
                        {isReadOnly || existingFileUrl ? (
                            <div className="flex flex-col gap-3">
                                {existingFileUrl ? (
                                    <div className="flex items-center gap-4">
                                        <a href={existingFileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors shadow-sm">
                                            <Download className="w-4 h-4" /> Lihat / Unduh File IST
                                        </a>
                                        {!isReadOnly && (
                                            <button onClick={() => setExistingFileUrl(null)} className="text-xs text-red-600 hover:underline">Ganti File</button>
                                        )}
                                    </div>
                                ) : (
                                    <span className="text-sm text-red-500 italic">File belum tersedia.</span>
                                )}
                            </div>
                        ) : (
                            <label className="block w-full cursor-pointer group">
                                <div className="flex items-center gap-3 w-full">
                                    <input ref={inputRef} type="file" onChange={onFileChange} className="hidden" accept=".pdf,.xls,.xlsx,.jpg,.png,.jpeg" />
                                    <button type="button" onClick={() => inputRef.current?.click()} className="px-4 py-2 bg-white border border-gray-200 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">Pilih File</button>
                                    <span className="text-sm text-gray-500 truncate">{file ? file.name : 'Belum ada file dipilih'}</span>
                                </div>
                            </label>
                        )}
                    </div>
                </div>

                <div className="flex flex-col w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-2">HR Evaluation Notes (Hasil IST)</label>
                    <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        disabled={isReadOnly}
                        placeholder={isReadOnly ? "Tidak ada catatan." : "Tuliskan hasil ringkasan atau poin penting dari tes IST di sini..."}
                        className={`w-full h-[180px] p-4 rounded-lg border border-gray-200 text-gray-700 outline-none transition-all ${isReadOnly ? 'bg-gray-100 cursor-not-allowed' : 'bg-gray-50 focus:border-blue-400 focus:bg-white'}`}
                    />
                </div>

                {error && <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm border border-red-200 rounded-lg">{error}</div>}

                <div className="flex justify-end gap-4 mt-8 border-t pt-6">
                    <button onClick={() => router.back()} className="px-6 py-2.5 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium">
                        Kembali
                    </button>

                    {!isReadOnly && (
                        <button
                            onClick={handleSave}
                            disabled={isSaving || (!file && !existingFileUrl)}
                            className="px-6 py-2.5 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {isSaving ? <><Loader2 className="w-4 h-4 animate-spin" /> Menyimpan...</> : 'Simpan Hasil IST'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}
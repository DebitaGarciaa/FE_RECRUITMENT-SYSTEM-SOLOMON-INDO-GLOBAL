//src/modules/hr/candidates/test-input/input-disc-test.tsx :
"use client"

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { hrApplicantService } from '@/services/hr/applicant-service'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner' 
import { AlertCircle, Lock, CheckCircle, ArrowLeft } from 'lucide-react'

export default function InputDiscTest() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const candidateName = searchParams?.get('candidateName') || 'Unknown Candidate'
  const applicationId = searchParams?.get('applicationId') || ''
  const mode = searchParams?.get('mode') || 'input' 
  const isReadOnly = mode === 'view' 

  const [notes, setNotes] = React.useState('')
  const [error, setError] = React.useState('')
  const [isSaving, setIsSaving] = React.useState(false)
  const [isLoadingData, setIsLoadingData] = React.useState(false)
  const [isCompleted, setIsCompleted] = React.useState(false) // 🔥 State tambahan seperti IST

  const items: string[][] = [
    ['Hidup, suka bicara', 'Gerak cepat, tekun', 'Usaha menjaga keseimbangan', 'Usaha mengikuti aturan'],
    ['Kelola waktu secara efisien', 'Sering terburu-buru, merasa tertekan', 'Masalah sosial itu penting', 'Suka selesaikan apa yang saya mulai'],
    ['Tolak perubahan mendadak', 'Cenderung janji berlebihan', 'Tarik diri di tengah tekanan', 'Tidak takut bertempur'],
    ['Penyemangat yang baik', 'Pendengar yang baik', 'Penganalisa yang baik', 'Delegator yang baik'],
    ['Hasil adalah penting', 'Lakukan dengan benar, Akurasi penting', 'Dibuat menyenangkan', 'Mari kerjakan bersama'],
    ['Akan berjalan terus tanpa kontrol diri', 'Akan membeli sesuai dorongan hati', 'Akan menunggu, tanpa tekanan', 'Akan mengusahakan yang kuinginkan'],
    ['Ramah, mudah bergabung', 'Unik, bosan rutinitas', 'Aktif mengubah sesuatu', 'Ingin hal-hal yang pasti'],
    ['Non-konfrontasi, menyerah', 'Dipenuhi hal detail', 'Perubahan pada menit terakhir', 'Menuntut, kasar'],
    ['Ingin kemajuan', 'Puas dengan segalanya', 'Terbuka memperlihatkan perasaan', 'Rendah hati, sederhana'],
    ['Tenang, pendiam', 'Bahagia, tanpa beban', 'Menyenangkan, baik hati', 'Tak gentar, berani'],
    ['Menggunakan waktu berkualitas dengan teman', 'Merencanakan masa depan, bersiap', 'Bepergian demi petualangan baru', 'Menerima ganjaran atas tujuan yang dicapai'],
    ['Aturan perlu dipertanyakan', 'Aturan membuat adil', 'Aturan membuat bosan', 'Aturan membuat aman'],
    ['Pendidikan, kebudayaan', 'Prestasi, ganjaran', 'Keselamatan, keamanan', 'Sosial, perkumpulan kelompok'],
    ['Memimpin, pendekatan langsung', 'Suka bergaul, antusias', 'Dapat diramal, konsisten', 'Waspada, Hati-hati'],
    ['Tidak mudah dikalahkan', 'Kerjakan sesuai perintah, ikut pimpinan', 'Mudah terangsang, riang', 'Ingin segalanya teratur, rapi'],
    ['Saya akan pimpin mereka', 'Saya akan melaksanakan', 'Saya akan meyakinkan mereka', 'Saya dapatkan fakta'],
    ['Memikirkan orang dahulu', 'Kompetitif, suka tantangan', 'Optimis positif', 'Pemikir logis, sistemik'],
    ['Menyenangkan orang, mudah setuju', 'Tertawa lepas, hidup', 'Berani, tak gentar', 'Tenang, pendiam'],
    ['Ingin otoritas lebih', 'Ingin kesempatan baru', 'Menghindari konflik', 'Ingin petunjuk yang jelas'],
    ['Dapat diandalkan, dapat dipercaya', 'Kreatif, unik', 'Garis dasar, orientasi hasil', 'Jalankan standar yang tinggi, akurat'],
  ]

  const [pSelectionsPage, setPSelectionsPage] = React.useState<number[][]>(() => items.map(() => []))
  const [kSelectionsPage, setKSelectionsPage] = React.useState<number[][]>(() => items.map(() => []))

  React.useEffect(() => {
    if (applicationId) {
        const loadResult = async () => {
            setIsLoadingData(true);
            try {
                const detail = await hrApplicantService.getApplicantDetail(applicationId);
                let sourceData = null;

                if (detail.testResults?.discResults) {
                    sourceData = detail.testResults.discResults;
                } else if (detail.disc_answers) {
                    sourceData = typeof detail.disc_answers === 'string' 
                        ? JSON.parse(detail.disc_answers) 
                        : detail.disc_answers;
                }

                if (sourceData) {
                    if (sourceData.pSelections) setPSelectionsPage(sourceData.pSelections);
                    if (sourceData.kSelections) setKSelectionsPage(sourceData.kSelections);
                    if (sourceData.notes) setNotes(sourceData.notes);
                }

                // 🔥 Cek apakah sudah pernah diinput (Logika sama seperti IST)
                const status = detail.status || detail.application_status?.status_name || 'PENDING';
                if (!isReadOnly && status !== 'PENDING' && status !== 'CV REVIEW') {
                    // Jika data DISC sudah ada (pSelections tidak kosong), tandai isCompleted
                    if (sourceData && sourceData.pSelections?.length > 0) {
                        setIsCompleted(true);
                    }
                }

            } catch (err) {
                console.error("Gagal load data DISC:", err);
            } finally {
                setIsLoadingData(false);
            }
        };
        
        loadResult(); 
    }
  }, [applicationId, isReadOnly]);

  const handlePSelectPage = (row: number, idx: number) => {
    if (isReadOnly) return;
    setPSelectionsPage(prev => {
      const copy = prev.map(arr => [...arr])
      const setForGroup = new Set(copy[row])
      if (setForGroup.has(idx)) setForGroup.delete(idx)
      else setForGroup.add(idx);
      copy[row] = Array.from(setForGroup)
      return copy
    })
    setKSelectionsPage(prev => {
        const copy = prev.map(arr => [...arr])
        if (copy[row].includes(idx)) copy[row] = [] 
        return copy
    })
  }

  const handleKSelectPage = (row: number, idx: number) => {
    if (isReadOnly) return;
    setKSelectionsPage(prev => {
        const copy = prev.map(arr => [...arr])
        const setForGroup = new Set(copy[row])
        if (setForGroup.has(idx)) setForGroup.delete(idx)
        else setForGroup.add(idx);
        copy[row] = Array.from(setForGroup)
        return copy
    })
    setPSelectionsPage(prev => {
        const copy = prev.map(arr => [...arr])
        if (copy[row].includes(idx)) copy[row] = []
        return copy
    })
  }

  const handleSave = async () => {
    if (!applicationId) { alert('Gagal: Application ID tidak ditemukan.'); return; }
    setIsSaving(true); setError('');
    try {
        const payload = { pSelections: pSelectionsPage, kSelections: kSelectionsPage, notes };
        await hrApplicantService.saveDiscResult(applicationId, payload);
        setIsCompleted(true); // 🔥 Ubah ke tampilan sukses setelah save
    } catch (err: any) {
        console.error(err);
        const msg = err.response?.data?.message || err.message || 'Unknown error';
        setError(`Failed to save: ${msg}`);
    } finally {
        setIsSaving(false);
    }
  }

  // 🔥 TAMPILAN SUKSES (SAMA DENGAN IST)
  if (isCompleted && !isReadOnly) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center">
          <div className="bg-green-100 p-6 rounded-full mb-6"><CheckCircle className="w-16 h-16 text-green-600" /></div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">DISC Test Completed</h1>
          <p className="text-gray-600 max-w-md mb-8">Hasil tes DISC untuk <strong>{candidateName}</strong> sudah berhasil disimpan dan diproses.</p>
          <button onClick={() => router.back()} className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-lg hover:opacity-90 transition-all"><ArrowLeft className="w-4 h-4" /> Kembali</button>
      </div>
    )
  }

  if (!applicationId) return <div className="p-10 text-center text-red-600">Error: App ID Missing</div>

  return (
    <div className="p-6 md:p-8 w-full max-w-[1600px] mx-auto">
      <div className="max-w-5xl mx-auto bg-white rounded shadow p-6 border border-gray-100 relative">
        
        <div className="flex justify-between items-start mb-6">
            <div>
                <h1 className="text-2xl font-semibold mb-1">
                    {isReadOnly ? "View DISC Result" : "Input DISC Test Result"}
                </h1>
                <div className="text-sm text-gray-600">Candidate: <strong>{candidateName}</strong></div>
            </div>
            {isReadOnly && (
                <div className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded flex items-center gap-1 border border-yellow-200">
                    <Lock className="w-3 h-3" /> READ ONLY MODE
                </div>
            )}
        </div>

        {isLoadingData ? (
            <div className="p-10 text-center text-gray-500">Loading previous results...</div>
        ) : (
            <>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-blue-600 text-white">
                        <th className="p-3 text-left w-16">No.</th>
                        <th className="p-3 text-left">Statements</th>
                        <th className="p-3 text-center w-24">P (Most)</th>
                        <th className="p-3 text-center w-24">K (Least)</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      {items.map((group, i) => (
                        <React.Fragment key={i}>
                          {group.map((line, idx) => (
                            <tr key={`${i}-${idx}`} className={`border-b align-top ${isReadOnly ? '' : 'hover:bg-slate-50'}`}>
                              {idx === 0 ? <td className="p-3 align-top font-bold text-gray-700 border-r" rowSpan={4}>{i + 1}</td> : null}
                              <td className="p-3 align-top">{line}</td>
                              
                              <td className={`p-3 text-center align-top border-l ${pSelectionsPage[i].includes(idx) ? 'bg-blue-100' : 'bg-blue-50/30'}`}>
                                  <input 
                                    type="checkbox" 
                                    checked={pSelectionsPage[i].includes(idx)} 
                                    onChange={() => handlePSelectPage(i, idx)} 
                                    disabled={isReadOnly} 
                                    className={`w-5 h-5 ${isReadOnly ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'} accent-blue-600`} 
                                  />
                              </td>

                              <td className={`p-3 text-center align-top border-l ${kSelectionsPage[i].includes(idx) ? 'bg-red-100' : 'bg-red-50/30'}`}>
                                  <input 
                                    type="checkbox" 
                                    checked={kSelectionsPage[i].includes(idx)} 
                                    onChange={() => handleKSelectPage(i, idx)} 
                                    disabled={isReadOnly} 
                                    className={`w-5 h-5 ${isReadOnly ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'} accent-blue-600`} 
                                  />
                              </td>
                            </tr>
                          ))}
                          <tr className="bg-gray-100 h-2"><td colSpan={4}></td></tr>
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700">HR Evaluation Notes</label>
                  <textarea 
                    value={notes} 
                    onChange={(e) => setNotes(e.target.value)} 
                    disabled={isReadOnly} 
                    className={`mt-1 w-full p-2 border rounded h-28 ${isReadOnly ? 'bg-gray-50 text-gray-500' : ''}`} 
                    placeholder={isReadOnly ? "No notes recorded." : "Add observations..."} 
                  />
                </div>

                {error && <div className="mt-4 p-3 bg-red-50 text-red-600 font-bold border border-red-200 rounded">{error}</div>}

                <div className="flex justify-end gap-3 mt-6">
                  <button onClick={() => router.back()} className="px-4 py-2 border rounded hover:bg-gray-50">
                    {isReadOnly ? "Back" : "Cancel"}
                  </button>
                  
                  {!isReadOnly && (
                      <button 
                        onClick={handleSave} 
                        disabled={isSaving}
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                      >
                        {isSaving ? 'Saving...' : 'Save DISC Result'}
                      </button>
                  )}
                </div>
            </>
        )}
      </div>
    </div>
  )
}
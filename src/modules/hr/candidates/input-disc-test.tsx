"use client"

import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'

type Props = {
  isOpen?: boolean
  onClose?: () => void
  candidateName?: string
}

export default function InputDiscTest(props?: Props) {
  const isDialogMode = typeof props?.isOpen !== 'undefined'
  const candidateNameFromSearch = isDialogMode
    ? props?.candidateName
    : (typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('candidateName') : null)

  const items: string[][] = [
    ['Gampangan, Mudah Setuju', 'Percaya, Mudah percaya pada orang', 'Petualang, Mengambil resiko', 'Toleran Menghormati'],
    ['Lembut suara, pendiam', 'Optimistik, visioner', 'Pusat perhatian, suka bergaul', 'Pendamai, membawa harmoni'],
    ['Menyemangati orang', 'Berusaha sempurna', 'Bagian dari kelompok', 'Ingin membuat tujuan'],
    ['Menjadi frustasi', 'Menyimpan perasaan saya', 'Menceritakan sisi saya', 'Siap beroposisi'],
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

  const [notes, setNotes] = React.useState('')
  const [error, setError] = React.useState('')
  // Page-mode P/K checklist: allow multiple selections per group
  const [pSelectionsPage, setPSelectionsPage] = React.useState<number[][]>(() => items.map(() => []))
  const [kSelectionsPage, setKSelectionsPage] = React.useState<number[][]>(() => items.map(() => []))

  React.useEffect(() => {
    try {
      const key = `disc_test_${(candidateNameFromSearch || 'unknown').replace(/\s+/g, '_')}`
      const raw = localStorage.getItem(key)
      if (raw) {
          const parsed = JSON.parse(raw)
          // legacy: `selections` single-index per group -> convert to arrays
          if (Array.isArray(parsed.selections)) setPSelectionsPage(parsed.selections.map((n: number) => (typeof n === 'number' ? [n] : [])))
          // pSelections stored as arrays-of-arrays
          if (Array.isArray(parsed.pSelections) && Array.isArray(parsed.pSelections[0])) {
            setPSelectionsPage(parsed.pSelections.map((arr: any) => Array.isArray(arr) ? arr.map((x: any) => Number(x)) : []))
          }
          // kSelections stored as arrays-of-arrays
          if (Array.isArray(parsed.kSelections) && Array.isArray(parsed.kSelections[0])) {
            setKSelectionsPage(parsed.kSelections.map((arr: any) => Array.isArray(arr) ? arr.map((x: any) => Number(x)) : []))
          }
          if (typeof parsed.notes === 'string') setNotes(parsed.notes)
        }
    } catch (e) {
      // ignore
    }
  }, [candidateNameFromSearch])

  const handlePSelectPage = (row: number, idx: number) => {
    setPSelectionsPage(prev => {
      const copy = prev.map(arr => [...arr])
      const setForGroup = new Set(copy[row])
      if (setForGroup.has(idx)) setForGroup.delete(idx)
      else setForGroup.add(idx)
      copy[row] = Array.from(setForGroup).sort((a, b) => a - b)
      return copy
    })
    // ensure same index not present in K for that group
    setKSelectionsPage(prev => {
      const copy = prev.map(arr => [...arr])
      copy[row] = copy[row].filter(x => x !== idx)
      return copy
    })
    setError('')
  }

  const handleKSelectPage = (row: number, idx: number) => {
    setKSelectionsPage(prev => {
      const copy = prev.map(arr => [...arr])
      const setForGroup = new Set(copy[row])
      if (setForGroup.has(idx)) setForGroup.delete(idx)
      else setForGroup.add(idx)
      copy[row] = Array.from(setForGroup).sort((a, b) => a - b)
      return copy
    })
    // ensure same index not present in P for that group
    setPSelectionsPage(prev => {
      const copy = prev.map(arr => [...arr])
      copy[row] = copy[row].filter(x => x !== idx)
      return copy
    })
    setError('')
  }

  const handleSave = () => {
    // validate each group has at least one P and one K and no overlaps
    for (let i = 0; i < items.length; i++) {
      if (!Array.isArray(pSelectionsPage[i]) || pSelectionsPage[i].length === 0 || !Array.isArray(kSelectionsPage[i]) || kSelectionsPage[i].length === 0) {
        setError('Please choose at least one P (Most) and one K (Least) statement for every group.')
        return
      }
      // ensure no intersection
      const setP = new Set(pSelectionsPage[i])
      for (const k of kSelectionsPage[i]) {
        if (setP.has(k)) {
          setError(`In Group ${i + 1}, the same statement cannot be both P and K.`)
          return
        }
      }
    }

    const key = `disc_test_${(candidateNameFromSearch || 'unknown').replace(/\s+/g, '_')}`
    const payload = { pSelections: pSelectionsPage, kSelections: kSelectionsPage, notes, savedAt: Date.now() }
    try {
      localStorage.setItem(key, JSON.stringify(payload))
      setError('Saved successfully')
    } catch (e) {
      setError('Failed to save')
    }
  }

  const handleCancel = () => {
    if (isDialogMode) {
      props?.onClose && props.onClose()
      return
    }
    if (typeof window !== 'undefined') window.history.back()
  }

  // Dialog mode: render inside Dialog component (used by CandidateDetailsModal)
  if (isDialogMode) {
    const isOpen = Boolean(props?.isOpen)
    const onClose = props?.onClose || (() => {})

    const discItems: string[][] = items;

    // State sudah diubah menjadi number[] (single selection per group per column)
    const [pSelections, setPSelections] = React.useState<number[]>(() => discItems.map(() => -1))
    const [kSelections, setKSelections] = React.useState<number[]>(() => discItems.map(() => -1))
    const [saveError, setSaveError] = React.useState<string>('')

    const handlePSelect = (row: number, idx: number) => {
      setPSelections(prev => {
        const newSelections = [...prev]
        newSelections[row] = newSelections[row] === idx ? -1 : idx 
        return newSelections
      })
      if (kSelections[row] === idx) {
        setKSelections(prev => {
          const newSelections = [...prev]
          newSelections[row] = -1 
          return newSelections
        })
      }
      setSaveError('')
    }

    const handleKSelect = (row: number, idx: number) => {
      setKSelections(prev => {
        const newSelections = [...prev]
        newSelections[row] = newSelections[row] === idx ? -1 : idx 
        return newSelections
      })
      if (pSelections[row] === idx) {
        setPSelections(prev => {
          const newSelections = [...prev]
          newSelections[row] = -1 
          return newSelections
        })
      }
      setSaveError('')
    }

    const handleSaveDialog = () => {
      for (let i = 0; i < discItems.length; i++) {
        if (pSelections[i] === -1 || kSelections[i] === -1) {
          setSaveError('Please choose one P (Most) and one K (Least) statement for every group.')
          return
        }
        if (pSelections[i] === kSelections[i]) {
            setSaveError(`In Group ${i + 1}, P (Most) and K (Least) selections cannot be the same.`)
            return
        }
      }

      const key = `disc_result_${(props?.candidateName || 'unknown').replace(/\s+/g, '_')}`
      const payload = { pSelections, kSelections, notes, savedAt: Date.now() }
      try {
        localStorage.setItem(key, JSON.stringify(payload))
      } catch (e) {
        console.error('Failed to save DISC', e)
      }
      onClose()
    }

    React.useEffect(() => {
      if (!isOpen) return
      setSaveError('') 

      const key = `disc_result_${(props?.candidateName || 'unknown').replace(/\s+/g, '_')}`
      try {
        const raw = localStorage.getItem(key)
        if (raw) {
          const parsed = JSON.parse(raw)
          
          if (Array.isArray(parsed.pSelections)) {
            const p = parsed.pSelections.map((selection: number[] | number) => 
              Array.isArray(selection) ? (selection[0] ?? -1) : (selection ?? -1)
            )
            setPSelections(p)
          } else {
            setPSelections(discItems.map(() => -1))
          }

          if (Array.isArray(parsed.kSelections)) {
            const k = parsed.kSelections.map((selection: number[] | number) => 
              Array.isArray(selection) ? (selection[0] ?? -1) : (selection ?? -1)
            )
            setKSelections(k)
          } else {
            setKSelections(discItems.map(() => -1))
          }
          
          if (typeof parsed.notes === 'string') setNotes(parsed.notes)
        } else {
          setPSelections(discItems.map(() => -1))
          setKSelections(discItems.map(() => -1))
          setNotes('')
        }
      } catch (e) {
        console.error('Failed to load DISC', e)
        setPSelections(discItems.map(() => -1))
        setKSelections(discItems.map(() => -1))
      }
    }, [isOpen, props?.candidateName])

    return (
      <Dialog open={isOpen} onOpenChange={(val) => { if (!val) onClose() }}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Input DISC Test Result</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="text-sm text-gray-600">
              <div className="font-medium text-sm">{props?.candidateName}</div>
              <div className="text-xs">Enter DISC assessment observations below. **Choose one P (Most) and one K (Least) per item.**</div>
            </div>

            <div className="bg-gray-50 p-4 rounded border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-blue-600 text-white">
                    <th className="p-3 text-left">No.</th>
                    <th className="p-3 text-left">Self-Description Statements</th>
                    <th className="p-3 text-center">P (Most)</th>
                    <th className="p-3 text-center">K (Least)</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {discItems.map((group, i) => (
                    group.map((line, idx) => (
                      <tr key={`${i}-${idx}`} className={`border-b align-top ${idx === group.length - 1 ? (i === discItems.length - 1 ? '' : 'border-b-2 border-gray-300') : ''}`}>
                        {idx === 0 ? (
                          <td className="p-3 align-top" rowSpan={group.length}>{i + 1}</td>
                        ) : null}
                        <td className="p-3 align-top">{line}</td>
                        
                        {/* Kolom P (Most) - Radio-like Checkbox (Tampilan Kustom) */}
                        <td className="p-3 text-center align-top">
                          <label className="inline-flex items-center">
                            <input
                              type="checkbox"
                              value={idx}
                              checked={pSelections[i] === idx} 
                              onChange={() => handlePSelect(i, idx)}
                              className="hidden"
                            />
                            <span className={`inline-flex items-center justify-center h-6 w-6 rounded-full border ${pSelections[i] === idx ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-400'}`}>
                              {pSelections[i] === idx ? (<span className="w-2 h-2 bg-white rounded-full" />) : null}
                            </span>
                          </label>
                        </td>

                        {/* Kolom K (Least) - Radio-like Checkbox (Tampilan Kustom) */}
                        <td className="p-3 text-center align-top">
                          <label className="inline-flex items-center">
                            <input
                              type="checkbox"
                              value={idx}
                              checked={kSelections[i] === idx} 
                              onChange={() => handleKSelect(i, idx)}
                              className="hidden"
                            />
                            <span className={`inline-flex items-center justify-center h-6 w-6 rounded-full border ${kSelections[i] === idx ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-400'}`}>
                              {kSelections[i] === idx ? (<span className="w-2 h-2 bg-white rounded-full" />) : null}
                            </span>
                          </label>
                        </td>
                      </tr>
                    ))
                  ))}
                </tbody>
              </table>
              {saveError ? (<div className="text-sm text-red-600 mt-3">{saveError}</div>) : null}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">HR Evaluation Notes</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="mt-1 w-full p-2 border rounded h-28" placeholder="Add your observations about this candidate's personality traits, strengths, and areas for development..." />
            </div>
          </div>

          <DialogFooter>
            <div className="flex justify-end gap-2 w-full">
              <Button variant="outline" onClick={onClose}>Cancel</Button>
              <Button onClick={handleSaveDialog}>Save DISC Result</Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }

  // --- Page Mode Separator --- // 
  // Page mode: full page view (No change needed here - already using custom radio-like button)
  return (
    <div className="p-6">
      <div className="max-w-5xl mx-auto bg-white rounded shadow p-6">
        <h1 className="text-2xl font-semibold mb-2">Input DISC Test Result</h1>
        <div className="text-sm text-gray-600 mb-6">Complete every item by selecting the statement that best describes the candidate.</div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-3 text-left">No.</th>
                <th className="p-3 text-left">Statements</th>
                <th className="p-3 text-center">P (Most)</th>
                <th className="p-3 text-center">K (Least)</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {items.map((group, i) => (
                group.map((line, idx) => (
                  <tr key={`${i}-${idx}`} className={`border-b align-top ${idx === group.length - 1 ? '' : ''}`}>
                    {idx === 0 ? (
                      <td className="p-3 align-top" rowSpan={group.length}>{i + 1}</td>
                    ) : null}
                    <td className="p-3 align-top">{line}</td>
                    <td className="p-3 text-center align-top">
                      <label className="inline-flex items-center">
                        <input
                          type="checkbox"
                          value={idx}
                          checked={pSelectionsPage[i].includes(idx)}
                          onChange={() => handlePSelectPage(i, idx)}
                          className="hidden"
                        />
                        <span className={`inline-flex items-center justify-center h-6 w-6 rounded-full border ${pSelectionsPage[i].includes(idx) ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-400'}`}>
                          {pSelectionsPage[i].includes(idx) ? (<span className="w-2 h-2 bg-white rounded-full" />) : null}
                        </span>
                      </label>
                    </td>
                    <td className="p-3 text-center align-top">
                      <label className="inline-flex items-center">
                        <input
                          type="checkbox"
                          value={idx}
                          checked={kSelectionsPage[i].includes(idx)}
                          onChange={() => handleKSelectPage(i, idx)}
                          className="hidden"
                        />
                        <span className={`inline-flex items-center justify-center h-6 w-6 rounded-full border ${kSelectionsPage[i].includes(idx) ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-400'}`}>
                          {kSelectionsPage[i].includes(idx) ? (<span className="w-2 h-2 bg-white rounded-full" />) : null}
                        </span>
                      </label>
                    </td>
                  </tr>
                ))
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700">HR Evaluation Notes</label>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="mt-1 w-full p-2 border rounded h-28" placeholder="Add observations..." />
        </div>

        {error && <div className={`mt-4 text-sm ${error === 'Saved successfully' ? 'text-green-700' : 'text-red-600'}`}>{error}</div>}

        <div className="flex justify-end gap-3 mt-6">
          <button onClick={handleCancel} className="px-4 py-2 border rounded">Cancel</button>
          <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded">Save DISC Result</button>
        </div>
      </div>
    </div>
  )
}
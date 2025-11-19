"use client"

import * as React from 'react'
import { useRouter } from 'next/navigation'

type Props = {
  candidateName?: string | null
}

export default function InpitIstTest({ candidateName }: Props) {
  const router = useRouter()
  const [file, setFile] = React.useState<File | null>(null)
  const [notes, setNotes] = React.useState('')
  const inputRef = React.useRef<HTMLInputElement | null>(null)

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files && e.target.files[0]
    if (f) setFile(f)
  }

  const handleCancel = () => {
    router.back()
  }

  const handleSave = () => {
    try {
      const key = `ist_test_${(candidateName || 'unknown').replace(/\s+/g, '_')}`
      const payload = { fileName: file?.name || null, notes, savedAt: Date.now() }
      localStorage.setItem(key, JSON.stringify(payload))
      // lightweight visual confirmation
      alert('Saved IST result (local only)')
    } catch (e) {
      console.error(e)
      alert('Failed to save')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-400 shadow-sm py-3">
        <div className="max-w-6xl mx-auto px-3 flex items-center gap-4">
          <button aria-label="Back" onClick={handleCancel} className="flex items-center justify-center cursor-pointer p-1">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-black">
              <path d="M15 18l-6-6 6-6" stroke="#0B172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div>
            <h1 className="text-3xl font-semibold text-black leading-tight">IST Test Result</h1>
            <div className="text-sm text-black/70">Enter intelligence structure test scores for the candidate</div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full">
        <div className="w-full px-10 py-10">
          <section className="bg-blue-50 shdch rounded-lg p-6 border border-blue-100 w-full">
          <label className="block text-sm font-medium text-gray-700 mb-3">Upload Candidate IST Result</label>
          <label className="block w-full">
            <div className="flex items-center gap-3 w-full">
              <input ref={inputRef} type="file" onChange={onFileChange} className="hidden" />
              <button type="button" onClick={() => inputRef.current?.click()} className="px-3 py-2 bg-white border rounded cursor-pointer hover:bg-gray-50">Choose File</button>
              <div className="text-sm text-gray-600 truncate">{file ? file.name : 'No file chosen'}</div>
            </div>
            <div className="text-xs text-gray-500 mt-2">Optional. Format .xls, max 10MB.</div>
          </label>
        </section>

          <section className="mt-10 flex items-start gap-6 w-full">
            <div className="text-3xl">📄</div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold mb-3">HR Evaluation Notes</h2>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Add your observations about this candidate’s personality traits, behavioral patterns, or any additional insights from the IST assessment..." className="w-full h-[380px] p-4 rounded-lg bg-blue-50 border border-blue-100 text-gray-700 resize-y" />
            </div>
          </section>

          <div className="flex justify-center gap-6 mt-8">
            <button onClick={handleCancel} className="px-4 py-2 border rounded bg-white cursor-pointer">Cancel</button>
            <button onClick={handleSave} className="px-4 py-2 rounded bg-emerald-100 text-emerald-800 cursor-pointer">Save IST result</button>
          </div>
        </div>
      </main>
    </div>
  )
}

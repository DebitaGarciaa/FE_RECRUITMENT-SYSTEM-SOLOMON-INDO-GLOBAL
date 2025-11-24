"use client"

import * as React from 'react'
import { useRouter } from 'next/navigation'
import SidebarAdmin from '@/components/custom/sidebar-admin' // Import Sidebar

type Props = {
  candidateName?: string | null
}

export default function InputIstTest({ candidateName }: Props) {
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
      alert('Saved IST result (local only)')
    } catch (e) {
      console.error(e)
      alert('Failed to save')
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-blue-50">
      <SidebarAdmin />
      
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto">
          
          {/* Header Section - Moved inside main for consistency */}
          <div className="mb-8">
             <h1 className="text-3xl font-bold text-gray-900">IST Test Result</h1>
             <p className="text-gray-600 mt-1">Enter intelligence structure test scores for the candidate</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            {/* Custom Blue Header Style retained but inside card */}
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-100 mb-8">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-full">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-blue-600">
                            <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">Upload Test Document</h2>
                        <p className="text-sm text-gray-500">Upload the result file (PDF/Excel) from the IST assessment.</p>
                    </div>
                </div>
                
                <div className="mt-6">
                    <label className="block w-full cursor-pointer group">
                        <div className="flex items-center gap-3 w-full">
                            <input ref={inputRef} type="file" onChange={onFileChange} className="hidden" />
                            <button type="button" onClick={() => inputRef.current?.click()} className="px-4 py-2 bg-white border border-gray-200 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                                Choose File
                            </button>
                            <span className="text-sm text-gray-500 group-hover:text-gray-700 transition-colors">
                                {file ? file.name : 'No file chosen'}
                            </span>
                        </div>
                        <div className="text-xs text-gray-400 mt-2">Supported formats: .xls, .xlsx, .pdf (Max 10MB)</div>
                    </label>
                </div>
            </div>

            <div className="flex items-start gap-6 w-full">
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">HR Evaluation Notes</label>
                    <textarea 
                        value={notes} 
                        onChange={(e) => setNotes(e.target.value)} 
                        placeholder="Add your observations about this candidate’s personality traits, behavioral patterns, or any additional insights from the IST assessment..." 
                        className="w-full h-[250px] p-4 rounded-lg bg-gray-50 border border-gray-200 text-gray-700 focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all resize-y outline-none" 
                    />
                </div>
            </div>

            <div className="flex justify-end gap-4 mt-8 border-t pt-6">
                <button onClick={handleCancel} className="px-6 py-2.5 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium">
                    Cancel
                </button>
                <button onClick={handleSave} className="px-6 py-2.5 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm">
                    Save IST Result
                </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
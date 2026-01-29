//src/modules/hr/candidates/components/candidate-details-modal.tsx :
"use client"

import * as React from 'react'
import { Download, CheckCircle, User, FileText } from 'lucide-react'
import { useRouter } from 'next/navigation'

type Candidate = {
  applicationId: string
  candidateName: string 
  positionApplied: string 
  appliedDate?: string
  status?: string
  
  email?: string
  phone?: string
  dob?: string 
  pob?: string 
  domicile?: string
  address?: string
  gender?: string
  
  lastEducation?: string
  major?: string
  institution?: string
  
  cvUrl?: string
  coverLetterUrl?: string

  discStatus?: string 
  istStatus?: string

  pSelections?: any 
  discResult?: any
  istFilename?: string
  istFileUrl?: string
  
  // Menangkap data pengalaman dari Prisma include
  candidates_experiences?: any[] 
  
  [key: string]: any 
}

type Props = {
  isOpen: boolean
  onClose: () => void
  candidate: Candidate | null
  onSkip?: (candidate: Candidate) => void
  onReject?: (candidate: Candidate) => void
  onApprove?: (candidate: Candidate) => void
}

export function CandidateDetailsModal({ isOpen, onClose, candidate, onSkip, onReject, onApprove }: Props) {
  const router = useRouter()

  if (!isOpen || !candidate) return null

  const handleDownload = (url?: string) => {
    if (url) {
      window.open(url, '_blank')
    } else {
      alert("File document tidak ditemukan di server.")
    }
  }

  // LOGIKA DETEKSI SUDAH DIINPUT ATAU BELUM
  const isDiscDone = 
    (candidate.disc_answers && candidate.disc_answers !== '[]' && candidate.disc_answers !== '-') || 
    (candidate.testResults?.discResults);

  const isIstDone = 
    (candidate.ist_file_path && candidate.ist_file_path !== '-') || 
    (candidate.testResults?.istFilePath);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-6">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />

      <div className="relative z-10 w-[1100px] max-h-[90vh] overflow-auto bg-white rounded shadow-lg">
        {/* HEADER */}
        <div className="flex items-center justify-between p-4 border-b bg-white sticky top-0 z-20">
          <div>
            <h2 className="text-xl font-semibold">{candidate.candidateName || candidate.name} - {candidate.positionApplied || candidate.position}</h2>
            <div className="text-sm text-gray-500">{candidate.status} • Applied {candidate.appliedDate || '-'}</div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onSkip && onSkip(candidate)}
              className="px-3 py-1 rounded border text-sm bg-white hover:bg-gray-50"
            >
              Skip
            </button>
            <button
              onClick={() => onReject && onReject(candidate)}
              className="px-3 py-1 rounded bg-red-500 text-white text-sm hover:bg-red-600"
            >
              Reject
            </button>
            <button
              onClick={() => onApprove && onApprove(candidate)}
              className="px-3 py-1 rounded bg-black text-white text-sm hover:opacity-90"
            >
              Approve
            </button>
          </div>
        </div>

        <div className="p-6 grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-4">
            {/* PERSONAL INFO */}
            <section className="p-4 border rounded bg-white">
              <h3 className="text-sm font-semibold mb-2">Personal Information</h3>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                <div>
                  <div className="text-xs text-gray-500">Email</div>
                  <div>{candidate.email || '-'}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Phone</div>
                  <div>{candidate.phone || '-'}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Birth Date</div>
                  <div>
                    {candidate.pob ? `${candidate.pob}, ` : ''} 
                    {candidate.dob ? new Date(candidate.dob).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Domicile</div>
                  <div>{candidate.domicile || candidate.address || '-'}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Gender</div>
                  <div className="capitalize">{candidate.gender || '-'}</div>
                </div>
              </div>
            </section>

            {/* EDUCATION */}
            <section className="p-4 border rounded bg-white">
              <h3 className="text-sm font-semibold mb-2">Latest Education</h3>
              <div className="text-sm text-gray-700">
                <div className="font-medium">{candidate.lastEducation || 'Education Not Listed'}</div>
                <div className="text-xs text-gray-500">
                   {candidate.major ? candidate.major : ''} 
                   {candidate.institution ? ` — ${candidate.institution}` : ''}
                </div>
              </div>
            </section>

            {/* EXPERIENCE */}
            <section className="p-4 border rounded bg-white">
              <h3 className="text-sm font-semibold mb-2">Experience</h3>
              <div className="space-y-4 text-sm text-gray-700">
                {candidate.candidates_experiences && candidate.candidates_experiences.length > 0 ? (
                  candidate.candidates_experiences.map((exp: any, idx: number) => (
                    <div key={idx} className="border-b last:border-0 pb-2 mb-2">
                      <div className="font-medium text-slate-900">{exp.experience_job_title}</div>
                      <div className="text-xs text-slate-500">
                        {exp.experience_company_name} • {exp.recent_start_year} - {exp.experience_end_year || 'Present'}
                      </div>
                      <div className="text-xs font-medium text-blue-600 mt-1">{exp.experience_level}</div>
                    </div>
                  ))
                ) : (
                  <div className="text-gray-500 italic">No experience data provided.</div>
                )}
              </div>
            </section>
          </div>

          <aside className="col-span-1 space-y-4">
            {/* DOCUMENTS */}
            <div className="p-4 border rounded bg-white">
              <h4 className="text-sm font-semibold mb-2">Documents</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Curriculum Vitae (CV)</div>
                    <div className="text-xs text-gray-500">{candidate.cvUrl ? 'View Document' : 'Not Uploaded'}</div>
                  </div>
                  <button 
                    onClick={() => handleDownload(candidate.cvUrl)}
                    disabled={!candidate.cvUrl}
                    className={`p-2 rounded ${candidate.cvUrl ? 'bg-gray-100 hover:bg-gray-200' : 'bg-gray-50 opacity-50 cursor-not-allowed'}`}
                  >
                    <Download className="h-4 w-4 text-gray-700" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Cover Letter</div>
                    <div className="text-xs text-gray-500">{candidate.coverLetterUrl ? 'View Document' : 'Not Uploaded'}</div>
                  </div>
                  <button 
                    onClick={() => handleDownload(candidate.coverLetterUrl)}
                    disabled={!candidate.coverLetterUrl}
                    className={`p-2 rounded ${candidate.coverLetterUrl ? 'bg-gray-100 hover:bg-gray-200' : 'bg-gray-50 opacity-50 cursor-not-allowed'}`}
                  >
                    <Download className="h-4 w-4 text-gray-700" />
                  </button>
                </div>
              </div>
            </div>

            {/* TEST STATUS */}
            <div className="p-4 border rounded text-sm bg-white">
              <h4 className="font-semibold mb-2">Test Status</h4>
              <div className="space-y-2">
                <button 
                  onClick={() => {
                    const mode = isDiscDone ? 'view' : 'input';
                    const url = `/hr/candidates/test/disc-test?applicationId=${candidate.applicationId}&candidateName=${encodeURIComponent(candidate.candidateName)}&mode=${mode}`;
                    router.push(url);
                  }} 
                  className={`w-full px-3 py-2 rounded flex items-center justify-center gap-2 transition-all font-medium ${
                    isDiscDone ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-black text-white hover:opacity-90'
                  }`}
                >
                  {isDiscDone ? <><User className="w-4 h-4" /> View DISC Test</> : "Input DISC Test"}
                </button>

                <button 
                  onClick={() => {
                    const mode = isIstDone ? 'view' : 'input';
                    const url = `/hr/candidates/test/ist-test?applicationId=${candidate.applicationId}&candidateName=${encodeURIComponent(candidate.candidateName)}&mode=${mode}`;
                    router.push(url);
                  }} 
                  className={`w-full px-3 py-2 rounded flex items-center justify-center gap-2 transition-all font-medium ${
                    isIstDone ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-black text-white hover:opacity-90'
                  }`}
                >
                  {isIstDone ? <><FileText className="w-4 h-4" /> View IST Test</> : "Input IST Test"}
                </button>
              </div>
            </div>

            <div className="p-4 border rounded bg-white">
              <h4 className="font-semibold mb-2">Quick Notes</h4>
              <textarea className="w-full h-24 p-2 border rounded text-sm" placeholder="Add notes about this candidate..." />
              <button className="mt-2 w-full px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Save Notes</button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default CandidateDetailsModal;
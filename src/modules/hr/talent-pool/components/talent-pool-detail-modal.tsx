'use client'

import * as React from 'react'
import { Download } from 'lucide-react'
import { useRouter } from 'next/navigation' // REVISI 1: Import useRouter kembali

// --- TIPE DATA DARI TALENT POOL ---
type TalentPoolCandidate = {
    id: number
    name: string
    lastPosition: string
    lastStatus: string
    education: string
    location: string
    appliedDate: string
    division: string
}

type Props = {
    isOpen: boolean
    onClose: () => void
    candidate: TalentPoolCandidate | null
}

export function TalentPoolDetailModal({ isOpen, onClose, candidate }: Props) {
    if (!isOpen || !candidate) return null
    const router = useRouter() // REVISI 2: Panggil hook useRouter

    // Fungsi untuk navigasi ke halaman detail tes (menggunakan ID kandidat)
    const navigateToTestDetail = (testType: 'disc-test' | 'ist-test') => {
        // Logika navigasi ke halaman input/detail tes yang sudah ada
        router.push(`/hr/candidates/test/${testType}?candidateId=${candidate.id}&name=${encodeURIComponent(candidate.name)}`)
        onClose() // Tutup modal setelah navigasi
    }

    return (
        // backdrop
        <div className="fixed inset-0 z-50 flex items-start justify-center p-6">
            <div className="fixed inset-0 bg-black/50" onClick={onClose} />

            <div className="relative z-10 w-[1100px] max-h-[90vh] overflow-auto bg-white rounded shadow-lg">
                
                {/* HEADER MODAL */}
                <div className="flex items-center justify-between p-4 border-b">
                    <div>
                        <h2 className="text-xl font-semibold">{candidate.name} - {candidate.lastPosition}</h2>
                        <div className="text-sm text-gray-500">
                            Last Status: {candidate.lastStatus} • Applied on {candidate.appliedDate}
                        </div>
                    </div>
                </div>

                <div className="p-6 grid grid-cols-3 gap-6">
                    {/* Left / Main column */}
                    <div className="col-span-2 space-y-4">
                        <section className="p-4 border rounded">
                            <h3 className="text-sm font-semibold mb-2">Personal Information</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                                <div><div className="text-xs text-gray-500">Email</div><div>johndoe@email.com</div></div> 
                                <div><div className="text-xs text-gray-500">Phone</div><div>+62 812-3456-7890</div></div>
                                <div><div className="text-xs text-gray-500">Birth Date</div><div>January 15, 1995</div></div>
                                <div><div className="text-xs text-gray-500">Domicile / Location</div><div>{candidate.location || 'N/A'}</div></div>
                            </div>
                        </section>

                        <section className="p-4 border rounded">
                            <h3 className="text-sm font-semibold mb-2">Latest Education</h3>
                            <div className="text-sm text-gray-700">
                                <div className="font-medium">{candidate.education || "N/A"}</div>
                                <div className="text-xs text-gray-500">Information Technology — University of Indonesia</div>
                            </div>
                        </section>

                        <section className="p-4 border rounded">
                            <h3 className="text-sm font-semibold mb-2">Experience</h3>
                            <div className="space-y-4 text-sm text-gray-700">
                                <div>
                                    <div className="font-medium">Front End Developer</div>
                                    <div className="text-xs text-gray-500">PT ABC Technology — 2020 - 2023</div>
                                    <div className="mt-2">Developed and maintained responsive web applications using React and Vite. Collaborated with design team to implement pixel perfect UI components.</div>
                                </div>
                                <div>
                                    <div className="font-medium">Junior Web Developer</div>
                                    <div className="text-xs text-gray-500">PT XYZ Digital Solutions — 2018 - 2020</div>
                                    <div className="mt-2">Built landing pages and corporate websites. Worked with HTML, CSS, JavaScript, and WordPress.</div>
                                </div>
                            </div>
                        </section>

                        <section className="p-4 border rounded">
                            <h3 className="text-sm font-semibold mb-2">Application History</h3>
                            <div className="text-sm text-gray-700">
                                <div className="mb-2"><span className="inline-block w-2 h-2 rounded-full bg-red-500 mr-2" />Final Status: Rejected — CV Selection Stage (14 May 2024)</div>
                                <div><span className="inline-block w-2 h-2 rounded-full bg-yellow-500 mr-2" />Status: Interview Scheduled — Second Round Interview (08 March 2024)</div>
                            </div>
                        </section>
                    </div>

                    {/* Right / Sidebar column */}
                    <aside className="col-span-1 space-y-4">
                        <div className="p-4 border rounded">
                            <h4 className="text-sm font-semibold mb-2">Documents</h4>
                            <div className="space-y-2 text-sm">
                                {/* Dokumen Mockup */}
                                <div className="flex items-center justify-between">
                                    <div><div className="font-medium">Curriculum Vitae (CV)</div><div className="text-xs text-gray-500">PDF • 2.4 MB</div></div>
                                    <button aria-label="Download CV" className="p-2 rounded bg-gray-100 hover:bg-gray-200"><Download className="h-4 w-4 text-gray-700" /></button>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div><div className="font-medium">Cover Letter</div><div className="text-xs text-gray-500">PDF • 256 KB</div></div>
                                    <button aria-label="Download Cover Letter" className="p-2 rounded bg-gray-100 hover:bg-gray-200"><Download className="h-4 w-4 text-gray-700" /></button>
                                </div>
                            </div>
                        </div>

                        {/* REVISI 3: TEST STATUS DENGAN TOMBOL KLIK UNTUK NAVIGASI */}
                        <div className="p-4 border rounded text-sm">
                            <h4 className="font-semibold mb-2">Historical Test Scores</h4>
                            <div className="space-y-2">
                                
                                {/* DISC Test - Tombol Navigasi */}
                                <button 
                                    onClick={() => navigateToTestDetail('disc-test')}
                                    className="w-full flex justify-between items-center text-left hover:bg-gray-50 p-2 -m-2 rounded transition-colors"
                                >
                                    <div className="font-medium text-gray-800">DISC Test</div>
                                    <div className="text-blue-600 font-semibold underline">View Score</div>
                                </button>
                                
                                {/* IST Test - Tombol Navigasi */}
                                <button 
                                    onClick={() => navigateToTestDetail('ist-test')}
                                    className="w-full flex justify-between items-center text-left hover:bg-gray-50 p-2 -m-2 rounded transition-colors"
                                >
                                    <div className="font-medium text-gray-800">IST Test</div>
                                    <div className="text-blue-600 font-semibold underline">View Score</div>
                                </button>
                            </div>
                        </div>
                        {/* END REVISI TEST STATUS */}

                        <div className="p-4 border rounded">
                            <h4 className="font-semibold mb-2">Quick Notes</h4>
                            <textarea className="w-full h-24 p-2 border rounded text-sm" placeholder="Add notes about this candidate for future reference..." />
                            <button className="mt-2 w-full px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Save Notes</button>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    )
}

export default TalentPoolDetailModal
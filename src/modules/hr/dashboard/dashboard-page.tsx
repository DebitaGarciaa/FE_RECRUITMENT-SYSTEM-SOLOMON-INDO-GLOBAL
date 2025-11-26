'use client';

import * as React from 'react';
import { 
  Briefcase, 
  UserCheck, 
  Clock, 
  TrendingUp, 
  TrendingDown,
  FileText,
  Plus
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic'; // Import dynamic untuk mengatasi Hydration Mismatch

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GenerateReportModal } from './components/generate-report-modal'; 
// Hapus import ApplicationsTrendChart yang lama, diganti dengan dynamic import di bawah

// --- FIX HYDRATION MISMATCH ---
// Komponen ChartContainer sering menghasilkan ID yang berbeda di server dan client.
// Menggunakan dynamic import dengan ssr: false memaksa rendering hanya di client.
const ApplicationsTrendChart = dynamic(
  () => import('./components/applications-trend-chart').then(mod => mod.ApplicationsTrendChart),
  { 
    ssr: false, 
    loading: () => (
      <Card className="border-none shadow-sm h-full">
        <CardContent className="flex items-center justify-center h-[300px]">
          <p className="text-gray-500">Loading Application Trend Chart...</p>
        </CardContent>
      </Card>
    )
  }
);
// --- END FIX HYDRATION MISMATCH ---

// --- MOCK DATA ---
const RECENT_APPLICANTS = [
  { id: 1, name: 'Sarah Johnson', role: 'Senior Developer', date: '2024-11-15', status: 'Interview', avatarBg: 'bg-blue-600' },
  { id: 2, name: 'Michael Chen', role: 'Product Manager', date: '2024-11-14', status: 'Test', avatarBg: 'bg-blue-500' },
  { id: 3, name: 'Emily Rodriguez', role: 'UX Designer', date: '2024-11-14', status: 'CV Review', avatarBg: 'bg-blue-400' },
  { id: 4, name: 'David Kim', role: 'Marketing Lead', date: '2024-11-13', status: 'Hired', avatarBg: 'bg-blue-700' },
];

export default function DashboardPage() {
  const router = useRouter();
  const [isReportModalOpen, setIsReportModalOpen] = React.useState(false);

  return (
    <> 
      <div className="p-8"> 
        <div className="space-y-6 max-w-7xl mx-auto">
          
          {/* 1. HEADER SECTION */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Recruitment KPI Hub</h1>
              <p className="text-gray-500 text-sm mt-1">Track your hiring metrics and performance</p>
            </div>
            <div className="flex gap-3">
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white gap-2 shadow-sm transition-all"
                onClick={() => router.push('/hr/jobs/new')}
              >
                <Plus className="h-4 w-4" /> Post New Job
              </Button>
              <Button 
                variant="outline" 
                className="bg-white border-gray-300 text-gray-700 gap-2 hover:bg-gray-50 shadow-sm"
                onClick={() => setIsReportModalOpen(true)}
              >
                <FileText className="h-4 w-4" /> Generate Report
              </Button>
            </div>
          </div>

          {/* 2. KPI CARDS SECTION */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Open Positions */}
            <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <Briefcase className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    <TrendingUp className="h-3 w-3" /> +3 this week
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-500">Open Positions</p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">12</h3>
                </div>
              </CardContent>
            </Card>

            {/* Card 2: Hired */}
            <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-green-100 rounded-xl">
                    <UserCheck className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    <TrendingUp className="h-3 w-3" /> +5 this month
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-500">Hired (30 Days)</p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">12</h3>
                </div>
              </CardContent>
            </Card>

            {/* Card 3: Avg Recruit Time */}
            <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-purple-100 rounded-xl">
                    <Clock className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    <TrendingDown className="h-3 w-3" /> -2 days
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-500">Avg. Recruit Time</p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">18 <span className="text-lg font-normal text-gray-500">days</span></h3>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 3. CHARTS SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* APLIKASI TREND CHART (Dynamic Import) */}
            <div className="lg:col-span-2">
               <ApplicationsTrendChart />
            </div>

            {/* Donut Chart: Applicant Funnel */}
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-bold text-gray-800">Applicant Funnel</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center">
                <div className="relative w-48 h-48 mt-2">
                  <svg viewBox="0 0 36 36" className="w-full h-full rotate-[-90deg]">
                    <path className="text-blue-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                    <path className="text-blue-500" strokeDasharray="35, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                    <path className="text-blue-400" strokeDasharray="25, 100" strokeDashoffset="-35" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                    <path className="text-blue-300" strokeDasharray="20, 100" strokeDashoffset="-60" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                    <path className="text-green-500" strokeDasharray="20, 100" strokeDashoffset="-80" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                  </svg>
                </div>
                {/* Legend */}
                <div className="w-full mt-6 space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-500"></span><span className="text-gray-600">CV Review</span></div>
                    <span className="font-semibold">35%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-400"></span><span className="text-gray-600">Test</span></div>
                    <span className="font-semibold">25%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-300"></span><span className="text-gray-600">Interview</span></div>
                    <span className="font-semibold">20%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-green-500"></span><span className="text-gray-600">Hired</span></div>
                    <span className="font-semibold">20%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 4. RECENT APPLICANTS TABLE */}
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-bold text-gray-800">Recent Applicants</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                    <tr>
                      <th className="px-6 py-3 font-semibold">Candidate Name</th>
                      <th className="px-6 py-3 font-semibold">Position Applied</th>
                      <th className="px-6 py-3 font-semibold">Applied Date</th>
                      <th className="px-6 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {RECENT_APPLICANTS.map((applicant) => (
                      <tr key={applicant.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${applicant.avatarBg}`}>
                              {applicant.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className="font-medium text-gray-900">{applicant.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{applicant.role}</td>
                        <td className="px-6 py-4 text-gray-500">{applicant.date}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium
                            ${applicant.status === 'Hired' ? 'bg-green-100 text-green-700' : 
                              applicant.status === 'Rejected' ? 'bg-red-100 text-red-700' : 
                              applicant.status === 'Interview' ? 'bg-blue-100 text-blue-700' :
                              applicant.status === 'Test' ? 'bg-yellow-100 text-yellow-700' : 
                              'bg-gray-100 text-gray-700'}`}>
                            {applicant.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>

      {/* MODAL COMPONENT */}
      <GenerateReportModal 
        isOpen={isReportModalOpen} 
        onClose={() => setIsReportModalOpen(false)} 
        reportType={'DASHBOARD_SUMMARY'} 
      />
    </>
  );
}
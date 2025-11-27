'use client';

import * as React from 'react';
import { 
  Briefcase, 
  UserCheck, 
  Clock, 
  TrendingUp, 
  TrendingDown,
  FileText,
  Plus,
  X
} from 'lucide-react';

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

// Import Badge Shadcn
import { Badge } from "@/components/ui/badge" 

// --- MOCK UI COMPONENTS ---
const Card = ({ className, children }: { className?: string, children: React.ReactNode }) => (
  <div className={`bg-white rounded-xl border border-gray-100 ${className}`}>
    {children}
  </div>
);

const CardContent = ({ className, children }: { className?: string, children: React.ReactNode }) => (
  <div className={className}>
    {children}
  </div>
);

const Button = ({ className, variant, children, onClick }: any) => {
  const baseStyle = "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2";
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
    outline: "border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 shadow-sm"
  };
  const selectedVariant = variant === 'outline' ? variants.outline : variants.default;
  
  return (
    <button className={`${baseStyle} ${selectedVariant} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
};

// --- CHART COMPONENTS ---
const chartData = [
  { month: "January", applications: 186 },
  { month: "February", applications: 305 },
  { month: "March", applications: 237 },
  { month: "April", applications: 73 },
  { month: "May", applications: 209 },
  { month: "June", applications: 214 },
]

const chartConfig = {
  applications: {
    label: "Applications",
    color: "#2563eb", 
  },
} satisfies ChartConfig

const ApplicationsTrendChart = () => (
  <div className="w-full h-[300px] mt-4">
    <ChartContainer config={chartConfig} className="h-full w-full aspect-auto">
      <AreaChart
        accessibilityLayer
        data={chartData}
        margin={{ left: 12, right: 12, top: 12, bottom: 12 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" hideLabel />} />
        <Area
          dataKey="applications"
          type="linear" 
          fill="var(--color-applications)"
          fillOpacity={0.4}
          stroke="var(--color-applications)"
        />
      </AreaChart>
    </ChartContainer>
  </div>
);

// --- MODAL ---
const GenerateReportModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center p-6 border-b">
          <h3 className="text-lg font-semibold">Generate Report</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-gray-600 text-sm">Select the type of report you want to generate for the recruitment KPI summary.</p>
          <div className="space-y-2">
            <div className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition">
              <div className="font-medium text-sm">Monthly Summary</div>
              <div className="text-xs text-gray-500">Includes all hiring metrics for the last 30 days</div>
            </div>
            <div className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition">
              <div className="font-medium text-sm">Candidate Pipeline</div>
              <div className="text-xs text-gray-500">Detailed breakdown of candidate statuses</div>
            </div>
          </div>
        </div>
        <div className="p-6 bg-gray-50 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={onClose}>Download PDF</Button>
        </div>
      </div>
    </div>
  );
};

// --- DATA ---
const RECENT_APPLICANTS = [
  { id: 1, name: 'Sarah Johnson', role: 'Senior Developer', date: '2024-11-15', status: 'Interview', avatarBg: 'bg-blue-600' },
  { id: 2, name: 'Michael Chen', role: 'Product Manager', date: '2024-11-14', status: 'Test', avatarBg: 'bg-blue-500' },
  { id: 3, name: 'Emily Rodriguez', role: 'UX Designer', date: '2024-11-14', status: 'CV Review', avatarBg: 'bg-blue-400' },
  { id: 4, name: 'David Kim', role: 'Marketing Lead', date: '2024-11-13', status: 'Hired', avatarBg: 'bg-blue-700' },
  { id: 5, name: 'James Wilson', role: 'Backend Engineer', date: '2024-11-12', status: 'Rejected', avatarBg: 'bg-red-600' }, 
];

// --- HELPER WARNA DIPERBARUI SESUAI GAMBAR ---
const getStatusColor = (status: string) => {
    // Kuning untuk Interview
    if (status.includes('Interview')) return 'text-yellow-700 bg-yellow-50 border-yellow-200';
    // Oranye untuk Test
    if (status.includes('Test')) return 'text-orange-700 bg-orange-50 border-orange-200';
    // Biru untuk Review
    if (status.includes('Review')) return 'text-blue-700 bg-blue-50 border-blue-200';
    // Hijau untuk Hired
    if (status.includes('Hired')) return 'text-green-700 bg-green-50 border-green-200';
    // Merah untuk Rejected
    if (status.includes('Rejected')) return 'text-red-700 bg-red-50 border-red-200';
    
    return 'text-gray-700 bg-gray-50 border-gray-200';
};

// --- MAIN PAGE ---
export default function DashboardPage() {
  const router = { push: (path: string) => console.log(`Navigating to ${path}`) };
  const [isReportModalOpen, setIsReportModalOpen] = React.useState(false);

  return (
    <> 
      <div className="space-y-6 max-w-7xl mx-auto font-sans">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Recruitment KPI Hub</h1>
            <p className="text-gray-500 text-sm mt-1">Track your hiring metrics and performance</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => router.push('/hr/jobs/new')}>
              <Plus className="h-4 w-4 mr-2" /> Post New Job
            </Button>
            <Button variant="outline" onClick={() => setIsReportModalOpen(true)}>
              <FileText className="h-4 w-4 mr-2" /> Generate Report
            </Button>
          </div>
        </div>

        {/* KPI CARDS SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="h-[160px] shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6 h-full flex flex-col justify-between"> 
              <div className="flex justify-between items-start">
                <div className="p-3 bg-blue-50 rounded-xl"> 
                  <Briefcase className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full border border-green-100">
                  <TrendingUp className="h-3 w-3" /> +3 this week
                </div>
              </div>
              <div> 
                <p className="text-sm font-medium text-gray-500">Open Positions</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-1">12</h3>
              </div>
            </CardContent>
          </Card>
          <Card className="h-[160px] shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-green-50 rounded-xl">
                  <UserCheck className="h-6 w-6 text-green-600" />
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full border border-green-100">
                  <TrendingUp className="h-3 w-3" /> +5 this month
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Hired (30 Days)</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-1">12</h3>
              </div>
            </CardContent>
          </Card>
          <Card className="h-[160px] shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-purple-50 rounded-xl">
                  <Clock className="h-6 w-6 text-purple-600" />
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full border border-green-100">
                  <TrendingDown className="h-3 w-3" /> -2 days
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Avg. Recruit Time</p>
                <div className="flex items-baseline gap-1">
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">18</h3>
                  <span className="text-sm font-normal text-gray-500">Days</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CHARTS SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 shadow-sm">
             <div className="p-6">
                <h3 className="text-lg font-bold text-gray-800">Applications Over Time</h3>
                <ApplicationsTrendChart />
             </div>
          </Card>

          <Card className="shadow-sm flex flex-col h-full">
            <div className="p-6 flex-1 flex flex-col justify-between">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Applicant Funnel</h3>
              
              <div className="flex items-center justify-center flex-1 min-h-[160px]">
                <div className="relative w-40 h-40">
                  <svg viewBox="0 0 36 36" className="w-full h-full rotate-[-90deg]">
                    <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#eff6ff" strokeWidth="4" />
                    <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#2563eb" strokeWidth="4" strokeDasharray="35, 100" />
                    <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#60a5fa" strokeWidth="4" strokeDasharray="25, 100" strokeDashoffset="-35" />
                    <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#93c5fd" strokeWidth="4" strokeDasharray="20, 100" strokeDashoffset="-60" />
                    <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#22c55e" strokeWidth="4" strokeDasharray="20, 100" strokeDashoffset="-80" />
                  </svg>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-600"></span><span className="text-gray-600">CV Review</span></div>
                  <span className="font-bold text-gray-800">35%</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-400"></span><span className="text-gray-600">Test</span></div>
                  <span className="font-bold text-gray-800">25%</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-300"></span><span className="text-gray-600">Interview</span></div>
                  <span className="font-bold text-gray-800">20%</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-green-500"></span><span className="text-gray-600">Hired</span></div>
                  <span className="font-bold text-gray-800">20%</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* 4. RECENT APPLICANTS TABLE */}
        <Card className="shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 bg-white">
            <h3 className="text-lg font-bold text-gray-800">Recent Applicants</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50/50">
                <tr className="border-b border-gray-100">
                  <th className="px-6 py-4 font-semibold text-gray-500 text-xs uppercase w-[30%]">Candidate Name</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 text-xs uppercase w-[25%]">Position Applied</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 text-xs uppercase w-[20%]">Applied Date</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 text-xs uppercase w-[25%]">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 bg-white">
                {RECENT_APPLICANTS.map((applicant) => (
                  <tr 
                    key={applicant.id} 
                    className="group hover:bg-blue-50/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`h-9 w-9 rounded-full flex items-center justify-center text-white text-xs font-bold ${applicant.avatarBg} shadow-sm ring-2 ring-white`}>
                          {applicant.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="font-semibold text-gray-900">{applicant.name}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-gray-600 font-medium">
                      {applicant.role}
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      {applicant.date}
                    </td>

                    <td className="px-6 py-4">
                      {/* BADGE UPDATED: Rounded full (capsule) + Colors */}
                      <Badge 
                        variant="outline" 
                        className={`rounded-full px-4 py-0.5 text-xs font-medium border ${getStatusColor(applicant.status)}`}
                      >
                        {applicant.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

      </div>

      <GenerateReportModal 
        isOpen={isReportModalOpen} 
        onClose={() => setIsReportModalOpen(false)} 
      />
    </>
  );
}
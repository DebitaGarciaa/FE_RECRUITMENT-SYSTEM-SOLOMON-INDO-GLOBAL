'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { format } from "date-fns";
import {
  Briefcase, UserCheck, TrendingUp, TrendingDown,
  FileText, Plus, LayoutGrid, ArrowLeft, RefreshCw,
  Users, BookOpen 
} from 'lucide-react';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import { GenerateReportModal } from './components/generate-report-modal';
import { ApplicationsTrendChart } from './components/applications-trend-chart';
import { SopManagementModal } from './components/sop-management-modal';

import { hrApplicantService, AdminApplicant } from '@/services/hr/applicant-service';
import { hrDashboardService } from '@/services/hr/dashboard-service';

const ZERO_MONTHLY_DATA = [
  { date: "Jan", count: 0 }, { date: "Feb", count: 0 }, { date: "Mar", count: 0 },
  { date: "Apr", count: 0 }, { date: "May", count: 0 }, { date: "Jun", count: 0 },
  { date: "Jul", count: 0 }, { date: "Aug", count: 0 }, { date: "Sep", count: 0 },
  { date: "Oct", count: 0 }, { date: "Nov", count: 0 }, { date: "Dec", count: 0 },
];

function KpiCard({ icon, iconBg, trend, trendType, label, value, unit }: any) {
  return (
    <Card className="shadow-sm border-slate-100">
      <div className="p-3 h-full flex flex-col justify-between text-left">
        <div className="flex justify-between items-start">
          <div className={`p-2 rounded-lg ${iconBg}`}> {icon} </div>
          <div className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${trendType === 'up' ? 'text-green-600 bg-green-50 border-green-100' : 'text-slate-600 bg-slate-50 border-slate-100'}`}>
            {trendType === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />} {trend}
          </div>
        </div>
        <div className="mt-2">
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <div className="flex items-baseline gap-1">
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
            {unit && <span className="text-xs font-normal text-slate-500">{unit}</span>}
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isSopModalOpen, setIsSopModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const [candidates, setCandidates] = useState<AdminApplicant[]>([]);
  const [stats, setStats] = useState({ 
    total_applicants: 0, 
    total_active_jobs: 0, 
    total_vacancies: 0 
  });
  const [viewMode, setViewMode] = useState<'MONTHLY' | 'DAILY'>('MONTHLY');
  const [activeChartData, setActiveChartData] = useState<any[]>(ZERO_MONTHLY_DATA);
  
  const [selectedMonth, setSelectedMonth] = useState("");
  const [filteredTableData, setFilteredTableData] = useState<AdminApplicant[]>([]);
  const [selectedDateFilter, setSelectedDateFilter] = useState<string | null>(null);

  useEffect(() => {
  const fetchData = async () => {
    setIsLoading(true);
    try {
      // 1. Ambil data Statistik (Sekarang total_active_jobs isinya 10 dari BE)
      const statsData = await hrDashboardService.getStats();
      
      // 2. Ambil data Pelamar (Tetap untuk grafik & pie chart)
      const rawData = await hrApplicantService.getApplicants('all');
      
      const uniqueMap = new Map();
      rawData.forEach((item: any) => {
          const dateStr = item.appliedDate ? format(new Date(item.appliedDate), "yyyy-MM-dd") : 'no-date';
          const uniqueKey = `${item.candidateName?.trim().toLowerCase()}-${item.positionApplied?.trim().toLowerCase()}-${dateStr}`;
          uniqueMap.set(uniqueKey, item);
      });

      const uniqueData = Array.from(uniqueMap.values()) as AdminApplicant[];
      
      setCandidates(uniqueData);

      // --- DISINI PERUBAHANNYA ---
      // Kita langsung pakai statsData.total_active_jobs tanpa logika backup lagi
       setStats({ 
          total_applicants: uniqueData.length,      // Menjamin angka 32
          total_active_jobs: statsData.total_active_jobs, // Menjamin angka 10
          total_vacancies: statsData.total_vacancies    // Menjamin sinkronisasi
      });
      // ---------------------------

      if (uniqueData.length > 0) {
          const monthlyCounts: Record<string, number> = {};
          uniqueData.forEach((c: any) => {
              const d = c.appliedDate ? new Date(c.appliedDate) : new Date();
              const monthName = format(d, "MMM");
              monthlyCounts[monthName] = (monthlyCounts[monthName] || 0) + 1;
          });
          setActiveChartData(ZERO_MONTHLY_DATA.map(m => ({ date: m.date, count: monthlyCounts[m.date] || 0 })));
      }

    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setIsLoading(false);
    }
  };
  fetchData();
}, []);
  const funnelData = [
    { name: "CV Screening", value: candidates.filter(c => ['applied', 'submitted', 'cv screening'].includes(c.status?.toLowerCase() || '')).length, color: "#3b82f6" },
    { name: "DISC Test", value: candidates.filter(c => c.status?.toLowerCase().includes('disc')).length, color: "#6366f1" },
    { name: "IST Test", value: candidates.filter(c => c.status?.toLowerCase().includes('ist')).length, color: "#8b5cf6" },
    { name: "HR Interview", value: candidates.filter(c => c.status?.toLowerCase() === 'hr interview').length, color: "#f59e0b" },
    { name: "User Interview", value: candidates.filter(c => c.status?.toLowerCase() === 'user interview').length, color: "#f97316" },
    { name: "Offering", value: candidates.filter(c => c.status?.toLowerCase().includes('offering')).length, color: "#06b6d4" },
    { name: "Accepted", value: candidates.filter(c => c.status?.toLowerCase().includes('accepted')).length, color: "#22c55e" }
  ];

  const totalFromFunnel = funnelData.reduce((acc, curr) => acc + curr.value, 0);
  const displayFunnelData = totalFromFunnel === 0 ? [{ name: "No Data", value: 1, color: "#e2e8f0" }] : funnelData;

  const handleChartClick = (payload: any) => {
    if (!payload || !payload.date) return;
    if (viewMode === 'MONTHLY') {
        const clickedMonth = payload.date;
        setSelectedMonth(clickedMonth);
        const candidatesInMonth = candidates.filter(c => format(c.appliedDate ? new Date(c.appliedDate) : new Date(), "MMM") === clickedMonth);
        const dailyCounts: Record<string, number> = {};
        candidatesInMonth.forEach(c => {
            const dayStr = format(c.appliedDate ? new Date(c.appliedDate) : new Date(), "dd MMM");
            dailyCounts[dayStr] = (dailyCounts[dayStr] || 0) + 1;
        });
        setActiveChartData(Object.keys(dailyCounts).map(key => ({ date: key, count: dailyCounts[key] })).sort((a,b) => parseInt(a.date) - parseInt(b.date)));
        setFilteredTableData([...candidatesInMonth].sort((a, b) => new Date(b.appliedDate || 0).getTime() - new Date(a.appliedDate || 0).getTime()));
        setViewMode('DAILY');
    } else {
        setSelectedDateFilter(payload.date);
        setFilteredTableData(candidates.filter(c => format(c.appliedDate ? new Date(c.appliedDate) : new Date(), "dd MMM") === payload.date));
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50/50">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 px-6 py-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">Recruitment Dashboard</h1>
              <p className="text-slate-500 text-sm mt-1">Industrial Performance Overview</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsSopModalOpen(true)} className="gap-2 border-slate-200 text-slate-700"><BookOpen className="h-4 w-4" /> SOP Guide</Button>
              <Button onClick={() => router.push('/hr/jobs/new')} className="gap-2 bg-blue-600 text-white"><Plus className="h-4 w-4" /> Post New Job</Button>
              <Button variant="outline" onClick={() => setIsReportModalOpen(true)} className="gap-2 border-slate-200"><FileText className="h-4 w-4" /> Generate Report</Button>
            </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <KpiCard icon={<Briefcase className="h-5 w-5 text-blue-600" />} iconBg="bg-blue-50" trend="Realtime" trendType="up" label="Total Applications" value={totalFromFunnel.toString()} />
          <KpiCard icon={<LayoutGrid className="h-5 w-5 text-purple-600" />} iconBg="bg-purple-50" trend="Active" trendType="up" label="Job Vacancies" value={stats.total_active_jobs.toString()} />
          <KpiCard icon={<UserCheck className="h-5 w-5 text-green-600" />} iconBg="bg-green-50" trend="Processing" trendType="up" label="Active Pipeline" value={(totalFromFunnel - candidates.filter(c => c.status?.toLowerCase().includes('rejected')).length).toString()} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-full relative text-left">
             {viewMode === 'DAILY' && <Button variant="ghost" size="sm" onClick={() => setViewMode('MONTHLY')} className="absolute top-4 right-4 z-10"><ArrowLeft className="w-4 h-4 mr-1" /> Back to Yearly</Button>}
             <ApplicationsTrendChart title={viewMode === 'MONTHLY' ? 'Monthly Applications' : `Daily: ${selectedMonth}`} data={activeChartData} onChartClick={handleChartClick} />
          </div>
          
          <Card className="shadow-sm border-slate-100 flex flex-col h-full text-left">
             <div className="p-6 h-full flex flex-col">
                <h3 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-widest">Applicant Status</h3>
                <div className="flex-1 flex flex-col items-center justify-center">
                    <div className="w-full h-[200px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={displayFunnelData} cx="50%" cy="50%" innerRadius={65} outerRadius={85} paddingAngle={5} dataKey="value">
                            {displayFunnelData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />)}
                            </Pie><Tooltip />
                        </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-3xl font-black text-slate-900">{totalFromFunnel}</span>
                            <span className="text-[10px] text-slate-400 font-bold uppercase">Total Pelamar</span>
                        </div>
                    </div>
                  <div className="w-full mt-6 space-y-2">
                    {funnelData.map((item, index) => (
                      <div key={index} className="flex justify-between items-center text-[11px]">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                          <span className="text-slate-600 font-bold uppercase">{item.name}</span>
                        </div>
                        <span className="font-black text-slate-900">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
             </div>
          </Card>
        </div>
      </div>
      
      <GenerateReportModal isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} reportType="Recruitment" />
      <SopManagementModal isOpen={isSopModalOpen} onClose={() => setIsSopModalOpen(false)} />
    </div>
  );
}
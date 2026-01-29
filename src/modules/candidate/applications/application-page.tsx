"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, CheckCircle2, Loader2 } from "lucide-react";

import { useAuth } from "@/providers/auth-provider";
import { applicationService } from "@/services/candidate/application-service";
import { profileService } from "@/services/candidate/profile-service";

interface JobApplication {
  id: string;
  job_title: string;
  status: string;
  applied_at: string;
}

const PIPELINE_STAGES = [
  { id: "CV Screening", label: "CV Screening" },
  { id: "DISC Test", label: "DISC Test" },
  { id: "HR Interview", label: "HR Interview" },
  { id: "IST Test", label: "IST Test" },
  { id: "User Interview", label: "User Interview" },
  { id: "Offering", label: "Offering" },
  { id: "Hired", label: "Accepted" },
];

export default function MyApplicationPage() {
  const { user } = useAuth();
  
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setIsLoading(true);
        
        const profile = await profileService.getProfile();
        const candidateId = profile?.candidate_id_ || profile?.id;

        if (candidateId) {
            const data = await applicationService.getMyApplications(candidateId);
            
            console.log("🔥 RAW DATA DARI BE:", data);

            // MAPPING DATA
            const mappedData = Array.isArray(data) ? data.map((app: any) => {
                const foundTitle = 
                    app.job_vacancy?.position ||  
                    app.jobVacancy?.position ||   
                    app.job?.position ||          
                    app.Job?.position ||          
                    app.position ||               
                    app.job_title ||              
                    "Unknown Position";           

                return {
                    id: app.application_id || app.id,
                    job_title: foundTitle, 
                    status: app.status || "Applied",
                    applied_at: app.applied_at || app.created_at || new Date().toISOString()
                };
            }) : [];

            // Sort by Date Descending (Terbaru di atas)
            const sortedData = mappedData.sort((a: any, b: any) => 
                new Date(b.applied_at).getTime() - new Date(a.applied_at).getTime()
            );
                
            setApplications(sortedData);
        }
      } catch (error) {
        console.error("Failed to fetch apps:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplications();
  }, []); 

  // --- LOGIC HELPER STATUS ---
  const getStageIndex = (status: string) => {
    if (!status) return 0;
    const s = status.toUpperCase();

    // Cek Rejected dulu
    if (s.includes("REJECT") || s.includes("NOT SELECTED")) return -1;
    
    // Mapping Pipeline Index
    if (s.includes("REVIEW") || s.includes("SCREEN")) return 0;
    if (s.includes("DISC")) return 1;
    if (s.includes("HR")) return 2;
    if (s.includes("IST") || s.includes("TECHNICAL")) return 3;
    if (s.includes("USER")) return 4;
    if (s.includes("OFFER")) return 5;
    if (s.includes("HIRED") || s.includes("ACCEPTED")) return 6;
    
    const index = PIPELINE_STAGES.findIndex(stage => 
        stage.id.toUpperCase() === s || 
        s.includes(stage.id.toUpperCase())
    );

    return index === -1 ? 0 : index;
  };

  // 🔥 LOGIKA FILTER (DIUBAH)
  // Semua yang On Progress akan masuk ke list Active (dan ditampilkan sbg Card Besar)
  const activeAppsList = applications.filter(app => {
      const s = (app.status || "").toUpperCase();
      return !s.includes("REJECT") && !s.includes("HIRED") && !s.includes("ACCEPTED") && !s.includes("NOT SELECTED");
  });

  // History murni hanya untuk yang sudah selesai (Reject/Accept)
  const historyAppsList = applications.filter(app => {
      const s = (app.status || "").toUpperCase();
      return s.includes("REJECT") || s.includes("HIRED") || s.includes("ACCEPTED") || s.includes("NOT SELECTED");
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans relative">
      <Navbar />

      <main className="flex-1 pb-20">
        
        {/* Header Section */}
        <section className="relative py-20 lg:py-24 bg-slate-50 overflow-hidden border-b border-slate-100">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100 blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-100 blur-3xl opacity-50"></div>       
          <div className="container px-4 mx-auto relative z-10 space-y-4 text-center">
            <Badge variant="outline" className="px-4 py-1 text-blue-600 border-blue-200 bg-blue-50 uppercase tracking-widest font-bold text-[10px]">
                Pipeline Status
            </Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 uppercase leading-none">
              My Applications
            </h1>
            <p className="text-lg text-slate-500 font-medium italic max-w-2xl mx-auto">
              Track your current progress and history in real-time.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-12 max-w-6xl">
          
          {isLoading ? (
             <div className="flex flex-col items-center justify-center py-24">
                <Loader2 className="h-12 w-12 animate-spin text-blue-600 mb-4" />
                <p className="text-slate-400 font-bold animate-pulse">Syncing with server...</p>
             </div>
          ) : applications.length === 0 ? (
            
            <div className="py-24 text-center space-y-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                 <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                    <Search className="h-12 w-12 text-slate-200" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 tracking-tight">You Haven't Applied to Any Positions Yet</h2>
                  <p className="text-slate-400 max-w-lg mx-auto font-medium leading-relaxed">
                    All positions you apply for will appear on this page for tracking. Start building your future with us!
                  </p>
                  <Link href="/candidate/jobs">
                    <Button className="bg-slate-900 px-12 py-7 font-bold uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl hover:shadow-blue-200">View Job Openings</Button>
                  </Link>
            </div>

          ) : (
            
            <div className="space-y-16">
              
              {/* 🔥 LOOPING ACTIVE APPLICATIONS (SEMUA YG ON PROGRESS JADI KARTU BESAR) */}
              {activeAppsList.length > 0 && (
                <section className="space-y-8">
                  <div className="flex items-center gap-4">
                      <div className="h-10 w-1.5 bg-blue-600 rounded-full"></div>
                      <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">
                        Active Applications ({activeAppsList.length})
                      </h2>
                  </div>
                  
                  {/* Lakukan Map Disini */}
                  {activeAppsList.map((app) => {
                      const activeStageIndex = getStageIndex(app.status);
                      const isRejected = false; // Sudah difilter di atas

                      return (
                        <Card key={app.id} className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white mb-8">
                            <div className="p-8 bg-white border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight">
                                    {app.job_title}
                                </h3>
                                <div className="text-sm text-slate-500 font-bold uppercase tracking-widest mt-2 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                    Applied on {app.applied_at ? format(new Date(app.applied_at), "MMMM d, yyyy") : "-"}
                                </div>
                            </div>
                            <Badge className="bg-blue-50 text-blue-700 border-blue-100 px-4 py-2 text-xs font-black uppercase tracking-widest border">
                                In Progress
                            </Badge>
                            </div>
                            
                            <CardContent className="p-12 overflow-x-auto bg-slate-50/50">
                                <div className="relative flex justify-between items-start min-w-[800px] w-full px-4">
                                    <div className="absolute top-5 left-0 w-full h-1 bg-slate-200 z-0"></div>
                                    {PIPELINE_STAGES.map((stage, index) => {
                                        const isCompleted = index < activeStageIndex;
                                        const isCurrent = index === activeStageIndex;
                                        return (
                                            <div key={stage.id} className="relative z-10 flex flex-col items-center text-center px-2 group">
                                                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border-4 shadow-sm z-20 ${
                                                    isCompleted ? "bg-blue-600 border-blue-100 scale-100" : 
                                                    isCurrent ? "bg-white border-blue-600 ring-4 ring-blue-100 scale-110" : "bg-white border-slate-200"
                                                }`}>
                                                    {isCompleted && <CheckCircle2 className="h-6 w-6 text-white" />}
                                                    {isCurrent && <div className="w-3 h-3 rounded-full bg-blue-600 animate-ping"></div>}
                                                    {!isCompleted && !isCurrent && <div className="w-2 h-2 rounded-full bg-slate-200"></div>}
                                                </div>
                                                <div className="mt-6 space-y-1">
                                                    <p className={`text-[10px] font-black uppercase tracking-widest leading-tight transition-colors ${isCurrent ? "text-blue-600" : isCompleted ? "text-slate-700" : "text-slate-400"}`}>
                                                    {stage.label}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </CardContent>
                        </Card>
                      )
                  })}
                </section>
              )}

              {/* HISTORY SECTION (HANYA UNTUK YANG SUDAH SELESAI) */}
              {historyAppsList.length > 0 && (
                <section className="space-y-8">
                   <div className="flex items-center gap-4">
                      <div className="h-10 w-1.5 bg-slate-200 rounded-full"></div>
                      <h2 className="text-3xl font-black text-slate-400 uppercase tracking-tighter">
                        History
                      </h2>
                  </div>
                  
                  <div className="overflow-hidden border border-slate-100 rounded-2xl shadow-sm">
                    <table className="w-full text-left border-collapse bg-white">
                      <thead className="bg-slate-50/50">
                        <tr className="border-b border-slate-100">
                          <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest">Applied Position</th>
                          <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest">Application Date</th>
                          <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Final Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {historyAppsList.map((app, index) => {
                            const statusUpper = app.status ? app.status.toUpperCase() : "";
                            let badgeStyle = "bg-blue-100 text-blue-600";
                            if (statusUpper.includes("REJECT") || statusUpper.includes("NOT SELECTED")) badgeStyle = "bg-red-100 text-red-600";
                            else if (statusUpper.includes("HIRED") || statusUpper.includes("ACCEPTED")) badgeStyle = "bg-green-100 text-green-600";

                            return (
                                <tr key={app.id || index} className="border-b border-slate-50 hover:bg-slate-50 transition-all group">
                                    <td className="p-6 text-sm font-bold text-slate-700 group-hover:text-blue-600">
                                        {app.job_title}
                                    </td>
                                    <td className="p-6 text-sm font-medium text-slate-500">
                                        {app.applied_at ? format(new Date(app.applied_at), "dd MMM yyyy") : "-"}
                                    </td>
                                    <td className="p-6 text-right">
                                    <Badge className={`${badgeStyle} border-none px-4 py-1 font-black text-[9px] uppercase tracking-tighter`}>
                                        {app.status}
                                    </Badge>
                                    </td>
                                </tr>
                            )
                        })}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
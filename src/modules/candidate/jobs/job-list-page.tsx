"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, ChevronLeft, ChevronRight, Briefcase, Loader2, Zap, MapPin } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { QuickDropCV } from "@/components/custom/QuickDrop";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { jobService, JobVacancy } from "@/services/candidate/job-service";

const JobCard = ({ job }: { job: JobVacancy }) => {
  const categoryDisplay = job.categories || (job as any).category || "General";
  const quotaDisplay = job.quota ?? (job as any).quota_count ?? 0; // Default 0 kalau undefined
  const typeDisplay = (job.employment_type || "Full Time").replace(/_/g, " ").toLowerCase();
  

  const isActuallyOpen = quotaDisplay > 0 || job.status === 'PUBLISH';

  return (
    <Card className="border-slate-200 shadow-sm hover:shadow-md transition-all bg-white group h-full flex flex-col">
      <CardContent className="p-6 flex flex-col flex-1">
         <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
               <Briefcase className="w-6 h-6" />
            </div>
            <Badge variant="secondary" className="bg-slate-100 text-slate-600 capitalize">
              {typeDisplay}          
            </Badge>
         </div>
         
         <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-blue-600 transition-colors line-clamp-2">
            {job.position} 
         </h3>
         
         <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-4">
            {categoryDisplay}
         </p>
         
         <div className="flex items-center gap-2 text-[10px] text-slate-400 font-medium mb-6 mt-auto">
            {isActuallyOpen ? (
              <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                 <Zap className="w-3 h-3" /> {quotaDisplay > 0 ? `${quotaDisplay} Spots Left` : "Open Now"}
              </span>
            ) : (
              <span className="text-red-500 bg-red-50 px-2 py-0.5 rounded-full">Closed</span>
            )}
            <span>•</span>
            <span>Posted {new Date(job.created_at || new Date()).toLocaleDateString()}</span>
         </div>

         <div>
            <Link href={`/candidate/jobs/${job.job_vacancy_id}`} className="w-full">
              <Button className="w-full bg-slate-900 hover:bg-blue-600 transition-all font-bold">Details</Button>
            </Link>
         </div>
      </CardContent>
    </Card>
  );
};

const DIVISIONS = ["All Division", "Finance", "Creative", "Marketing", "Business", "HCGA", "IT", "Product", "Operations", "Supply Chain", "KOL"];

function JobListContent() {
  const [allJobs, setAllJobs] = useState<JobVacancy[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const searchParams = useSearchParams();

  // 1. Ruang Tunggu (Apa yang diketik/pilih user saat ini)
  const [tempSearch, setTempSearch] = useState("");
  const [tempTab, setTempTab] = useState("All Division");

  // 2. State Final (Hanya berubah pas klik Find)
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All Division");
  const [activeType, setActiveType] = useState("All Types");

  // --- TAMBAHKAN FUNGSI INI ---
  const handleFind = () => {
    setSearchQuery(tempSearch); // Pindahkan temp ke final
    setActiveTab(tempTab);     // Pindahkan temp ke final
  };

  // Fungsi untuk Tab Division di BAWAH (Langsung Update Tanpa Find)
  const handleTabClick = (div: string) => {
    setTempTab(div);    // Biar dropdown di atas ikut berubah
    setActiveTab(div);  // Langsung eksekusi filter
  };

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setIsLoading(true);
        const data = await jobService.getAllJobs();
        console.log("DATA JOBS:", data); 
        setAllJobs(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Gagal load jobs", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  useEffect(() => {
    const divisionParam = searchParams.get('division');
    if (divisionParam) {
        setActiveTab(decodeURIComponent(divisionParam));
    }
  }, [searchParams]);

  const filteredJobs = useMemo(() => {
    return allJobs.filter((job) => {
      const quotaVal = job.quota ?? (job as any).quota_count ?? 0;
      const isOpen = quotaVal > 0 || job.status === 'PUBLISH';
      
      if (!isOpen) return false; 
      const matchSearch = job.position.toLowerCase().includes(searchQuery.toLowerCase());

      if (activeTab !== "All Division") {
          const jobCategory = (job.categories || (job as any).category || "").toLowerCase();
          const targetTab = activeTab.toLowerCase();
          
          if (targetTab === "it") {
              if (!jobCategory.includes("information technology") && !jobCategory.includes("it")) return false;
          } else {
              if (!jobCategory.includes(targetTab)) return false;
          }
      }

      if (activeType !== "All Types") {
          const type = (job.employment_type || "").toLowerCase();
          if (activeType === "Fulltime") {
              if (!type.includes("full") && !type.includes("tetap")) return false;
          } else if (activeType === "Internship") {
              if (!type.includes("intern") && !type.includes("magang")) return false;
          }
      }

      return matchSearch;
    });
  }, [allJobs, searchQuery, activeTab, activeType]);

  return (
      <div className="container mx-auto px-4 max-w-6xl" id="job-list-section">
        {}
        <div className="max-w-4xl mx-auto -mt-8 relative z-20 mb-12">
           <div className="bg-white p-3 rounded-xl shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col md:flex-row gap-2 items-center">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input 
                    placeholder="Search position name..." 
                    className="pl-10 h-10 bg-slate-50/50 border-transparent hover:bg-slate-50 focus:bg-white transition-all rounded-lg text-sm font-medium placeholder:text-slate-400" 
                    value={tempSearch}
                    onChange={(e) => setTempSearch(e.target.value)}
                />
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <Select onValueChange={(val) => setTempTab(val)} value={tempTab}>
                  <SelectTrigger className="h-10 w-full md:w-[180px] bg-slate-50/50 border-transparent hover:bg-slate-50 rounded-lg text-[11px] font-bold uppercase text-slate-600 tracking-wide">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {DIVISIONS.map(d => <SelectItem key={d} value={d} className="text-xs">{d}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Button onClick={handleFind} className="h-10 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase text-[10px] tracking-widest rounded-lg shadow-md shadow-blue-200 transition-all">
                    Find
                </Button>
              </div>
           </div>
        </div>

        {}
        <div className="flex justify-center gap-2 mb-8">
             {["All Types", "Fulltime", "Internship"].map((type) => (
                 <button 
                    key={type} 
                    onClick={() => setActiveType(type)} 
                    className={`px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all ${activeType === type ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-400 border-slate-200 hover:border-slate-400 hover:text-slate-600"}`}
                 >
                    {type}
                 </button>
             ))}
        </div>
   
        {}
        <div className="flex overflow-x-auto pb-2 gap-6 mb-10 border-b border-slate-100 no-scrollbar justify-start md:justify-center">
             {DIVISIONS.map((div) => (
               <button 
                    key={div} 
                    onClick={() => handleTabClick(div)} 
                    className={`whitespace-nowrap pb-3 text-[11px] font-bold uppercase tracking-tight transition-all border-b-2 ${activeTab === div ? "border-blue-600 text-blue-600" : "border-transparent text-slate-400 hover:text-slate-600"}`}
               >
                   {div}
               </button>
             ))}
        </div>
   
        {}
        {isLoading ? (
            <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 animate-spin text-blue-600" /></div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {filteredJobs.length > 0 ? (
                  filteredJobs.map((job) => (<JobCard key={job.job_vacancy_id} job={job} />))
              ) : (
                  <div className="col-span-full text-center py-16 bg-white rounded-2xl border border-dashed border-slate-200">
                      <Briefcase className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                      <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">
                        No matching open roles found.
                      </p>
                  </div>
              )}
            </div>
        )}
        <QuickDropCV />
      </div>
  )
}

export default function JobListPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />
      <main className="flex-1 pb-10">
        <section className="relative py-20 lg:py-24 bg-slate-50 overflow-hidden border-b border-slate-100">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100 blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-100 blur-3xl opacity-50"></div>       
          <div className="container px-4 mx-auto relative z-10 space-y-4 text-center">
             <Badge variant="outline" className="px-4 py-1 text-blue-600 border-blue-200 bg-blue-50 uppercase tracking-widest font-bold text-[10px]">
                Join the Quest
             </Badge>
             <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 uppercase leading-none">
               Your Next Role Awaits
             </h1>
             <p className="text-lg text-slate-500 font-medium italic max-w-2xl mx-auto">
               Explore opportunities that match your professional background.
             </p>
          </div>
        </section>
        <Suspense fallback={<div className="text-center py-20"><Loader2 className="w-10 h-10 animate-spin mx-auto text-blue-600"/></div>}>
            <JobListContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
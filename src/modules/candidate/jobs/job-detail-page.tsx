"use client"; 

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation"; 
import { useAuth } from "@/providers/auth-provider";
import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Briefcase, Users, AlertCircle, Loader2 } from "lucide-react";
import { jobService, JobVacancy } from "@/services/candidate/job-service";

interface JobDetailModuleProps {
  id: string; 
}

export default function JobDetailModule({ id }: JobDetailModuleProps) {
  const { user } = useAuth();
  const router = useRouter();
  
  const [jobData, setJobData] = useState<JobVacancy | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log("DEBUG - ID dari Router:", id);

    const fetchDetail = async () => {
      if (!id || typeof id !== 'string') {
        console.warn("DEBUG - ID belum siap atau bukan string:", id);
        return;
      }
      
      try {
        setIsLoading(true);
        const data = await jobService.getJobById(id);
        setJobData(data);
        console.log("DEBUG - Data Job Berhasil Diambil:", data);
      } catch (error) {
        console.error("Gagal ambil detail job. Cek apakah IP BE sudah benar:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetail();
  }, [id]); 
  const handleApply = () => {
    if (!user) {
       router.push("/login");
    } else {
       router.push(`/candidate/jobs/${id}/apply`); 
    }
  };

  if (isLoading) {
    return (
        <div className="h-screen w-full flex items-center justify-center bg-slate-50">
            <Loader2 className="w-10 h-10 animate-spin text-blue-600"/>
        </div>
    );
  }

  if (!jobData) {
      return (
          <div className="h-screen flex flex-col items-center justify-center gap-4">
              <p>Job not found.</p>
              <Button onClick={() => router.push('/candidate/jobs')}>Back to List</Button>
          </div>
      )
  }

  const isOpen = jobData.quota && jobData.quota > 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
        <Button 
          variant="ghost" 
          className="mb-6 gap-2 text-slate-600 hover:text-slate-900" 
          onClick={() => router.push('/candidate/jobs')}
        >
            <ArrowLeft className="h-4 w-4" /> Back to Job Openings
        </Button>

        <section className="relative py-16 bg-slate-50 border-b border-slate-200 mb-8 -mt-8 mx-[-1rem] px-4 md:px-0">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-blue-100 blur-3xl opacity-40"></div>
            <div className="container mx-auto max-w-5xl relative z-10 text-center">
                <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200 px-4 py-1 font-bold uppercase text-[10px] tracking-widest">
                    {(jobData.employment_type || "Full Time").replace(/_/g, " ")}
                </Badge>
                <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 uppercase tracking-tighter leading-tight">
                    {jobData.position}
                </h1>
                <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-slate-500 text-sm font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-blue-500"/> {jobData.categories}
                    </span>
                    <span className={`flex items-center gap-2 ${isOpen ? 'text-emerald-600' : 'text-red-500'}`}>
                        <Users className="h-4 w-4"/> {isOpen ? `${jobData.quota} Slots Available` : 'Quota Full / Closed'}
                    </span>
                </div>
            </div>
        </section>

        <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
                <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-xl mb-4 text-slate-900 border-b pb-2">Job Description</h3>
                    <div className="text-slate-600 leading-relaxed mb-8 whitespace-pre-wrap text-sm md:text-base">
                        {jobData.description || "No description provided."}
                    </div>
                    
                    <h3 className="font-bold text-xl mb-4 text-slate-900 border-b pb-2">Requirements</h3>
                    <div className="text-slate-600 leading-relaxed whitespace-pre-wrap text-sm md:text-base">
                        {jobData.requirements}
                    </div>
                </div>
            </div>

            <div className="md:col-span-1">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 sticky top-24">
                    <h3 className="font-bold text-lg mb-2 text-slate-900 font-sans">Apply Now</h3>
                    <p className="text-sm text-slate-500 mb-6">Ready to take the next step? Submit your profile for this position.</p>
                    
                    {isOpen ? (
                        <Button 
                            className="w-full bg-blue-600 hover:bg-blue-700 py-6 font-bold shadow-lg shadow-blue-100 transition-all uppercase tracking-wider"
                            onClick={handleApply}
                        >
                            {user ? "Apply for this Job" : "Login to Apply"}
                        </Button>
                    ) : (
                        <div className="space-y-3">
                            <Button disabled className="w-full bg-slate-100 text-slate-400 border border-slate-200 py-6 font-medium cursor-not-allowed uppercase tracking-wider">
                                Position Closed
                            </Button>
                            <div className="bg-red-50 border border-red-100 rounded-lg p-3 flex items-start gap-2 text-xs text-red-600">
                                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                                <p>Sorry, this role is no longer accepting applications.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
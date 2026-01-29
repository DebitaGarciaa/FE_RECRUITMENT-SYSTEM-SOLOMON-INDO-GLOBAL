"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Search, Briefcase, Loader2, Zap, Clock } from "lucide-react"; 

import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { useAuth } from "@/providers/auth-provider";

import { jobService, JobVacancy } from "@/services/candidate/job-service";
import { applicationService } from "@/services/candidate/application-service";
import { profileService } from "@/services/candidate/profile-service"; 

// --- 1. PERBAIKAN INTERFACE (Agar tidak error TypeScript) ---
interface JobApplication {
  job_vacancy_id?: string; // Ubah jadi optional (?)
  id?: string;             // Jaga-jaga kalau BE kirim 'id'
  job_title: string;
  company_name: string;
  status: string;          // String biasa biar fleksibel
  applied_at: string;
  [key: string]: any;      // Allow field lain
}

// --- KOMPONEN JOB CARD (TIDAK DIUBAH) ---
const JobCard = ({ job }: { job: JobVacancy }) => {
  const categoryDisplay = job.categories || (job as any).category || "Uncategorized";
  const quotaDisplay = job.quota ?? (job as any).quota_count ?? 0;
  const typeDisplay = (job.employment_type || "Full Time").replace(/_/g, " ").toLowerCase();
  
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
         
         <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-6">
            {categoryDisplay}
         </p>
         
         <div className="flex items-center gap-4 text-[10px] text-slate-400 font-medium mb-4 mt-auto">
            {quotaDisplay > 0 ? (
               <span className="flex items-center gap-1 text-orange-500">
                  <Zap className="w-3 h-3" /> {quotaDisplay} Spots Left
               </span>
            ) : (
               <span className="text-slate-400">Open</span>
            )}
            <span className="flex items-center gap-1">
               <Clock className="w-3 h-3" /> {new Date(job.created_at || new Date()).toLocaleDateString()}
            </span>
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

// --- KOMPONEN INCOMPLETE PROFILE (TIDAK DIUBAH) ---
const IncompleteProfileState = () => (
  <section className="container mx-auto px-4 -mt-16 relative z-30 mb-12">
    <Card className="shadow-lg border-slate-200 rounded-2xl bg-white animate-in fade-in slide-in-from-bottom-4 duration-700">
      <CardHeader>
        <CardTitle className="text-2xl text-blue-600 font-bold uppercase tracking-tight">Complete Your Profile</CardTitle>
        <CardDescription className="text-slate-500 font-medium italic">
           You cannot apply for jobs yet. Please complete all your personal & education details first.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-bold text-slate-700"><span>Profile Completion</span><span>Incomplete</span></div>
          <Progress value={20} className="h-3 bg-slate-100" />
        </div>
        <Link href="/complete-profile-form"> 
          <Button className="w-full bg-blue-600 py-6 font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
            Complete Profile Now
          </Button>
        </Link>
      </CardContent>
    </Card>
  </section>
);

// --- KOMPONEN ZERO APPLICATION (TIDAK DIUBAH) ---
const ZeroApplicationState = () => (
  <section className="container mx-auto px-4 -mt-16 relative z-30 mb-12 text-center">
    <div className="bg-white rounded-2xl shadow-lg p-16 border border-slate-100 animate-in fade-in zoom-in duration-500">
      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
        <Search className="h-10 w-10 text-slate-300" />
      </div>
      <h2 className="text-3xl font-bold text-slate-900 mb-2 uppercase tracking-tighter">No Applications Yet</h2>
      <p className="text-slate-500 mb-8 max-w-md mx-auto italic font-medium">Your profile is ready! Start your journey today.</p>
      <Link href="/candidate/jobs">
        <Button className="bg-slate-900 px-10 py-6 font-bold uppercase tracking-widest hover:bg-black transition-all shadow-lg">
          Explore All Jobs
        </Button>
      </Link>
    </div>
  </section>
);

// --- 2. PERBAIKAN DESAIN TRACKING (Agar Sesuai Gambar) ---
const ActiveApplicationState = ({ application }: { application: JobApplication }) => {
  // Logic Progress
  const getProgress = (status: string) => {
    const s = status.toUpperCase();
    if (s === 'APPLIED') return 10;
    if (s.includes('SCREENING') || s.includes('REVIEW')) return 25;
    if (s.includes('TEST') || s.includes('IST') || s.includes('DISC')) return 50;
    if (s.includes('INTERVIEW')) return 75;
    if (s.includes('OFFERING') || s.includes('ACCEPTED')) return 100;
    if (s.includes('REJECTED')) return 100;
    return 10;
  };

  const progressValue = getProgress(application.status);
  const statusLabel = application.status.replace(/_/g, " "); // Hapus underscore

  return (
      <section className="container mx-auto px-4 -mt-20 relative z-30 mb-12">
        {/* Label Application Tracking di atas card */}
        <h2 className="text-blue-900 font-bold uppercase tracking-wider mb-2 drop-shadow-sm ml-1">
            Application Tracking
        </h2>

        {/* Card Putih Polos sesuai desain */}
        <div className="bg-white rounded-lg shadow-md p-8 border border-slate-200">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                <div>
                    {/* Judul Job Biru Besar */}
                    <h3 className="font-extrabold text-2xl md:text-3xl text-blue-900 uppercase tracking-tight">
                        {application.job_title}
                    </h3>
                    {/* Nama Company Abu-abu */}
                    <p className="text-slate-500 font-medium text-sm italic mt-1">
                        {application.company_name}
                    </p>
                </div>
                
                {/* Badge Status Oval Biru Gelap */}
                <Badge className="bg-[#0f172a] hover:bg-[#1e293b] text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                    {statusLabel}
                </Badge>
            </div>

            {/* Progress Bar Custom (Sesuai Desain) */}
            <div className="space-y-2">
                {/* Label Progress Kiri-Kanan */}
                <div className="flex justify-between text-xs font-bold text-slate-500">
                    <span>Progress</span>
                    <span>Progress</span>
                    <span>Progress</span>
                </div>
                
                {/* Batang Progress dengan Border */}
                <div className="h-3 w-full bg-transparent rounded-full border border-slate-400 overflow-hidden relative">
                    <div 
                        className="h-full bg-slate-300 rounded-full transition-all duration-1000"
                        style={{ width: `${progressValue}%` }}
                    />
                </div>
            </div>
        </div>
    </section>
  );
};

export default function CandidateDashboardPage() {
  const { user } = useAuth(); 
  
  const [allJobs, setAllJobs] = useState<JobVacancy[]>([]); 
  const [myApplications, setMyApplications] = useState<JobApplication[]>([]);
  const [fullProfile, setFullProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setIsLoading(true);
        
        try {
           const profileData = await profileService.getProfile();
           setFullProfile(profileData);
        } catch (e) {
           console.error("Gagal ambil profil lengkap", e);
           setFullProfile(null); 
        }

        const jobsData = await jobService.getAllJobs();
        if (jobsData) setAllJobs(Array.isArray(jobsData) ? jobsData : []);

        const userId = user?.id || (user as any)?.users_id; 
        if (userId) {
          const appsData = await applicationService.getMyApplications(userId);
          // 3. FIX SORTING LOGIC (Pastikan field applied_at valid)
          const sortedApps = Array.isArray(appsData) ? appsData.sort((a, b) => 
            new Date(b.applied_at || new Date()).getTime() - new Date(a.applied_at || new Date()).getTime()
          ) : [];
          setMyApplications(sortedApps);
        }

      } catch (error) {
        console.error("Dashboard error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
        fetchAllData();
    }
  }, [user]);

  const { latestJobs, hotJobs } = useMemo(() => {
    if (allJobs.length === 0) return { latestJobs: [], hotJobs: [] };

    const sortedByDate = [...allJobs].sort((a, b) => 
      new Date(b.created_at || '').getTime() - new Date(a.created_at || '').getTime()
    );
    const latest = sortedByDate.slice(0, 2); 

    const leftovers = sortedByDate.slice(2); 
    const sortedByQuota = [...leftovers].sort((a, b) => (b.quota || 0) - (a.quota || 0));
    const hot = sortedByQuota.slice(0, 2);

    return { latestJobs: latest, hotJobs: hot };
  }, [allJobs]);


  const isProfileComplete = React.useMemo(() => {
    if (!fullProfile) return false;
    
    const requiredFields = [
        'gender',
        'phone_number',
        'birth_date',
        'birth_place',
        'education_level',
        'major',
        'city',
        'institution'
    ];

    const missingFields = requiredFields.filter(field => !fullProfile[field]);

    if (missingFields.length > 0) {
        return false;
    }
    return true;
  }, [fullProfile]);

  const latestApplication = myApplications.length > 0 ? myApplications[0] : null;
  const firstName = (user as any)?.full_name 
    ? (user as any).full_name.split(" ")[0] 
    : (user?.name || "Candidate");

  if (isLoading) {
    return (
        <div className="h-screen w-full flex items-center justify-center bg-slate-50">
            <Loader2 className="w-10 h-10 animate-spin text-blue-600"/>
        </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans relative">
      <Navbar />
      <main className="flex-1 pb-16">
        {/* HERO SECTION */}
        <section className="relative py-20 lg:py-24 bg-slate-50 overflow-hidden border-b border-slate-100">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100 blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-100 blur-3xl opacity-50"></div>       
            <div className="container px-4 mx-auto relative z-10 space-y-4 text-center">
                <Badge variant="outline" className="px-4 py-1 text-blue-600 border-blue-200 bg-blue-50 uppercase tracking-widest font-bold text-[10px]">Candidate Dashboard</Badge>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 uppercase leading-none">HI, {firstName}!</h1>
                <p className="text-lg text-slate-500 font-medium italic max-w-2xl mx-auto">
                    Start your career journey with Solomon Indo Global.
                </p>
            </div>
        </section>

        {/* LOGIC DISPLAY (Sudah Benar) */}
        {!isProfileComplete ? (
          <IncompleteProfileState />
        ) : latestApplication ? (
          <ActiveApplicationState application={latestApplication} />
        ) : (
          <ZeroApplicationState />
        )}

        <div className="container mx-auto px-4 mb-20 mt-12 space-y-12">
            
            {/* HOT JOBS SECTION */}
            {hotJobs.length > 0 && (
                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <h2 className="text-2xl font-bold text-slate-900 tracking-tight uppercase">🚀 Hot Opportunities</h2>
                        <span className="text-[10px] bg-orange-100 text-orange-600 px-2 py-1 rounded-full font-bold border border-orange-200">Mass Hiring</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {hotJobs.map((job) => (
                            <JobCard key={job.job_vacancy_id} job={job} />
                        ))}
                    </div>
                </section>
            )}

            {/* FRESH JOBS SECTION */}
            <section>
                <div className="flex justify-between items-end mb-6">
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold text-slate-900 tracking-tight uppercase">🔥 Freshly Posted</h2>
                        <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-1 rounded-full font-bold border border-blue-200">New</span>
                    </div>
                    <Link href="/candidate/jobs" className="text-blue-600 text-sm font-bold hover:underline uppercase tracking-widest">View All</Link>
                </div>
                
                {latestJobs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {latestJobs.map((job) => (
                            <JobCard key={job.job_vacancy_id} job={job} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10 bg-white border border-dashed rounded-xl text-slate-500 italic">
                        {hotJobs.length === 0 && "No jobs available at the moment."}
                    </div>
                )}
            </section>
        </div>

      </main>
      <Footer />
    </div>
  );
}
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link"; 
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, Briefcase, CheckCircle2, Users, Trophy, 
  Layers, Zap, FileText, MessageSquare, Search, MapPin 
} from "lucide-react";
import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";

import { jobService, JobVacancy } from "@/services/candidate/job-service";

const HeroSection = () => (
  <section id="hero" className="relative py-20 lg:py-24 bg-slate-50 overflow-hidden border-b border-slate-100">
    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100 blur-3xl opacity-50"></div>
    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-100 blur-3xl opacity-50"></div>

    <div className="container px-4 mx-auto relative z-10 text-center space-y-6">
      <Badge variant="outline" className="px-4 py-1 text-blue-600 border-blue-200 bg-blue-50 uppercase tracking-widest font-bold text-[10px]">
        We are hiring!
      </Badge>
      
      <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-900 uppercase leading-none max-w-4xl mx-auto">
        Your Potential, <span className="text-blue-600">Unleashed</span>
      </h1>
      
      <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl mx-auto italic leading-relaxed">
        Stop dreaming about the future. Start building it with us at PT Solomon Indo Global.
        Join a team that values innovation and impact.
      </p>
      
      <div className="flex justify-center gap-4 pt-4">
        <Link href="#roles">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8 py-6 font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-blue-200 transition-all">
                Explore Jobs
            </Button>
        </Link>
        <Link href="#stats">
            <Button variant="outline" size="lg" className="px-8 py-6 font-bold uppercase tracking-wider rounded-xl border-slate-300 text-slate-600 hover:bg-slate-100 transition-all">
                Learn More
            </Button>
        </Link>
      </div>
    </div>
  </section>
);

const StatsSection = () => {
  const stats = [
    { label: "New Opportunities", value: "50+", icon: Briefcase },
    { label: "Active Employees", value: "250+", icon: Users },
    { label: "Collaborative Teams", value: "7", icon: Users },
    { label: "Annual Growth", value: "40%", icon: Trophy },
  ];

  return (
    <section id="stats" className="py-12 bg-white -mt-8 relative z-20">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <Card key={idx} className="border-none shadow-md bg-slate-50 hover:bg-white hover:shadow-lg transition-all text-center py-6">
              <div className="flex justify-center mb-3 text-blue-600">
                <stat.icon size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900">{stat.value}</h3>
              <p className="text-sm text-slate-500 font-medium uppercase tracking-wide mt-1">{stat.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const CultureSection = () => {
  const cultures = [
    { title: "Cross-Domain Experience", desc: "Work on diverse projects across various industries.", icon: Layers },
    { title: "Inspiring Colleagues", desc: "Collaborate with talented individuals who support you.", icon: Users },
    { title: "Own Your Impact", desc: "Your work directly influences the company's success.", icon: Zap },
  ];

  return (
    <section id="culture" className="py-20 bg-slate-50">
      <div className="container px-4 mx-auto text-center">
        <h2 className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">Why Join Us?</h2>
        <h3 className="text-3xl font-bold text-slate-900 mb-12">Our SOLID Culture.</h3>
        
        <div className="grid md:grid-cols-3 gap-8">
          {cultures.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-50 rounded-full mx-auto mb-6 flex items-center justify-center">
                 <item.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold mb-3">{item.title}</h4>
              <p className="text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const steps = [
    { num: 1, title: "Apply", desc: "Submit your profile", icon: FileText },
    { num: 2, title: "Screening", desc: "Review by HR", icon: Search },
    { num: 3, title: "Interview", desc: "Meet the team", icon: MessageSquare },
    { num: 4, title: "Hired", desc: "Welcome aboard!", icon: CheckCircle2 },
  ];

  return (
    <section id="process" className="py-20 bg-white">
      <div className="container px-4 mx-auto text-center">
        <h3 className="text-3xl font-bold text-slate-900 mb-2">Ready to Apply?</h3>
        <p className="text-slate-500 mb-16">Here is What Happens Next.</p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 relative">
             <div className="hidden md:block absolute top-1/2 left-10 right-10 h-0.5 bg-slate-100 -z-10 -translate-y-8"></div>

          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center max-w-[150px]">
              <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center mb-4 shadow-sm border border-slate-200 z-10">
                <step.icon className="w-8 h-8 text-slate-700" />
              </div>
              <h4 className="font-bold text-lg">{step.num}. {step.title}</h4>
              <p className="text-xs text-slate-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Komponen Card Job untuk Landing Page (Disesuaikan dengan Data JobVacancy)
const JobCard = ({ job }: { job: JobVacancy }) => (
    <Card className="flex flex-col h-full hover:border-blue-300 transition-colors group">
        <CardHeader>
            <div className="w-10 h-10 rounded bg-blue-50 flex items-center justify-center mb-2 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                 <Briefcase className="h-5 w-5" />
            </div>
            <CardTitle className="text-lg line-clamp-1">{job.position}</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 space-y-2">
            <Badge variant="secondary" className="mr-2 capitalize">{(job.employment_type || 'Full Time').replace(/_/g, " ").toLowerCase()}</Badge>
            <div className="flex items-center text-sm text-slate-500 mt-2">
                <MapPin className="h-3 w-3 mr-1" /> {job.categories || "General"}
            </div>
            <div className="text-xs text-slate-400 mt-1">
                Posted {new Date(job.created_at || '').toLocaleDateString()}
            </div>
        </CardContent>
        <CardFooter>
            <Link href={`/candidate/jobs/${job.job_vacancy_id}`} className="w-full">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">View & Apply</Button>
            </Link>
        </CardFooter>
    </Card>
);

const OpenRolesSection = () => {
    // STATE: Simpan data jobs dinamis
    const [jobs, setJobs] = useState<JobVacancy[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // FETCH DATA 4 TERBARU
    useEffect(() => {
        const fetchLatestJobs = async () => {
            try {
                // Gunakan fungsi getLatestJobs yang limit=4
                const data = await jobService.getLatestJobs();
                setJobs(data);
            } catch (error) {
                console.error("Gagal ambil latest jobs", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchLatestJobs();
    }, []);

    return (
        <section id="roles" className="py-20 bg-slate-50">
            <div className="container px-4 mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
                    <div>
                        <h3 className="text-3xl font-bold text-slate-900">Roles We&apos;re Hiring For</h3>
                        <p className="text-slate-500 mt-2">Check out our feature openings coming now</p>
                    </div>
                    <Link href="/candidate/jobs">
                        <Button variant="outline" className="gap-2">
                            View All Jobs <ArrowRight className="h-4 w-4"/>
                        </Button>
                    </Link>
                </div>

                {isLoading ? (
                    <div className="flex justify-center py-10">
                        <span className="text-slate-400 italic">Loading openings...</span>
                    </div>
                ) : jobs.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {jobs.map((job) => (
                            <JobCard key={job.job_vacancy_id} job={job} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10 text-slate-500 italic">
                        No active openings at the moment. Please check back later.
                    </div>
                )}
            </div>
        </section>
    );
};

export default function CandidateLandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <CultureSection />
        <ProcessSection />
        <OpenRolesSection />
      </main>
      <Footer />
    </div>
  );
}
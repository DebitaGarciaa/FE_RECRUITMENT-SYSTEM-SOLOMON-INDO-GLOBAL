"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { QuickDropCV } from "@/components/custom/QuickDrop";

const ALL_DIVISIONS = [
  {
    id: 1,
    title: "Finance Accounting Tax",
    description: "Guardians of our financial health. We ensure compliance, manage assets, and drive strategic financial growth.",
    tags: [
        { name: "Finance Manager", jobId: "fin-1" },
        { name: "Finance Staff", jobId: "fin-2" }
    ],
  },
  {
    id: 2,
    title: "Creative & Brand",
    description: "The soul of our visual identity. We craft compelling stories, visuals, and campaigns that resonate with our audience.",
    tags: [
        { name: "Brand & Creative Manager", jobId: "cb-1" },
        { name: "Content Creator Lead", jobId: "cb-2" },
        { name: "Content Creator", jobId: "cb-3" },
        { name: "Graphic Design Lead", jobId: "cb-4" },
        { name: "Graphic Designer", jobId: "cb-5" },
        { name: "Copywriter", jobId: "cb-6" },
        { name: "Socmed Specialist", jobId: "cb-7" },
        { name: "Brand Activation", jobId: "cb-8" }
    ],
  },
  {
    id: 3,
    title: "Marketing",
    description: "Driving growth and engagement across all channels. From CRM to Live Shopping, we connect products with people.",
    tags: [
        { name: "Marketing Manager", jobId: "mkt-1" },
        { name: "Marketplace Lead", jobId: "mkt-2" },
        { name: "TikTok Tokopedia Lead", jobId: "mkt-3" },
        { name: "Marketplace Specialist", jobId: "mkt-4" },
        { name: "Marketplace Admin Freelance", jobId: "mkt-5" },
        { name: "CRM Supervisor", jobId: "mkt-6" },
        { name: "Customer Sevice CRM", jobId: "mkt-7" },
        { name: "CRM Staff", jobId: "mkt-8" },
        { name: "Freelance", jobId: "mkt-9" },
        { name: "Advertiser", jobId: "mkt-10" },
        { name: "Host Live Supervisor", jobId: "mkt-11" },
        { name: "Host Live", jobId: "mkt-12" },
        { name: "Host Live Freelance", jobId: "mkt-13" }
    ],
  },
  {
    id: 4,
    title: "Commercial Business",
    description: "Building strong relationships and expanding our market reach through strategic B2B and B2C partnerships.",
    tags: [
        { name: "Account Manager", jobId: "com-1" },
        { name: "Sales Staff", jobId: "com-2" },
        { name: "Admin Sales", jobId: "com-3" }
    ],
  },
  {
    id: 5,
    title: "HCGA (Human Capital & General Affair)",
    description: "People are our greatest asset. We build culture, manage talent, and ensure smooth operational facilities.",
    tags: [
        { name: "HCGA Manager", jobId: "hc-1" },
        { name: "HCGA Staff", jobId: "hc-2" }
    ],
  },
  {
    id: 6,
    title: "Product Innovation Development",
    description: "Innovating for the future. We research, design, and develop products that solve real problems.",
    tags: [
        { name: "PID Supervisor", jobId: "pid-1" },
        { name: "Product Designer", jobId: "pid-2" }
    ],
  },
  {
    id: 7,
    title: "Information Technology",
    description: "Enabling business through technology. We build robust systems, websites, and provide technical support.",
    tags: [
        { name: "IT Supervisor", jobId: "it-1" },
        { name: "Website Developer", jobId: "it-2" },
        { name: "IT Support", jobId: "it-3" }
    ],
  },
  {
    id: 8,
    title: "E-Commerce",
    description: "Optimizing the digital shopping experience. We manage online stores to ensure seamless transactions.",
    tags: [
        { name: "E-Commerce Manager", jobId: "eco-1" },
        { name: "Marketplace Specialist", jobId: "eco-2" },
        { name: "Host Live Freelance", jobId: "eco-3" }
    ],
  },
  {
    id: 9,
    title: "Supply Chain Management",
    description: "The backbone of our operations. From warehousing to logistics, we ensure products arrive on time.",
    tags: [
        { name: "SCM Manager", jobId: "scm-1" },
        { name: "SCM Supervisor", jobId: "scm-2" },
        { name: "Warehouse Staff", jobId: "scm-3" },
        { name: "Admin Warehouse", jobId: "scm-4" },
        { name: "Admin Logistik", jobId: "scm-5" }
    ],
  },
  {
    id: 10,
    title: "KOL & Affiliate",
    description: "Amplifying our voice through key opinion leaders and affiliate networks.",
    tags: [
        { name: "KOL Affiliate Manager", jobId: "kol-1" },
        { name: "KOL Specialist", jobId: "kol-2" },
        { name: "Affiliate Specialist", jobId: "kol-3" }
    ],
  },
];

const HeroSection = () => (
    <section className="relative py-20 lg:py-24 bg-slate-50 overflow-hidden border-b border-slate-100">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100 blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-100 blur-3xl opacity-50"></div>      
        <div className="container px-4 mx-auto relative z-10 space-y-4 text-center">
            <Badge variant="outline" className="px-4 py-1 text-blue-600 border-blue-200 bg-blue-50 uppercase tracking-widest font-bold text-[10px]">Our Teams</Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 uppercase leading-none">Explore Our Divisions</h1>
            <p className="text-lg text-slate-500 font-medium italic max-w-2xl mx-auto">Find the team where you can grow. Learn about roles, culture, and what makes each division unique.</p>
        </div>
    </section>
);

const DivisionCard = ({ division }: { division: any }) => (
  <Card className="bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden mb-6">
    <CardContent className="p-8">
      <div className="flex flex-col md:flex-row gap-6 justify-between items-start">
        <div className="flex-1 space-y-4">
          <h3 className="text-2xl font-bold text-slate-900">{division.title}</h3>
          <p className="text-slate-600 leading-relaxed max-w-2xl">{division.description}</p>
          
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide mr-2">ROLES:</span>
            {division.tags.map((tag: any, idx: number) => (
               <Link key={idx} href={`/candidate/jobs/${tag.jobId}`}>
                   <Badge variant="secondary" className="bg-slate-100 text-slate-600 hover:bg-blue-100 hover:text-blue-600 cursor-pointer transition-colors px-3 py-1 mb-1">
                     {tag.name}
                   </Badge>
               </Link>
            ))}
          </div>
        </div>

        <div className="w-full md:w-auto mt-4 md:mt-0 flex flex-col justify-end h-full">
            <Link href={`/candidate/jobs?division=${encodeURIComponent(division.title)}`}>
                <Button className="bg-[#1a1a1a] hover:bg-black text-white px-6 py-6 group w-full md:w-auto font-bold uppercase tracking-wider text-xs">
                    View Open Roles <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform"/>
                </Button>
            </Link>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default function AboutUsModule() {
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 5; 

  const totalPages = Math.ceil(ALL_DIVISIONS.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentDivisions = ALL_DIVISIONS.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 400, behavior: 'smooth' }); 
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans">
      <Navbar />
      <main className="flex-1 pb-20">
        <HeroSection />
        
        <div className="container mx-auto px-4 -mt-8 relative z-20 max-w-6xl">
            <div className="space-y-2">
                {currentDivisions.map((division) => (
                    <DivisionCard key={division.id} division={division} />
                ))}
            </div>
            
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-12 mb-8">
                  <Button variant="outline" size="icon" disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button key={page} variant={currentPage === page ? "default" : "outline"} className={currentPage === page ? "bg-black hover:bg-slate-800" : ""} onClick={() => handlePageChange(page)}>
                      {page}
                    </Button>
                  ))}
                  <Button variant="outline" size="icon" disabled={currentPage === totalPages} onClick={() => handlePageChange(currentPage + 1)}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
               </div>
            )}
           <QuickDropCV />
        </div>
      </main>
      <Footer />
    </div>
  );
}
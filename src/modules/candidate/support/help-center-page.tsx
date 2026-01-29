"use client";

import React from "react";
import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, HelpCircle, Mail } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function HelpCenterPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />
      
      <main className="flex-1 pb-20">
        {}
        <section className="relative py-20 lg:py-24 bg-slate-50 overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100 blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-100 blur-3xl opacity-50"></div>

            <div className="container px-4 mx-auto relative z-10 text-center max-w-3xl">
                <Badge variant="outline" className="mb-4 px-4 py-1 text-blue-600 border-blue-200 bg-blue-50">
                    Help & Support
                </Badge>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6">
                    How can we help you?
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                    Browse our comprehensive guide to navigating your career journey with Solomon Indo Global.
                </p>
                
                <div className="max-w-md mx-auto relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input 
                        placeholder="Search keywords (e.g., 'password', 'interview')..." 
                        className="pl-10 h-12 bg-white text-slate-900 border-slate-200 shadow-sm focus:ring-2 focus:ring-blue-100"
                    />
                </div>
            </div>
        </section>

        {}
        <div className="container mx-auto px-4 -mt-8 relative z-20">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <HelpCircle className="h-6 w-6 text-blue-600" /> Frequently Asked Questions
                </h2>

                <Accordion type="single" collapsible className="w-full space-y-2">
                    
                    {}
                    <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mt-4 mb-2">Account & Profile</div>
                    
                    <AccordionItem value="acc-1">
                        <AccordionTrigger>I forgot my password, how do I reset it?</AccordionTrigger>
                        <AccordionContent className="text-slate-600 leading-relaxed">
                            Click on the "Login" button at the top right corner, then select "Forgot Password?". Enter the email address you registered with, and we will send you a secure link to create a new password. The link expires in 60 minutes for your security.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="acc-2">
                        <AccordionTrigger>Can I update my CV/Resume after creating an account?</AccordionTrigger>
                        <AccordionContent className="text-slate-600 leading-relaxed">
                            Yes. Log in to your Dashboard, go to "My Profile" or "Settings", and you can upload a new version of your CV. However, for applications <strong>already submitted</strong>, the CV attached at the time of application will be used.
                        </AccordionContent>
                    </AccordionItem>

                    {}
                    <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mt-6 mb-2">Job Applications</div>

                    <AccordionItem value="app-1">
                        <AccordionTrigger>How do I apply for a job?</AccordionTrigger>
                        <AccordionContent className="text-slate-600 leading-relaxed">
                            Navigate to the "Job Openings" page, filter by your preferred division or role, and click "View & Apply". Read the requirements carefully. If you meet the criteria, click "Apply Now". You must be logged in to complete the process.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="app-2">
                        <AccordionTrigger>Can I apply for multiple positions at once?</AccordionTrigger>
                        <AccordionContent className="text-slate-600 leading-relaxed">
                            Yes, you can apply for multiple roles if you have the relevant skills. However, we strongly recommend focusing on the <strong>top 2 positions</strong> that best match your expertise to show clear career direction to our recruiters.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="app-3">
                        <AccordionTrigger>What file formats are accepted for CVs?</AccordionTrigger>
                        <AccordionContent className="text-slate-600 leading-relaxed">
                            We accept <strong>PDF</strong> files to ensure formatting stays consistent. The maximum file size is <strong>5MB</strong>. Please ensure your contact details (phone & email) are clearly visible in the document.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="app-4">
                        <AccordionTrigger>Can I withdraw my application?</AccordionTrigger>
                        <AccordionContent className="text-slate-600 leading-relaxed">
                            Yes. Go to "My Applications" in your dashboard. Find the active application and click "Withdraw". Please note that once withdrawn, you may not be able to re-apply for the exact same opening immediately.
                        </AccordionContent>
                    </AccordionItem>

                    {}
                    <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mt-6 mb-2">Recruitment Process</div>

                    <AccordionItem value="rec-1">
                        <AccordionTrigger>How long does the recruitment process take?</AccordionTrigger>
                        <AccordionContent className="text-slate-600 leading-relaxed">
                            The process typically takes <strong>2-4 weeks</strong> depending on the role and volume of applicants. It usually involves: CV Screening &#8594; HR Interview &#8594; User Interview/Technical Test &#8594; Offering.
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="rec-2">
                        <AccordionTrigger>Will I be notified if I am rejected?</AccordionTrigger>
                        <AccordionContent className="text-slate-600 leading-relaxed">
                            We strive to notify all candidates of their status. You can check the real-time status of your application (e.g., "Screening", "Interview", "Rejected") anytime in the "My Applications" menu on your dashboard.
                        </AccordionContent>
                    </AccordionItem>

                </Accordion>
            </div>

            {}
            <div className="text-center mt-12">
                <p className="text-slate-600 mb-4 font-medium">Have a specific question not covered here?</p>
                <a href="mailto:hello@solomonindoglobal.com?subject=Support Request - Candidate Help">
                    <Button variant="outline" className="gap-2 bg-white hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200">
                        <Mail className="h-4 w-4" /> Contact Recruitment Team
                    </Button>
                </a>
            </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
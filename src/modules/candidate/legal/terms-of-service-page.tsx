"use client";

import React from "react";
import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Badge } from "@/components/ui/badge";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />
      
      <main className="flex-1 pb-20">
        <section className="relative py-16 bg-slate-50 overflow-hidden border-b border-slate-200/60">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-50 blur-3xl opacity-50"></div>
            <div className="container px-4 mx-auto relative z-10 text-center">
                <Badge variant="secondary" className="mb-4 bg-white border border-slate-200 shadow-sm">Legal Document</Badge>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">Terms of Service</h1>
                <p className="text-slate-500">Effective Date: December 19, 2025</p>
            </div>
        </section>

        <div className="container mx-auto px-4 -mt-8 relative z-20">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 md:p-12 max-w-4xl mx-auto">
                <div className="prose prose-slate max-w-none text-slate-700 space-y-8 text-justify">
                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">1. Acceptance of Terms</h2>
                        <p className="leading-relaxed">
                            By creating an account, accessing, or using the PT Solomon Indo Global career site ("Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree, please do not use our Service.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">2. User Obligations & Conduct</h2>
                        <p className="leading-relaxed mb-2">You agree to:</p>
                        <ul className="list-disc pl-5 space-y-1 ml-4">
                            <li>Provide accurate, current, and complete information in your profile and job applications. Providing false information (e.g., fake education or experience) allows us to terminate your application immediately.</li>
                            <li>Maintain the security of your password and account credentials.</li>
                            <li>Use the Service only for lawful job-seeking purposes.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">3. Prohibited Activities</h2>
                        <p className="leading-relaxed">
                            You are prohibited from: (a) attempting to breach the security or authentication measures of the Service; (b) using automation software (bots) to apply for jobs; (c) uploading viruses or malicious code; or (d) posting content that is offensive, defamatory, or infringes on intellectual property rights.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">4. Intellectual Property</h2>
                        <p className="leading-relaxed">
                            All content on this site, including logos, text, graphics, and software, is the exclusive property of PT Solomon Indo Global. You may not reproduce, distribute, or create derivative works without our express written permission.
                        </p>
                    </section>
                    
                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">5. Disclaimer of Warranties</h2>
                        <p className="leading-relaxed">
                            The Service is provided on an "as is" basis. While we strive to match candidates with suitable roles, we do <strong>not guarantee</strong> that: (a) you will receive an interview or job offer; (b) the Service will be error-free or uninterrupted.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">6. Termination</h2>
                        <p className="leading-relaxed">
                            We reserve the right to suspend or terminate your account without prior notice if we believe you have violated these Terms, including submitting fraudulent documents or engaging in abusive behavior towards our staff.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">7. Governing Law</h2>
                        <p className="leading-relaxed">
                            These Terms are governed by the laws of the Republic of Indonesia. Any disputes arising from these Terms shall be resolved in the courts of Surabaya, Indonesia.
                        </p>
                    </section>
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
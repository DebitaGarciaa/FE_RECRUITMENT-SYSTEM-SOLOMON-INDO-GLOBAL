"use client";

import React from "react";
import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Badge } from "@/components/ui/badge";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />
      
      <main className="flex-1 pb-20">
        <section className="relative py-16 bg-slate-50 overflow-hidden border-b border-slate-200/60">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-50 blur-3xl opacity-50"></div>
            <div className="container px-4 mx-auto relative z-10 text-center">
                <Badge variant="secondary" className="mb-4 bg-white border border-slate-200 shadow-sm">Legal Document</Badge>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">Privacy Policy</h1>
                <p className="text-slate-500">Effective Date: December 19, 2025</p>
            </div>
        </section>

        <div className="container mx-auto px-4 -mt-8 relative z-20">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 md:p-12 max-w-4xl mx-auto">
                <div className="prose prose-slate max-w-none text-slate-700 space-y-8 text-justify">
                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">1. Introduction</h2>
                        <p className="leading-relaxed">
                            PT Solomon Indo Global ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, process, and safeguard your information when you use our recruitment platform. By accessing our services, you consent to the data practices described in this statement.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">2. Data We Collect</h2>
                        <p className="leading-relaxed mb-2">To facilitate the recruitment process, we collect the following categories of data:</p>
                        <ul className="list-disc pl-5 space-y-1 ml-4">
                            <li><strong>Identity Data:</strong> Full name, date of birth, gender, and photograph.</li>
                            <li><strong>Contact Data:</strong> Email address, phone number, and physical address.</li>
                            <li><strong>Professional Data:</strong> Curriculum Vitae (CV), employment history, educational background, portfolio, and certifications.</li>
                            <li><strong>Technical Data:</strong> IP address, browser type, and access times (collected via Cookies).</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">3. Purpose of Processing</h2>
                        <p className="leading-relaxed mb-2">We use your data strictly for recruitment purposes, including:</p>
                        <ul className="list-disc pl-5 space-y-1 ml-4">
                            <li>Evaluating your qualifications for available roles.</li>
                            <li>Communicating with you regarding interview schedules or application status.</li>
                            <li>Verifying your background and references (with your consent).</li>
                            <li>Improving our website's functionality and user experience.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">4. Data Retention</h2>
                        <p className="leading-relaxed">
                            We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected. If your application is unsuccessful, we may keep your data in our Talent Pool for up to <strong>2 years</strong> to consider you for future opportunities, unless you request deletion sooner.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">5. Data Sharing & Disclosure</h2>
                        <p className="leading-relaxed">
                            We do <strong>not</strong> sell your personal data. We may share your data with:
                        </p>
                        <ul className="list-disc pl-5 space-y-1 ml-4">
                            <li>Internal hiring managers and department heads within PT Solomon Indo Global.</li>
                            <li>Third-party service providers (e.g., psychometric test providers) strictly for recruitment assessment.</li>
                            <li>Law enforcement agencies if required by applicable law or court order.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">6. Your Rights</h2>
                        <p className="leading-relaxed">
                            You have the right to access, correct, update, or request deletion of your personal data at any time. You can manage your profile through the dashboard or contact us directly to exercise these rights.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3">7. Contact Us</h2>
                        <p className="leading-relaxed">
                            If you have questions regarding this policy or data handling practices, please contact our Data Protection Officer at: <br/>
                            <span className="text-blue-600 font-medium">hello@solomonindoglobal.com</span>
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
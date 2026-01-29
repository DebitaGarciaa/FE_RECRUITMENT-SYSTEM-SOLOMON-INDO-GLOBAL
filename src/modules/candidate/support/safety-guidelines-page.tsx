"use client";

import React from "react";
import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, AlertTriangle, Banknote, Lock, Mail, Globe } from "lucide-react";

export default function SafetyGuidelinesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />
      
      <main className="flex-1 pb-20">
        <section className="relative py-20 lg:py-24 bg-slate-50 overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-emerald-100 blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-100 blur-3xl opacity-50"></div>

            <div className="container px-4 mx-auto relative z-10 text-center max-w-3xl">
                <Badge variant="outline" className="mb-4 px-4 py-1 text-emerald-600 border-emerald-200 bg-emerald-50">
                    Trust & Safety
                </Badge>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6">
                    Safety Guidelines
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed font-medium">
                    Your safety is our priority. Please review these guidelines to protect yourself from recruitment fraud and phishing attempts.
                </p>
            </div>
        </section>

        <div className="container mx-auto px-4 -mt-8 relative z-20">
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
                
                {}
                <Card className="bg-white border-slate-200 shadow-sm hover:shadow-md transition-all hover:border-emerald-200">
                    <CardHeader className="flex flex-row items-center gap-4 pb-2">
                        <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
                            <Banknote className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-lg font-bold text-slate-900">1. Zero Cost Policy</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            PT Solomon Indo Global <strong>NEVER</strong> asks candidates to transfer money for any reason (administration fees, uniform costs, or "travel agency" reimbursements). If someone asks for money, it is a scam.
                        </p>
                    </CardContent>
                </Card>

                {}
                <Card className="bg-white border-slate-200 shadow-sm hover:shadow-md transition-all hover:border-blue-200">
                    <CardHeader className="flex flex-row items-center gap-4 pb-2">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                            <Mail className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-lg font-bold text-slate-900">2. Verify Email Domains</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Official recruitment emails ONLY come from <strong>@solomonindoglobal.com</strong>. <br/>
                            <span className="text-red-500 font-medium">Red Flag:</span> Emails from public domains like <em>recruitment.solomon@gmail.com</em> or <em>hr-solomon@yahoo.com</em> are FAKE.
                        </p>
                    </CardContent>
                </Card>

                {}
                <Card className="bg-white border-slate-200 shadow-sm hover:shadow-md transition-all hover:border-purple-200">
                    <CardHeader className="flex flex-row items-center gap-4 pb-2">
                        <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600">
                            <Globe className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-lg font-bold text-slate-900">3. Official Website</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Always ensure you are applying through our official career portal at <strong>career.solomonindoglobal.com</strong>. Do not input your personal data on suspicious third-party links sent via WhatsApp or Telegram.
                        </p>
                    </CardContent>
                </Card>

                {}
                <Card className="bg-white border-slate-200 shadow-sm hover:shadow-md transition-all hover:border-red-200">
                    <CardHeader className="flex flex-row items-center gap-4 pb-2">
                        <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-600">
                            <AlertTriangle className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-lg font-bold text-slate-900">4. Suspicious Urgency</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Scammers often pressure you to "act now" or "pay immediately" to secure a spot. Our official process is structured and professional; we never pressure candidates for instant financial decisions.
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-center max-w-3xl mx-auto relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl"></div>
                
                <div className="relative z-10">
                    <ShieldCheck className="h-12 w-12 mx-auto mb-4 text-emerald-400" />
                    <h2 className="text-2xl font-bold mb-4 text-white">Report Suspicious Activity</h2>
                    <p className="text-slate-300 mb-8 max-w-lg mx-auto leading-relaxed">
                        If you receive a suspicious job offer claiming to be from us, please do not respond. Forward the message or email to our fraud team immediately.
                    </p>
                    <a href="mailto:hello@solomonindoglobal.com?subject=REPORT FRAUD: Suspicious Job Offer">
                        <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8">
                            Report Fraud via Email
                        </Button>
                    </a>
                </div>
            </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
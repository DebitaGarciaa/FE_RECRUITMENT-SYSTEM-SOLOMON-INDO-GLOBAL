"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Users, Clock, ArrowRight } from "lucide-react";

export const JobCard = ({ job, isDashboard = false }: { job: any, isDashboard?: boolean }) => {
  const applicants = job.quota_count || 0;
  const slots = job.quota || job.slots;
  const remaining = slots - applicants;
  
  const isHighChance = applicants < slots;

  return (
    <Card className="group hover:border-blue-500 hover:shadow-xl transition-all duration-300 flex flex-col h-full border-slate-200 bg-white overflow-hidden rounded-2xl">
      <CardHeader className="p-6 pb-4">
        <div className="flex justify-between items-start gap-4 mb-2">
          <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-bold text-[10px] px-2 py-0.5 tracking-wider uppercase">
            {job.type}
          </Badge>
          {isDashboard && isHighChance && (
            <Badge className="bg-orange-100 text-orange-600 border-none text-[10px] font-bold animate-pulse">
              🔥 HIGH CHANCE
            </Badge>
          )}
        </div>
        <div className="space-y-1">
          <h3 className="font-bold text-xl text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
            {job.position || job.title}
          </h3>
          <p className="text-sm font-medium text-slate-500 flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-blue-500" /> 
            {job.category || job.division}
          </p>
        </div>
      </CardHeader>

      <CardContent className="px-6 flex-1 space-y-4">
        <div className="flex flex-wrap gap-3">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold border ${
            isHighChance ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-slate-50 text-slate-600 border-slate-100'
          }`}>
            <Users className="w-3.5 h-3.5" />
            {remaining} {remaining <= 1 ? 'Slot' : 'Slots'} Remaining
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-50 text-slate-400 border border-slate-100">
            <Clock className="w-3.5 h-3.5" />
            {job.publishDate || job.postedDate || 'Just now'}
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-2">
        <Button asChild className="w-full bg-slate-900 hover:bg-blue-600 text-white font-bold h-12 rounded-xl transition-all shadow-lg hover:shadow-blue-200 group/btn">
          <Link href={`/candidate/jobs/${job.id}`}>
            View Details 
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
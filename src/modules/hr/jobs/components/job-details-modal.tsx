'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { 
  Dialog, 
  DialogContent, 
  DialogTitle, 
  DialogDescription  
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface JobDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobData: any; 
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onStatusChange?: (id: string, currentStatus: string) => void;
}

export function JobDetailsModal({ 
  isOpen, 
  onClose, 
  jobData, 
  onEdit, 
  onDelete,
  onStatusChange 
}: JobDetailsModalProps) {
  
  const router = useRouter(); 

  if (!jobData) return null;

  // DATA MAPPING
  const hiredCount = jobData.quota_count || 0; 
  const quota = jobData.quota || 0;
  const applicantCount = jobData._count?.job_applications || 0;
  
  const progressPercentage = quota > 0 ? Math.min((hiredCount / quota) * 100, 100) : 0;
  const jobId = jobData.job_vacancy_id || jobData.id;

  const getStatusStyles = (status: string) => {
    const s = status?.toUpperCase() || '';
    if (s === 'PUBLISHED' || s === 'OPEN') return 'bg-green-50 text-green-700 border-green-200';
    if (s === 'CLOSED') return 'bg-red-50 text-red-700 border-red-200';
    return 'bg-slate-100 text-slate-700 border-slate-200';
  };

  const getPostedDate = () => {
    if (jobData.status === 'DRAFT') return '-';
    const dateStr = jobData.created_at;
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-GB', {
      day: 'numeric', month: 'long', year: 'numeric'
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[85vh] flex flex-col gap-0 p-0 overflow-hidden bg-white border border-slate-200 shadow-xl sm:rounded-xl"> 
        
        <DialogDescription className="sr-only">
          Details for job vacancy: {jobData.position}
        </DialogDescription>

        {/* HEADER */}
        <div className="px-6 py-5 border-b border-slate-100 shrink-0 relative pr-12"> 
          <div className="flex flex-col gap-2 items-start">
            <DialogTitle className="text-xl font-bold leading-tight text-slate-900 uppercase">
              {jobData.position} <span className="font-normal normal-case text-slate-500">- {jobData.categories || jobData.category}</span>
            </DialogTitle>
            <div className={`inline-flex items-center px-3 py-0.5 rounded-full border text-xs font-semibold ${getStatusStyles(jobData.status)}`}>
              {jobData.status || 'DRAFT'}
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="px-6 py-6 space-y-4 overflow-y-auto flex-1 text-slate-900">
          {/* Statistik */}
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-slate-200 rounded-xl p-4 bg-white flex flex-col justify-between shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">HIRED (QUOTA)</p>
              <div>
                <p className="text-3xl font-bold mb-3 text-slate-900">
                  {hiredCount}<span className="text-slate-400 text-xl font-medium">/{quota}</span>
                </p>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${progressPercentage}%` }} />
                </div>
              </div>
            </div>
            <div className="border border-slate-200 rounded-xl p-4 bg-white flex flex-col justify-center shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">TOTAL APPLICANTS</p>
              <p className="text-4xl font-bold text-slate-900">{applicantCount}</p>
            </div>
          </div>

          {/* Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">TYPE</p>
              <p className="text-lg font-medium text-slate-900">{jobData.employmentType || "Full Time"}</p>
            </div>
            <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">POSTED</p>
              <p className="text-lg font-medium text-slate-900">{getPostedDate()}</p>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50">
            <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">JOB DESCRIPTION</h4>
            <p className="text-sm leading-relaxed whitespace-pre-wrap text-slate-700">{jobData.description || "No description provided."}</p>
          </div>
          <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50">
            <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">REQUIREMENTS</h4>
            <p className="text-sm leading-relaxed whitespace-pre-wrap text-slate-700">{jobData.requirements || "No requirements provided."}</p>
          </div>
        </div>

        {/* FOOTER ACTIONS */}
        <div className="px-6 py-5 bg-white border-t border-slate-100 shrink-0 space-y-3">
          
          {/* 🔥 FIX: ARAHKAN KE /hr/candidates (BUKAN APPLICANTS) */}
          <Button 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white border-transparent h-11 text-sm font-bold rounded-lg shadow-sm uppercase tracking-wide transition-all"
            onClick={() => {
                // Pastikan nama folder halaman kandidat kamu adalah 'candidates'
                router.push(`/hr/candidates?jobId=${jobId}`); 
                onClose();
            }}
          >
            View Applicants
          </Button>
          
          <div className="grid grid-cols-2 gap-3">
            <Button 
              className="w-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 h-10 text-sm font-semibold rounded-lg shadow-sm transition-all"
              onClick={() => onEdit && onEdit(jobId)}
            >
              Edit Post
            </Button>
            
            <Button 
              className={`w-full h-10 text-sm font-semibold rounded-lg border shadow-sm transition-all ${
                jobData.status === 'CLOSED' 
                  ? 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
                  : 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
              }`}
              onClick={() => onStatusChange && onStatusChange(jobId, jobData.status)}
            >
              {jobData.status === 'CLOSED' ? 'Re-Open Job' : 'Close Job'}
            </Button>
          </div>

          <Button 
            className="w-full bg-white border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 h-10 text-sm font-semibold rounded-lg shadow-sm transition-all"
            onClick={() => onDelete && onDelete(jobId)}
          >
            Delete Job Post
          </Button>
        </div>

      </DialogContent>
    </Dialog>
  );
}
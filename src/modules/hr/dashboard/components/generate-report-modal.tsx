'use client';

import * as React from 'react';
import { Download, Loader2 } from 'lucide-react';
import * as XLSX from 'xlsx';
import { format, subDays } from 'date-fns';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

// SERVICE
import { hrJobService } from '@/services/hr/job-service';
import { hrApplicantService } from '@/services/hr/applicant-service';

interface GenerateReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportType: string;
}

export function GenerateReportModal({ isOpen, onClose, reportType }: GenerateReportModalProps) {
  const [selectedJobPost, setSelectedJobPost] = React.useState('all');
  const [selectedDateRange, setSelectedDateRange] = React.useState('30days');
  const [selectedStatus, setSelectedStatus] = React.useState('all');
  
  const [jobs, setJobs] = React.useState<any[]>([]);
  const [isGenerating, setIsGenerating] = React.useState(false);

  React.useEffect(() => {
    if (isOpen) {
      hrJobService.getAllJobs().then(data => setJobs(data || []));
    }
  }, [isOpen]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    const toastId = toast.loading("Syncing database fields...");
    
    try {
      const rawApplicants = await hrApplicantService.getApplicants('all');
      
      const filteredBase = rawApplicants.filter((app: any) => {
        const matchJob = selectedJobPost === 'all' || (app.positionApplied || app.position) === selectedJobPost;
        const matchStatus = selectedStatus === 'all' || app.status?.toLowerCase() === selectedStatus.toLowerCase();
        
        let matchDate = true;
        if (app.appliedDate) {
            const appDate = new Date(app.appliedDate);
            const now = new Date();
            if (selectedDateRange === '7days') matchDate = appDate >= subDays(now, 7);
            else if (selectedDateRange === '30days') matchDate = appDate >= subDays(now, 30);
            else if (selectedDateRange === '90days') matchDate = appDate >= subDays(now, 90);
        }
        return matchJob && matchStatus && matchDate;
      });

      if (filteredBase.length === 0) {
        toast.error("No candidates found.", { id: toastId });
        setIsGenerating(false);
        return;
      }

      const detailedData = await Promise.all(
        filteredBase.map(async (app: any) => {
          try {
            const detail = await hrApplicantService.getApplicantDetail(app.applicationId);
            // DEBUG: Hapus log ini jika sudah berhasil. 
            // Ini untuk melihat nama asli field dari Backend di Console browser.
            console.log("Data Detail dari BE:", detail); 
            return { ...app, ...detail }; 
          } catch { return app; }
        })
      );

      // 4. MAPPING FINAL (Universal Deep Mapping)
      const excelRows = detailedData.map((app: any) => {
        // Objek pembungkus data profil dari BE
        const profile = app.candidateProfile || app.candidate || app.personalInfo || app.profile || {};
        
        // Objek pembungkus data pendidikan (seringkali nested di BE)
        // Kita cari apakah ada array pendidikan atau objek education_level
        const edu = app.education || profile.education || (app.educations && app.educations[0]) || {};

        return {
          'Candidate Name': app.candidateName || app.name || profile.name || '-',
          'Position Applied': app.positionApplied || app.position || '-',
          'Applied Date': app.appliedDate ? format(new Date(app.appliedDate), 'dd MMM yyyy') : '-',
          'Current Status': app.status || '-',
          
          // --- DATA PERSONAL ---
          'Email': app.email || app.candidateEmail || profile.email || '-',
          'Phone': app.phone || app.phone_number || profile.phone || profile.phone_number || '-',
          
          // Menangkap variasi tanggal lahir
'Birth Date': (() => {
  const rawDate = app.dob || app.birth_date || app.birthDate || profile.dob || profile.birthDate;
  if (!rawDate || rawDate === '-') return '-';
  
  try {
    return format(new Date(rawDate), 'dd MMM yyyy');
  } catch (error) {
    return rawDate; // Jika gagal format, tampilkan apa adanya daripada error
  }
})(),          'Gender': app.gender || profile.gender || '-',
          'Domicile': app.domicile || app.city || app.address || profile.domicile || profile.city || '-',
          
          // --- PENDIDIKAN (Paling sering bermasalah karena nested) ---
          'Latest Education': app.education_level || app.lastEducation || app.educationLevel || profile.education_level || edu.level || edu.education_level || '-',
          'Major': app.major || app.major_study || profile.major || edu.major || edu.major_study || '-',
          'Institution': app.institution || app.institution_name || app.school_name || profile.institution || edu.institution || edu.school_name || '-',
          
// --- WORK EXPERIENCE (PENYESUAIAN FINAL BERDASARKAN RESPONSE BE) ---
          'Work Experience': (() => {
            const profile = app.candidateProfile || app.candidate || app.personalInfo || {};
            
            // 1. Daftar semua field potensial (Termasuk pengecekan nested)
            const possibleExpFields = [
              app.experiences, 
              app.workExperiences, 
              app.work_experiences,
              app.experience,
              app.candidateExperiences, // Tambahan: nama umum di NestJS
              profile.experiences,
              profile.workExperiences,
              profile.work_experiences,
              profile.experience_list
            ];

            // 2. Cari mana yang merupakan Array dan memiliki isi
            const foundArray = possibleExpFields.find(field => Array.isArray(field) && field.length > 0);

            if (foundArray) {
              return foundArray.map((exp: any) => {
                const title = exp.jobTitle || exp.job_title || exp.position || exp.role || 'Position';
                const company = exp.companyName || exp.company_name || exp.company || 'Company';
                return `${title} at ${company}`;
              }).join('; ');
            }

            // 3. Jika tidak ada array, cari apakah ada field string (teks biasa)
            const stringExp = app.experience_summary || profile.experience_summary || app.experience || profile.experience;
            if (typeof stringExp === 'string' && stringExp.trim().length > 5 && !stringExp.includes("No experience")) {
              return stringExp;
            }

            // 4. JIKA TETAP KOSONG (Berdasarkan screenshot image_aec6b1.png datanya memang tidak ada)
            // Kita beri return "No data in API" agar kamu bisa tunjukkan ke BE bahwa FE sudah siap menangkap, tapi datanya yang belum ada.
            return "-"; 
          })(),
                    // --- LINKS ---
          'CV Link': app.cvUrl || app.cv_file_path || profile.cv_file_path ? `${window.location.origin}${app.cvUrl || app.cv_file_path || profile.cv_file_path}` : 'Not Uploaded',
          'DISC Result': app.disc_answers || app.discResults ? 'Completed' : 'Not Taken',
          'IST Result': app.ist_file_path || app.ist_file ? 'Uploaded' : 'Not Uploaded',
          
          // --- NOTES ---
          'Latest HR Notes': app.quick_notes || app.notes || profile.notes || app.quickNotes || '-'
        };
      });

      const worksheet = XLSX.utils.json_to_sheet(excelRows);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Big Database");
      
      worksheet['!cols'] = Object.keys(excelRows[0] || {}).map(() => ({ wch: 25 }));
      XLSX.writeFile(workbook, `Recruitment_Master_Database_${format(new Date(), 'yyyy-MM-dd')}.xlsx`);

      toast.success("Big Database downloaded successfully!", { id: toastId });
      onClose();
    } catch (error) {
      toast.error("Generate failed.", { id: toastId });
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && !isGenerating && onClose()}>
      <DialogContent className="sm:max-w-[500px] bg-white">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Generate Recruitment Report</DialogTitle>
          <DialogDescription>Pilih kriteria untuk mengekspor database besar pelamar (.xlsx).</DialogDescription>
        </DialogHeader>

        <div className="grid gap-5 py-4 text-left">
          <div className="grid gap-2">
            <Label className="text-sm font-semibold">Job Post</Label>
            <Select value={selectedJobPost} onValueChange={setSelectedJobPost}>
              <SelectTrigger className="h-10"><SelectValue placeholder="All Job Positions" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Job Posts</SelectItem>
                {jobs.map((j: any) => <SelectItem key={j.id} value={j.position}>{j.position}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label className="text-sm font-semibold">Date Range</Label>
            <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
              <SelectTrigger className="h-10"><SelectValue placeholder="Select Period" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">Last 7 Days</SelectItem>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="90days">Last 3 Months</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label className="text-sm font-semibold">Applicant Status</Label>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="h-10"><SelectValue placeholder="All Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="CV Screening">CV Screening</SelectItem>
                <SelectItem value="DISC Test">DISC Test</SelectItem>
                <SelectItem value="IST Test">IST Test</SelectItem>
                <SelectItem value="HR Interview">HR Interview</SelectItem>
                <SelectItem value="User Interview">User Interview</SelectItem>
                <SelectItem value="Offering">Offering</SelectItem>
                <SelectItem value="Accepted">Accepted</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter className="gap-2 flex-col sm:flex-row">
          <Button variant="outline" onClick={onClose} disabled={isGenerating}>Cancel</Button>
          <Button onClick={handleGenerate} disabled={isGenerating} className="bg-slate-900 text-white gap-2">
            {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
            Generate & Download (.xlsx)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
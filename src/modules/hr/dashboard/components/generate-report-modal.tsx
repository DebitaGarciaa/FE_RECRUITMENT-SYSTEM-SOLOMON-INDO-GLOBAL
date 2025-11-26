'use client';

import * as React from 'react';
import { Download } from 'lucide-react';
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

// [REVISI] Definisikan Tipe Props agar siap menerima reportType
// Tipe ini harus sesuai dengan apa yang dikirim dari JobPostManagement.tsx
interface GenerateReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportType: string; // Menambahkan reportType sebagai string (atau 'JobPost' | 'Candidates' etc.)
}

export function GenerateReportModal({ isOpen, onClose, reportType }: GenerateReportModalProps) {
  // Tambahkan state lokal jika diperlukan untuk filter
  const [selectedJobPost, setSelectedJobPost] = React.useState('all');
  const [selectedDateRange, setSelectedDateRange] = React.useState('30days');
  const [selectedStatus, setSelectedStatus] = React.useState('all');

  // Contoh fungsi untuk menentukan judul dinamis
  const getModalTitle = () => {
    if (reportType === 'JobPost') {
      return 'Generate Job Post Report';
    }
    // Jika ada tipe lain di masa depan, tambahkan di sini
    return 'Generate Recruitment Report'; 
  };

  const handleGenerate = () => {
    // Implementasi logika generate/export data di sini
    console.log(`Generating report for type: ${reportType}`);
    console.log(`Filters: Job Post=${selectedJobPost}, Range=${selectedDateRange}, Status=${selectedStatus}`);
    // Setelah selesai, tutup modal
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] bg-white">
        <DialogHeader>
          {/* [REVISI] Menggunakan fungsi getModalTitle untuk judul dinamis */}
          <DialogTitle className="text-xl font-bold text-gray-900">
            {getModalTitle()}
          </DialogTitle>
          <DialogDescription className="text-gray-500 mt-1.5">
            Pilih kriteria untuk mengekspor data pelamar sebagai file Excel (.xlsx).
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-5 py-4">
          {/* Job Post Selection */}
          <div className="grid gap-2">
            <Label htmlFor="job-post" className="text-sm font-semibold text-gray-700">
              Job Post
            </Label>
            <Select defaultValue={selectedJobPost} onValueChange={setSelectedJobPost}>
              <SelectTrigger id="job-post" className="h-10">
                <SelectValue placeholder="Select Job Post" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Job Posts</SelectItem>
                <SelectItem value="frontend">Frontend Developer</SelectItem>
                <SelectItem value="backend">Backend Engineer</SelectItem>
                <SelectItem value="marketing">Marketing Lead</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date Range Selection */}
          <div className="grid gap-2">
            <Label htmlFor="date-range" className="text-sm font-semibold text-gray-700">
              Date Range
            </Label>
            <Select defaultValue={selectedDateRange} onValueChange={setSelectedDateRange}>
              <SelectTrigger id="date-range" className="h-10">
                <SelectValue placeholder="Select Date Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">Last 7 Days</SelectItem>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="90days">Last 3 Months</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Applicant Status Selection */}
          <div className="grid gap-2">
            <Label htmlFor="status" className="text-sm font-semibold text-gray-700">
              Applicant Status
            </Label>
            <Select defaultValue={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger id="status" className="h-10">
                <SelectValue placeholder="Select Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="new">New / Applied</SelectItem>
                <SelectItem value="interview">Interview</SelectItem>
                <SelectItem value="hired">Hired</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-3 sm:justify-end flex-col sm:flex-row">
          <Button 
            variant="outline" 
            onClick={onClose} 
            className="border-gray-300 text-gray-700 hover:bg-gray-50 w-full sm:w-auto"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleGenerate} // Panggil fungsi generate
            className="bg-[#0F172A] hover:bg-[#1E293B] text-white gap-2 w-full sm:w-auto"
          >
            <Download className="h-4 w-4" />
            Generate & Download
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
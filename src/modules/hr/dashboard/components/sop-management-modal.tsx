'use client';

import React, { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'; 
import { Button } from '@/components/ui/button';
import { UploadCloud, FileText, Loader2, BookOpen } from 'lucide-react';

import { hrDashboardService } from '@/services/hr/dashboard-service'; 

interface SopManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SopManagementModal({ isOpen, onClose }: SopManagementModalProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert("Hanya file PDF yang diperbolehkan!");
      return;
    }

    setIsUploading(true);

    try {
      const data = await hrDashboardService.uploadSop(file);
      
      if (data && data.url) {
         setPreviewUrl(data.url);
      } else {
         setPreviewUrl(URL.createObjectURL(file));
      }

      alert("SOP Berhasil diupload!");
      
    } catch (error: any) {
      console.error("Upload error:", error);
      const msg = error.response?.data?.message || "Gagal mengupload dokumen.";
      alert(msg);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[85vh] flex flex-col p-0 overflow-hidden">
        <DialogHeader className="px-6 py-4 border-b bg-white">
          <div className="flex justify-between items-center">
            <div>
                <DialogTitle className="flex items-center gap-2 text-xl">
                <BookOpen className="h-5 w-5 text-blue-600" />
                Panduan SOP Recruitment
                </DialogTitle>
                <DialogDescription>
                Dokumen standar operasional prosedur untuk HR Admin.
                </DialogDescription>
            </div>
            <div>
                <input 
                    type="file" 
                    accept="application/pdf" 
                    className="hidden" 
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                />
                <Button 
                    variant="outline" 
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="gap-2 border-dashed border-slate-300 hover:border-blue-500 hover:bg-blue-50"
                >
                    {isUploading ? <Loader2 className="h-4 w-4 animate-spin"/> : <UploadCloud className="h-4 w-4"/>}
                    {isUploading ? 'Uploading...' : 'Update SOP (PDF)'}
                </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 bg-slate-100 p-4 overflow-hidden relative">
          {previewUrl ? (
            <iframe 
                src={`${previewUrl}#toolbar=0`} 
                className="w-full h-full rounded-lg border shadow-sm bg-white"
                title="SOP Viewer"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-400">
                <FileText className="h-16 w-16 mb-4 opacity-20" />
                <p>Belum ada dokumen SOP yang diunggah.</p>
                <p className="text-sm">Silakan upload file PDF baru.</p>
            </div>
          )}
        </div>
        
        <DialogFooter className="px-6 py-3 border-t bg-white">
            <Button onClick={onClose} variant="ghost">Tutup</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
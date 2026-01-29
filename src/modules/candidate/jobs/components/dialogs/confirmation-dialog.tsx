import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { AlertCircle, FileText, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface ConfirmationDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => Promise<void> | void;
  data: any;
}

const FilePreviewItem = ({ label, file }: { label: string, file: any }) => {
  if (!file || !file[0]) return null; 

  return (
    <div className="space-y-1 w-full">
      <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-1">
        {label}
      </Label>
      <div className="grid grid-cols-[auto_1fr_auto] gap-3 items-center p-3 bg-blue-50/50 rounded-lg border border-blue-100 w-full">
        <FileText className="w-4 h-4 text-blue-600" />
        <span className="text-[11px] font-bold text-slate-700 truncate" title={file[0].name}>
          {file[0].name}
        </span>
        <CheckCircle2 className="w-3 h-3 text-green-500" />
      </div>
    </div>
  );
};

export function ConfirmationDialog({ isOpen, onOpenChange, onConfirm, data }: ConfirmationDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirmClick = async () => {
    // 🔍 LOG 1: Cek apakah tombol merespon klik
    console.log("🟢 [DIALOG] Tombol 'Yes Submit' DIKLIK!"); 
    
    try {
      setIsLoading(true);
      
      // 🔍 LOG 2: Cek apakah fungsi parent dipanggil
      console.log("🟢 [DIALOG] Memanggil onConfirm dari Parent..."); 
      
      await onConfirm(); 
      
      console.log("🟢 [DIALOG] Selesai memanggil onConfirm.");
    } catch (error) {
      console.error("🔴 [DIALOG] Error di dalam dialog:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md w-full rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <AlertCircle className="text-yellow-500 w-5 h-5 shrink-0" /> Confirm Submission
          </DialogTitle>
          <DialogDescription className="pt-2 font-medium text-left">
            Review your application summary and attached documents:
          </DialogDescription>
        </DialogHeader>
        
        {/* --- SUMMARY SECTION (Sama seperti sebelumnya) --- */}
        <div className="space-y-4 pt-4 text-sm w-full">
          <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100 shadow-inner w-full">
            <div className="flex justify-between border-b border-slate-200 pb-2">
              <span className="text-slate-400 font-bold uppercase text-[9px]">Level:</span>
              <span className="font-bold text-slate-700 capitalize text-right">
                {data?.experienceLevel?.replace('_', ' ') || '-'}
              </span>
            </div>
            <div className="flex justify-between items-center gap-2">
              <span className="text-slate-400 font-bold uppercase text-[9px] shrink-0">Exp Salary:</span>
              <span className="font-bold text-slate-700 text-right truncate">
                Rp {Number(data?.expectedSalary || 0).toLocaleString()}
              </span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
             <FilePreviewItem label="Curriculum Vitae" file={data?.cvFile} />
             {data?.coverLetterFile && data?.coverLetterFile.length > 0 && (
                <FilePreviewItem label="Cover Letter" file={data?.coverLetterFile} />
             )}
             {data?.portfolioFile && data?.portfolioFile.length > 0 && (
                <FilePreviewItem label="Portfolio" file={data?.portfolioFile} />
             )}
          </div>
        </div>

        {/* --- ACTION BUTTONS --- */}
        <DialogFooter className="flex gap-2 sm:justify-center pt-6 w-full mt-2">
          <Button 
            type="button" // 👈 PENTING: Tambahkan ini biar browser tidak bingung
            variant="outline" 
            onClick={() => onOpenChange(false)} 
            disabled={isLoading}
            className="flex-1 rounded-xl uppercase font-bold text-[10px]"
          >
            No, Edit
          </Button>
          
          <Button 
            type="button" // 👈 PENTING: Tambahkan ini
            onClick={handleConfirmClick} 
            disabled={isLoading}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold uppercase text-[10px]"
          >
            {isLoading ? (
               <>
                 <Loader2 className="w-3 h-3 mr-2 animate-spin" /> Please Wait...
               </>
            ) : (
               "Yes, Submit Now"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
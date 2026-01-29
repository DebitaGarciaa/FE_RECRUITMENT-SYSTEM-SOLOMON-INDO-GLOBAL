import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"; 
import { CheckCircle2, Loader2 } from "lucide-react";

export function SuccessDialog({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (o: boolean) => void }) {
  // Kita hapus useRouter dan Button karena redirect sudah ditangani otomatis oleh JobApplyForm
  
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-3xl p-8 text-center outline-none [&>button]:hidden"> 
        
        {/* Ikon Sukses (Tetap sama biar konsisten) */}
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        
        {/* Title Ganti Jadi Congratulations */}
        <DialogTitle className="text-2xl font-black uppercase tracking-tight text-slate-900">
          Congratulations!
        </DialogTitle>
        
        {/* Deskripsi Singkat */}
        <DialogDescription className="font-medium text-slate-600 leading-relaxed pt-3">
          Your application has been successfully sent to the HR team. Good luck!
        </DialogDescription>

        {/* PENGGANTI TOMBOL: Indikator Loading Redirect */}
        <div className="mt-8 flex flex-col items-center justify-center text-xs text-blue-600 font-bold uppercase tracking-widest gap-2 animate-pulse">
           <Loader2 className="w-5 h-5 animate-spin" />
           Redirecting to My Applications...
        </div>

      </DialogContent>
    </Dialog>
  );
}
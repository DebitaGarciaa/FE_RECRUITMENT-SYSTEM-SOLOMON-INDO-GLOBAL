import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AutofillDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function AutofillDialog({ isOpen, onOpenChange, onConfirm }: AutofillDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-2xl p-8 text-center outline-none">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Sparkles className="w-8 h-8 text-blue-600" />
        </div>
        <DialogTitle className="text-2xl font-bold">We Found Your Data</DialogTitle>
        <DialogDescription className="mt-4 text-sm text-slate-500 font-medium italic">
          We detected that you have previously applied. Would you like us to automatically fill this form using your profile data?
        </DialogDescription>
        <div className="mt-8 space-y-3">
          <Button onClick={onConfirm} className="w-full bg-black py-6 rounded-lg font-bold uppercase tracking-widest text-xs">
            Yes, Use Previous Data
          </Button>
          <Button variant="ghost" onClick={() => onOpenChange(false)} className="w-full text-gray-400 font-bold uppercase text-[10px] tracking-widest">
            No, Fill Empty Form
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface EmailRegisteredDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  email: string;
  onConfirm: () => void;
}

export function EmailRegisteredDialog({ 
  open, 
  onOpenChange, 
  email, 
  onConfirm 
}: EmailRegisteredDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="bg-white rounded-xl">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl font-bold text-slate-900">
            Email Sudah Terdaftar
          </AlertDialogTitle>
          <AlertDialogDescription className="text-slate-600">
            Email <span className="font-bold text-slate-900">{email}</span> sudah terdaftar di sistem kami, namun mungkin belum melakukan verifikasi OTP.
            <br /><br />
            Apakah Anda ingin melanjutkan ke halaman verifikasi untuk mendapatkan kode baru?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="font-bold text-slate-500 border-slate-200">
            Batal
          </AlertDialogCancel>
          <AlertDialogAction 
            onClick={onConfirm}
            className="bg-blue-600 hover:bg-blue-700 font-bold text-white"
          >
            Ya, Lanjut Verifikasi
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
"use client";

import React from "react";
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

interface ExitDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function ExitDialog({ isOpen, onOpenChange, onConfirm }: ExitDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-2xl p-6">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <AlertTriangle className="h-5 w-5 text-yellow-500" />
            Leave Profile Setup?
          </DialogTitle>
          <DialogDescription className="pt-2 text-slate-600 font-medium leading-relaxed">
            You have unsaved changes. If you leave now, your progress will be lost and you will need to start over.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex gap-2 sm:justify-center pt-4">
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)} 
            className="flex-1 rounded-lg font-bold"
          >
            Stay & Continue
          </Button>
          <Button 
            variant="destructive" 
            onClick={onConfirm} 
            className="flex-1 rounded-lg font-bold bg-red-600 hover:bg-red-700"
          >
            Discard & Leave
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
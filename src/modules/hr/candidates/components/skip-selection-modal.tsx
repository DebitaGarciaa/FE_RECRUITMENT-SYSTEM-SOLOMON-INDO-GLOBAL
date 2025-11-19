// src/modules/hr/candidates/components/skip-stage-selection-modal.tsx
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';

// Tahapan hardcoded (sesuai konteks proyek)
const SKIP_STAGES = [
    "DISC Test", "HR Interview", "IST Test", "User Interview", 
    "Offering", "Accepted"
];

interface SkipModalProps {
    isOpen: boolean;
    onClose: () => void;
    candidateName: string;
    // Handler yang dipanggil saat tahap dipilih
    onStageSelect: (stage: string) => void; 
}

export function SkipStageSelectionModal({ isOpen, onClose, candidateName, onStageSelect }: SkipModalProps) {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Skip Stage Selection</DialogTitle>
                </DialogHeader>
                <div className="space-y-3 pt-4">
                    <p className="text-sm text-gray-700">
                        Select the target stage for {candidateName}. This re-applicant candidate will skip the previous stages.
                    </p>
                    {SKIP_STAGES.map(stage => (
                        <Button 
                            key={stage}
                            variant="outline"
                            className="w-full justify-start"
                            onClick={() => {
                                onClose();
                                onStageSelect(stage); // Pindah ke Langkah 2: Konfirmasi
                            }}
                        >
                            {stage}
                        </Button>
                    ))}
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose} className="w-full mt-2">
                        Cancel
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
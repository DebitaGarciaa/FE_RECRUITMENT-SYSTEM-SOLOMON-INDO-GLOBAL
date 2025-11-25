// src/modules/hr/candidates/_components/status-modal.tsx

'use client';

import * as React from 'react';
import * as z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';

// Imports UI Components
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';


// 1. ZOD SCHEMA: Skema Audit
const auditSchema = z.object({
    reasonNotes: z.string().optional(),
    confirmationName: z.string().min(1, { message: "Candidate name is required for confirmation." }),
});

type AuditFormValues = z.infer<typeof auditSchema>;

// Definisikan tipe untuk modal
interface StatusModalProps {
    isOpen: boolean;
    onClose: () => void;
    candidateName: string; // Misal: "John Doe"
    actionType: 'approve' | 'reject' | 'skip' | 'hired';
    targetStage: string; // Misal: "HR Interview"
    showFileUpload?: boolean; 
}

export function StatusModal({ 
    isOpen, 
    onClose, 
    candidateName, 
    actionType,
    targetStage,
    showFileUpload = false
}: StatusModalProps) {
    
    const router = useRouter();

    const form = useForm<AuditFormValues>({
        resolver: zodResolver(auditSchema.refine(
            (data) => data.confirmationName === candidateName,
            {
                message: `The name must exactly match '${candidateName}' to confirm this action.`,
                path: ['confirmationName'],
            }
        )),
        defaultValues: {
            reasonNotes: '',
            confirmationName: '',
        },
    });

    const actionText = actionType.charAt(0).toUpperCase() + actionType.slice(1);
    
    const buttonClass = actionType === 'approve' || actionType === 'hired' ? 
                         'bg-green-500 hover:bg-green-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white';
    
    
    function onSubmit(values: AuditFormValues) {
        console.log(`Submitting ${actionType} for ${candidateName}.`);
        console.log('Audit Data:', values);
        
        alert(`${actionText} successful for ${candidateName}. Redirecting to Applicant Dashboard.`);
        
        onClose(); 
        router.refresh(); 
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <form onSubmit={form.handleSubmit(onSubmit)}> 
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle className={`text-${actionType === 'reject' ? 'red-600' : 'gray-900'}`}>
                            {actionText} Candidate: {candidateName}?
                        </DialogTitle>
                        <DialogDescription>
                            {actionType === 'skip' 
                                ? `You will move ${candidateName} directly to the ${targetStage} stage. Data from skipped stages will be empty.` 
                                : `You will move ${candidateName} to the ${targetStage} stage. This action will trigger an email notification and cannot be undone.`}
                        </DialogDescription>
                    </DialogHeader>

                    
                    <div className="space-y-4 pt-2"> 
                        
                        {/* REASON / NOTES */}
                        <div>
                            {/* TAMBAHAN: className="mb-2" untuk memberi jarak ke bawah */}
                            <Label htmlFor="reasonNotes" className="mb-2 block text-sm font-medium">
                                Reason/Notes (Optional)
                            </Label>
                            <Textarea 
                                id="reasonNotes"
                                placeholder="Internal notes for HR audit..."
                                {...form.register('reasonNotes')}
                                rows={3}
                            />
                        </div>

                        {/* Upload File */}
                        {showFileUpload && (
                            <div>
                                <Label className="mb-2 block text-sm font-medium">Upload Candidate Notes</Label>
                                <Input type="file" />
                                <p className="text-xs text-gray-500 mt-1">Optional. Format .pdf, max 10MB.</p>
                            </div>
                        )}

                        {/* CONFIRMATION NAME */}
                        <div className="space-y-2"> 
                            {/* space-y-2 memberikan jarak vertikal antar elemen di dalam div ini */}
                            <Label htmlFor="confirmationName" className="block text-sm font-medium">
                                To confirm, type candidate name: "{candidateName}"
                            </Label>
                            <Input 
                                id="confirmationName"
                                placeholder={`Type '${candidateName}' to confirm...`}
                                {...form.register('confirmationName')}
                                className={form.formState.errors.confirmationName ? "border-red-500" : ""}
                            />
                            {form.formState.errors.confirmationName && (
                                <p className="text-sm text-red-500 mt-1">{form.formState.errors.confirmationName.message}</p>
                            )}
                        </div>
                    </div>


                    <DialogFooter className="flex flex-row justify-end space-x-3 pt-4">
                        {/* Confirm Button */}
                        <Button 
                            type="submit" 
                            className={`px-6 ${buttonClass}`} 
                            disabled={!form.formState.isValid} 
                        >
                            Confirm & {actionText} 
                        </Button>
                        
                        {/* Cancel Button */}
                        <Button type="button" variant="outline" onClick={onClose} className="px-6">
                            Cancel
                        </Button>
                    </DialogFooter>

                </DialogContent>
            </form>
        </Dialog>
    );
}
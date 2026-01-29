//src/modules/hr/candidates/components/status-modal.tsx :
'use client';

import * as React from 'react';
import * as z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react'; 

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

const auditSchema = z.object({
    reasonNotes: z.string().optional(),
    confirmationName: z.string().min(1, { message: "Candidate name is required." }),
});

type AuditFormValues = z.infer<typeof auditSchema>;

interface StatusModalProps {
    isOpen: boolean;
    onClose: () => void;
    candidateName: string;
    actionType: 'approve' | 'reject' | 'skip' | 'hired';
    targetStage: string; 
    showFileUpload?: boolean;
    onConfirm: (notes?: string) => void; 
    isLoading?: boolean; 
}

export function StatusModal({ 
    isOpen, 
    onClose, 
    candidateName, 
    actionType,
    targetStage,
    showFileUpload = false,
    onConfirm,    
    isLoading = false 
}: StatusModalProps) {
    
    const form = useForm<AuditFormValues>({
        resolver: zodResolver(auditSchema.refine(
            (data) => data.confirmationName === candidateName,
            {
                message: "Name must exactly match candidate name.",
                path: ['confirmationName'],
            }
        )),
        defaultValues: {
            reasonNotes: '',
            confirmationName: '',
        },
    });

    React.useEffect(() => {
        if (isOpen) form.reset({ reasonNotes: '', confirmationName: '' });
    }, [isOpen, form]);

    const actionText = actionType.charAt(0).toUpperCase() + actionType.slice(1);
    
    const buttonClass = actionType === 'approve' || actionType === 'hired' ? 
                         'bg-green-600 hover:bg-green-700 text-white' : 'bg-red-600 hover:bg-red-700 text-white';
    
    function onSubmit(values: AuditFormValues) {
        onConfirm(values.reasonNotes);
    }

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !isLoading && !open && onClose()}>
            {/* PERBAIKAN: Modal lebih lebar (500px) */}
            <DialogContent className="sm:max-w-[500px]">
                <form onSubmit={form.handleSubmit(onSubmit)}> 
                    <DialogHeader>
                        <DialogTitle className={`text-${actionType === 'reject' ? 'red-600' : 'gray-900'} text-lg`}>
                            {actionText} Candidate: {candidateName}?
                        </DialogTitle>
                        <DialogDescription className="pt-2 text-slate-600">
                            Confirm moving {candidateName} to <strong className="text-slate-900">{targetStage}</strong>?
                        </DialogDescription>
                    </DialogHeader>

                    {/* PERBAIKAN: Jarak diperbesar jadi space-y-6 & padding vertikal ditambah */}
                    <div className="space-y-6 py-6"> 
                        <div>
                            <Label htmlFor="reasonNotes" className="mb-3 block text-sm font-semibold text-slate-700">
                                Reason/Notes (Optional)
                            </Label>
                            <Textarea 
                                id="reasonNotes"
                                placeholder="Add internal notes regarding this decision..."
                                {...form.register('reasonNotes')}
                                disabled={isLoading}
                                className="min-h-[100px] resize-none" // Textarea lebih tinggi
                            />
                        </div>

                        <div className="space-y-3 bg-slate-50 p-5 rounded-lg border border-slate-100"> 
                            <Label htmlFor="confirmationName" className="block text-sm text-slate-700">
                                Type <span className="font-bold text-slate-900 select-all">"{candidateName}"</span> below to confirm:
                            </Label>
                            <Input 
                                id="confirmationName"
                                placeholder={candidateName}
                                {...form.register('confirmationName')}
                                disabled={isLoading}
                                autoComplete="off"
                                className={form.formState.errors.confirmationName ? "border-red-500 bg-white ring-red-200" : "bg-white"}
                            />
                            {form.formState.errors.confirmationName && (
                                <p className="text-xs text-red-600 mt-2 font-medium flex items-center gap-1">
                                    ⚠️ {form.formState.errors.confirmationName.message}
                                </p>
                            )}
                        </div>
                    </div>

                    <DialogFooter className="flex flex-row justify-end gap-3 pt-2">
                        <Button type="button" variant="outline" onClick={onClose} disabled={isLoading} className="px-5">
                            Cancel
                        </Button>

                        <Button 
                            type="submit" 
                            className={`px-6 gap-2 ${buttonClass}`} 
                            disabled={!form.formState.isValid || isLoading} 
                        >
                            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                            {isLoading ? 'Processing...' : `Confirm ${actionText}`} 
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
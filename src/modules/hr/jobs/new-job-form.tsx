'use client';

import * as React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { Check, AlertCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

import { JobVacancySchema, type NewJobFormValues } from '@/schemas/job.schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';

// --- DATA MASTER (Tidak diubah) ---
const MASTER_JOB_DATA = [
    { 
        division: 'FINANCE ACCOUNTING TAX', 
        positions: ['Finance Manager', 'Finance Staff'] 
    },
    { 
        division: 'CREATIVE & BRAND', 
        positions: ['Brand & Creative Manager', 'Content Creator Lead', 'Content Creator', 'Graphic Design Lead', 'Graphic Designer', 'Copywriter', 'Socmed Specialist', 'Brand Activation'] 
    },
    { 
        division: 'MARKETING', 
        positions: ['Marketing Manager', 'Marketplace Lead', 'TikTok Tokopedia Lead', 'Marketplace Specialist', 'Marketplace Admin Freelance (optional)', 'CRM Supervisor', 'Customer Sevice CRM', 'CRM Staff', 'Freelance (optional)', 'Advertiser', 'Host Live Supervisor', 'Host Live', 'Host Live Freelance'] 
    },
    { 
        division: 'COMMERCIAL BUSINESS', 
        positions: ['Account Manager', 'Sales staff', 'Admin Sales'] 
    },
    { 
        division: 'HCGA', 
        positions: ['HCGA Manager', 'HCGA'] 
    },
    { 
        division: 'PRODUCT INNOVATION DEVELOPMENT', 
        positions: ['PID Supervisor', 'Product Designer'] 
    },
    { 
        division: 'INFORMATION TECHNOLOGY', 
        positions: ['IT Supervisor', 'Website Developer', 'IT Support'] 
    },
    { 
        division: 'E-COMMERCE', 
        positions: ['E-Commerce Manager', 'Marketplace Specialist', 'Host Live Freelance'] 
    },
    { 
        division: 'SUPPLY CHAIN MANAGEMENT', 
        positions: ['SCM Manager', 'SCM Supervisor', 'Warehouse Staff', 'Admin Warehouse', 'Admin Logistik'] 
    },
    { 
        division: 'KOL & AFFILIATE', 
        positions: ['KOL Affiliate Manager', 'KOL Specialist', 'Affiliate Specialist'] 
    },
];

const EMPLOYMENT_TYPES = ['Full-Time', 'Part-Time', 'Internship', 'Contract'];

export function NewJobForm() {
    const router = useRouter(); 
    const searchParams = useSearchParams();
    
    const [isSuccess, setIsSuccess] = React.useState(false);
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    // 🌟 BARU: State untuk menandai apakah form sedang dalam proses memuat data awal
    const [isInitialLoading, setIsInitialLoading] = React.useState(true); 

    // 1. Setup Form dengan Zod Resolver
    const form = useForm<NewJobFormValues>({
        resolver: zodResolver(JobVacancySchema),
        defaultValues: {
            position: '',
            category: '',
            employmentType: '',
            quota: '', 
            description: '',
            requirements: '',
        },
        mode: "onChange"
    });

    const { 
        formState: { errors, isDirty }, 
        reset, 
        watch, 
        control, 
        getValues, 
        setValue 
    } = form; 
    
    const [editId, setEditId] = React.useState<number | null>(null);

    // 🌟 REVISI UTAMA 1: Load Data for Edit & Auto-Fill
    React.useEffect(() => {
        const jobIdParam = searchParams.get('jobId');
        
        // Mode Create: Selesai loading, tidak perlu load data
        if (!jobIdParam) {
            setIsInitialLoading(false);
            return;
        }
        
        // Jika user sudah berinteraksi/mengisi form, jangan timpa dengan data edit lagi.
        if (isDirty) {
             setIsInitialLoading(false);
             return; 
        }

        const id = Number(jobIdParam);
        if (!id) {
            setIsInitialLoading(false);
            return;
        }
        
        try {
            const raw = localStorage.getItem('job_vacancies');
            const list: Array<any> = raw ? JSON.parse(raw) : [];
            const found = list.find((j: any) => j.id === id);

            if (found) {
                // Menggunakan form.reset untuk mengisi semua field
                reset({
                    position: found.position || '',
                    category: found.category || '',
                    employmentType: found.employmentType || '',
                    quota: String(found.quota || ''), 
                    description: found.description || '',
                    requirements: found.requirements || '',
                });
                setEditId(id);
            } else {
                 toast.error("Job post not found.");
            }
        } catch (e) {
            console.error('Failed to load job for edit', e);
            toast.error("Failed to load job data.");
        } finally {
            // SANGAT PENTING: Set loading ke false setelah proses reset selesai
            setIsInitialLoading(false); 
        }
    // Dependency Array Diperbaiki
    }, [searchParams, reset, isDirty]); 

    const selectedCategory = watch('category');
    
    // 🌟 REVISI UTAMA 2: Reset position if category changes
    // Logika ini yang mungkin mengosongkan posisi saat edit
    React.useEffect(() => {
        // 💥 PENCEGAHAN: Jangan jalankan logika ini jika form masih dalam tahap initial loading (setelah reset)
        if (isInitialLoading) {
            return;
        }
        
        const currentPos = getValues('position');
        const validPositions = MASTER_JOB_DATA.find(d => d.division === selectedCategory)?.positions || [];
        
        // HANYA hapus posisi jika ada posisi yang diset DAN posisi tersebut TIDAK termasuk dalam daftar baru
        if (currentPos && !validPositions.includes(currentPos)) {
            setValue('position', ''); 
        }
    // Tambahkan isInitialLoading ke dependency
    }, [selectedCategory, getValues, setValue, isInitialLoading]);
    
    const filteredPositions = MASTER_JOB_DATA.find(
        (data) => data.division === selectedCategory
    )?.positions || [];

    // Logika Submit (Tidak ada perubahan signifikan, hanya pastikan quota diubah ke Number)
    async function onSubmit(values: NewJobFormValues) {
        setIsSubmitting(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 500));

            const raw = localStorage.getItem('job_vacancies');
            let list: Array<any> = raw ? JSON.parse(raw) : [];
            const existingJob = editId ? list.find((j: any) => j.id === editId) : null;
            
            const entry = {
                id: editId ?? Date.now(),
                position: values.position,
                category: values.category,
                employmentType: values.employmentType,
                quota: Number(values.quota), // Pastikan Quota diubah menjadi NUMBER
                description: values.description,
                requirements: values.requirements,
                
                status: existingJob?.status || 'Draft',
                createdAt: existingJob?.createdAt || new Date().toISOString(),
                publishDate: existingJob?.publishDate || null,
                hired: existingJob?.hired ?? 0,
                applicantCount: existingJob?.applicantCount ?? 0,
            };

            if (editId) {
                const updated = list.map((j: any) => (j.id === editId ? entry : j));
                localStorage.setItem('job_vacancies', JSON.stringify(updated));
                toast.success(`Job post '${entry.position}' successfully updated.`);
            } else {
                list.unshift(entry);
                localStorage.setItem('job_vacancies', JSON.stringify(list));
                toast.success(`New job post created as Draft: ${entry.position}`);
            }

            setIsSuccess(true);
            setTimeout(() => {
                router.push('/hr/jobs');
            }, 1500);

        } catch (e) {
            console.error('Failed to save job vacancy', e);
            toast.error('Failed to save job.');
            setIsSubmitting(false);
        }
    }

    // Tampilkan Loading State jika isInitialLoading masih true
    if (isInitialLoading && searchParams.get('jobId')) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                <span className="ml-3 text-gray-600">Loading job data...</span>
            </div>
        );
    }

    return (
        <div className="p-6 md:p-10 max-w-5xl mx-auto w-full">
            
            {/* HEADER */}
            <div className="mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                    {editId ? 'Edit Job Vacancy' : 'Create New Job Vacancy'}
                </h1>
                <p className="text-gray-500 mt-2 text-sm md:text-base">
                    Fill in the details below to post a new job opening for the candidates.
                </p>
            </div>

            {/* FORM CARD */}
            <Card className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden">
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    
                    <div className="p-6 md:p-8 space-y-8">

                        {/* 1. CATEGORY / DIVISION */}
                        <div className="space-y-3">
                            <Label className="text-gray-700 font-medium">
                                Category/Division <span className="text-red-500">*</span>
                            </Label>
                            <Controller
                                control={control}
                                name="category"
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} value={field.value} disabled={isSubmitting}>
                                        <SelectTrigger className={`w-full h-11 bg-white border-gray-200 focus:ring-blue-500 rounded-lg ${errors.category ? "border-red-500 focus:ring-red-500" : ""}`}>
                                            <SelectValue placeholder="Select a category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {MASTER_JOB_DATA.map(data => (
                                                <SelectItem key={data.division} value={data.division}>{data.division}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                            {errors.category && (
                                <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
                                    <AlertCircle className="h-3 w-3" /> {errors.category.message}
                                </p>
                            )}
                        </div>

                        {/* 2. POSITION NAME */}
                        <div className="space-y-3">
                            <Label className="text-gray-700 font-medium">
                                Position Name <span className="text-red-500">*</span>
                            </Label>
                            <Controller
                                control={control}
                                name="position"
                                render={({ field }) => (
                                    <Select 
                                        onValueChange={field.onChange} 
                                        value={field.value}
                                        disabled={!selectedCategory || isSubmitting}
                                    >
                                        <SelectTrigger className={`w-full h-11 bg-white border-gray-200 focus:ring-blue-500 rounded-lg disabled:bg-gray-50 disabled:text-gray-400 ${errors.position ? "border-red-500 focus:ring-red-500" : ""}`}>
                                            <SelectValue placeholder={selectedCategory ? "Select position" : "Select category first"} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {filteredPositions.map(pos => (
                                                <SelectItem key={pos} value={pos}>{pos}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                            {errors.position && (
                                <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
                                    <AlertCircle className="h-3 w-3" /> {errors.position.message}
                                </p>
                            )}
                        </div>

                        {/* 3. EMPLOYMENT TYPE */}
                        <div className="space-y-3">
                            <Label className="text-gray-700 font-medium">
                                Employment Type <span className="text-red-500">*</span>
                            </Label>
                            <Controller
                                control={control}
                                name="employmentType"
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} value={field.value} disabled={isSubmitting}>
                                        <SelectTrigger className={`w-full h-11 bg-white border-gray-200 focus:ring-blue-500 rounded-lg ${errors.employmentType ? "border-red-500 focus:ring-red-500" : ""}`}>
                                            <SelectValue placeholder="Select employment type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {EMPLOYMENT_TYPES.map(type => (
                                                <SelectItem key={type} value={type}>{type}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                            {errors.employmentType && (
                                <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
                                    <AlertCircle className="h-3 w-3" /> {errors.employmentType.message}
                                </p>
                            )}
                        </div>
                        
                        {/* 4. QUOTA AMOUNT */}
                        <div className="space-y-3">
                            <Label htmlFor="quota" className="text-gray-700 font-medium">
                                Quota Amount <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="quota"
                                type="number"
                                min="1"
                                placeholder="e.g., 3"
                                {...form.register('quota')}
                                disabled={isSubmitting}
                                className={`w-full h-11 bg-white border-gray-200 focus:ring-blue-500 rounded-lg ${errors.quota ? "border-red-500 focus:ring-red-500" : ""}`}
                            />
                            {errors.quota && (
                                <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
                                    <AlertCircle className="h-3 w-3" /> {errors.quota.message}
                                </p>
                            )}
                        </div>

                        {/* 5. JOB DESCRIPTION */}
                        <div className="space-y-3">
                            <Label htmlFor="description" className="text-gray-700 font-medium">
                                Job Description <span className="text-red-500">*</span>
                            </Label>
                            <Textarea
                                id="description"
                                rows={5}
                                placeholder="Describe the role, responsibilities, and what makes this position exciting..."
                                {...form.register('description')}
                                disabled={isSubmitting}
                                className={`w-full bg-white border-gray-200 focus:ring-blue-500 rounded-lg resize-y ${errors.description ? "border-red-500 focus:ring-red-500" : ""}`}
                            />
                            {errors.description && (
                                <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
                                    <AlertCircle className="h-3 w-3" /> {errors.description.message}
                                </p>
                            )}
                        </div>

                        {/* 6. REQUIREMENTS */}
                        <div className="space-y-3">
                            <Label htmlFor="requirements" className="text-gray-700 font-medium">
                                Requirements <span className="text-red-500">*</span>
                            </Label>
                            <Textarea
                                id="requirements"
                                rows={5}
                                placeholder="List the qualifications, skills, and experience needed..."
                                {...form.register('requirements')}
                                disabled={isSubmitting}
                                className={`w-full bg-white border-gray-200 focus:ring-blue-500 rounded-lg resize-y ${errors.requirements ? "border-red-500 focus:ring-red-500" : ""}`}
                            />
                            {errors.requirements && (
                                <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
                                    <AlertCircle className="h-3 w-3" /> {errors.requirements.message}
                                </p>
                            )}
                        </div>

                    </div>
                    
                    {/* FOOTER ACTIONS */}
                    <div className="px-8 py-6 border-t border-gray-100 flex items-center justify-between bg-white">
                        <Button 
                            type="button" 
                            variant="outline" 
                            onClick={() => router.back()}
                            disabled={isSubmitting}
                            className="h-10 px-6 border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
                        >
                            Cancel
                        </Button>

                        <div className="flex items-center gap-4">
                            {isSuccess && (
                                <div className="flex items-center gap-1.5 text-green-600 text-sm font-medium animate-in fade-in duration-300">
                                    <Check className="h-4 w-4" />
                                    <span>Saved successfully! Redirecting...</span>
                                </div>
                            )}

                            <Button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="h-10 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-sm transition-colors"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        {editId ? 'Updating...' : 'Publishing...'}
                                    </>
                                ) : (
                                    editId ? 'Update Job Post' : 'Publish Job Post'
                                )}
                            </Button>
                        </div>
                    </div>
                </form>
            </Card>
        </div>
    );
}
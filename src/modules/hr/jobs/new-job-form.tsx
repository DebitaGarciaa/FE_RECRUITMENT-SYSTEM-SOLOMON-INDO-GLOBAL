'use client';

import * as React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { Check, AlertCircle } from 'lucide-react'; 

import { JobVacancySchema, type NewJobFormValues } from '@/schemas/job.schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';

// --- DATA MASTER ---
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

  // 1. Setup Form dengan Zod Resolver
  // Resolver ini yang akan mengecek aturan di job.schema.ts
  const form = useForm<NewJobFormValues>({
    resolver: zodResolver(JobVacancySchema),
    defaultValues: {
      position: '',
      category: '',
      employmentType: '',
      quota: '', // Default kosong string agar ke-trigger validation "required"
      description: '',
      requirements: '',
    },
    mode: "onChange" // Validasi langsung jalan saat user mengetik/memilih
  });

  const { formState: { errors } } = form; // Ambil object errors

  const [editId, setEditId] = React.useState<number | null>(null);

  // Load Data for Edit
  React.useEffect(() => {
    const jobIdParam = searchParams.get('jobId');
    if (!jobIdParam) return;
    const id = Number(jobIdParam);
    if (!id) return;
    try {
      const raw = localStorage.getItem('job_vacancies');
      const list: Array<any> = raw ? JSON.parse(raw) : [];
      const found = list.find((j: any) => j.id === id);
      if (found) {
        form.reset({
          position: found.position || '',
          category: found.category || '',
          employmentType: found.employmentType || '',
          quota: String(found.quota || ''),
          description: found.description || '',
          requirements: found.requirements || '',
        });
        setEditId(id);
      }
    } catch (e) {
      console.error('Failed to load job for edit', e);
    }
  }, [searchParams, form]);

  const selectedCategory = form.watch('category');
  
  // Reset position if category changes
  React.useEffect(() => {
    const currentPos = form.getValues('position');
    const validPositions = MASTER_JOB_DATA.find(d => d.division === selectedCategory)?.positions || [];
    if (currentPos && !validPositions.includes(currentPos)) {
        form.setValue('position', ''); 
    }
  }, [selectedCategory, form]);
  
  const filteredPositions = MASTER_JOB_DATA.find(
    (data) => data.division === selectedCategory
  )?.positions || [];

  async function onSubmit(values: NewJobFormValues) {
    // Fungsi ini HANYA akan jalan jika semua validasi Zod terpenuhi.
    // Jika ada error, React Hook Form akan men-skip fungsi ini dan memunculkan error di UI.
    
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const raw = localStorage.getItem('job_vacancies');
      const list: Array<any> = raw ? JSON.parse(raw) : [];
      const existingJob = editId ? list.find((j: any) => j.id === editId) : null;
      
      const entry = {
        id: editId ?? Date.now(),
        position: values.position,
        category: values.category,
        employmentType: values.employmentType,
        quota: values.quota,
        description: values.description,
        requirements: values.requirements,
        status: existingJob ? existingJob.status : 'Open',
        createdAt: existingJob ? existingJob.createdAt : new Date().toISOString(),
        publishDate: new Date().toISOString(),
      };

      if (editId) {
        const updated = list.map((j: any) => (j.id === editId ? entry : j));
        localStorage.setItem('job_vacancies', JSON.stringify(updated));
      } else {
        list.unshift(entry);
        localStorage.setItem('job_vacancies', JSON.stringify(list));
      }

      setIsSuccess(true);
      setTimeout(() => {
        router.push('/hr/jobs');
      }, 1500);

    } catch (e) {
      console.error('Failed to save job vacancy', e);
      alert('Failed to save job.');
      setIsSubmitting(false);
    }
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
                            control={form.control}
                            name="category"
                            render={({ field }) => (
                                <Select onValueChange={field.onChange} value={field.value}>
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
                        {/* MENAMPILKAN ERROR MESSAGE */}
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
                            control={form.control}
                            name="position"
                            render={({ field }) => (
                                <Select 
                                    onValueChange={field.onChange} 
                                    value={field.value}
                                    disabled={!selectedCategory} 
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
                        {/* MENAMPILKAN ERROR MESSAGE */}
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
                            control={form.control}
                            name="employmentType"
                            render={({ field }) => (
                                <Select onValueChange={field.onChange} value={field.value}>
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
                                <span>Saved as draft</span>
                            </div>
                        )}

                        <Button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="h-10 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-sm transition-colors"
                        >
                            {isSubmitting ? 'Publishing...' : 'Publish Job Post'}
                        </Button>
                    </div>
                </div>
            </form>
        </Card>
    </div>
  );
} 
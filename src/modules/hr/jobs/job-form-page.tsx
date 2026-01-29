'use client';

import * as React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod'; // 🔥 WAJIB IMPORT INI
import { useRouter, useSearchParams } from 'next/navigation';
import { Check, AlertCircle, Loader2, ArrowLeft } from 'lucide-react';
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

// IMPORT SERVICE
import { hrJobService } from '@/services/hr/job-service';

// DATA MASTER
const MASTER_JOB_DATA = [
  { 
    division: 'FINANCE ACCOUNTING TAX', 
    positions: ['Finance Manager', 'Finance Staff', 'Finance & Accounting Staff'] 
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
    positions: ['IT Supervisor', 'Website Developer', 'IT Support', 'Senior Frontend Developer'] 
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
  {
    division: 'GENERAL AFFAIR AND LEGAL', 
    positions: ['Legal Staff']
  }
];

const EMPLOYMENT_TYPES = ['Full-Time', 'Part-Time', 'Internship', 'Contract'];

export function NewJobForm() {
  const router = useRouter(); 
  const searchParams = useSearchParams();
  
  const urlJobId = searchParams.get('jobId');
  const isEditMode = !!urlJobId; 

  const [isSuccess, setIsSuccess] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isInitialLoading, setIsInitialLoading] = React.useState(true); 

  // 🔥 SETUP FORM DENGAN RESOLVER YANG BENAR
  const form = useForm<NewJobFormValues>({
    resolver: zodResolver(JobVacancySchema), // 👈 INI KUNCINYA AGAR VALIDASI JALAN
    defaultValues: {
      position: '',
      category: '',
      employmentType: '',
      quota: '', 
      description: '',
      requirements: '',
    },
    mode: "onChange" // Validasi langsung muncul saat ngetik (opsional, bisa "onSubmit")
  });

  const { 
    formState: { errors }, // 👈 INI HARUS DIAMBIL UNTUK MENAMPILKAN PESAN ERROR
    reset, 
    watch, 
    control, 
    getValues, 
    setValue,
    handleSubmit // 👈 PENTING
  } = form; 
  
  // FETCH DATA
  React.useEffect(() => {
    if (!urlJobId) {
      setIsInitialLoading(false);
      return;
    }

    const fetchDetail = async () => {
        try {
            const found = await hrJobService.getJobById(urlJobId);
            if (found) {
                // Normalisasi Data (Copy logic sebelumnya)
                const rawCategory = (found.categories || (found as any).category || (found as any).division || '').trim();
                const matchedCategoryData = MASTER_JOB_DATA.find(d => 
                    d.division.toUpperCase() === rawCategory.toUpperCase()
                );
                const finalCategory = matchedCategoryData ? matchedCategoryData.division : rawCategory;

                const rawPosition = (found.position || '').trim();
                let finalPosition = rawPosition;
                if (matchedCategoryData) {
                    const matchedPos = matchedCategoryData.positions.find(p => p.toUpperCase() === rawPosition.toUpperCase());
                    if (matchedPos) finalPosition = matchedPos;
                }

                let rawType = (found.employmentType || (found as any).employment_type || '').trim();
                const typeLower = rawType.toLowerCase().replace(/_/g, ' ').replace(/-/g, ' ');
                if (typeLower.includes('full')) rawType = 'Full-Time';
                else if (typeLower.includes('part')) rawType = 'Part-Time';
                else if (typeLower.includes('intern')) rawType = 'Internship';
                else if (typeLower.includes('contract')) rawType = 'Contract';
                
                reset({
                    category: finalCategory, 
                    position: finalPosition,
                    employmentType: rawType, 
                    quota: String(found.quota || ''), 
                    description: found.description || '',
                    requirements: found.requirements || '',
                });
            } else {
                toast.error("Job post not found.");
            }
        } catch (e) {
            console.error(e);
            toast.error("Failed to load job data.");
        } finally {
            setIsInitialLoading(false); 
        }
    };

    fetchDetail();
  }, [urlJobId, reset]); 

  const selectedCategory = watch('category');
  
  const filteredPositions = MASTER_JOB_DATA.find(
    (data) => data.division === selectedCategory
  )?.positions || [];

  // SUBMIT HANDLER
  async function onSubmit(values: NewJobFormValues) {
    setIsSubmitting(true);
    try {
      const statusToSend = isEditMode ? undefined : 'DRAFT';

      const payload = {
        position: values.position,
        category: values.category,
        employmentType: values.employmentType,
        quota: Number(values.quota),
        description: values.description,
        requirements: values.requirements,
        status: statusToSend,
      };

      if (isEditMode && urlJobId) {
        await hrJobService.updateJob(urlJobId, payload as any);
        toast.success(`Job post updated successfully.`);
      } else {
        await hrJobService.createJob(payload as any);
        toast.success(`New job saved as Draft.`);
      }

      setIsSuccess(true);
      setTimeout(() => {
        router.push('/hr/jobs');
      }, 1500);

    } catch (e) {
      console.error(e);
      toast.error('Failed to save job.');
      setIsSubmitting(false);
    }
  }

  // Debugging: Fungsi ini akan jalan kalau form TIDAK valid saat disubmit
  const onError = (errors: any) => {
    console.log("❌ Form Validation Errors:", errors);
    toast.error("Please fill in all required fields correctly.");
  };

  if (isInitialLoading && isEditMode) {
    return (
      <div className="flex justify-center items-center h-screen bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <span className="ml-3 text-gray-600">Loading job data...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-50/50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20 px-6 py-4 md:px-8 shrink-0">
        <div className="flex w-full justify-between items-center gap-4">
           <div>
              <div className="flex items-center gap-3 mb-1">
                <Button variant="ghost" size="icon" className="-ml-2 h-8 w-8 text-gray-500 hover:text-gray-900" onClick={() => router.back()}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    {isEditMode ? 'Edit Job Vacancy' : 'Create New Job Vacancy'}
                </h1>
              </div>
              <p className="text-gray-500 text-sm pl-9">
                Fill in the details below to post a new job opening for the candidates.
              </p>
           </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="max-w-5xl mx-auto w-full">
            <Card className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden">
                {/* 🔥 PASANG onError DI SINI BIAR KETAHUAN KALAU ERROR */}
                <form onSubmit={handleSubmit(onSubmit, onError)}>
                <div className="p-6 md:p-8 space-y-8">

                    {/* CATEGORY */}
                    <div className="space-y-3">
                        <Label className="text-gray-700 font-medium">Category/Division <span className="text-red-500">*</span></Label>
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
                                    {field.value && !MASTER_JOB_DATA.some(d => d.division === field.value) && (
                                        <SelectItem value={field.value}>{field.value}</SelectItem>
                                    )}
                                </SelectContent>
                            </Select>
                            )}
                        />
                        {/* 🔥 PESAN ERROR */}
                        {errors.category && (
                            <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
                                <AlertCircle className="h-3 w-3" /> {errors.category.message}
                            </p>
                        )}
                    </div>

                    {/* POSITION */}
                    <div className="space-y-3">
                        <Label className="text-gray-700 font-medium">Position Name <span className="text-red-500">*</span></Label>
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
                                    {field.value && !filteredPositions.includes(field.value) && (
                                        <SelectItem value={field.value}>{field.value}</SelectItem>
                                    )}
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

                    {/* EMPLOYMENT TYPE */}
                    <div className="space-y-3">
                        <Label className="text-gray-700 font-medium">Employment Type <span className="text-red-500">*</span></Label>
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
                                    {field.value && !EMPLOYMENT_TYPES.includes(field.value) && (
                                        <SelectItem value={field.value}>{field.value}</SelectItem>
                                    )}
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
                    
                    {/* QUOTA */}
                    <div className="space-y-3">
                        <Label className="text-gray-700 font-medium">Quota Amount <span className="text-red-500">*</span></Label>
                        <Input 
                            type="number" 
                            min="1" 
                            {...form.register('quota')} 
                            className={`w-full h-11 bg-white border-gray-200 focus:ring-blue-500 rounded-lg ${errors.quota ? "border-red-500 focus:ring-red-500" : ""}`} 
                        />
                        {errors.quota && (
                            <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
                                <AlertCircle className="h-3 w-3" /> {errors.quota.message}
                            </p>
                        )}
                    </div>

                    {/* DESCRIPTION */}
                    <div className="space-y-3">
                        <Label className="text-gray-700 font-medium">Job Description <span className="text-red-500">*</span></Label>
                        <Textarea 
                            rows={5} 
                            {...form.register('description')} 
                            className={`w-full bg-white border-gray-200 focus:ring-blue-500 rounded-lg resize-y ${errors.description ? "border-red-500 focus:ring-red-500" : ""}`} 
                        />
                        {errors.description && (
                            <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
                                <AlertCircle className="h-3 w-3" /> {errors.description.message}
                            </p>
                        )}
                    </div>

                    {/* REQUIREMENTS */}
                    <div className="space-y-3">
                        <Label className="text-gray-700 font-medium">Requirements <span className="text-red-500">*</span></Label>
                        <Textarea 
                            rows={5} 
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
                
                <div className="px-8 py-6 border-t border-gray-100 flex items-center justify-between bg-white">
                    <Button type="button" variant="outline" onClick={() => router.back()} disabled={isSubmitting} className="h-10 px-6 border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg">Cancel</Button>
                    <div className="flex items-center gap-4">
                        {isSuccess && <div className="flex items-center gap-1.5 text-green-600 text-sm font-medium"><Check className="h-4 w-4" /> <span>Saved! Redirecting...</span></div>}
                        <Button type="submit" disabled={isSubmitting} className="h-10 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-sm">
                            {isSubmitting ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> {isEditMode ? 'Updating...' : 'Saving...'}</> : (isEditMode ? 'Update Job Post' : 'Save Job')}
                        </Button>
                    </div>
                </div>
                </form>
            </Card>
        </div>
      </div>
    </div>
  );
}
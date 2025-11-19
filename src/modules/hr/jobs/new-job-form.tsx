'use client';

import * as React from 'react';
import * as z from 'zod';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';

// Import Skema & Type
import { JobVacancySchema, type NewJobFormValues } from '@/schemas/job.schema';

// Imports Shadcn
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
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

// DATA MASTER LENGKAP
const MASTER_JOB_DATA = [
  { division: 'FINANCE ACCOUNTING TAX', positions: ['Finance Manager', 'Finance Staff'] },
  { division: 'CREATIVE & BRAND', positions: ['Brand & Creative Manager', 'Content Creator Lead', 'Content Creator', 'Graphic Design Lead', 'Graphic Designer', 'Copywriter', 'Socmed Specialist', 'Brand Activation'] },
  { division: 'MARKETING', positions: ['Marketing Manager', 'Marketplace Lead', 'TikTok Tokopedia Lead', 'Marketplace Specialist', 'Marketplace Admin Freelance (optional)', 'CRM Supervisor', 'Customer Sevice CRM', 'CRM Staff', 'Freelance (optional)', 'Advertiser', 'Host Live Supervisor', 'Host Live', 'Host Live Freelance'] },
  { division: 'COMMERCIAL BUSINESS', positions: ['Account Manager', 'Sales staff', 'Admin Sales'] },
  { division: 'HCGA', positions: ['HCGA Manager', 'HCGA'] },
  { division: 'PRODUCT INNOVATION DEVELOPMENT', positions: ['PID Supervisor', 'Product Designer'] },
  { division: 'INFORMATION TECHNOLOGY', positions: ['IT Supervisor', 'Website Developer', 'IT Support'] },
  { division: 'E-COMMERCE', positions: ['E-Commerce Manager', 'Marketplace Specialist', 'Host Live Freelance'] },
  { division: 'SUPPLY CHAIN MANAGEMENT', positions: ['SCM Manager', 'SCM Supervisor', 'Warehouse Staff', 'Admin Warehouse', 'Admin Logistik'] },
  { division: 'KOL & AFFILIATE', positions: ['KOL Affiliate Manager', 'KOL Specialist', 'Affiliate Specialist'] },
];

const EMPLOYMENT_TYPES = [
  'Full-Time', 'Part-Time', 'Internship', 'Contract'
];

export function NewJobForm() {
  const router = useRouter(); 
  const searchParams = useSearchParams();
  
  const form = useForm<NewJobFormValues>({
    resolver: zodResolver(JobVacancySchema),
    defaultValues: {
      position: '',
      category: '',
      employmentType: '',
      quota: '1',
      description: '',
      requirements: '',
    },
  });

  const [editId, setEditId] = React.useState<number | null>(null);

  // Load existing job data and prefill form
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
          quota: String(found.quota || '1'),
          description: found.description || '',
          requirements: found.requirements || '',
        });
        setEditId(id);
      }
    } catch (e) {
      console.error('Failed to load job for edit', e);
    }
  }, [searchParams, form]);

  // LOGIC CASCADING DROPDOWN (Divisi -> Posisi)
  const selectedCategory = form.watch('category');
  
  React.useEffect(() => {
    // Reset position jika kategori berubah (kecuali saat pertama load edit)
    const currentPos = form.getValues('position');
    const validPositions = MASTER_JOB_DATA.find(d => d.division === selectedCategory)?.positions || [];
    
    // Jika posisi saat ini tidak ada di daftar divisi baru, reset
    if (currentPos && !validPositions.includes(currentPos)) {
        form.setValue('position', ''); 
    }
  }, [selectedCategory, form]);
  
  const filteredPositions = MASTER_JOB_DATA.find(
    (data) => data.division === selectedCategory
  )?.positions || [];

  
  // FUNGSI SUBMIT (Save as Draft)
  function onSubmit(values: NewJobFormValues) {
    try {
      const raw = localStorage.getItem('job_vacancies');
      const list: Array<any> = raw ? JSON.parse(raw) : [];

      // Cari data lama jika edit
      const existingJob = editId ? list.find((j: any) => j.id === editId) : null;

      const entry = {
        id: editId ?? Date.now(),
        position: values.position,
        category: values.category,
        employmentType: values.employmentType,
        quota: values.quota,
        description: values.description,
        requirements: values.requirements,
        
        // LOGIC STATUS & TANGGAL:
        // 1. Status: Jika baru -> Draft. Jika edit -> Pertahankan status lama.
        status: existingJob ? existingJob.status : 'Draft',
        
        // 2. CreatedAt: Dibuat saat pertama kali save.
        createdAt: existingJob ? existingJob.createdAt : new Date().toISOString(),
        
        // 3. PublishDate: Jangan diisi saat Save Form. Pertahankan nilai lama jika ada.
        publishDate: existingJob ? existingJob.publishDate : undefined,
      };

      if (editId) {
        const updated = list.map((j: any) => (j.id === editId ? entry : j));
        localStorage.setItem('job_vacancies', JSON.stringify(updated));
      } else {
        list.unshift(entry);
        localStorage.setItem('job_vacancies', JSON.stringify(list));
      }

      alert(editId ? 'Job Vacancy Updated!' : 'Job Vacancy Saved as Draft!');
      router.push('/hr/jobs');
    } catch (e) {
      console.error('Failed to save job vacancy', e);
      alert('Failed to save job.');
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto bg-white text-gray-900 shadow-xl rounded-xl">
      <CardHeader>
        <CardTitle>{editId ? 'Edit Job Post' : 'Create New Job Post'}</CardTitle>
      </CardHeader>

      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardContent className="space-y-6">
          
          {/* 1. Category (Divisi) */}
          <div className="space-y-2 w-full">
            <Label>Category/Division*</Label>
            <Controller
              control={form.control}
              name="category"
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Job Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {MASTER_JOB_DATA.map(data => (
                      <SelectItem key={data.division} value={data.division}>
                        {data.division}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {form.formState.errors.category && (
              <p className="text-sm text-red-500 text-left mt-1">{form.formState.errors.category.message}</p>
            )}
          </div>

          {/* 2. Position (Tergantung pada Category) */}
          <div className="space-y-2 w-full">
            <Label>Position Name*</Label>
            <Controller
              control={form.control}
              name="position"
              render={({ field }) => (
                <Select 
                  onValueChange={field.onChange} 
                  value={field.value}
                  disabled={!selectedCategory} 
                >
                  <SelectTrigger className="w-full">
                    <SelectValue 
                      placeholder={selectedCategory ? "Select Position" : "Select Category First"} 
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredPositions.map(pos => (
                      <SelectItem key={pos} value={pos}>{pos}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {form.formState.errors.position && (
              <p className="text-sm text-red-500 text-left mt-1">{form.formState.errors.position.message}</p>
            )}
          </div>

          {/* 3. Employment Type */}
          <div className="space-y-2 w-full">
            <Label>Employment Type*</Label>
            <Controller
              control={form.control}
              name="employmentType"
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {EMPLOYMENT_TYPES.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          
          {/* 4. Quota */}
          <div className="space-y-2 w-full">
            <Label htmlFor="quota">Quota Amount (Number)*</Label>
            <Input
              id="quota"
              type="number"
              min="1"
              placeholder="e.g., 5"
              {...form.register('quota')}
              className="w-full"
            />
          </div>

          {/* 5. Description */}
          <div className="space-y-2 w-full">
            <Label htmlFor="description">Job Description*</Label>
            <Textarea
              id="description"
              rows={4}
              placeholder="Describe the role, responsibilities..."
              {...form.register('description')}
              className="w-full"
            />
          </div>

          {/* 6. Requirements */}
          <div className="space-y-2 w-full">
            <Label htmlFor="requirements">Requirements*</Label>
            <Textarea
              id="requirements"
              rows={4}
              placeholder="List qualifications, skills..."
              {...form.register('requirements')}
              className="w-full"
            />
          </div>
        </CardContent>
        
        <CardFooter className="pt-6 flex justify-center">
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700 w-full max-w-sm">
            Save Job Post
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
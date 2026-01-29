import type { Metadata } from 'next';
import { NewJobForm } from '@/modules/hr/jobs/job-form-page'; 

export const metadata: Metadata = {
  title: 'Post New Vacancy | HR Dashboard',
  description: 'Create a new job posting and set recruitment quota.',
};

export default function NewJobPage() {
  return (
    <NewJobForm />
  );
}
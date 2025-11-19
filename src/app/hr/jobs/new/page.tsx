import type { Metadata } from 'next';
// Use a relative import to avoid potential path-alias resolution issues in some editors/TS setups
import { NewJobForm } from '../../../../modules/hr/jobs/new-job-form';

export const metadata: Metadata = {
  title: 'Post New Vacancy | HR Dashboard',
  description: 'Create a new job posting and set recruitment quota.',
};

export default function NewJobPage() {
  return (
<div className="text-center">
      <h1 className="text-3xl font-bold mb-2">Create New Job Vacancy</h1>
      <NewJobForm />
    </div>
  );
}
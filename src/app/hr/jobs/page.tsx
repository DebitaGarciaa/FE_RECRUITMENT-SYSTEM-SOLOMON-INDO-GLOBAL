import type { Metadata } from 'next';
import { JobPostManagement } from '../../../modules/hr/jobs/job-list-page';export const metadata: Metadata = {
  title: 'Job Post Management | HR Dashboard',
  description: 'View, edit, and manage all active job vacancies.',
};

export default function JobPostsRoutePage() {
  return (
    <JobPostManagement />
  );
}
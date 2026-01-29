import JobListPage from '@/modules/candidate/jobs/job-list-page';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Job Openings - Solomon Indo Global',
  description: 'Explore exciting career opportunities.',
};

export default function Page() {
  return <JobListPage />;
}
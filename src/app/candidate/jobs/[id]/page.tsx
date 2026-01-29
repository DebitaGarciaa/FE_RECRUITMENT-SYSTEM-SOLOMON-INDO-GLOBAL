import JobDetailPage from '@/modules/candidate/jobs/job-detail-page';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Job Details - Solomon Indo Global',
  description: 'View job details and apply.',
};

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  
  const resolvedParams = await params;
  const jobId = resolvedParams.id;

  return <JobDetailPage id={jobId} />;
}
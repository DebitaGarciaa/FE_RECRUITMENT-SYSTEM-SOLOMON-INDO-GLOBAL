import { Metadata } from 'next';
import CandidateDashboardPage from '@/modules/candidate/dashboard/dashboard-page';

export const metadata: Metadata = {
  title: 'Dashboard | Solomon Career',
  description: 'Manage your job applications and profile.',
};

export default function Page() {
  return <CandidateDashboardPage />;
}
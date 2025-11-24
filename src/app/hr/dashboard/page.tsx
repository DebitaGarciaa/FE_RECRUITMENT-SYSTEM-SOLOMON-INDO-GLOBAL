import DashboardPage from '@/modules/hr/dashboard/dashboard-page';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HR Dashboard - Recruitment KPI Hub',
  description: 'Monitor recruitment metrics, track applicants, and manage job posts.',
};

export default function Page() {
  return <DashboardPage />;
}
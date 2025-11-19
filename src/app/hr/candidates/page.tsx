import type { Metadata } from 'next';
import { CandidatesPage } from '@/modules/hr/candidates/candidates-page';

export const metadata: Metadata = {
  title: 'Applicant List | HR Dashboard',
  description: 'Manage and screen all incoming job candidates.',
};

export default function CandidatesRoutePage() {
  return (
    <CandidatesPage />
  );
}
import { Metadata } from 'next';
import CandidateLandingPage from '@/modules/candidate/landing/landing-page';

export const metadata: Metadata = {
  title: 'Career at Solomon Indo Global',
  description: 'Join our team and build the future with us.',
};

export default function Page() {
  return <CandidateLandingPage />;
}
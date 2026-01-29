import AboutPage from '@/modules/candidate/company/about-page';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Divisions - Solomon Indo Global',
  description: 'Explore the various divisions and teams at Solomon Indo Global. Find where you fit in.',
};

export default function Page() {
  return <AboutPage />;
}
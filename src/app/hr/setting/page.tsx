import { Metadata } from 'next';
import ProfilePageModule from '@/modules/hr/settings/settings-page';

export const metadata: Metadata = {
  title: 'Account Settings | Solomon Recruitment',
  description: 'Manage your account profile and security settings.',
};

export default function ProfilePage() {
  return <ProfilePageModule />;
}

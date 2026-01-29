import type { Metadata } from 'next';
import { SetNewPasswordForm } from '@/modules/auth/_components/set-new-password-form';

export const metadata: Metadata = {
  title: 'Set New Password | Solomon Indo Global',
  description: 'Create a new password for your account.',
};

export default async function SetNewPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; otp_code?: string }>;
}) {
  
  const params = await searchParams;

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white p-8">
      
      {}
      <SetNewPasswordForm email={params.email} code={params.otp_code} />

    </div>
  );
}
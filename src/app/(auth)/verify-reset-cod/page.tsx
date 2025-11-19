import type { Metadata } from 'next';
import { SetNewPasswordForm } from '@/modules/auth/_components/set-new-password-form';

export const metadata: Metadata = {
  title: 'Set New Password | Solomon Indo Global',
  description: 'Create a new password for your account.',
};

// Tangkap 'email' dan 'code' dari URL
export default function SetNewPasswordPage({
  searchParams,
}: {
  searchParams: { email?: string; code?: string };
}) {
  return (
    // Background putih
    <div className="flex min-h-screen w-full items-center justify-center bg-white p-8">
      
      {/* Teruskan email dan code-nya sebagai props */}
      <SetNewPasswordForm email={searchParams.email} code={searchParams.code} />

    </div>
  );
}

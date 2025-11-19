import type { Metadata } from 'next';
import { ForgotPasswordForm } from '@/modules/auth/_components/forgot-password-form';

export const metadata: Metadata = {
  title: 'Forgot Password | Solomon Indo Global',
  description: 'Reset your password.',
};

export default function ForgotPasswordPage() {
  return (
    // Background putih
    <div className="flex min-h-screen w-full items-center justify-center bg-white p-8">
      <ForgotPasswordForm />
    </div>
  );
}
import type { Metadata } from 'next';
import { VerifyOtpForm } from '@/modules/auth/_components/verify-otp-form';

export const metadata: Metadata = {
  title: 'Verify Your Email | Solomon Indo Global',
  description: 'Enter the 6-digit code sent to your email.',
};

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>; 
}) {
  
  const params = await searchParams;
  const email = params.email;
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white p-8">

      {}
      <VerifyOtpForm email={email} />

    </div>
  );
}
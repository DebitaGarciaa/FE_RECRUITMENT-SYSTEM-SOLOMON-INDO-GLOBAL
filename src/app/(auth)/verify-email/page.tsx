import type { Metadata } from 'next';
import { VerifyOtpForm } from '@/modules/auth/_components/verify-otp-form';

export const metadata: Metadata = {
  title: 'Verify Your Email | Solomon Indo Global',
  description: 'Enter the 6-digit code sent to your email.',
};

// Next.js otomatis memberikan 'searchParams' ke halaman server
export default function VerifyEmailPage({
  searchParams,
}: {
  searchParams: { email?: string }; // Tangkap 'email' dari URL
}) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white p-8">

      {/* Teruskan email-nya sebagai 'prop' ke komponen form */}
      <VerifyOtpForm email={searchParams.email} />

    </div>
  );
}
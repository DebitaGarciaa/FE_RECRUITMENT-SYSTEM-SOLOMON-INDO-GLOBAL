import type { Metadata } from 'next';
import { LoginForm } from '@/modules/auth/_components/login-form';

export const metadata: Metadata = {
  title: 'Sign In | Solomon Indo Global',
  description: 'Sign in to your account to continue.',
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white p-8">
      
      {/* Panggil komponen card-nya */}
      <LoginForm />

    </div>
  );
}
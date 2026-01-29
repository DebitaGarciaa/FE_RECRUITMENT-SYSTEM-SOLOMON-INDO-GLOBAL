import type { Metadata } from 'next';
import { RegisterForm } from '@/modules/auth/_components/register-form';

export const metadata: Metadata = {
  title: 'Create Your Account | Solomon Indo Global',
  description: 'Take your first step. Register to apply at Solomon Indo Global.',
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white p-8">
      
      {}
      <RegisterForm />

    </div>
  );
}
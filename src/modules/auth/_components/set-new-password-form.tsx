'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { SetNewPasswordSchema, TSetNewPasswordSchema } from '@/schemas/auth.schema';

// Import komponen UI
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { PasswordInput } from '@/components/custom/password-input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

// HAPUS: import alert() yang dilarang

// Terima 'email' dan 'code' sebagai props
export function SetNewPasswordForm({
  email,
  code,
}: {
  email?: string;
  code?: string;
}) {
  const router = useRouter();
  const [showSuccess, setShowSuccess] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TSetNewPasswordSchema>({
    resolver: zodResolver(SetNewPasswordSchema),
    defaultValues: {
      newPassword: '',
      confirmNewPassword: '',
    },
  });

  // Submit Handler
  function onSubmit(values: TSetNewPasswordSchema) {
    // TODO: Panggil API untuk finalisasi reset password
    console.log({
      email: email,
      code: code,
      newPassword: values.newPassword,
    });
    
    // GANTI ALERT dengan state success message
    setShowSuccess(true);
    
    // Simulasi Redirect setelah 3 detik
    setTimeout(() => {
      router.push('/login');
    }, 3000);
  }

  return (
    // FINAL CARD STYLE: Putih, Teks Hitam, Shadow, Rounded
    <Card className="w-full max-w-md bg-white text-gray-900 border shadow-2xl rounded-xl p-8">
      {showSuccess ? (
        <div className="text-center py-10 space-y-4">
            <svg className="w-16 h-16 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <CardTitle className="text-2xl font-bold">Password Reset Successful!</CardTitle>
            <CardDescription className="text-gray-600">
                You can now use your new password to log in. Redirecting in a moment...
            </CardDescription>
        </div>
      ) : (
        <>
          <CardHeader className="text-center p-0">
            <CardTitle className="text-3xl font-bold">Set Your New Password</CardTitle>
            <CardDescription className="text-gray-600 pt-2">
              Your code is verified! Please create a new strong password.
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent className="p-0 pt-8 space-y-6">
              {/* New Password Field */}
              <div className="space-y-2">
                <Label htmlFor="newPassword" className="text-gray-700">New Password</Label>
                <PasswordInput
                  id="newPassword"
                  placeholder="Enter new password"
                  {...register('newPassword')}
                />
                {errors.newPassword && (
                  <p className="text-sm text-red-600">{errors.newPassword.message}</p>
                )}
              </div>

              {/* Confirm New Password Field */}
              <div className="space-y-2">
                <Label htmlFor="confirmNewPassword" className="text-gray-700">Confirm New Password</Label>
                <PasswordInput
                  id="confirmNewPassword"
                  placeholder="Confirm new password"
                  {...register('confirmNewPassword')}
                />
                {errors.confirmNewPassword && (
                  <p className="text-sm text-red-600">{errors.confirmNewPassword.message}</p>
                )}
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 shadow-md">
                Save Password & Login
              </Button>
            </CardContent>
          </form>
        </>
      )}
    </Card>
  );
}
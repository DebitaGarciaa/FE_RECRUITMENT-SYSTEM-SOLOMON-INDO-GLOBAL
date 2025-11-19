'use client';

import * as React from 'react';
// Hapus import z dari 'zod' lokal
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
// Import Skema terpusat
import { SetNewPasswordSchema, TSetNewPasswordSchema } from '@/schemas/auth.schema';

// Import komponen UI (tidak berubah)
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

// Hapus definisi tipe formSchema lokal

// Terima 'email' dan 'code' sebagai props
export function SetNewPasswordForm({
  email,
  code,
}: {
  email?: string;
  code?: string;
}) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TSetNewPasswordSchema>({ // Gunakan TSetNewPasswordSchema
    resolver: zodResolver(SetNewPasswordSchema), // Gunakan SetNewPasswordSchema
    defaultValues: {
      newPassword: '',
      confirmNewPassword: '',
    },
  });

  // Submit Handler
  function onSubmit(values: TSetNewPasswordSchema) { // Gunakan TSetNewPasswordSchema
    // TODO: Panggil API untuk finalisasi reset password
    console.log({
      email: email,
      code: code,
      newPassword: values.newPassword,
    });
    
    alert('Password successfully reset! Please log in.');
    router.push('/login');
  }

  return (
    <Card className="w-full max-w-md bg-[#111827] text-white border-0 shadow-lg rounded-2xl p-8">
      <CardHeader className="text-center p-0">
        <CardTitle className="text-3xl font-bold">Set Your New Password</CardTitle>
        <CardDescription className="text-gray-400 pt-2">
          Your code is verified! Please create a new strong password.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="p-0 pt-8 space-y-6">
          {/* New Password Field */}
          <div className="space-y-2">
            <Label htmlFor="newPassword" className="text-white">New Password</Label>
            <PasswordInput
              id="newPassword"
              placeholder="Enter new password"
              {...register('newPassword')}
              className="bg-white text-gray-900 placeholder:text-gray-500"
            />
            {errors.newPassword && (
              <p className="text-sm text-red-400">{errors.newPassword.message}</p>
            )}
          </div>

          {/* Confirm New Password Field */}
          <div className="space-y-2">
            <Label htmlFor="confirmNewPassword" className="text-white">Confirm New Password</Label>
            <PasswordInput
              id="confirmNewPassword"
              placeholder="Confirm new password"
              {...register('confirmNewPassword')}
              className="bg-white text-gray-900 placeholder:text-gray-500"
            />
            {errors.confirmNewPassword && (
              <p className="text-sm text-red-400">{errors.confirmNewPassword.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600">
            Save Password & Login
          </Button>
        </CardContent>
      </form>
    </Card>
  );
}
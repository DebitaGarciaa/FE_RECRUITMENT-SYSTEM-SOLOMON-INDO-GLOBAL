'use client';

// Hapus import z dari 'zod' lokal
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
// Import Skema terpusat
import { ForgotPasswordSchema, TForgotPasswordSchema } from '@/schemas/auth.schema';

// Imports UI (tidak berubah)
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

// Hapus definisi tipe FormValues lokal
// type FormValues = z.infer<typeof formSchema>; // Dihapus/Diganti

export function ForgotPasswordForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TForgotPasswordSchema>({ // Gunakan TForgotPasswordSchema
    resolver: zodResolver(ForgotPasswordSchema), // Gunakan ForgotPasswordSchema
    defaultValues: {
      email: '',
    },
  });

  function onSubmit(values: TForgotPasswordSchema) { // Gunakan TForgotPasswordSchema
    // TODO: Panggil API untuk kirim reset code (menggunakan useForgotMutation dari src/services)
    console.log(values);
    
    // Kita lempar email-nya juga
    router.push(`/verify-reset-code?email=${values.email}`);
  }

  return (
    // REVISI: Ganti jadi Card gelap, persis seperti Login
    <Card className="w-full max-w-md bg-[#111827] text-white border-0 shadow-lg rounded-2xl p-8">
      <CardHeader className="text-center p-0">
        <CardTitle className="text-3xl font-bold">Forgot Your Password?</CardTitle>
        <CardDescription className="text-gray-400 pt-2">
          No problem. Enter your account email and we'll send a 6-digit
          verification code.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="p-0 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-white">Email*</Label>
            <Input
              id="email"
              placeholder="Enter your email"
              type="email"
              {...register('email')}
              // REVISI: Ganti jadi input putih
              className="bg-white text-gray-900 placeholder:text-gray-500" 
            />
            {errors.email && (
              <p className="text-sm text-red-400">{errors.email.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white">
            Send Reset Code
          </Button>
        </CardContent>

        <CardFooter className="p-0 pt-6 justify-center">
            <Link href="/login" passHref>
              <Button variant="link" type="button" className="p-0 h-auto text-blue-500 hover:text-blue-400">
                Back to Login
              </Button>
            </Link>
        </CardFooter>
      </form>
    </Card>
  );
}
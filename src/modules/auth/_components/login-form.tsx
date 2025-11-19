'use client';

// Hapus import z from 'zod' lokal
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
// Import Skema terpusat
import { LoginSchema, TLoginSchema } from '@/schemas/auth.schema'; 

// Imports UI (tidak berubah)
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/custom/password-input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

// Ganti nama FormValues menjadi TLoginSchema
// type LoginFormValues = z.infer<typeof formSchema>; // Dihapus/Diganti

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TLoginSchema>({ // Gunakan TLoginSchema
    resolver: zodResolver(LoginSchema), // Gunakan LoginSchema
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  function onSubmit(values: TLoginSchema) { // Gunakan TLoginSchema
    console.log(values);
    // TODO: Panggil useLoginMutation() dari src/services/auth-mutations.ts
  }

  return (
    // Card gelap, teks putih, shadow, dan padding
    <Card className="w-full max-w-md bg-[#111827] text-white border-0 shadow-lg rounded-2xl p-8">
      
      {/* Tombol Toggle Login/Register */}
      <div className="flex w-full justify-center gap-2 mb-6">
        {/* Tombol Login (AktIF) */}
        <Button
          type="button"
          className="bg-gray-700 text-white hover:bg-gray-600 rounded-md"        
          >
          Login
        </Button>
        {/* Tombol Register (INAKTIF) */}
        <Link href="/register" passHref>
          <Button
            type="button"
            className="bg-white text-gray-900 hover:bg-gray-200 rounded-md"
          >
            Register
          </Button>
        </Link>
      </div>

      <CardHeader className="text-center p-0">
        <CardTitle className="text-3xl font-bold">Welcome Back</CardTitle>
        <CardDescription className="text-gray-400 pt-2">
          Sign in to your account to continue.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* REVISI: Tambahkan padding atas (pt-8) agar ada jarak dari header */}
        <CardContent className="space-y-6 p-0 pt-8">
          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-white">Email*</Label>
            <Input
              id="email"
              placeholder="example@example.com"
              type="email"
              {...register('email')}
              className="bg-white text-gray-900 placeholder:text-gray-500"
            />
            {errors.email && (
              <p className="text-sm text-red-400">{errors.email.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-white">Password*</Label>
            <PasswordInput
              id="password"
              placeholder="Enter your password"
              type="password"
              {...register('password')}
              className="bg-white text-gray-900 placeholder:text-gray-500"
            />
            {errors.password && (
              <p className="text-sm text-red-400">{errors.password.message}</p>
            )}
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="rememberMe"
                {...register('rememberMe')}
                className="border-white data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
              />
              <Label
                htmlFor="rememberMe"
                className="text-sm font-medium leading-none"
              >
                Remember Me
              </Label>
            </div>
            <Link href="/forgot-password" passHref>
              <Button variant="link" type="button" className="p-0 h-auto text-white hover:text-gray-300">
                Forgot Password?
              </Button>
            </Link>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-4 p-0 pt-8">
          {/* Tombol Submit */}
          <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white">
            Sign In Now
          </Button>

          {/* Link ke Register */}
          <p className="text-center text-sm text-gray-400">
            Don't have an account?{' '}
            <Link href="/register" passHref>
              <Button variant="link" className="p-0 h-auto text-blue-500 hover:text-blue-400">
                Register here
              </Button>
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
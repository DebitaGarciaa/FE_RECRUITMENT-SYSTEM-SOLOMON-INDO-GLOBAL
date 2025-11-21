'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
// Pastikan path ini benar untuk Skema Login Anda
import { LoginSchema, TLoginSchema } from '@/schemas/auth.schema'; 

// Imports UI (diasumsikan dari Shadcn/ui)
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/custom/password-input'; // Custom component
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


export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TLoginSchema>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  function onSubmit(values: TLoginSchema) {
    console.log(values);
    // TODO: Panggil useLoginMutation() dari src/services/auth-mutations.ts
  }

  return (
    // FINAL CARD STYLE: Putih, Teks Hitam, Shadow, Rounded
    <Card className="w-full max-w-md bg-white text-gray-900 border shadow-2xl rounded-xl p-8">
      
      {/* Tombol Toggle Login/Register (Menggunakan style terang yang kontras) */}
      <div className="flex w-full justify-center gap-2 mb-6">
        {/* Tombol Login (AktIF - Highlighted) */}
        <Button
          type="button"
          // Menggunakan warna biru 600 untuk tombol utama (lebih konsisten dengan branding)
          className="bg-blue-600 text-white hover:bg-blue-700 rounded-lg shadow-md"
        >
          Login
        </Button>
        {/* Tombol Register (INAKTIF - Outline) */}
        <Link href="/register" passHref>
          <Button
            type="button"
            variant="outline"
            className="border-gray-300 text-gray-600 hover:bg-gray-50 rounded-lg"
          >
            Register
          </Button>
        </Link>
      </div>

      <CardHeader className="text-center p-0">
        <CardTitle className="text-3xl font-bold">Welcome Back</CardTitle>
        <CardDescription className="text-gray-600 pt-2">
          Sign in to your account to continue.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-6 p-0 pt-8">
          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-700">Email*</Label>
            <Input
              id="email"
              placeholder="example@example.com"
              type="email"
              {...register('email')}
            />
            {errors.email && (
              <p className="text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-gray-700">Password*</Label>
            <PasswordInput
              id="password"
              placeholder="Enter your password"
              type="password"
              {...register('password')}
            />
            {errors.password && (
              <p className="text-sm text-red-600">{errors.password.message}</p>
            )}
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="rememberMe"
                {...register('rememberMe')}
                className="border-gray-400 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
              />
              <Label
                htmlFor="rememberMe"
                className="text-sm font-medium leading-none text-gray-700"
              >
                Remember Me
              </Label>
            </div>
            <Link href="/forgot-password" passHref>
              <Button variant="link" type="button" className="p-0 h-auto text-blue-600 hover:text-blue-700">
                Forgot Password?
              </Button>
            </Link>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-4 p-0 pt-8">
          {/* Tombol Submit (Warna biru utama Solomon) */}
          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg">
            Sign In Now
          </Button>

          {/* Link ke Register */}
          <p className="text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link href="/register" passHref>
              <Button variant="link" className="p-0 h-auto text-blue-600 hover:text-blue-700">
                Register here
              </Button>
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
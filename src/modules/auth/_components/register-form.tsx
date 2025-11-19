'use client';

// Hapus import z dari 'zod' lokal
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
// Import Skema terpusat
import { RegisterSchema, TRegisterSchema } from '@/schemas/auth.schema'; 

// Imports dari Shadcn (tidak berubah)
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input'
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
import { use } from 'react'; // Hapus import 'use' yang tidak terpakai

// Ganti nama FormValues menjadi TRegisterSchema
// type RegisterFormValues = z.infer<typeof formSchema>; // Dihapus/Diganti

export function RegisterForm() {
  const router = useRouter(); 
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TRegisterSchema>({ // Gunakan TRegisterSchema
    resolver: zodResolver(RegisterSchema), // Gunakan RegisterSchema
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
    },
  });

  async function onSubmit(values: TRegisterSchema) { // Gunakan TRegisterSchema
    // TODO: Implement register logic (API call) here
    console.log(values);

    // Ambil email dari form
    const userEmail = values.email;

    // JIKA API SUKSES, KITA PINDAH HALAMAN
    // Lempar email-nya ke URL saat redirect
    router.push(`/verify-email?email=${userEmail}`);
  }
  
  function onInvalid(errors: any){
    console.error("FORM GAGAL VALIDASI:", errors);
  }

  return (
    // Card gelap, teks putih, shadow
    <Card className="w-full max-w-md bg-[#111827] text-white border-0 shadow-lg rounded-2xl p-8">
      
      {/* Tombol Toggle Login/Register */}
      <div className="flex w-full justify-center gap-2 mb-6">
        {/* Tombol Login (INAKTIF) */}
        <Link href="/login" passHref>
          <Button
            type="button"
            className="bg-white text-gray-900 hover:bg-gray-200 rounded-md"
          >
            Login
          </Button>
        </Link>
        {/* Tombol Register (AKTIF) */}
        <Button
          type="button"
          className="bg-gray-700 text-white hover:bg-gray-600 rounded-md"
        >
          Register
        </Button>
      </div>

      <CardHeader className="text-center p-0">
        <CardTitle className="text-3xl font-bold">Create Your Account</CardTitle>
        <CardDescription className="text-gray-400 pt-2">
          Take your first step. Register to apply at Solomon Indo Global.
        </CardDescription>
      </CardHeader>
      
      <form onSubmit={handleSubmit(onSubmit, onInvalid)}>
        <CardContent className="space-y-6 p-0 pt-8">
          {/* Full Name Field */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-white">Full Name*</Label>
            <Input
              id="fullName"
              placeholder="Enter your full name..."
              type="text"
              {...register('fullName')}
              className="bg-white text-gray-900 placeholder:text-gray-500"
            />
            {errors.fullName && (
              <p className="text-sm text-red-400">{errors.fullName.message}</p>
            )}
          </div>
          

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

          {/* Confirm Password Field */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-white">Confirm Password*</Label>
            <PasswordInput
              id="confirmPassword"
              placeholder="Re-enter your password"
              type="password"
              {...register('confirmPassword')}
              className="bg-white text-gray-900 placeholder:text-gray-500"
            />
            {errors.confirmPassword && (
              <p className="text-sm text-red-400">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Terms and Conditions */}
          <div> {/* Tambahan div wrapper agar error message posisinya benar */}
            <div className="flex items-center space-x-2">
                {/* REVISI: Gunakan Controller untuk komponen kustom */}
                <Controller
                control={control}
                name="agreeToTerms"
                render={({ field }) => (
                <Checkbox
                id="agreeToTerms"
                checked={field.value} // <-- Pakai 'checked'
                onCheckedChange={field.onChange} // <-- Pakai 'onCheckedChange'
                className="border-white data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                />
            )}
            />
                <Label
                htmlFor="agreeToTerms"
                className="text-sm font-medium leading-none"
                >
                  I agree to the <Button variant="link" type="button" className="p-0 h-auto text-blue-500 hover:text-blue-400">terms and conditions*</Button>
                </Label>
            </div>
            {errors.agreeToTerms && (
                // Tambah margin atas (mt-2) agar rapi
                <p className="text-sm text-red-400 mt-2">{errors.agreeToTerms.message}</p>
            )}
          </div>
        </CardContent>
        

        <CardFooter className="flex flex-col gap-4 p-0 pt-8">
          <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white">
            Sign Up Now
          </Button>

          <p className="text-center text-sm text-gray-400">
            Already have an account?{' '}
            <Link href="/login" passHref>
              <Button variant="link" className="p-0 h-auto text-blue-500 hover:text-blue-400">
                Login here
              </Button>
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
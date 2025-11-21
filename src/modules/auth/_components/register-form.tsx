'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
// Import Skema terpusat
import { RegisterSchema, TRegisterSchema } from '@/schemas/auth.schema'; 

// Imports dari Shadcn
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
// Hapus import 'use' yang tidak terpakai
// import { use } from 'react'; 


export function RegisterForm() {
  const router = useRouter(); 
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TRegisterSchema>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
    },
  });

  async function onSubmit(values: TRegisterSchema) {
    // TODO: Implement register logic (API call) here
    console.log(values);

    // Ambil email dari form
    const userEmail = values.email;

    // JIKA API SUKSES, KITA PINDAH HALAMAN
    router.push(`/verify-email?email=${userEmail}`);
  }
  
  function onInvalid(errors: any){
    console.error("FORM GAGAL VALIDASI:", errors);
  }

  return (
    // FINAL CARD STYLE: Putih, Teks Hitam, Shadow, Rounded (Sama dengan Login)
    <Card className="w-full max-w-md bg-white text-gray-900 border shadow-2xl rounded-xl p-8">
      
      {/* Tombol Toggle Login/Register */}
      <div className="flex w-full justify-center gap-2 mb-6">
        {/* Tombol Login (INAKTIF - Outline) */}
        <Link href="/login" passHref>
          <Button
            type="button"
            variant="outline"
            className="border-gray-300 text-gray-600 hover:bg-gray-50 rounded-lg"
          >
            Login
          </Button>
        </Link>
        {/* Tombol Register (AKTIF - Highlighted) */}
        <Button
          type="button"
          // Menggunakan warna biru 600 (sama dengan Login)
          className="bg-blue-600 text-white hover:bg-blue-700 rounded-lg shadow-md"
        >
          Register
        </Button>
      </div>

      <CardHeader className="text-center p-0">
        <CardTitle className="text-3xl font-bold">Create Your Account</CardTitle>
        {/* Deskripsi diubah agar terlihat jelas di background putih */}
        <CardDescription className="text-gray-600 pt-2">
          Take your first step. Register to apply at Solomon Indo Global.
        </CardDescription>
      </CardHeader>
      
      <form onSubmit={handleSubmit(onSubmit, onInvalid)}>
        <CardContent className="space-y-6 p-0 pt-8">
          {/* Full Name Field */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-gray-700">Full Name*</Label>
            <Input
              id="fullName"
              placeholder="Enter your full name..."
              type="text"
              {...register('fullName')}
            />
            {errors.fullName && (
              <p className="text-sm text-red-600">{errors.fullName.message}</p>
            )}
          </div>
          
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

          {/* Confirm Password Field */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-gray-700">Confirm Password*</Label>
            <PasswordInput
              id="confirmPassword"
              placeholder="Re-enter your password"
              type="password"
              {...register('confirmPassword')}
            />
            {errors.confirmPassword && (
              <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Terms and Conditions */}
          <div>
            <div className="flex items-center space-x-2">
              <Controller
                control={control}
                name="agreeToTerms"
                render={({ field }) => (
                <Checkbox
                  id="agreeToTerms"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  // Checkbox border diubah agar terlihat di background putih (Sama dengan Login)
                  className="border-gray-400 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                />
              )}
              />
              <Label
                htmlFor="agreeToTerms"
                className="text-sm font-medium leading-none text-gray-700"
              >
                I agree to the <Button variant="link" type="button" className="p-0 h-auto text-blue-600 hover:text-blue-700">terms and conditions*</Button>
              </Label>
            </div>
            {errors.agreeToTerms && (
              <p className="text-sm text-red-600 mt-2">{errors.agreeToTerms.message}</p>
            )}
          </div>
        </CardContent>
        

        <CardFooter className="flex flex-col gap-4 p-0 pt-8">
          {/* Tombol Submit (Warna biru utama Solomon) */}
          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg">
            Sign Up Now
          </Button>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" passHref>
              <Button variant="link" className="p-0 h-auto text-blue-600 hover:text-blue-700">
                Login here
              </Button>
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
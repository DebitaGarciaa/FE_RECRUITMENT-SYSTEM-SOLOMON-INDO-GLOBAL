'use client';

import * as React from 'react';
// Hapus import z dari 'zod' lokal
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { REGEXP_ONLY_DIGITS } from 'input-otp';
// Import Skema terpusat
import { VerifyCodeSchema, TVerifyCodeSchema } from '@/schemas/auth.schema'; 

// Import komponen UI (tidak berubah)
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

// Hapus definisi tipe formSchema lokal

// Terima 'email' sebagai prop
export function VerifyResetForm({ email }: { email?: string }) {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TVerifyCodeSchema>({ // Gunakan TVerifyCodeSchema
    resolver: zodResolver(VerifyCodeSchema), // Gunakan VerifyCodeSchema
    defaultValues: {
      otpCode: '',
    },
  });

  // Logika Timer
  const [timer, setTimer] = React.useState(59);
  const [isTimerActive, setIsTimerActive] = React.useState(true);

  React.useEffect(() => {
    if (!isTimerActive || timer === 0) {
      setIsTimerActive(false);
      return;
    }
    const intervalId = setInterval(() => {
      setTimer((prevTimer) => prevTimer - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [timer, isTimerActive]);

  const handleResendCode = () => {
    // TODO: Panggil API untuk kirim ulang reset code
    console.log("Resending Reset OTP...");
    setTimer(59);
    setIsTimerActive(true);
  };

  // Submit Handler
  function onSubmit(values: TVerifyCodeSchema) { // Gunakan TVerifyCodeSchema
    // TODO: Panggil API untuk verifikasi reset code
    console.log(values);
    
    // Asumsi sukses, kita pindah ke halaman 'Set Password'
    // Kita lempar email & OTP-nya agar aman
    router.push(`/set-new-password?email=${email}&code=${values.otpCode}`);
  }

  return (
    <Card className="w-full max-w-md bg-[#111827] text-white border-0 shadow-lg rounded-2xl p-8">
      <CardHeader className="text-center p-0">
        <CardTitle className="text-3xl font-bold">Check Your Email</CardTitle>
        <CardDescription className="text-gray-400 pt-2">
          We've sent a 6-digit code to{' '}
          <span className="font-bold text-white">{email || 'your email'}</span>.
          <br />
          Enter the code below to reset your password.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="p-0 pt-8 space-y-8">
          <div className="flex flex-col items-center space-y-4">
            <Label htmlFor="otp-input" className="text-white">Verification Code</Label>
            
            <Controller
              control={control}
              name="otpCode"
              render={({ field }) => (
                <InputOTP
                  id="otp-input"
                  maxLength={6}
                  pattern={REGEXP_ONLY_DIGITS} // <-- Validasi hanya angka
                  {...field}
                >
                  <InputOTPGroup className="bg-white rounded-md">
                    <InputOTPSlot index={0} className="text-gray-900" />
                    <InputOTPSlot index={1} className="text-gray-900" />
                    <InputOTPSlot index={2} className="text-gray-900" />
                    <InputOTPSlot index={3} className="text-gray-900" />
                    <InputOTPSlot index={4} className="text-gray-900" />
                    <InputOTPSlot index={5} className="text-gray-900" />
                  </InputOTPGroup>
                </InputOTP>
              )}
            />
            
            <p className="text-gray-400 text-sm">
              Please enter the one-time password sent to your email.
            </p>
            {errors.otpCode && (
              <p className="text-red-400 text-sm">{errors.otpCode.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600">
            Verify Code
          </Button>
        </CardContent>
      </form>

      <CardFooter className="flex-col p-0 pt-8">
        <div className="flex justify-between text-sm w-full">
          <div className="text-gray-400">
            Not receiving the code?
            <Button
              variant="link"
              type="button"
              className="p-1 h-auto text-white disabled:text-gray-500 disabled:no-underline"
              onClick={handleResendCode}
              disabled={isTimerActive}
            >
              Resend Code {isTimerActive && `(00:${timer < 10 ? '0' : ''}${timer})`}
            </Button>
          </div>
          {/* Kita ganti "Wrong email?" jadi "Back to Login" */}
          <div className="text-gray-400">
            <Button variant="link" type="button" className="p-1 h-auto text-white" onClick={() => router.push('/login')}>
              Back to Login
            </Button>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
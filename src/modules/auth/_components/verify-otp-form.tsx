'use client';

import * as React from 'react'; 
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { VerifyCodeSchema, TVerifyCodeSchema } from '@/schemas/auth.schema'; 

// Import komponen UI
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

export function VerifyOtpForm({ email }: { email?: string }) { 
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TVerifyCodeSchema>({
    resolver: zodResolver(VerifyCodeSchema),
    defaultValues: {
      otpCode: '',
    },
  });

  // Logika Timer
  const [timer, setTimer] = React.useState(59);
  const [isTimerActive, setIsTimerActive] = React.useState(true);

  React.useEffect(() => {
    if (!isTimerActive) return;
    if (timer === 0) {
      setIsTimerActive(false);
      return;
    }

    const intervalId = setInterval(() => {
      setTimer((prevTimer) => prevTimer - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timer, isTimerActive]);

  const handleResendCode = () => {
    // TODO: Tambahkan logic untuk kirim ulang API OTP di sini
    console.log("Resending OTP...");
    setTimer(59);
    setIsTimerActive(true);
  };
  // Logika Timer Selesai

  function onSubmit(values: TVerifyCodeSchema) {
    // TODO: Implement OTP verification logic (API call)
    console.log(values);
    // Contoh: Asumsi sukses, lanjut ke login
    // router.push('/login'); 
  }

  return (
    // FINAL CARD STYLE: Putih, Teks Hitam, Shadow, Rounded
    <Card className="w-full max-w-md bg-white text-gray-900 border shadow-2xl rounded-xl p-8">
      <CardHeader className="text-center p-0">
        <CardTitle className="text-3xl font-bold">Verify Your Email</CardTitle>
        <CardDescription className="text-gray-600 pt-2">
          we've sent a 6-digit code to{' '}
          {/* Ubah text-white menjadi text-gray-900 agar kontras */}
          <span className="font-bold text-gray-900">{email || 'your email'}</span>. 
          <br />
          Enter the code below.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="p-0 pt-8 space-y-8">
          <div className="flex flex-col items-center space-y-4">
            <Label htmlFor="otp-input" className="text-gray-700">Verification Code</Label>
            
            <Controller
              control={control}
              name="otpCode"
              render={({ field }) => (
                <InputOTP
                  id="otp-input"
                  maxLength={6}
                  {...field}
                >
                  {/* Styling InputOTPGroup dihilangkan, biarkan default Shadcn/Tailwind agar rapi */}
                  <InputOTPGroup> 
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              )}
            />

            <p className="text-gray-600 text-sm">
              Please enter the one-time password sent to your email.
            </p>
            {errors.otpCode && (
              <p className="text-red-600 text-sm">{errors.otpCode.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 shadow-md">
            Verify & Create Account
          </Button>
        </CardContent>
      </form>

      <CardFooter className="flex-col p-0 pt-8">
        <div className="flex justify-between text-sm w-full">
          {/* Link Resend Code */}
          <div className="text-gray-600">
            Not receiving the code?
            <Button
              variant="link"
              type="button"
              className="p-1 h-auto text-blue-600 disabled:text-gray-500 disabled:no-underline"
              onClick={handleResendCode}
              disabled={isTimerActive} // Tombol disable saat timer jalan
            >
              Resend Code {isTimerActive && `(00:${timer < 10 ? '0' : ''}${timer})`}
            </Button>
          </div>
          {/* Link Back */}
          <div className="text-gray-600">
            Wrong email?
            {/* Link diubah ke warna biru branding */}
            <Button variant="link" type="button" className="p-1 h-auto text-blue-600">
              Back
            </Button>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
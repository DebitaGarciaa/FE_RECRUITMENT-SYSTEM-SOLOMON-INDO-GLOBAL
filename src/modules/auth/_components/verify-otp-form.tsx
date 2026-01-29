'use client';

import * as React from 'react'; 
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { VerifyCodeSchema, TVerifyCodeSchema } from '@/schemas/auth.schema'; 
import { useVerifyOtp, useResendOtp } from '@/hooks/useAuthActions'; 
import { useRouter } from 'next/navigation'; 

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
import { Loader2 } from 'lucide-react';

export function VerifyOtpForm({ email }: { email?: string }) { 
  const router = useRouter();
  const { verifyOtpCode } = useVerifyOtp();
  const { resendOtpCode } = useResendOtp(); 
  
  const [isResending, setIsResending] = React.useState(false);

  const [timer, setTimer] = React.useState(60); 
  const [isTimerActive, setIsTimerActive] = React.useState(true);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TVerifyCodeSchema>({
    resolver: zodResolver(VerifyCodeSchema),
    defaultValues: {
      otpCode: '',
    },
  });

  const onSubmit = async (values: TVerifyCodeSchema) => {
    if (!email) {
        alert("Email tidak ditemukan. Silakan register ulang.");
        return;
    }
    await verifyOtpCode({
      email: email, 
      otp_code: values.otpCode
    });
  };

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

  const handleResendCode = async () => {
    if (!email) return;

    setIsResending(true); 
    try {
        console.log("Memanggil API Resend OTP...");
        
        await resendOtpCode(email);

        setTimer(60); 
        setIsTimerActive(true);

    } catch (error) {
        console.error("Gagal resend:", error);
    } finally {
        setIsResending(false); 
    }
  };

  return (
    <Card className="w-full max-w-md bg-white text-gray-900 border shadow-2xl rounded-xl p-8">
      <CardHeader className="text-center p-0">
        <CardTitle className="text-3xl font-bold">Verify Your Email</CardTitle>
        <CardDescription className="text-gray-600 pt-2">
          we've sent a 6-digit code to{' '}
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

          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 shadow-md" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="animate-spin w-4 h-4 mr-2" /> : "Verify & Create Account"}
          </Button>
        </CardContent>
      </form>

      <CardFooter className="flex-col p-0 pt-8">
        <div className="flex justify-between text-sm w-full">
          <div className="text-gray-600 flex items-center">
            Not receiving the code?
            <Button
              variant="link"
              type="button"
              className="p-1 h-auto text-blue-600 disabled:text-gray-400 disabled:no-underline ml-1"
              onClick={handleResendCode}
              disabled={isTimerActive || isResending} 
            >
              {isResending ? (
                  <span className="flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin" /> Sending...</span>
              ) : (
                  <>Resend Code {isTimerActive && `(00:${timer < 10 ? '0' : ''}${timer})`}</>
              )}
            </Button>
          </div>
          <div className="text-gray-600">
            Wrong email?
            <Button 
                variant="link" 
                type="button" 
                className="p-1 h-auto text-blue-600"
                onClick={() => router.push('/register')} 
            >
              Back
            </Button>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
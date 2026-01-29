'use client';

import { useState } from 'react'; 
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { RegisterSchema, TRegisterSchema } from '@/schemas/auth.schema'; 
import { useRegister } from '@/hooks/useAuthActions'; 

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/custom/password-input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, CheckCircle2, Circle, ShieldCheck } from 'lucide-react';

import { EmailRegisteredDialog } from './dialogs/email-registered-dialog';

export function RegisterForm() {
  const { registerUser } = useRegister(); 
  const router = useRouter();
  
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  const [showExistDialog, setShowExistDialog] = useState(false);
  const [existingEmail, setExistingEmail] = useState("");

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<TRegisterSchema>({
    resolver: zodResolver(RegisterSchema),
    mode: "onChange",
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '', agreeToTerms: false },
  });

  const passwordValue = watch("password", "");

  const checks = [
    { label: "Min. 8 characters", met: passwordValue.length >= 8 },
    { label: "Uppercase & Lowercase", met: /[a-z]/.test(passwordValue) && /[A-Z]/.test(passwordValue) },
    { label: "Number (0-9)", met: /[0-9]/.test(passwordValue) },
  ];

  const showChecklist = isPasswordFocused || passwordValue.length > 0 || !!errors.password;

  async function onSubmit(values: TRegisterSchema) {
    try {
        await registerUser({
            full_name: values.fullName,
            email: values.email,
            password: values.password,
        });
        
        router.push(`/verify-email?email=${values.email}`);

    } catch (error: any) {
        const errorMessage = error.response?.data?.message || 'Server Error';
        
        const isEmailTaken = 
            errorMessage.toLowerCase().includes('registered') || 
            errorMessage.toLowerCase().includes('exist') ||
            errorMessage.toLowerCase().includes('digunakan');

        if (isEmailTaken) {
            setExistingEmail(values.email);
            setShowExistDialog(true);
        } else {
            alert(`Registration Failed: ${errorMessage}`);
        }
    }
  }

  const handleContinueToVerif = () => {
    setShowExistDialog(false);
    router.push(`/verify-email?email=${existingEmail}`);
  };
  
  return (
    <>
      <Card className="w-full max-w-md bg-white border-slate-200 shadow-xl rounded-2xl p-8">
        <div className="grid grid-cols-2 gap-2 mb-8 p-1 bg-slate-50 rounded-xl border border-slate-100">
          <Link href="/login" passHref className="w-full">
            <Button type="button" variant="ghost" className="w-full rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/50">
              Login
            </Button>
          </Link>
          <Button className="rounded-lg bg-white text-slate-900 shadow-sm font-bold border border-slate-200 pointer-events-none">
            Register
          </Button>
        </div>

        <CardHeader className="text-center p-0 pb-8">
          <CardTitle className="text-3xl font-black tracking-tight text-slate-900">Create Account</CardTitle>
          <CardDescription className="text-slate-500 font-medium">
            Start your journey with Solomon Indo Global.
          </CardDescription>
        </CardHeader>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-5 p-0">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-xs font-bold uppercase text-slate-500 tracking-wider">Full Name</Label>
              <Input
                id="fullName"
                placeholder="e.g. John Doe"
                className="bg-slate-50 border-slate-200 h-12 focus:bg-white transition-all"
                {...register('fullName')}
              />
              {errors.fullName && <p className="text-[11px] font-bold text-red-500">{errors.fullName.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-bold uppercase text-slate-500 tracking-wider">Email</Label>
              <Input
                id="email"
                placeholder="name@example.com"
                type="email"
                className="bg-slate-50 border-slate-200 h-12 focus:bg-white transition-all"
                {...register('email')}
              />
              {errors.email && <p className="text-[11px] font-bold text-red-500">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-xs font-bold uppercase text-slate-500 tracking-wider">Password</Label>
              <div 
                  onFocus={() => setIsPasswordFocused(true)}
                  onBlur={() => setIsPasswordFocused(false)}
              >
                  <PasswordInput
                    id="password"
                    placeholder="Create a strong password"
                    className={`bg-slate-50 border-slate-200 h-12 focus:bg-white transition-all ${errors.password ? "border-red-500 focus:ring-red-200" : ""}`}
                    {...register('password')}
                  />
              </div>
              
              {showChecklist && (
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 space-y-2 animate-in fade-in slide-in-from-top-1 duration-200">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                         <ShieldCheck className="w-3 h-3" /> Password Strength:
                      </p>
                      <div className="space-y-1">
                          {checks.map((check, i) => (
                              <div key={i} className="flex items-center gap-2">
                                  {check.met ? (
                                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500 transition-all scale-110" />
                                  ) : (
                                      <Circle className="w-3.5 h-3.5 text-slate-300 transition-all" />
                                  )}
                                  <span className={`text-[11px] transition-colors ${check.met ? "text-slate-800 font-bold" : "text-slate-500"}`}>
                                      {check.label}
                                  </span>
                              </div>
                          ))}
                      </div>
                  </div>
              )}
              
              {!isPasswordFocused && errors.password && (
                   <p className="text-[11px] font-bold text-red-500 mt-1">{errors.password.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-xs font-bold uppercase text-slate-500 tracking-wider">Confirm Password</Label>
              <PasswordInput
                id="confirmPassword"
                placeholder="Re-enter password"
                className="bg-slate-50 border-slate-200 h-12 focus:bg-white transition-all"
                {...register('confirmPassword')}
              />
              {errors.confirmPassword && <p className="text-[11px] font-bold text-red-500">{errors.confirmPassword.message}</p>}
            </div>

            <div>
              <div className="flex items-start space-x-2 pt-2">
                  <Controller
                  control={control}
                  name="agreeToTerms"
                  render={({ field }) => (
                      <Checkbox
                      id="agreeToTerms"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      className="mt-0.5 border-slate-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                      />
                  )}
                  />
                  <Label htmlFor="agreeToTerms" className="text-xs font-medium leading-relaxed text-slate-600">
                  I agree to the{' '}
                  <Link href="/terms-of-service" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-bold cursor-pointer hover:underline">
                      Terms of Service
                  </Link>
                  {' '}and{' '}
                  <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-bold cursor-pointer hover:underline">
                      Privacy Policy
                  </Link>
                  .
                  </Label>
              </div>
              {errors.agreeToTerms && <p className="text-[11px] font-bold text-red-500 mt-1">{errors.agreeToTerms.message}</p>}
            </div>
          </CardContent>

          <CardFooter className="flex flex-col gap-4 p-0 pt-8">
            <Button type="submit" className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold tracking-wide rounded-xl shadow-lg shadow-blue-200 transition-all" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Account'}
            </Button>
          </CardFooter>
        </form>
      </Card>
      
      <EmailRegisteredDialog 
        open={showExistDialog} 
        onOpenChange={setShowExistDialog}
        email={existingEmail}
        onConfirm={handleContinueToVerif}
      />
    </>
  );
}
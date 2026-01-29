'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { LoginSchema, TLoginSchema } from '@/schemas/auth.schema'; 
import { useLogin } from '@/hooks/useAuthActions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/custom/password-input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

export function LoginForm() {
  const { loginUser } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TLoginSchema>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
  });

async function onSubmit(values: TLoginSchema) {
  try {
    await loginUser({
      email: values.email,
      password: values.password,
      rememberMe: values.rememberMe, 
    }); 
  } catch (error) {
    console.error("Login error:", error);
  }
}

  return (
    <Card className="w-full max-w-md bg-white border-slate-200 shadow-xl rounded-2xl p-8">
      <div className="grid grid-cols-2 gap-2 mb-8 p-1 bg-slate-50 rounded-xl border border-slate-100">
        <Button className="rounded-lg bg-white text-slate-900 shadow-sm font-bold border border-slate-200 pointer-events-none">
          Login
        </Button>
        <Link href="/register" passHref className="w-full">
          <Button type="button" variant="ghost" className="w-full rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/50">
            Register
          </Button>
        </Link>
      </div>

      <CardHeader className="text-center p-0 pb-8">
        <CardTitle className="text-3xl font-black tracking-tight text-slate-900">Welcome Back</CardTitle>
        <CardDescription className="text-slate-500 font-medium">
          Sign in to access your dashboard.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-5 p-0">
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
            <div className="flex justify-between items-center">
                <Label htmlFor="password" className="text-xs font-bold uppercase text-slate-500 tracking-wider">Password</Label>
            </div>
            <PasswordInput
              id="password"
              placeholder="Enter your password"
              className="bg-slate-50 border-slate-200 h-12 focus:bg-white transition-all"
              {...register('password')}
            />
            {errors.password && <p className="text-[11px] font-bold text-red-500">{errors.password.message}</p>}
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center space-x-2">
                <Checkbox
                  id="rememberMe"
                  {...register('rememberMe')}
                  className="border-slate-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                />
                <Label htmlFor="rememberMe" className="text-sm font-medium text-slate-600 cursor-pointer">
                  Remember me
                </Label>
            </div>
            
            <Link href="/forgot-password">
                <span className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer transition-colors">
                    Forgot Password?
                </span>
            </Link>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-4 p-0 pt-8">
          <Button 
            type="submit" 
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold tracking-wide rounded-xl shadow-lg shadow-blue-200 transition-all"
            disabled={isSubmitting} 
          >
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Login to Account'} 
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
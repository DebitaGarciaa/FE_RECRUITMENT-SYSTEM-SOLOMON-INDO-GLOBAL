'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ForgotPasswordSchema, TForgotPasswordSchema } from '@/schemas/auth.schema';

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

export function ForgotPasswordForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TForgotPasswordSchema>({ 
    resolver: zodResolver(ForgotPasswordSchema), 
    defaultValues: {
      email: '',
    },
  });

  function onSubmit(values: TForgotPasswordSchema) { 
    console.log(values);
    
    router.push(`/verify-reset-code?email=${values.email}`);
  }

  return (
    <Card className="w-full max-w-md bg-white text-gray-900 border shadow-2xl rounded-xl p-8">
      <CardHeader className="text-center p-0">
        <CardTitle className="text-3xl font-bold">Forgot Your Password?</CardTitle>
        {}
        <CardDescription className="text-gray-600 pt-2">
          No problem. Enter your account email and we'll send a 6-digit
          verification code.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        {}
        <CardContent className="p-0 pt-8 space-y-4"> 
          <div className="space-y-2">
            {}
            <Label htmlFor="email" className="text-gray-700">Email*</Label>
            <Input
              id="email"
              placeholder="Enter your email"
              type="email"
              {...register('email')}
            />
            {errors.email && (
              <p className="text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>

          {}
          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-md">
            Send Reset Code
          </Button>
        </CardContent>

        <CardFooter className="p-0 pt-6 justify-center">
            <Link href="/login" passHref>
              {}
              <Button variant="link" type="button" className="p-0 h-auto text-blue-600 hover:text-blue-700">
                Back to Login
              </Button>
            </Link>
        </CardFooter>
      </form>
    </Card>
  );
}
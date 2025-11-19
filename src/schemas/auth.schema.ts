import { z } from 'zod';

// =================================================================
// 1. Skema LOGIN
// =================================================================
export const LoginSchema = z.object({
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  password: z.string().min(1, { 
    message: 'Password is required.',
  }),
  rememberMe: z.boolean().default(false).optional(),
});

export type TLoginSchema = z.infer<typeof LoginSchema>;


// =================================================================
// 2. Skema REGISTER
// =================================================================
export const RegisterSchema = z
  .object({
    fullName: z.string().min(1, { message: 'Full name is required.' }),
    email: z.string().email({
      message: 'Please enter a valid email address.',
    }),
    password: z.string().min(8, {
      message: 'Password must be at least 8 characters.',
    }),
    confirmPassword: z.string(),
    agreeToTerms: z.boolean().optional().refine((val) => val === true, {
      message: 'You must agree to the terms and conditions.',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match.",
    path: ['confirmPassword'],
  });

export type TRegisterSchema = z.infer<typeof RegisterSchema>;


// =================================================================
// 3. Skema FORGOT PASSWORD (Kirim Email)
// =================================================================
export const ForgotPasswordSchema = z.object({
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
});

export type TForgotPasswordSchema = z.infer<typeof ForgotPasswordSchema>;


// =================================================================
// 4. Skema VERIFY CODE (Untuk Email Verification & Reset Code)
// =================================================================
export const VerifyCodeSchema = z.object({
  // Skema 6 digit angka
  otpCode: z.string().regex(/^\d{6}$/, {
    message: 'Code must be exactly 6 digits and numbers only.',
  }),
});

export type TVerifyCodeSchema = z.infer<typeof VerifyCodeSchema>;


// =================================================================
// 5. Skema SET NEW PASSWORD
// =================================================================
export const SetNewPasswordSchema = z
  .object({
    newPassword: z.string().min(8, {
      message: 'Password must be at least 8 characters.',
    }),
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords don't match.",
    path: ['confirmNewPassword'],
  });

export type TSetNewPasswordSchema = z.infer<typeof SetNewPasswordSchema>;

export const ChangePasswordSchema = z.object({
  oldPassword: z.string().min(8, { message: 'Password lama harus 8 karakter.' }),
  newPassword: z.string().min(8, { message: 'Password baru minimal 8 karakter.' }),
});

export type TChangePasswordSchema = z.infer<typeof ChangePasswordSchema>;
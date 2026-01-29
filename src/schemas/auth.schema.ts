import { z } from 'zod';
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


export const RegisterSchema = z
  .object({
    fullName: z.string().min(1, { message: 'Full name is required.' }),
    email: z.string().email({
      message: 'Please enter a valid email address.',
    }),
    password: z.string()
      .min(8, { message: 'Password must be at least 8 characters.' })
      .regex(/[A-Z]/, "Must contain at least 1 Uppercase letter")
      .regex(/[a-z]/, "Must contain at least 1 Lowercase letter")
      .regex(/[0-9]/, "Must contain at least 1 Number"),
    confirmPassword: z.string(),
    agreeToTerms: z.boolean().optional().refine((val) => val === true, {
      message: 'You must agree to the terms and conditions.',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ['confirmPassword'],
  });

export type TRegisterSchema = z.infer<typeof RegisterSchema>;



export const ForgotPasswordSchema = z.object({
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
});

export type TForgotPasswordSchema = z.infer<typeof ForgotPasswordSchema>;


export const VerifyCodeSchema = z.object({
  otpCode: z.string().regex(/^\d{6}$/, {
    message: 'Code must be exactly 6 digits (numbers only).',
  }),
});

export type TVerifyCodeSchema = z.infer<typeof VerifyCodeSchema>;


export const SetNewPasswordSchema = z.object({
  newPassword: z
    .string()
    .min(1, "Password is required")
    .min(8, "Minimum 8 characters")
    .regex(/[A-Z]/, "Must contain at least 1 Uppercase letter")
    .regex(/[a-z]/, "Must contain at least 1 Lowercase letter")
    .regex(/[0-9]/, "Must contain at least 1 Number"),
  confirmNewPassword: z.string().min(1, "Confirm password is required"),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: "Passwords do not match",
  path: ["confirmNewPassword"],
});

export type TSetNewPasswordSchema = z.infer<typeof SetNewPasswordSchema>;

export const ChangePasswordSchema = z.object({
  oldPassword: z.string().min(1, { message: 'Current password is required.' }),
  newPassword: z
    .string()
    .min(1, "New password is required")
    .min(8, "Minimum 8 characters")
    .regex(/[A-Z]/, "Must contain at least 1 Uppercase letter")
    .regex(/[a-z]/, "Must contain at least 1 Lowercase letter")
    .regex(/[0-9]/, "Must contain at least 1 Number"),
  confirmNewPassword: z.string().min(1, "Confirm password is required"),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: "New passwords do not match.",
  path: ["confirmNewPassword"],
});

export type TChangePasswordSchema = z.infer<typeof ChangePasswordSchema>;
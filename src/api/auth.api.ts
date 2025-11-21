// src/api/auth.api.ts

import { z } from "zod";
import { 
  TLoginSchema, 
  TRegisterSchema, 
  TForgotPasswordSchema,
  TVerifyCodeSchema,
  TSetNewPasswordSchema,
  ChangePasswordSchema
} from '../schemas/auth.schema'; 

// ===============================================
// 1. REQUEST PAYLOADS (Input ke API)
// ===============================================

export type AuthLoginRequest = TLoginSchema;
export type AuthRegisterRequest = TRegisterSchema;
export type AuthForgotPasswordRequest = TForgotPasswordSchema;
export type AuthChangePasswordRequest = z.infer<typeof ChangePasswordSchema>;

export type AuthVerifyCodeRequest = TVerifyCodeSchema & { 
  email: string; 
};

export type AuthSetNewPasswordRequest = TSetNewPasswordSchema & { 
  email: string; 
  code: string; 
};


// ===============================================
// 2. RESPONSE PAYLOADS (Output dari API)
// ===============================================

// Tipe Data Pengguna (Berdasarkan skema 'users' di CDM)
export type AuthUser = {
  id: string; // userid (VARCHAR(32))
  fullName: string; // full name (VARCHAR(100))
  email: string; // email (VARCHAR(100))
  role: 'candidate' | 'hr' | 'admin'; // role (VARCHAR(20))
  createdAt: string; 
};

// Respons Sukses Setelah Login
export type AuthResponse = {
  accessToken: string; 
  user: AuthUser; 
  expiresIn: number; 
};

// Respons Umum untuk Mutasi Non-Login
export type GeneralMutationResponse = {
    message: string;
    success: boolean;
};
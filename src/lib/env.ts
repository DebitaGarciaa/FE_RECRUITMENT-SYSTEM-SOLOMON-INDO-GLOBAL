// src/lib/env.ts

import { z } from 'zod';
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'staging', 'production']), 
  PORT: z.string().transform(Number).default, // [cite: 497]

  // API Configuration (Wajib Public untuk digunakan di Client Components & API)
  // Mengikuti konvensi: Prefix client-side variables with NEXT_PUBLIC_ [cite: 461]
  NEXT_PUBLIC_API_URL: z.string().url({ // Memastikan formatnya adalah URL [cite: 493]
    message: 'NEXT_PUBLIC_API_URL must be a valid URL.',
  }), 

  // Variabel Lingkungan Server-side (Wajib tanpa NEXT_PUBLIC_ untuk keamanan) [cite: 468, 469]
  JWT_SECRET: z.string().min(32, { // Asumsi: minimal 32 karakter
    message: 'JWT_SECRET is required and must be at least 32 chars.',
  }), 
  
  // Contoh variabel opsional (jika ada)
  // DATABASE_URL: z.string().min(1).optional(), [cite: 494] 
});

// Parsing dan Validasi Environment
// Jika gagal validasi, aplikasi akan crash saat start, ini mencegah deployment dengan config error.
export const env = envSchema.parse(process.env);

// Inferensi Tipe untuk digunakan di seluruh aplikasi (misal: di auth.api.ts)
export type TEnv = z.infer<typeof envSchema>;
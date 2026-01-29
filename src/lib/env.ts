import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'staging', 'production']).default('development'), 

  PORT: z.string().default('3000').transform(Number), 

  NEXT_PUBLIC_API_URL: z.string().url({ 
    message: 'NEXT_PUBLIC_API_URL is missing or invalid URL.',
  }), 

  JWT_SECRET: z.string().optional(), 
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  PORT: process.env.PORT,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  JWT_SECRET: process.env.JWT_SECRET,
});

export type TEnv = z.infer<typeof envSchema>;
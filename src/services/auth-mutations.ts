// src/services/auth-mutations.ts

import axios from 'axios';
import { useRouter } from 'next/navigation';

// Definisikan tipe data untuk input (sama dengan FormValues di FE)
interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
}

// Hook sederhana untuk menangani pendaftaran
export const useRegister = () => {
  const router = useRouter();

  // Fungsi utama yang dipanggil saat submit
  const registerUser = async (payload: RegisterPayload) => {
    // Tentukan Endpoint (Ganti dengan URL yang sudah disepakati BE)
    const REGISTER_ENDPOINT = 'http://localhost:3001/api/v1/auth/register/candidate'; 

    try {
      const response = await axios.post(REGISTER_ENDPOINT, payload);

      // Logika sukses
      console.log('✅ REGISTRATION SUCCESS:', response.data);
      alert('Registration Success! Redirecting to OTP verification...');

      // Redirect ke halaman Verifikasi Email
      router.push(`/verify-email?email=${payload.email}`);

    } catch (error) {
      // Logika gagal
      const errorMessage = axios.isAxiosError(error) 
        ? error.response?.data?.message || 'Server Error'
        : 'Unknown Error';
        
      console.error('❌ REGISTRATION FAILED:', errorMessage);
      alert(`Registration Failed: ${errorMessage}`);
      throw new Error(errorMessage); // Lempar error kembali ke form jika perlu
    }
  };

  return { registerUser };
};
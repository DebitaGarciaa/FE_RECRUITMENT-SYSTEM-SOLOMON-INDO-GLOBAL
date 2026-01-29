"use client";

import { useRouter } from 'next/navigation';
import { authService } from '@/services/auth/auth-service'; 

const AUTH_TOKEN_KEY = "auth_token"; 

interface RegisterPayload {
  full_name: string;
  email: string;
  password: string;
}

interface OtpPayload {
  email: string;
  otp_code: string; 
}

interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean; 
}

interface ChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}


export const useRegister = () => {
  const router = useRouter();

  const registerUser = async (payload: RegisterPayload) => {
    try {
      const data = await authService.registerCandidate(payload);
      console.log('✅ REGISTRATION SUCCESS:', data);
      alert('Registration Success! Redirecting to OTP verification...');
      router.push(`/verify-email?email=${payload.email}`);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Server Error';
      console.error('❌ REGISTRATION FAILED:', errorMessage);
      alert(`Registration Failed: ${errorMessage}`);
      throw error;
    }
  };
  return { registerUser };
};

export const useVerifyOtp = () => {
  const router = useRouter();

  const verifyOtpCode = async (payload: OtpPayload) => {
    try {
      const data = await authService.verifyOtp(payload);
      console.log('✅ OTP VERIFICATION SUCCESS:', data);
      alert('OTP Verified! Redirecting to Login...');
      router.push('/login'); 
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Server Error';
      console.error('❌ OTP VERIFICATION FAILED:', errorMessage);
      alert(`OTP Verification Failed: ${errorMessage}`);
      throw error;
    }
  };
  return { verifyOtpCode };
};

export const useLogin = () => {
  const router = useRouter(); // ✅ KITA TETAP PAKAI ROUTER DISINI AGAR FILE LAIN TIDAK PERLU UBAH CODE

  const loginUser = async (payload: LoginPayload) => {
    try {
      const data = await authService.login({
        email: payload.email,
        password: payload.password
      });
      
      // Ambil token & user dengan berbagai kemungkinan struktur response
      const token = data.accessToken || data.token; 
      const user = data.user || data.data?.user; 

      if (token) {
        // 1. BERSIH-BERSIH STORAGE LAMA
        localStorage.removeItem(AUTH_TOKEN_KEY);
        sessionStorage.removeItem(AUTH_TOKEN_KEY);
        localStorage.removeItem("user_role");

        // 2. NORMALISASI ROLE (Ini kuncinya!)
        // Kita ubah jadi string dan huruf kecil semua biar gak salah baca
        const rawRole = user?.role || user?.roles || "candidate"; 
        const role = String(rawRole).toLowerCase().trim(); 

        // Simpan ke storage
        localStorage.setItem("user_role", role); 

        // Simpan token
        if (payload.rememberMe) {
          localStorage.setItem(AUTH_TOKEN_KEY, token); 
        } else {
          sessionStorage.setItem(AUTH_TOKEN_KEY, token); 
        }
        
        // Trigger event storage
        window.dispatchEvent(new Event("storage"));

        // 🔥 DEBUGGING (Cek Console Browser setelah login)
        console.log('✅ LOGIN BERHASIL');
        console.log('📦 Data User:', user);
        console.log('🔑 Role Terdeteksi (Normalisasi):', role); // <--- LIHAT INI NANTI
        
        alert('Login Successful!');

        // 3. LOGIKA REDIRECT YANG LEBIH KUAT
        // Cek apakah role mengandung kata admin atau hr
        if (role === 'admin' || role === 'hr' || role === 'superadmin' || role.includes('admin')) {
             console.log("✈️ Redirecting to HR Dashboard...");
             router.push('/hr/dashboard'); 
        } else {
             console.log("✈️ Redirecting to Candidate Dashboard...");
             router.push('/candidate/dashboard'); 
        }

      } else {
        throw new Error("Token not found in response");
      }
      
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Invalid Credentials';
      console.error('❌ LOGIN FAILED:', errorMessage);
      alert(`Login Failed: ${errorMessage}`);
      throw error;
    }
  };

  return { loginUser };
};

export const useChangePassword = () => {
  const router = useRouter();

  const changeUserPassword = async (payload: ChangePasswordPayload) => {
    try {
      const data = await authService.changePassword(payload);
      
      console.log('✅ CHANGE PASSWORD SUCCESS:', data);
      alert('Password updated! Please login again.');

      localStorage.removeItem(AUTH_TOKEN_KEY);
      sessionStorage.removeItem(AUTH_TOKEN_KEY);
      window.dispatchEvent(new Event("storage"));
      
      router.push('/login');
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to update password';
      console.error('❌ CHANGE PASSWORD FAILED:', errorMessage);
      alert(`Error: ${errorMessage}`);
      throw error;
    }
  };
  return { changeUserPassword };
};

export const useResendOtp = () => {
    const resendOtpCode = async (email: string) => {
      try {
        await authService.resendOtp(email);
        alert("OTP Code has been resent to your email!");
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || 'Failed to resend OTP';
        alert(`Error: ${errorMessage}`);
      }
    }
    return { resendOtpCode };
};
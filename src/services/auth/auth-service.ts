import apiClient from '@/lib/axios';

export const authService = {
  // Login
  login: async (payload: any) => {
    const response = await apiClient.post('/auth/login', payload);
    return response.data; 
  },

  registerCandidate: async (payload: any) => {
    const response = await apiClient.post('/auth/register/candidate', payload);
    return response.data;
  },

  registerAdmin: async (payload: any) => {
    const response = await apiClient.post('/auth/register/admin', payload);
    return response.data;
  },
  
  // OTP Verification
  verifyOtp: async (payload: { email: string, otp_code: string }) => {
    const response = await apiClient.post('/auth/verify-otp', payload);
    return response.data;
  },

  // Change Password
  changePassword: async (payload: any) => {
    const response = await apiClient.patch('/auth/change-password', payload);
    return response.data;
  },

  // Resend OTP
  resendOtp: async (email: string) => {
    // Sesuai Screenshot BE: POST /auth/resend-otp
    const response = await apiClient.post('/auth/resend-otp', { email });
    return response.data;
  },
  // Get Current User
  getMe: async () => {
    return await apiClient.get("/auth/me"); //
  },
};
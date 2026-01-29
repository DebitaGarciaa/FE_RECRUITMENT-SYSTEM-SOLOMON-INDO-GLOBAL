//src/services/hr/profile-service.ts :
import apiClient from "@/lib/axios";

export const hrProfileService = {
  // 1. AMBIL PROFILE HR
  getProfile: async () => {
    try {
      console.log("🕵️‍♂️ MENCOBA REQUEST KE: /auth/me"); // Ganti log biar sesuai
      
      // 👇 PERUBAHAN DISINI (Dari '/users/me' JADI '/auth/me')
      const response = await apiClient.get('/auth/me'); 
      
      console.log("✅ BERHASIL DAPAT DATA:", response.data);
      return response.data.data || response.data; 

    } catch (error: any) {
      console.error("❌ GAGAL AMBIL PROFILE (404 = Salah Alamat):", error);
      return null; 
    }
  },

  updateProfile: async (payload: any) => {
    const backendPayload = {
        name: payload.name,     
        email: payload.email,   
    };
    const response = await apiClient.patch('/users/update-profile', backendPayload);
    return response.data;
  },

  changePassword: async (payload: any) => {
    const response = await apiClient.patch('/auth/change-password', {
        old_password: payload.oldPassword,
        new_password: payload.newPassword
    });
    return response.data;
  }
};
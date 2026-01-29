//src/services/candidate/profile-service.ts
import apiClient from "@/lib/axios";

export const profileService = {
  getProfile: async () => {
    try {
      const response = await apiClient.get('/candidate-profile/me'); 
      return response.data.data || response.data; 
    } catch (error: any) {
      console.warn("Gagal ambil profile:", error);
      return null; 
    }
  },

  saveProfile: async (payload: any) => {
    const backendPayload = {
        full_name: payload.full_name,
        phone_number: payload.phone_number,
        city: payload.city,
        gender: payload.gender,
        birth_date: payload.birthDate,
        birth_place: payload.birthPlace,
        education_level: payload.education_level,
        institution: payload.institution,
        major: payload.major,
    };
    const response = await apiClient.post('/candidate-profile/save', backendPayload);
    return response.data;
  }
};

// --- TAMBAHKAN DI SINI ---
// Kita gunakan fetch langsung karena ini Public API (tidak perlu token/auth)
export const regionService = {
  getAllProvinces: async () => {
    try {
      const res = await fetch("https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json");
      return await res.json();
    } catch (error) {
      console.error("Gagal ambil provinsi:", error);
      return [];
    }
  },
  
  getRegenciesByProvince: async (provinceId: string) => {
    try {
      const res = await fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${provinceId}.json`);
      return await res.json();
    } catch (error) {
      console.error("Gagal ambil kota:", error);
      return [];
    }
  }
};
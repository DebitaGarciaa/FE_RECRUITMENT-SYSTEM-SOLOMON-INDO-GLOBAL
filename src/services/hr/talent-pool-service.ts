import apiClient from '@/lib/axios';

export interface TalentPoolCandidate {
  id: string | number; 
  name: string;
  lastPosition: string; 
  lastStatus: string; 
  division?: string; 
  email?: string;
  phone?: string;
  phone_number?: string;
  dob?: string; 
  birth_date?: string;
  pob?: string; 
  gender?: string;
  location?: string; 
  city?: string;
  address?: string;
  education?: any; // Tetap any agar tidak crash
  education_level?: any;
  institution?: string;
  major?: string;
  cvUrl?: string;
  cv_file_path?: string;
  coverLetterUrl?: string;
  appliedDate: string;
  notes?: string; 
  hr_notes?: string;      // Menghilangkan error di image_6a5ac3
  ist_file_path?: string;  // Menghilangkan error di image_6a5ac3
  documents?: any[];       // Menghilangkan error di image_6a5ac3
  
  // 🔥 TAMBAHKAN 3 FIELD INI AGAR DISC MUNCUL:
  discResult?: any;
  pSelections?: any;
  disc_answers?: any;

  testResults?: {
    discResults?: any;
    istFilePath?: string;
    quickNotes?: string;
  };
}

export interface DiscAnswerItem {
  no: number;
  most: string;
  least: string;
}

export const talentPoolService = {
  
  // 1. GET LIST - Mengambil data Talent Pool
  getTalentPool: async (params?: { 
    search?: string; 
    position?: string; 
    page?: number; 
    limit?: number 
  }) => {
    try {
      const response = await apiClient.get('/job-application/talent-pool', { params });
      const rawData = response.data.data || response.data || [];
      return rawData as TalentPoolCandidate[];
    } catch (error) {
      console.error("❌ Gagal ambil data Talent Pool:", error);
      return []; 
    }
  },

  // 2. GET DETAIL - Menggunakan endpoint BE: /job-application/:id
  getCandidateDetail: async (id: string | number) => {
    try {
      if (!id || String(id) === 'undefined') {
          console.warn("⚠️ Request dibatalkan: ID tidak valid");
          return null;
      }
      
      const response = await apiClient.get(`/job-application/${id}`);      
      const result = response.data?.data || response.data;
      
      console.log("✅ Data Detail dari BE:", result); 
      return result as TalentPoolCandidate;
    } catch (error) {
      console.error("❌ Gagal ambil detail kandidat:", error);
      return null;
    }
  },

  // 3. SAVE NOTES - Menggunakan patch sesuai alur aplikasi
  saveNotes: async (id: string | number, notes: string) => {
    try {
      const response = await apiClient.patch(`/job-application/save-notes/${id}`, { notes });
      return response.data;
    } catch (error) {
      console.error("❌ Gagal simpan notes:", error);
      throw error;
    }
  },

  // 4. DELETE - Menghapus data kandidat
  deleteCandidate: async (id: string | number) => {
    try {
      const response = await apiClient.delete(`/job-application/${id}`); 
      return response.data;
    } catch (error) {
      console.error("❌ Gagal hapus kandidat:", error);
      throw error;
    }
  }
};
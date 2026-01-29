import apiClient from '@/lib/axios';

export interface DashboardStats {
  total_applicants: number;
  total_active_jobs: number;
  total_vacancies: number; 
}

export interface SopResponse {
  url: string;
  message: string;
}

export const hrDashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    try {
      // 1. Tetap ambil data pelamar untuk dihitung manual (agar grafik/total 32 tetap sama)
      const applicantResponse = await apiClient.get('/job-application/applicants', {
        params: { group: 'all' }
      });
      const applicants = applicantResponse.data.data || applicantResponse.data || [];
      const totalApplicants = applicants.length;

      // 2. GANTI DI SINI: Panggil endpoint dashboard/status khusus untuk mengambil angka 10
      let totalJobsFromBE = 0;
      try {
        const responseStats = await apiClient.get('/dashboard/status');
        const statsData = responseStats.data.data || responseStats.data;
        totalJobsFromBE = statsData.total_vacancies || 0; 
      } catch (err) {
        console.warn("⚠️ Gagal ambil data status");
      }

      return {
        total_applicants: totalApplicants,
        total_active_jobs: totalJobsFromBE, // Ini akan jadi 10
        total_vacancies: totalJobsFromBE   // Ini juga jadi 10
      };
    } catch (error) {
      return { total_applicants: 0, total_active_jobs: 0, total_vacancies: 0 };
    }
  },

  uploadSop: async (file: File): Promise<SopResponse> => {
    try {
      const formData = new FormData();
      formData.append('file', file); 
      const response = await apiClient.post('/upload/sop', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error) {
      console.error("❌ Gagal upload SOP:", error);
      throw error; 
    }
  }
};
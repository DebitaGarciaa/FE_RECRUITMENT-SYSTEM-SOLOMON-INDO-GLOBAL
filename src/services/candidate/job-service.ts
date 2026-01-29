//src/services/candidate/job-service.ts
import apiClient from "@/lib/axios";

// =================================================================
// TIPE DATA (Sesuai Schema Prisma: model job_vacancy)
// =================================================================
export interface JobVacancy {
  job_vacancy_id: string;
  users_id?: string | null;
  position: string;
  description: string;
  requirements: string;
  
  // Sesuai Prisma: employment_type (snake_case)
  employment_type: string; 
  
  publish_date?: string | null;
  status: string;
  
  quota: number;       
  quota_count?: number; 

  categories: string; 
  
  created_at: string;
  update_at: string;
  delete_at?: string | null;
}

export const jobService = {
  // 1. GET ALL (Public)
  getAllJobs: async () => {
    try {
      const response = await apiClient.get("/job-vacancy/public");
      return response.data.data || response.data;
    } catch (error) {
      console.error("Gagal get all jobs:", error);
      return [];
    }
  },

  getLatestJobs: async () => {
    try {
      const response = await apiClient.get("/job-vacancy/public", {
        params: { limit: 4 }
      });
      return response.data.data || response.data;
    } catch (error) {
      console.error("Gagal get latest jobs:", error);
      return [];
    }
  },

  getJobById: async (id: string) => {
    try {
      const response = await apiClient.get(`/job-vacancy/${id}`);
      
      console.log("Response dari BE:", response.data);
      
      return response.data; 
    } catch (error) {
      console.error("Gagal get job detail. Cek koneksi ke IP BE:", error);
      throw error; 
    }
  }
};
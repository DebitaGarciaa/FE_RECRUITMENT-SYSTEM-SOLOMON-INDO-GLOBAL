//src/services/hr/job-service.ts :
import apiClient from '@/lib/axios';

// --- 1. TIPE DATA (INTERFACE) ---

export interface JobPayload {
  position: string;
  category: string;
  employmentType: string;
  quota: number;
  description: string;
  requirements: string;
  status?: 'Open' | 'Closed' | 'Draft' | 'PUBLISHED' | 'DRAFT' | 'CLOSED'; 
}

export interface JobVacancyResponse {
  job_vacancy_id: string; 
  position: string;
  status: string;
  categories?: string; 
  category?: string; 
  quota: number;
  quota_count: number;
  description?: string; 
  requirements?: string;
  employmentType?: string; 
  employment_type?: string; 
  created_at: string;
  _count?: {
    job_applications: number; 
  };
}

// Interface untuk Response Applicants
export interface JobApplicantResponse {
  application_id: string;
  candidate_name: string;
  status: string;
  applied_date: string;
  // ... field lain dari BE
}

export const hrJobService = {
  
  // 1. GET LIST
  getAllJobs: async (params?: { status?: string; division?: string }) => {
    try {
      const response = await apiClient.get('/job-vacancy/admin', { params });
      return (response.data.data || response.data || []) as JobVacancyResponse[]; 
    } catch (error) {
      console.error("❌ Gagal ambil list jobs:", error);
      return []; 
    }
  },

  // 2. GET DETAIL
  getJobById: async (id: number | string) => {
    try {
      const response = await apiClient.get(`/job-vacancy/${id}`);
      const result = response.data.data || response.data;
      return result as JobVacancyResponse;
    } catch (error) {
      console.error(`❌ Gagal ambil detail job ${id}:`, error);
      return null;
    }
  },

  // 3. CREATE (Mapping CamelCase -> SnakeCase)
  createJob: async (payload: JobPayload) => {
    try {
      const backendPayload = {
        position: payload.position,
        categories: payload.category,        
        employment_type: payload.employmentType, 
        quota: Number(payload.quota),        
        description: payload.description,
        requirements: payload.requirements,
        status: payload.status || 'PUBLISHED'
      };

      const response = await apiClient.post('/job-vacancy', backendPayload); 
      return response.data;
    } catch (error) {
      console.error("❌ Gagal create job:", error);
      throw error;
    }
  },

  // 4. UPDATE JOB (Mapping CamelCase -> SnakeCase)
  updateJob: async (id: number | string, payload: Partial<JobPayload>) => {
    try {
      const backendPayload: any = {};

      if (payload.position) backendPayload.position = payload.position;
      if (payload.category) backendPayload.categories = payload.category; 
      if (payload.employmentType) backendPayload.employment_type = payload.employmentType; 
      if (payload.quota) backendPayload.quota = Number(payload.quota);
      if (payload.description) backendPayload.description = payload.description;
      if (payload.requirements) backendPayload.requirements = payload.requirements;
      if (payload.status) backendPayload.status = payload.status;

      console.log("📤 Sending PATCH Payload:", backendPayload); 

      const response = await apiClient.patch(`/job-vacancy/${id}`, backendPayload);
      return response.data;
    } catch (error) {
      console.error(`❌ Gagal update job ${id}:`, error);
      throw error;
    }
  },

  // 5. UPDATE STATUS
  updateStatus: async (id: number | string, status: string) => {
    try {
      const formattedStatus = status.toUpperCase(); 
      const response = await apiClient.patch(`/job-vacancy/${id}/status`, { status: formattedStatus });
      return response.data;
    } catch (error) {
      console.error("❌ Gagal update status:", error);
      throw error;
    }
  },

  // 🔥 6. DELETE JOB (SOFT DELETE BY BE)
  deleteJob: async (id: number | string) => {
    try {
      // Endpoint: DELETE /api/v1/job-vacancy/:id
      const response = await apiClient.delete(`/job-vacancy/${id}`);
      return response.data;
    } catch (error) {
      console.error("❌ Gagal delete job:", error);
      throw error;
    }
  },

  // 7. DUPLICATE JOB
  duplicateJob: async (id: number | string) => {
    try {
      const response = await apiClient.post(`/job-vacancy/${id}/duplicate`, {});
      return response.data;
    } catch (error) {
      console.error("❌ Gagal duplicate job:", error);
      throw error;
    }
  },

  // 8. GET APPLICANTS BY JOB ID
  getJobApplicants: async (jobId: string) => {
    try {
      const response = await apiClient.get('/job-application/applicants', {
        params: { jobId } 
      });
      return (response.data.data || response.data || []) as any[]; 
    } catch (error) {
      console.error(`❌ Gagal ambil applicants untuk job ${jobId}:`, error);
      return [];
    }
  }
};
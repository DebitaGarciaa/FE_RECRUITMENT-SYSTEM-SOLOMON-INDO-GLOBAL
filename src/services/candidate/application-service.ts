//src/services/candidate/application-service.ts :
import apiClient from '@/lib/axios';

export interface ApplicationItem {
  id: string;
  job_title: string;
  company_name: string;
  status: string;
  applied_at: string;
}

export interface PipelineDetail {
  id: string;
  job_title: string;
  company: string;
  current_step: string;
  applicant_name: string;
  applied_at: string;
  history: any[];
}

export interface AdminApplicant {
  applicationId: string;
  candidateName: string;
  positionApplied: string;
  appliedDate: string;
  status: string;
}

export type ApplicantGroup = 'all' | 'new' | 'on-progress' | 'hired';

// --- HELPER: Translasi Status ---
const mapStatusToUI = (statusInput: any) => {
  let val = "";
  if (statusInput && typeof statusInput === 'object' && statusInput.name) {
    val = statusInput.name;
  } else {
    val = String(statusInput || "").toUpperCase();
  }

  if (val.includes("0005")) return "CV Review";
  if (val.includes("0002")) return "Technical Test";
  if (val.includes("0003")) return "HR Interview";
  if (val.includes("0004")) return "User Interview";
  if (val.includes("0006")) return "Offering";
  
  // Mapping Status String
  if (val.includes("SCREENING") || val.includes("REVIEW")) return "CV Review";
  if (val.includes("TECHNICAL") || val.includes("TEST")) return "Technical Test";
  if (val.includes("HR INTERVIEW")) return "HR Interview";
  if (val.includes("USER") || val.includes("IST")) return "User Interview";
  if (val.includes("OFFERING") || val.includes("ACCEPTED")) return "Offering";
  if (val.includes("HIRED")) return "Hired";
  if (val.includes("REJECTED")) return "Rejected";

  return "Applied";
};

export const hrApplicantService = {


  getApplicants: async (group: ApplicantGroup) => {
    try {
      const response = await apiClient.get(`/job-application?group=${group}`);
      return response.data;
    } catch (error) {
      console.error("❌ Gagal fetch applicants:", error);
      throw error;
    }
  },

  updateStatus: async (id: number | string, status: string, notes?: string) => {
    try {
      console.log(`🚀 Sending Update... ID: ${id}, Status: ${status}`);
      const response = await apiClient.patch(`/job-application/status/${id}`, {
        status: status,
        notes: notes
      });

      return response.data;
    } catch (error) {
      console.error("❌ Gagal update status (Cek URL API di Network Tab):", error);
      throw error;
    }
  }
};

export const applicationService = {
getMyApplications: async (candidateId: string): Promise<ApplicationItem[]> => {
    try {
      if (!candidateId) throw new Error("Candidate ID is missing");
      const response = await apiClient.get(`/job-application/my-applications/${candidateId}`);
      
      let listData = response.data.data || response.data;
      if (!Array.isArray(listData)) listData = [];

      return listData.map((item: any) => ({
        // 1. ID
        // Dari screenshot: "applicationId"
        id: item.applicationId || item.id, 
        
        // 2. JOB TITLE / POSISI
        // 🔥 DARI SCREENSHOT: namanya "positionApplied"
        job_title: item.positionApplied || "Unknown Position",
                   
        // 3. COMPANY
        company_name: "Solomon Indo Global", // Masih hardcode aman
        
        // 4. STATUS
        // Dari screenshot: "currentStatus"
        status: mapStatusToUI(item.currentStatus || item.status),
        
        // 5. TANGGAL
        // Dari screenshot: "appliedDate"
        applied_at: item.appliedDate || item.created_at || new Date().toISOString(),
      }));
    } catch (error) {
      console.error("❌ Error fetch my applications:", error);
      return []; 
    }
  },

  getApplicationPipeline: async (applicationId: string): Promise<PipelineDetail | null> => {
    try {
      const response = await apiClient.get(`/job-application/details/${applicationId}`);
      const detailData = response.data.data || response.data;

      return {
        id: detailData.id || applicationId,
        job_title: detailData.job_vacancy?.job_title || "Unknown Job",
        company: "Solomon Indo Global",
        current_step: mapStatusToUI(detailData.status || detailData.status_id),
        history: detailData.history || [], 
        applicant_name: detailData.candidate?.name || "Candidate",
        applied_at: detailData.created_at || new Date().toISOString(),
      };
    } catch (error) {
      console.error("❌ Error fetch pipeline:", error);
      throw error;
    }
  },

  // Apply Job
  applyJob: async (payload: any) => {
    const cleanNumber = (val: any) => Number(String(val || "0").replace(/\D/g, ''));
    const backendPayload = {
        job_vacancy_id: payload.jobId,
        candidate_id_: payload.candidateId,
        last_salary_: cleanNumber(payload.lastSalary),
        expected_salary: cleanNumber(payload.expectedSalary),
        worked_in_fmcg: payload.workedInFMCG,
        cv_file_path: payload.cvFilePath, 
        cover_letter_path: payload.coverLetterPath || null,
        portfolio_path: payload.portfolioPath || null
    };

    try {
        const response = await apiClient.post('/job-application', backendPayload);
        return response.data;
    } catch (error: any) {
        throw error; 
    }
  }
};
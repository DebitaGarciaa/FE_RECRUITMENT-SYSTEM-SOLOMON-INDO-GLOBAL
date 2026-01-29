//src/services/hr/applicant-service.ts :
import apiClient from '@/lib/axios';

// --- 1. DEFINISI TIPE DATA & ENUM ---

export enum RecruitmentStage {
    CV_REVIEW = 'CV REVIEW',
    TECHNICAL_TEST = 'TECHNICAL TEST',
    HR_INTERVIEW = 'HR INTERVIEW',
    IST_TEST = 'IST TEST',
    USER_INTERVIEW = 'USER INTERVIEW',
    OFFERING = 'OFFERING',
    ACCEPTED = 'ACCEPTED', 
    REJECTED = 'REJECTED',
}

export enum StageAction {
    APPROVE = 'APPROVE', 
    REJECT = 'REJECT',   
    SKIP = 'SKIP',      
}

export type ApplicantGroup = 'all' | 'new' | 'on-progress' | 'hired' | 'rejected';

// Interface untuk List View
export interface AdminApplicant {
  applicationId: string;
  candidateName: string;
  candidateEmail?: string;
  positionApplied: string;
  appliedDate: string;   
  status: string;        
  jobQuota?: number;
  jobQuotaCount?: number;
  id?: string | number; 
  name?: string; 
  position?: string;
}

// Interface untuk Detail View
export interface ApplicantDetail {
  applicationId: string;
  candidateName: string;
  positionApplied: string;
  email: string;
  phone: string;
  dob?: string;          
  pob?: string;          
  gender?: string;
  address?: string;
  domicile?: string;
  lastEducation?: string;
  major?: string;
  institution?: string;
  cv_file_path?: string;       
  cvUrl?: string;        
  coverLetterPath?: string;
  coverLetterUrl?: string;
  status: string;
  istStatus?: string;    
  discStatus?: string;   
  personalInfo?: any; 
  pSelections?: any;
  discResult?: any;
  istFilename?: string;
  istFileUrl?: string;
}

// Interface untuk Riwayat Progress (Timeline)
export interface ApplicantProgress {
    stage: string;
    action: string;
    notes?: string;
    createdAt: string;
    updatedAt?: string;
    [key: string]: any; // Allow extra fields
}

// --- 2. SERVICE OBJECT ---

export const hrApplicantService = {

  // 1. GET LIST
  getApplicants: async (group: ApplicantGroup = 'all') => {
    try {
      const response = await apiClient.get('/job-application/applicants', {
        params: { group }
      });
      return response.data.data || response.data || []; 
    } catch (error) {
      console.error(`❌ Gagal ambil applicant group ${group}:`, error);
      return []; 
    }
  },

  // 2. GET DETAIL
  getApplicantDetail: async (applicationId: string) => {
    try {
      const response = await apiClient.get(`/job-application/details/${applicationId}`);     
      console.log("🔥 DATA ASLI DARI BE:", response.data); 
      const realData = response.data.data || response.data;
      return realData;
    } catch (error) {
      console.error("❌ Gagal ambil detail:", error);
      throw error;
    }
  },

  // 3. UPDATE STATUS (ACTION)
  updateStatus: async (
    applicationId: string, 
    action: 'APPROVE' | 'REJECT' | 'SKIP', 
    notes?: string,
    targetStage?: string 
  ) => {
    console.log(`🚀 Mengirim Aksi: ${action} ke: /job-application/progress/${applicationId}`);
    
    try {
      const response = await apiClient.patch(`/job-application/progress/${applicationId}`, {
        action: action.toUpperCase(), 
        notes: notes || `Action ${action} performed by HR Admin`,
        target_stage: targetStage 
      });
      
      return response.data;
    } catch (error) {
      console.error("❌ Gagal update status:", error);
      throw error;
    }
  },

  // 4. UPLOAD IST
  saveIstResult: async (applicationId: string, file: File, notes?: string) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      if (notes) formData.append('notes', notes);

      const response = await apiClient.patch(`/job-application/upload-ist/${applicationId}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    } catch (error) {
      console.error("❌ Gagal upload IST:", error);
      throw error;
    }
  },

  // 5. INPUT DISC
  saveDiscResult: async (applicationId: string, payload: any) => {
    try {
      const response = await apiClient.patch(`/job-application/disc-test/${applicationId}`, payload);
      return response.data;
    } catch (error) {
      console.error("❌ Gagal simpan DISC:", error);
      throw error;
    }
  },

getApplicationProgress: async (applicationId: string) => {
    try {
        // ✅ INI BENAR: Memanggil endpoint yang sudah kita tes di Thunder Client tadi
        const response = await apiClient.get(`/jb-application/progress/${applicationId}`);
        console.log("🔥 DATA PROGRESS DARI BE:", response.data); 
        return response.data.data || response.data;
    } catch (error) {
        console.error("❌ Gagal ambil progress:", error);
        throw error;
    }
}
};
//src/services/candidate/experience-service.ts

import apiClient from "@/lib/axios";

export const experienceService = {
  // Simpan Pengalaman Kerja
  saveExperience: async (payload: any) => {
    const backendPayload = {
        // --- MAPPING SESUAI PDM 'candidates_experiences' ---
        candidate_id_: payload.candidateId,       // Perhatikan: pakai underscore di belakang (candidate_id_)
        
        experience_job_title: payload.jobTitle,      
        experience_company_name: payload.companyName,   
        
        // KOREKSI 1: Di Prisma namanya 'recent_start_year'
        recent_start_year: payload.startYear.toString(),       
        
        experience_end_year: payload.endYear.toString(),          
        experience_level: payload.level,                
        
        // KOREKSI 2: HAPUS 'description' karena tidak ada di Schema Prisma kamu!
    };

    // Endpoint: POST /candidate-experience
    const response = await apiClient.post("/candidate-experience", backendPayload);
    return response.data;
  }
};
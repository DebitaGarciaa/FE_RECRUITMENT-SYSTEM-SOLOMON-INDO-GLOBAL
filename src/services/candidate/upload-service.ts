//src/services/candidate/upload-service.ts
import apiClient from "@/lib/axios";

export const uploadService = {
  // Upload CV ke endpoint /upload/cv
  uploadCv: async (file: File) => {
    const formData = new FormData();
    // PENTING: Backend kamu minta key-nya 'file', bukan 'cv_file'
    formData.append("file", file); 

    const response = await apiClient.post("/upload/cv", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    
    // Backend return { file_path: "..." }
    return response.data.file_path; 
  },

  // Upload Portfolio ke endpoint /upload/portfolios
  uploadPortfolio: async (file: File) => {
    const formData = new FormData();
    // PENTING: Backend kamu minta key-nya 'file'
    formData.append("file", file); 

    const response = await apiClient.post("/upload/portfolios", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data.file_path;
  },
  
  // Karena backend belum ada endpoint cover letter, kita tebeng ke endpoint CV atau Portfolio
  // Asumsi kita pakai endpoint CV karena sama-sama dokumen PDF
  uploadCoverLetter: async (file: File) => {
     const formData = new FormData();
     formData.append("file", file);
     // Kita pakai endpoint CV sementara
     const response = await apiClient.post("/upload/cv", formData, {
       headers: { "Content-Type": "multipart/form-data" },
     });
     return response.data.file_path;
  }
};
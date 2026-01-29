//src/services/candidate/file-service.ts
import apiClient from "@/lib/axios";

export const fileService = {
  // 1. Upload CV
  // Endpoint: POST /upload/cv
  uploadCv: async (file: File) => {
    const formData = new FormData();
    // 'file' adalah key standar NestJS FileInterceptor. 
    // Kalau BE pakai nama lain (misal 'cv'), ganti string 'file' ini.
    formData.append('file', file); 

    try {
      const response = await apiClient.post('/upload/cv', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      // Mengembalikan response data (biasanya berisi { path: "..." } atau { url: "..." })
      return response.data; 
    } catch (error) {
      console.error("Gagal upload CV:", error);
      throw error;
    }
  },

  // 2. Upload Portfolio
  // Endpoint: POST /upload/portfolios
  uploadPortfolio: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await apiClient.post('/upload/portfolios', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error("Gagal upload Portfolio:", error);
      throw error;
    }
  }
};
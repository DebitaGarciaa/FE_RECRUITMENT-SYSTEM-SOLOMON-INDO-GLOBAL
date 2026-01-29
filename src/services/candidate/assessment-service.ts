//src/services/candidate/assessment-service.ts
import apiClient from '@/lib/axios';

export interface TestSubmissionPayload {
  job_application_id: string; // ID lamaran yang sedang berjalan
  submission_url?: string;    // Link tugas (Google Drive/Github)
  answers?: string;           // Jawaban text (jika ada)
}

export const assessmentService = {
  // 1. Submit Jawaban Tes Teknis / Psikotes
  // Endpoint: POST /application-test/submit
  submitTest: async (payload: TestSubmissionPayload) => {
    try {
      const response = await apiClient.post('/application-test/submit', payload);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // 2. Submit Jawaban Interview (Mungkin Interview Tertulis/Video Link)
  // Endpoint: POST /interview/submit
  submitInterview: async (payload: TestSubmissionPayload) => {
    try {
      const response = await apiClient.post('/interview/submit', payload);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};
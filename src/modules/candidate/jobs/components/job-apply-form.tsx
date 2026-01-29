"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation"; 

// --- SCHEMA ---
import { applySchema, TApplySchema } from "./schema"; 

// --- DIALOGS ---
import { ConfirmationDialog } from "./dialogs/confirmation-dialog";
import { SuccessDialog } from "./dialogs/success-dialog";
import { ExitDialog } from "./dialogs/exit-dialog"; 
import { JobApplyUI } from "./job-apply-ui";

// --- SERVICES ---
import { uploadService } from "@/services/candidate/upload-service"; 
import { applicationService } from "@/services/candidate/application-service";
import { experienceService } from "@/services/candidate/experience-service";
import { profileService } from "@/services/candidate/profile-service";

export function JobApplyForm({ jobId }: { jobId: string }) {
  const router = useRouter();
  
  // --- STATE ---
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isExitDialogOpen, setIsExitDialogOpen] = useState(false);
  
  // State data form sementara
  const [formData, setFormData] = useState<TApplySchema | null>(null);

  // --- MOCK TITLE ---
  const getJobTitle = (id: string) => {
    const titles: Record<string, string> = {
      "1": "Senior Frontend Engineer",
      "2": "Backend Developer",
      "3": "Product Designer",
    };
    return titles[id] || "Position Application"; 
  };
  const jobTitle = getJobTitle(jobId);

  // --- FORM SETUP ---
  const formMethods = useForm<TApplySchema>({
    resolver: zodResolver(applySchema),
    defaultValues: { 
      experienceLevel: "no_exp", 
      workedInFMCG: "no", 
      experiences: [] 
    }
  });

  const { formState: { isDirty } } = formMethods; 

  // 1. TAHAP REVIEW
  const handleInitialSubmit = (data: TApplySchema) => {
    console.log("📝 Form Data Valid:", data);
    setFormData(data);
    setIsConfirmOpen(true); 
  };

  // 2. TAHAP EKSEKUSI (FINAL)
  const handleFinalSubmit = async () => {
    if (!formData) {
        console.error("🔴 Error: FormData kosong.");
        return;
    }

    try {
      // [1/5] AMBIL ID KANDIDAT
      console.log("🔵 [1/5] Mengambil Profile...");
      const profile = await profileService.getProfile();
      const candidateId = profile?.candidate_id_; 

      if (!candidateId) {
        alert("Gagal mengambil data kandidat. Pastikan profile sudah lengkap.");
        router.push("/candidate/dashboard");
        return;
      }

      // [2/5] UPLOAD FILES (PARALLEL / SERENTAK BIAR CEPAT)
      console.log("📤 [2/5] Uploading Files (Parallel Mode)...");
      
      const cvPromise = formData.cvFile?.[0] 
        ? uploadService.uploadCv(formData.cvFile[0]) 
        : Promise.resolve(""); 

      const clPromise = formData.coverLetterFile?.[0] 
        ? uploadService.uploadCoverLetter(formData.coverLetterFile[0]) 
        : Promise.resolve(null);

      const pfPromise = formData.portfolioFile?.[0] 
        ? uploadService.uploadPortfolio(formData.portfolioFile[0]) 
        : Promise.resolve(null);

      // Tunggu semua selesai barengan
      const [cvPath, coverLetterPath, portfolioPath] = await Promise.all([cvPromise, clPromise, pfPromise]);

      console.log("✅ Upload Selesai:", { cvPath, coverLetterPath, portfolioPath });

      // [3/5] KIRIM DATA LAMARAN UTAMA
      console.log("🚀 [3/5] Mengirim Data Lamaran ke Backend...");
      await applicationService.applyJob({
        jobId: jobId,
        candidateId: candidateId,
        lastSalary: "0", 
        expectedSalary: formData.expectedSalary,
        workedInFMCG: formData.workedInFMCG === 'yes', 
        cvFilePath: cvPath,
        coverLetterPath: coverLetterPath,
        portfolioPath: portfolioPath,
      });

      // [4/5] KIRIM PENGALAMAN (Jika Ada)
      if (formData.experienceLevel !== "no_exp" && formData.experiences && formData.experiences.length > 0) {
        console.log("🚀 [4/5] Menyimpan pengalaman kerja...");
        
        await Promise.all(formData.experiences.map((exp: any) => {
          return experienceService.saveExperience({
            candidateId: candidateId,
            jobTitle: exp.position,
            companyName: exp.company,
            startYear: "2022", // Mock
            endYear: "2024",   
            level: formData.experienceLevel
          });
        }));
      }

      // [5/5] FINISH & REDIRECT
      console.log("✅ [5/5] All process done!");
      
      setIsConfirmOpen(false); // Tutup dialog konfirmasi
      setIsSuccessOpen(true);  // Buka dialog sukses
      
      // 🔥 Auto Redirect 2 Detik 🔥
      setTimeout(() => {
        router.push("/candidate/applications");
      }, 2000);

    } catch (error) {
      console.error("❌ Submission Failed:", error);
      alert("Gagal mengirim lamaran. Cek koneksi atau Backend.");
      setIsConfirmOpen(false);
    }
  };

  // --- Navigation Handlers ---
  const handleBack = () => {
    if (isDirty) setIsExitDialogOpen(true);
    else router.back();
  };

  const confirmExit = () => {
    setIsExitDialogOpen(false);
    router.back();
  };

  return (
    <>
      <JobApplyUI 
        formMethods={formMethods} 
        jobTitle={jobTitle} 
        onBack={handleBack} 
        onSubmit={handleInitialSubmit} 
      />

      <ConfirmationDialog 
        isOpen={isConfirmOpen} 
        onOpenChange={setIsConfirmOpen} 
        data={formData} 
        onConfirm={handleFinalSubmit} 
      />

      <SuccessDialog 
        isOpen={isSuccessOpen} 
        onOpenChange={setIsSuccessOpen} 
      />

      <ExitDialog 
        isOpen={isExitDialogOpen} 
        onOpenChange={setIsExitDialogOpen} 
        onConfirm={confirmExit}
      />
    </>
  );
}
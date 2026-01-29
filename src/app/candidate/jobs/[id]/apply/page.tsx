import React from "react";
import { JobApplyForm } from "@/modules/candidate/jobs/components/job-apply-form"; 

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ApplyPage({ params }: PageProps) {
  // 1. Await params dulu sebelum dipakai
  const resolvedParams = await params;

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4">
      {/* 2. Pakai variable yang sudah di-resolve */}
      <JobApplyForm jobId={resolvedParams.id} />
    </div>
  );
}
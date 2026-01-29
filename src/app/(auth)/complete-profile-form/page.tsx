"use client";

import React from "react";
import { CompleteProfileForm } from "@/modules/candidate/profile/components/complete-profile-form";

export default function CompleteProfilePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4">
      <CompleteProfileForm />
    </div>
  );
}
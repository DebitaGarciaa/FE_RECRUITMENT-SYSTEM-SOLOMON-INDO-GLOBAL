"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ShieldCheck, CheckCircle2, Circle, AlertCircle, Loader2 } from "lucide-react";
import { PasswordInput } from "@/components/custom/password-input";
import { useChangePassword } from '@/hooks/useAuthActions';

import { ChangePasswordSchema, TChangePasswordSchema } from "@/schemas/auth.schema";

export default function SecuritySettingsModule() {
  const { changeUserPassword } = useChangePassword();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<TChangePasswordSchema>({
    resolver: zodResolver(ChangePasswordSchema),
    defaultValues: { oldPassword: "", newPassword: "", confirmNewPassword: "" },
  });

  const newPasswordValue = watch("newPassword", "");

  const checks = [
    { label: "Min. 8 characters", met: newPasswordValue.length >= 8 },
    { label: "Uppercase & Lowercase", met: /[a-z]/.test(newPasswordValue) && /[A-Z]/.test(newPasswordValue) },
    { label: "Number (0-9)", met: /[0-9]/.test(newPasswordValue) },
  ];

  const onSubmit = async (data: TChangePasswordSchema) => {
    try {
        await changeUserPassword({
            oldPassword: data.oldPassword,
            newPassword: data.newPassword,
            confirmNewPassword: data.confirmNewPassword
        });
    } catch (error) {
        console.error("Change password error:", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />
      <main className="flex-1 pb-20">
        <section className="relative py-16 bg-white border-b border-slate-100 overflow-hidden">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-50 blur-3xl opacity-60"></div>
          <div className="container px-4 mx-auto relative z-10">
            <h1 className="text-4xl font-black tracking-tight text-slate-900 uppercase leading-none"> Security Settings</h1>
            <p className="text-slate-500 font-medium italic mt-2 text-lg"> Manage your account protection and password security.</p>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-8 max-w-5xl">
          <div className="flex gap-8 border-b border-slate-200 mb-8">
            <button 
                onClick={() => router.push("/candidate/profile")} 
                className="pb-4 text-sm font-bold uppercase tracking-widest transition-all border-b-2 border-transparent text-slate-400 hover:text-slate-600"
            >
              Profile
            </button>
            <button 
                onClick={() => router.push("/candidate/profile/security")} 
                className="pb-4 text-sm font-bold uppercase tracking-widest transition-all border-b-2 border-blue-600 text-blue-600"
            >
              Security
            </button>
          </div>

          <div className="animate-in slide-in-from-right-4 duration-500 max-w-2xl mx-auto">
            <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden bg-white p-8 space-y-8">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
                <div className="p-3 bg-blue-50 rounded-full text-blue-600">
                    <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800 uppercase tracking-tighter">
                      Change Your Password
                  </h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight italic">
                      Update your password regularly to keep your account secure.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-slate-500 tracking-wider">
                      Current Password
                  </Label>
                  <PasswordInput 
                    placeholder="Enter current password" 
                    className="bg-slate-50 border-slate-200 h-12 rounded-lg" 
                    {...register("oldPassword")}
                  />
                  {errors.oldPassword && <p className="text-[11px] font-bold text-red-500">{errors.oldPassword.message}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-slate-500 tracking-wider">
                      New Password
                  </Label>
                  <PasswordInput 
                    placeholder="Enter new password" 
                    className="bg-slate-50 border-slate-200 h-12 rounded-lg" 
                    {...register("newPassword")}
                  />
                  {newPasswordValue.length > 0 && (
                    <div className="mt-3 p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                        <p className="text-[10px] font-black uppercase text-slate-400 mb-2 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Password Requirements:
                        </p>
                        {checks.map((check, index) => (
                        <div key={index} className="flex items-center gap-2">
                            {check.met ? (
                            <CheckCircle2 className="w-4 h-4 text-green-500 transition-all scale-110" />
                            ) : (
                            <Circle className="w-4 h-4 text-slate-300" />
                            )}
                            <span className={`text-xs ${check.met ? "text-slate-900 font-bold" : "text-slate-400 font-medium"}`}>
                            {check.label}
                            </span>
                        </div>
                        ))}
                    </div>
                  )}
                  {errors.newPassword && <p className="text-[11px] font-bold text-red-500">{errors.newPassword.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-slate-500 tracking-wider">
                      Confirm New Password
                  </Label>
                  <PasswordInput 
                    placeholder="Confirm new password" 
                    className="bg-slate-50 border-slate-200 h-12 rounded-lg" 
                    {...register("confirmNewPassword")}
                  />
                  {errors.confirmNewPassword && <p className="text-[11px] font-bold text-red-500">{errors.confirmNewPassword.message}</p>}
                </div>

                <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-slate-900 py-6 h-auto font-black uppercase tracking-widest hover:bg-black transition-all rounded-xl text-white shadow-lg"
                >
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Update Password Security"}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
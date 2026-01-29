"use client";

import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { ArrowLeft, User, Mail, Smartphone, Building2, BookOpen, Loader2, MapPin } from "lucide-react"; 

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

import { useAuth } from "@/providers/auth-provider";
import { profileService, regionService } from "@/services/candidate/profile-service"; // Import regionService
import { ExitDialog } from "./exit-dialog"; 

const profileSchema = z.object({
  full_name: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone_number: z.string().min(10, "Phone number is too short"),
  gender: z.enum(["male", "female"]),
  birth_place: z.string().max(30, "Maximum 30 characters"),
  birth_date: z.string().min(1, "Date of birth is required"),
  city: z.string().min(1, "Domicile is required"),
  education_level: z.string().min(1, "Education level is required"),
  major: z.string().min(1, "Field of study is required"),
  institution: z.string().min(1, "Institution name is required"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export function CompleteProfileForm() {
  const router = useRouter();
  const [showExitDialog, setShowExitDialog] = useState(false);
  const { user, refreshUser, isLoading } = useAuth();

  // --- STATE WILAYAH ---
  const [provinces, setProvinces] = useState<{ id: string; name: string }[]>([]);
  const [regencies, setRegencies] = useState<{ id: string; name: string }[]>([]);
  const [selectedProvinceId, setSelectedProvinceId] = useState("");
  const [isLoadingRegions, setIsLoadingRegions] = useState(false);

  const { register, handleSubmit, control, setValue, formState: { isSubmitting, isDirty, errors } } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { 
      gender: "male",
      email: "",     
      full_name: "",  
      city: "",
      phone_number: "",
      birth_place: "",
      birth_date: "",
      education_level: "",
      major: "",
      institution: ""
    }
  });

  // 1. Load data user awal
  useEffect(() => {
    if (!isLoading && user) {
      if (user.email) setValue("email", user.email);
      const existingName = user.name || (user as any).full_name;
      if (existingName) setValue("full_name", existingName);
    }
  }, [user, isLoading, setValue]);

  // 2. Fetch Daftar Provinsi saat Load
  useEffect(() => {
    regionService.getAllProvinces().then(setProvinces);
  }, []);

  // 3. Fetch Daftar Kota saat Provinsi dipilih
  useEffect(() => {
    if (selectedProvinceId) {
      setIsLoadingRegions(true);
      regionService.getRegenciesByProvince(selectedProvinceId)
        .then(setRegencies)
        .finally(() => setIsLoadingRegions(false));
      
      // Reset field city jika ganti provinsi
      setValue("city", ""); 
    }
  }, [selectedProvinceId, setValue]);

  const uniformStyles = "h-11 w-full shadow-sm border-slate-200 bg-slate-50/50 transition-all focus:ring-1 focus:ring-blue-500 focus:bg-white";
  const readOnlyStyles = "h-11 w-full shadow-sm border-slate-200 bg-slate-200 text-slate-600 cursor-not-allowed opacity-100 focus:ring-0";

  const onSubmit = async (values: ProfileFormValues) => {
    try {
      const currentUserId = user?.id || (user as any)?.users_id;
      if (!currentUserId) {
          router.push("/login");
          return;
      }

      const payload = {
        userId: currentUserId,         
        full_name: values.full_name,      
        email: values.email, 
        phone_number: values.phone_number, 
        gender: values.gender === "male" ? "Laki-laki" : "Perempuan", 
        birthPlace: values.birth_place,   
        birthDate: values.birth_date,     
        city: values.city, 
        education_level: values.education_level, 
        major: values.major,
        institution: values.institution,
      };

      await profileService.saveProfile(payload);
      await refreshUser(); 
      window.location.href = "/candidate/dashboard"; 
    } catch (error) {
      console.error("Failed to save profile:", error);
    }
  };

  const handleBack = () => {
    if (isDirty) setShowExitDialog(true);
    else router.back();
  };

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-50">
        <Loader2 className="h-10 w-10 animate-spin text-blue-600 mx-auto" />
      </div>
    );
  }

  return (
    <>
      <Card className="w-full max-w-2xl bg-white text-gray-900 border shadow-2xl rounded-2xl p-6 md:p-10 relative">
        <div className="absolute top-6 left-6 md:top-8 md:left-8">
          <Button variant="ghost" size="icon" onClick={handleBack} className="rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </div>

        <CardHeader className="text-center p-0 mb-10 pt-4">
          <CardTitle className="text-3xl font-black tracking-tight text-slate-900 uppercase">Complete Profile</CardTitle>
          <CardDescription className="text-slate-500 pt-3 font-medium text-sm">
            Verify your information. Email is locked for security.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-10 p-0 text-left">

            {/* SECTION 1 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-gray-100 pb-3 text-left">
                <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
                <h3 className="font-bold text-slate-800 uppercase tracking-widest text-[11px]">Account Info</h3>
              </div>
              <div className="grid grid-cols-1 gap-5">
                <div className="space-y-1.5">
                  <Label className="text-slate-600 font-bold text-[11px] uppercase tracking-wide">Full Name*</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                    <Input placeholder="John Doe" {...register("full_name")} className={`${uniformStyles} pl-10`} />
                  </div>
                </div> 
                <div className="space-y-1.5 text-left">
                  <Label className="text-slate-600 font-bold text-[11px] uppercase tracking-wide">Email*</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                    <Input {...register("email")} disabled className={`${readOnlyStyles} pl-10`} />
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 2 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
                <h3 className="font-bold text-slate-800 uppercase tracking-widest text-[11px]">Personal Details</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 text-left">
                <div className="space-y-1.5 col-span-full">
                  <Label className="text-slate-600 font-bold text-[11px] uppercase tracking-wide">Phone Number*</Label>
                  <div className="relative">
                      <Smartphone className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                      <Input placeholder="08xxxxxxxxxxx" {...register("phone_number")} className={`${uniformStyles} pl-10`} />
                  </div>
                </div>

                <div className="space-y-1.5 col-span-full">
                  <Label className="text-slate-600 font-bold text-[11px] uppercase tracking-wide">Gender*</Label>
                  <Controller
                    control={control}
                    name="gender"
                    render={({ field }) => (
                      <RadioGroup onValueChange={field.onChange} value={field.value} className="flex items-center gap-6 px-4 rounded-lg border border-slate-200 bg-slate-50/50 h-11">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="male" id="male" className="text-blue-600" />
                          <Label htmlFor="male" className="font-semibold text-xs cursor-pointer">Male</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="female" id="female" className="text-blue-600" />
                          <Label htmlFor="female" className="font-semibold text-xs cursor-pointer">Female</Label>
                        </div>
                      </RadioGroup>
                    )}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-slate-600 font-bold text-[11px] uppercase tracking-wide">Birth Place</Label>
                  <Input placeholder="e.g. Jakarta" {...register("birth_place")} className={uniformStyles} />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-slate-600 font-bold text-[11px] uppercase tracking-wide">Date of Birth*</Label>
                  <Input type="date" {...register("birth_date")} className={`${uniformStyles} px-3`} />
                </div>

                {/* --- BAGIAN REVISI: PROVINSI & KOTA --- */}
                <div className="space-y-1.5">
                  <Label className="text-slate-600 font-bold text-[11px] uppercase tracking-wide">Province*</Label>
                  <Select onValueChange={setSelectedProvinceId} value={selectedProvinceId}>
                    <SelectTrigger className={uniformStyles}>
                      <SelectValue placeholder="Select Province" />
                    </SelectTrigger>
                    <SelectContent>
                      {provinces.map((p) => (
                        <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-slate-600 font-bold text-[11px] uppercase tracking-wide">Domicile (City)*</Label>
                  <Controller
                    control={control}
                    name="city"
                    render={({ field }) => (
                      <Select 
                        onValueChange={field.onChange} 
                        value={field.value}
                        disabled={!selectedProvinceId || isLoadingRegions}
                      >
                        <SelectTrigger className={uniformStyles}>
                          {isLoadingRegions ? (
                            <Loader2 className="h-4 w-4 animate-spin mx-auto" />
                          ) : (
                            <SelectValue placeholder="Select City" />
                          )}
                        </SelectTrigger>
                        <SelectContent>
                          {regencies.map((r) => (
                            <SelectItem key={r.id} value={r.name}>{r.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.city && <p className="text-[10px] text-red-500 font-bold">{errors.city.message}</p>}
                </div>
              </div>
            </div>

            {/* SECTION 3 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
                <h3 className="font-bold text-slate-800 uppercase tracking-widest text-[11px]">Latest Education</h3>
              </div>
              <div className="grid grid-cols-1 gap-5">
                <div className="space-y-1.5">
                  <Label className="text-slate-600 font-bold text-[11px] uppercase tracking-wide">Education Level*</Label>
                  <Controller
                    control={control}
                    name="education_level"
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger className={uniformStyles}>
                          <SelectValue placeholder="Select Level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Magister (S2)">Magister (S2)</SelectItem>
                          <SelectItem value="Sarjana (S1)">Sarjana (S1)</SelectItem>
                          <SelectItem value="Diploma (D4)">Diploma (D4)</SelectItem>
                          <SelectItem value="Diploma (D3)">Diploma (D3)</SelectItem>
                          <SelectItem value="SMA / SMK">SMA / SMK</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>

                                <div className="space-y-1.5">
                  <Label className="text-slate-600 font-bold text-[11px] uppercase tracking-wide">Major / Field of Study*</Label>
                  <div className="relative">
                    <BookOpen className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                    <Input placeholder="e.g. Computer Science" {...register("major")} className={`${uniformStyles} pl-10`} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-slate-600 font-bold text-[11px] uppercase tracking-wide">Institution*</Label>
                  <div className="relative">
                      <Building2 className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                      <Input placeholder="Airlangga University" {...register("institution")} className={`${uniformStyles} pl-10`} />
                  </div>
                </div>
              </div>
            </div>

          </CardContent>

          <CardFooter className="p-0 pt-12">
            <Button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-xl py-7 font-black uppercase tracking-widest rounded-xl transition-all"
              disabled={isSubmitting}
            >
              {isSubmitting ? "SAVING..." : "Save Profile & Start Applying"}
            </Button>
          </CardFooter>
        </form>
      </Card>

      <ExitDialog 
        isOpen={showExitDialog} 
        onOpenChange={setShowExitDialog} 
        onConfirm={() => router.back()} 
      />
    </>
  );
}


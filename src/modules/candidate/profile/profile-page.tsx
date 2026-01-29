"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, User, GraduationCap, Save } from "lucide-react";

import { Navbar } from "@/components/custom/navbar";
import { Footer } from "@/components/custom/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// Import Select Components
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { profileService } from "@/services/candidate/profile-service";

export default function ProfileSettingsModule() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    city: "",
    gender: "male",
    birth_place: "",
    birth_date: "",
    education_level: "", 
    major: "",
    institution: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);
      const data = await profileService.getProfile();
      
      if (data) {
        const rawGender = data.gender || ""; 

        setFormData({
            full_name: data.user?.full_name || data.full_name || "",
            email: data.email || data.user?.email || "",
            phone_number: data.phone_number || "",
            city: data.city || "",
            gender: rawGender.toLowerCase() === "perempuan" ? "female" : "male",
            birth_place: data.birth_place || "",
            birth_date: data.birth_date ? data.birth_date.split('T')[0] : "",
            education_level: data.education_level || "",
            major: data.major || "",
            institution: data.institution || "",
        });
      }
      setIsLoading(false);
    };
    fetchProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenderChange = (value: string) => {
    setFormData((prev) => ({ ...prev, gender: value }));
  };

  // Handler khusus untuk Select Education Level
  const handleEducationChange = (value: string) => {
    setFormData((prev) => ({ ...prev, education_level: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
        await profileService.saveProfile(formData);
        toast.success("Profile updated successfully!");
    } catch (error) {
        toast.error("Failed to update profile.");
        console.error(error);
    } finally {
        setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />
      <main className="flex-1 pb-20">
        
        <section className="relative py-16 bg-white border-b border-slate-100 overflow-hidden text-left">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-50 blur-3xl opacity-60"></div>
          <div className="container px-4 mx-auto relative z-10">
            <h1 className="text-4xl font-black tracking-tight text-slate-900 uppercase leading-none">
              Edit Your Profile
            </h1>
            <p className="text-slate-500 font-medium italic mt-2 text-lg">
              Keep your information fresh and stand out to recruiters.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-8 max-w-5xl text-left">
          <div className="flex gap-8 border-b border-slate-200 mb-8">
            <button
              onClick={() => router.push("/candidate/profile")}
              className="pb-4 text-sm font-bold uppercase tracking-widest transition-all border-b-2 border-blue-600 text-blue-600"
            >
              Profile
            </button>
            <button
              onClick={() => router.push("/candidate/profile/security")}
              className="pb-4 text-sm font-bold uppercase tracking-widest transition-all border-b-2 border-transparent text-slate-400 hover:text-slate-600"
            >
              Security
            </button>
          </div>

          {isLoading ? (
             <div className="flex justify-center py-20"><Loader2 className="animate-spin w-10 h-10 text-blue-600"/></div>
          ) : (
            <div className="space-y-8 animate-in fade-in duration-500">
                
                {/* --- CARD 1: PERSONAL INFORMATION --- */}
                <Card className="border-none shadow-sm rounded-xl overflow-hidden bg-white">
                <div className="p-4 bg-[#1e293b] text-white flex items-center gap-3">
                    <User className="w-5 h-5 opacity-70" />
                    <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider">
                        Personal Information
                    </h3>
                    <p className="text-[10px] opacity-60 uppercase">
                        Help recruiters find and connect with you easily
                    </p>
                    </div>
                </div>
                <CardContent className="p-8 space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Full Name</Label>
                            <Input 
                                name="full_name"
                                value={formData.full_name}
                                onChange={handleChange}
                                placeholder="Your full name" 
                                className="bg-slate-50 border-slate-200 h-12 rounded-lg" 
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Email Address</Label>
                            <Input
                                disabled
                                value={formData.email}
                                className="bg-slate-100 border-slate-200 h-12 rounded-lg italic text-slate-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Phone Number</Label>
                            <Input 
                                name="phone_number"
                                value={formData.phone_number}
                                onChange={handleChange}
                                placeholder="0812..." 
                                className="bg-slate-50 border-slate-200 h-12 rounded-lg" 
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Domicile City</Label>
                            <Input 
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                placeholder="e.g., Surabaya" 
                                className="bg-slate-50 border-slate-200 h-12 rounded-lg" 
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Birth Place</Label>
                            <Input 
                                name="birth_place"
                                value={formData.birth_place}
                                onChange={handleChange}
                                placeholder="e.g., Jakarta" 
                                className="bg-slate-50 border-slate-200 h-12 rounded-lg" 
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Birth Date</Label>
                            <Input 
                                type="date"
                                name="birth_date"
                                value={formData.birth_date}
                                onChange={handleChange}
                                className="bg-slate-50 border-slate-200 h-12 rounded-lg text-slate-600" 
                            />
                        </div>
                    </div>

                    <div className="space-y-3 pt-2">
                        <Label className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Gender</Label>
                        <RadioGroup 
                            value={formData.gender} 
                            onValueChange={handleGenderChange}
                            className="flex gap-8"
                        >
                            <div className="flex items-center space-x-3">
                            <RadioGroupItem value="male" id="male" className="w-5 h-5 border-slate-300 text-blue-600" />
                            <Label htmlFor="male" className="text-sm font-medium cursor-pointer">Male</Label>
                            </div>
                            <div className="flex items-center space-x-3">
                            <RadioGroupItem value="female" id="female" className="w-5 h-5 border-slate-300 text-blue-600" />
                            <Label htmlFor="female" className="text-sm font-medium cursor-pointer">Female</Label>
                            </div>
                        </RadioGroup>
                    </div>
                </CardContent>
                </Card>

                {/* --- CARD 2: EDUCATION --- */}
<Card className="border-none shadow-sm rounded-xl overflow-hidden bg-white">
  <div className="p-4 bg-[#1e293b] text-white flex items-center gap-3">
    <GraduationCap className="w-5 h-5 opacity-70" />
    <h3 className="text-xs font-bold uppercase tracking-wider">Latest Education</h3>
  </div>
  <CardContent className="p-8">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end"> {/* Menambahkan items-end agar label sejajar */}
      
      {/* Kolom Kiri: EDUCATION LEVEL */}
      <div className="space-y-2 flex flex-col">
        <Label className="text-[10px] font-black uppercase text-slate-500 tracking-wider">
          Degree / Level
        </Label>
        <Select 
          onValueChange={handleEducationChange} 
          value={formData.education_level}
        >
          {/* Perbaikan: Menambahkan min-h-[48px] dan h-12 secara eksplisit */}
          <SelectTrigger className="bg-slate-50 border-slate-200 h-12 min-h-[48px] w-full rounded-lg focus:ring-1 focus:ring-blue-500 text-left px-4 flex items-center">
            <SelectValue placeholder="Select Education Level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Magister (S2)">Magister (S2)</SelectItem>
            <SelectItem value="Sarjana (S1)">Sarjana (S1)</SelectItem>
            <SelectItem value="Diploma (D4)">Diploma (D4)</SelectItem>
            <SelectItem value="Diploma (D3)">Diploma (D3)</SelectItem>
            <SelectItem value="SMA / SMK">SMA / SMK</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Kolom Kanan: INSTITUTION */}
      <div className="space-y-2">
        <Label className="text-[10px] font-black uppercase text-slate-500 tracking-wider">
          Institution / University
        </Label>
        <Input 
          name="institution"
          value={formData.institution}
          onChange={handleChange}
          placeholder="University name" 
          className="bg-slate-50 border-slate-200 h-12 w-full rounded-lg" 
        />
      </div>

      {/* Baris Bawah: MAJOR */}
      <div className="space-y-2 md:col-span-2">
        <Label className="text-[10px] font-black uppercase text-slate-500 tracking-wider">
          Major
        </Label>
        <Input 
          name="major"
          value={formData.major}
          onChange={handleChange}
          placeholder="e.g., Administrasi Bisnis" 
          className="bg-slate-50 border-slate-200 h-12 w-full rounded-lg" 
        />
      </div>
    </div>
  </CardContent>
</Card>

                <Button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="w-full bg-blue-600 hover:bg-blue-700 py-8 font-black uppercase tracking-widest text-lg shadow-xl shadow-blue-100 transition-all rounded-xl flex gap-2"
                >
                    {isSaving ? <Loader2 className="animate-spin"/> : <Save className="w-5 h-5"/>}
                    {isSaving ? "Saving Changes..." : "Save Profile Changes"}
                </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
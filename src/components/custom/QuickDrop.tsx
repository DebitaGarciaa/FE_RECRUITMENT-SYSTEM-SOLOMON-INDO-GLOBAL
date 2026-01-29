"use client"

import * as React from "react"
import { UploadCloud, Loader2, CheckCircle2, FileText, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function QuickDropCV() {
  const [loading, setLoading] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);
  const [cvPath, setCvPath] = React.useState("");
  const [fileName, setFileName] = React.useState("");
  
  const [formData, setFormData] = React.useState({
    experience_level: "",
    worked_in_fmcg: "",
    work_experience: "",
    last_salary_: "",
  });

  // HANDLER UPLOAD YANG DIPERBAIKI
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 1. TAMPILKAN NAMA FILE SECARA INSTAN (PENTING!)
    setFileName(file.name);
    setUploading(true);
    setCvPath(""); // Reset path lama jika ada

    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await fetch("/api/v1/upload/cv", {
        method: "POST",
        body: fd,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}` 
        }
      });
      
      const result = await res.json();

      if (res.ok) {
        // Ambil path dari berbagai kemungkinan struktur JSON Backend
        const finalPath = result.cv_file_path || result.data?.cv_file_path || result.path;
        setCvPath(finalPath);
        toast.success("File CV berhasil di-upload!");
      } else {
        throw new Error(result.message || "Upload gagal");
      }
    } catch (err) {
      setFileName(""); // Hapus nama file jika gagal upload
      toast.error("Gagal mengunggah file ke server.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async () => {
    if (!cvPath) return toast.error("Tunggu sampai proses upload CV selesai!");
    
    setLoading(true);
    try {
      const res = await fetch("/api/v1/job-application/quick-drop", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          ...formData,
          last_salary_: Number(formData.last_salary_) || 0,
          cv_file_path: cvPath, 
        }),
      });

      if (res.ok) {
        toast.success("Data berhasil disimpan ke Talent Pool!");
        setFileName("");
        setCvPath("");
      } else {
        toast.error("Gagal menyimpan data.");
      }
    } catch (err) {
      toast.error("Terjadi kesalahan server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-blue-50/80 border border-blue-100 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center mt-12 w-full">
      <div className="md:w-1/3 space-y-4 text-left">
        <h2 className="text-3xl font-bold text-slate-900 leading-tight">Quick Drop Your CV!</h2>
        <p className="text-slate-600">Kirimkan CV terbaikmu dan kami akan mencocokkannya dengan posisi masa depan.</p>
      </div>

      <div className="md:w-2/3 w-full bg-white p-6 rounded-xl shadow-lg border border-slate-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          
          <Select onValueChange={(v) => setFormData({...formData, experience_level: v})}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Experience Level *" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fresh_no_exp">Fresh Graduate (No Experience)</SelectItem>
              <SelectItem value="fresh_intern">Fresh Graduate (Internship/Org Exp)</SelectItem>
              <SelectItem value="senior">Senior / Experienced</SelectItem>
            </SelectContent>
          </Select>

          <Select onValueChange={(v) => setFormData({...formData, worked_in_fmcg: v})}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Worked in FMCG? *" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yes">Yes</SelectItem>
              <SelectItem value="no">No</SelectItem>
            </SelectContent>
          </Select>

          <Input 
            placeholder="Work Experience" 
            className="md:col-span-2" 
            onChange={(e) => setFormData({...formData, work_experience: e.target.value})} 
          />
          
          <Input 
            type="number" 
            placeholder="Last Salary (Optional)" 
            onChange={(e) => setFormData({...formData, last_salary_: e.target.value})} 
          />

          {/* AREA UPLOAD DENGAN FEEDBACK NAMA FILE */}
          <div className="relative border-2 border-dashed border-slate-200 rounded-lg p-3 flex items-center justify-center text-sm text-slate-500 cursor-pointer hover:bg-slate-50 transition-colors h-[50px]">
             <input 
            type="file" 
            className="absolute inset-0 opacity-0 cursor-pointer z-10" 
            onChange={handleFileUpload}
            accept=".pdf"
          />
            
            {fileName ? (
              <div className="flex items-center w-full justify-between px-2">
                <div className="flex items-center text-blue-600 font-medium truncate">
                  <FileText className="h-4 w-4 mr-2 flex-shrink-0" />
                  <span className="truncate max-w-[150px]">{fileName}</span>
                </div>
                {uploading ? (
                  <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
                ) : cvPath ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                ) : null}
              </div>
            ) : (
              <div className="flex items-center text-slate-500">
                <UploadCloud className="h-4 w-4 mr-2" />
                <span>Upload CV (PDF)</span>
              </div>
            )}
          </div>
        </div>

        <Button 
          className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg font-semibold shadow-md active:scale-[0.98] transition-all" 
          onClick={handleSubmit} 
          disabled={loading || uploading}
        >
          {loading ? "Menyimpan..." : "Submit CV & Join Pool"}
        </Button>
      </div>
    </div>
  )
}
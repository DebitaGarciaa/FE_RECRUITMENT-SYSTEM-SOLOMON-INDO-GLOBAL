"use client";

import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card"; // FIX: Tambahkan ini agar error Card hilang
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export const QuickDropCV = () => {
  const [experienceLevel, setExperienceLevel] = useState("");
  const [isReady, setIsReady] = useState("");
  const [year, setYear] = useState("");
  const [salary, setSalary] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // FIX: Ref untuk memicu jendela pilih file
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      toast.success("File dipilih: " + e.target.files[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Logika pengiriman data ke API kamu di sini
    console.log({ experienceLevel, isReady, year, salary, file });
    
    setTimeout(() => {
      setIsLoading(false);
      toast.success("CV Berhasil dikirim!");
    }, 2000);
  };

  return (
    <Card className="p-6 bg-white rounded-2xl shadow-lg w-full max-w-xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-4 items-center">
          <Select onValueChange={setExperienceLevel}>
            <SelectTrigger className="flex-1"><SelectValue placeholder="Experience Level" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="fresh_graduate">Fresh Graduate (No Experience)</SelectItem>
              <SelectItem value="experienced">Experienced</SelectItem>
            </SelectContent>
          </Select>
          <span className="font-bold text-slate-400">=</span>
        </div>

        <Select onValueChange={setIsReady}>
          <SelectTrigger className="w-24"><SelectValue placeholder="Ready?" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="yes">Yes</SelectItem>
            <SelectItem value="no">No</SelectItem>
          </SelectContent>
        </Select>

        <Input 
          placeholder="Graduation Year" 
          value={year} 
          onChange={(e) => setYear(e.target.value)} 
        />
        
        <div className="grid grid-cols-2 gap-4">
          <Input 
            placeholder="Expected Salary" 
            type="number" 
            value={salary} 
            onChange={(e) => setSalary(e.target.value)} 
          />
          
          {/* Input file asli yang disembunyikan */}
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept=".pdf" 
            onChange={handleFileChange} 
          />
          
          {/* Tombol visual yang memicu input file */}
          <div 
            onClick={() => fileInputRef.current?.click()} 
            className={`flex items-center justify-center gap-2 p-3 border-2 border-dashed rounded-xl cursor-pointer transition-all ${file ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-slate-200 text-slate-400 hover:border-blue-400'}`}
          >
            {file ? <CheckCircle2 className="w-4 h-4" /> : <Upload className="w-4 h-4" />}
            <span className="text-xs font-bold truncate">
              {file ? file.name : "Upload CV/Resume"}
            </span>
          </div>
        </div>

        <Button 
          type="submit" 
          disabled={isLoading || !file || !year || !salary} // Tombol akan menyala jika data lengkap
          className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-white font-bold rounded-xl"
        >
          {isLoading ? <Loader2 className="animate-spin" /> : "Submit CV & Join Pool"}
        </Button>
      </form>
    </Card>
  );
};
"use client";

import React from "react";
import { useFieldArray, UseFormReturn, Controller } from "react-hook-form";
import { Trash2, ArrowLeft } from "lucide-react"; 
import { applySchema, TApplySchema } from "./schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface JobApplyUIProps {
  formMethods: UseFormReturn<TApplySchema>;
  onSubmit: (data: TApplySchema) => void;
  jobTitle: string; 
  onBack: () => void; 
}

export function JobApplyUI({ formMethods, onSubmit, jobTitle, onBack }: JobApplyUIProps) {
  const { register, control, handleSubmit, watch, formState: { errors } } = formMethods;
  const { fields, append, remove } = useFieldArray({ control, name: "experiences" });
  const selectedLevel = watch("experienceLevel");
  const uniformHeight = "h-10 w-full py-0 shadow-sm border-slate-200 bg-slate-50/30";

  return (
    <Card className="w-full max-w-2xl bg-white text-gray-900 border shadow-2xl rounded-xl p-6 md:p-10 relative">
      
      {}
      <div className="absolute top-6 left-6 md:top-8 md:left-8">
        <Button 
          type="button" 
          variant="ghost" 
          size="icon" 
          onClick={onBack} 
          className="rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
      </div>

      <CardHeader className="text-center p-0 mb-10 pt-4">
        {}
        <CardTitle className="text-3xl font-black tracking-tight uppercase leading-tight">
          Apply for Position:<br/>
          <span className="text-blue-600">{jobTitle}</span>
        </CardTitle>
        <CardDescription className="text-gray-500 pt-3 font-medium italic text-sm">
          Please submit your data accurately to proceed.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        {}
        <CardContent className="space-y-10 p-0 text-left">
           {}
           <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
              <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
              <h3 className="font-bold text-gray-800 uppercase tracking-widest text-xs">Experience Level</h3>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-600 font-bold text-[12px] uppercase">Experience level*</Label>
              <Controller control={control} name="experienceLevel" render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className={uniformHeight}><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="no_exp">Fresh Graduate (No Experience)</SelectItem>
                    <SelectItem value="intern_org">Fresh Graduate (Internship/Org Exp)</SelectItem>
                    <SelectItem value="senior">Senior / Experienced</SelectItem>
                  </SelectContent>
                </Select>
              )} />
            </div>

            {selectedLevel !== "no_exp" && (
              <div className="space-y-4 p-5 bg-blue-50/30 border border-blue-100 rounded-xl">
                <div className="flex justify-between items-center">
                  <Label className="text-blue-700 font-bold text-[11px] uppercase">Experience List*</Label>
                  <Button type="button" variant="outline" size="sm" onClick={() => append({ position: "", company: "", years: "" })} className="h-8 bg-white">Add Experience +</Button>
                </div>
                {fields.map((field, index) => (
                  <div key={field.id} className="grid grid-cols-2 gap-3 p-4 bg-white rounded-lg border relative shadow-sm">
                    <Button type="button" variant="ghost" onClick={() => remove(index)} className="absolute -top-2 -right-2 text-red-500 h-6 w-6"><Trash2 className="w-4 h-4" /></Button>
                    <div className="col-span-full"><Input placeholder="Position" {...register(`experiences.${index}.position`)} className="h-9" /></div>
                    <Input placeholder="Company" {...register(`experiences.${index}.company`)} className="h-9" />
                    <Input placeholder="Years" {...register(`experiences.${index}.years`)} className="h-9" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
              <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
              <h3 className="font-bold text-gray-800 uppercase tracking-widest text-xs">Financial Data</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <Label className="text-[12px] font-bold uppercase">Expected Salary*</Label>
                <Input placeholder="e.g. 10000000" {...register("expectedSalary")} className={uniformHeight} />
                {errors.expectedSalary && <p className="text-[10px] text-red-500 font-bold mt-1">{errors.expectedSalary.message}</p>}
              </div>
            </div>
          </div>

          {}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
              <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
              <h3 className="font-bold text-gray-800 uppercase tracking-widest text-xs">Documents (PDF Only)</h3>
            </div>
            
            <div className="space-y-2">
              <Label className="text-[12px] font-bold uppercase">Upload CV (Required)*</Label>
              <Input type="file" accept=".pdf" {...register("cvFile")} className={uniformHeight} />
              {errors.cvFile ? 
                <p className="text-[10px] text-red-500 font-bold mt-1">{errors.cvFile.message as string}</p> : 
                <p className="text-[10px] text-slate-400 italic">Format .pdf, max 10MB.</p>
              }
            </div>

            <div className="space-y-2">
              <Label className="text-[12px] font-bold uppercase text-slate-500">Upload Cover Letter (Optional)</Label>
              <Input type="file" accept=".pdf" {...register("coverLetterFile")} className={uniformHeight} />
              <p className="text-[10px] text-slate-400 italic">Format .pdf, max 10MB.</p>
            </div>

            <div className="space-y-2">
              <Label className="text-[12px] font-bold uppercase text-slate-500">Upload Portfolio (Optional)</Label>
              <Input type="file" accept=".pdf" {...register("portfolioFile")} className={uniformHeight} />
              <p className="text-[10px] text-slate-400 italic">Format .pdf, max 10MB.</p>
            </div>

          </div>
        </CardContent>

        <CardFooter className="p-0 pt-10">
          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-xl py-8 font-black uppercase tracking-widest rounded-xl">
            Review & Submit Application
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
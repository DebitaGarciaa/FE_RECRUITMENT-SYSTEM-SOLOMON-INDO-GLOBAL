'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'sonner'; // Pastikan sudah install sonner
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';

import { hrProfileService } from '@/services/hr/profile-service';

export default function SecurityPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // State untuk Data Profile
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    role: '', // Biasanya readonly dari BE
    memberSince: '', // Biasanya dari created_at
  });

  // State untuk Data Password
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);
      const data = await hrProfileService.getProfile();
      
      if (data) {
        setProfileData({
          name: data.name || data.full_name || '',
          email: data.email || '',
          role: data.role || 'Administrator', 
          memberSince: data.created_at ? new Date(data.created_at).toLocaleDateString() : '-', 
        });
      }
      setIsLoading(false);
    };

    fetchProfile();
  }, []);

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    // Map ID input ke state key yang benar
    const key = id === 'fullName' ? 'name' : id; 
    setProfileData(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
        await hrProfileService.updateProfile({
            name: profileData.name,
            email: profileData.email
        });
        toast.success("Profile updated successfully!");
    } catch (error) {
        toast.error("Failed to update profile.");
    } finally {
        setIsSaving(false);
    }
  };

  // --- HANDLERS PASSWORD ---
  const handlePasswordInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setPasswordData(prev => ({ ...prev, [id]: value }));
  };

  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
        return toast.error("New passwords do not match!");
    }

    setIsSaving(true);
    try {
        await hrProfileService.changePassword({
            oldPassword: passwordData.currentPassword,
            newPassword: passwordData.newPassword
        });
        toast.success("Password changed successfully!");
        // Reset form password
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
        toast.error("Failed to change password. Check your current password.");
    } finally {
        setIsSaving(false);
    }
  };

  if (isLoading) {
    return <div className="flex h-full items-center justify-center bg-slate-50/50"><Loader2 className="w-8 h-8 animate-spin text-blue-600"/></div>;
  }

  return (
    <div className="flex flex-col h-full bg-slate-50/50">
      
      <Tabs defaultValue="profile" className="flex flex-col h-full">
        <div className="bg-white border-b border-gray-200 sticky top-0 z-20 px-6 py-4 md:px-8 shrink-0">
            <div className="flex flex-col gap-4">
                {/* JUDUL */}
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Account Settings</h1>
                </div>

                {/* TABS LIST */}
                <TabsList className="grid w-full max-w-md grid-cols-2">
                    <TabsTrigger value="profile" suppressHydrationWarning>Profile</TabsTrigger>
                    <TabsTrigger value="security" suppressHydrationWarning>Security</TabsTrigger>
                </TabsList>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
            
            <div className="max-w-4xl mx-auto w-full space-y-6">

                {/* --- TAB PROFILE --- */}
                <TabsContent value="profile" className="space-y-6 mt-0">
                    
                    {/* CARD 1: Personal Information */}
                    <Card>
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSaveProfile} className="space-y-6">
                        
                        {/* Full Name */}
                        <div className="space-y-2">
                            <Label htmlFor="fullName">Full Name</Label>
                            <Input
                            id="fullName"
                            value={profileData.name}
                            onChange={handleProfileChange}
                            placeholder="Enter your full name"
                            />
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                            id="email"
                            type="email"
                            value={profileData.email}
                            onChange={handleProfileChange}
                            placeholder="Enter your email"
                            // Biasanya email HR dikunci (disabled) tergantung kebijakan, 
                            // kalau boleh edit hapus prop 'disabled' di bawah ini:
                            // disabled 
                            />
                        </div>

                        {/* Button Save */}
                        <div className="pt-2">
                            <Button 
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white" 
                            type="submit"
                            disabled={isSaving}
                            >
                            {isSaving ? <Loader2 className="w-4 h-4 animate-spin mr-2"/> : null}
                            Save Profile Changes
                            </Button>
                        </div>
                        </form>
                    </CardContent>
                    </Card>

                    {/* CARD 2: Role Info (Read Only) */}
                    <Card>
                    <CardHeader>
                        <CardTitle>Role and Department</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        
                        <div className="space-y-2">
                        <Label htmlFor="role">Your Role</Label>
                        <Input
                            id="role"
                            value={profileData.role}
                            disabled
                            className="bg-gray-100 text-gray-500 cursor-not-allowed"
                        />
                        </div>

                        <div className="space-y-2">
                        <Label htmlFor="memberSince">Member Since</Label>
                        <Input
                            id="memberSince"
                            value={profileData.memberSince}
                            disabled
                            className="bg-gray-100 text-gray-500 cursor-not-allowed"
                        />
                        </div>

                    </CardContent>
                    </Card>

                </TabsContent>

                {/* --- TAB SECURITY --- */}
                <TabsContent value="security" className="space-y-6 mt-0">
                    <Card>
                    <CardHeader>
                        <CardTitle>Change Your Password</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSavePassword} className="space-y-6">
                        
                        {/* Current Password */}
                        <div className="space-y-2">
                            <Label htmlFor="currentPassword">Current Password</Label>
                            <Input
                            id="currentPassword"
                            type="password"
                            value={passwordData.currentPassword}
                            onChange={handlePasswordInput}
                            placeholder="Enter your current password"
                            required
                            />
                        </div>

                        {/* New Password */}
                        <div className="space-y-2">
                            <Label htmlFor="newPassword">New Password</Label>
                            <Input
                            id="newPassword"
                            type="password"
                            value={passwordData.newPassword}
                            onChange={handlePasswordInput}
                            placeholder="Enter your new password"
                            required
                            />
                        </div>

                        {/* Confirm Password */}
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">Confirm New Password</Label>
                            <Input
                            id="confirmPassword"
                            type="password"
                            value={passwordData.confirmPassword}
                            onChange={handlePasswordInput}
                            placeholder="Confirm your new password"
                            required
                            />
                        </div>

                        {/* Button Save Password */}
                        <div className="pt-2">
                            <Button 
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white" 
                            type="submit"
                            disabled={isSaving}
                            >
                            {isSaving ? <Loader2 className="w-4 h-4 animate-spin mr-2"/> : null}
                            Change Password
                            </Button>
                        </div>

                        </form>
                    </CardContent>
                    </Card>
                </TabsContent>

            </div>
        </div>
      </Tabs>
    </div>
  );
}
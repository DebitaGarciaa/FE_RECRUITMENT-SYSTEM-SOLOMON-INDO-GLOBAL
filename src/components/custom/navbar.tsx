"use client";

import React, { useState, useEffect } from "react";
import NextLink from "next/link"; 
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Menu, LogOut, UserCircle, ShieldCheck } from "lucide-react";

// --- PERBAIKAN DISINI: Ganti import ke Provider ---
import { useAuth } from "@/providers/auth-provider"; 

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar() {
  // Ambil data 'user' juga biar bisa nampilin inisial nama
  const { user, isLoggedIn, logout } = useAuth();
  
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false); 

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const closeSheet = () => setIsOpen(false);

  const getNavClass = (path: string) => {
    const isActive = path === "/" ? pathname === "/" : pathname?.startsWith(path);
    return isActive
      ? "text-sm font-bold text-blue-600"
      : "text-sm font-medium text-muted-foreground hover:text-blue-600 transition-colors";
  };

  const getMobileNavClass = (path: string) => {
    const isActive = path === "/" ? pathname === "/" : pathname?.startsWith(path);
    return `block w-full text-left px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
        isActive ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    }`;
  };

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        
        <NextLink href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <div className="relative w-9 h-9 bg-white rounded-full flex items-center justify-center overflow-hidden border border-slate-100 shadow-sm shrink-0">
                <Image src="/logo.png" alt="Solomon Logo" width={36} height={36} className="object-cover" />
            </div>
            <div className="flex flex-col justify-center leading-none">
                <span className="font-bold text-base text-[#0b1e3b]">Solomon</span>
                <span className="font-semibold text-[10px] text-slate-500 tracking-wider">Indo Global</span>
            </div>
        </NextLink>

        <nav className="hidden md:flex items-center gap-7">
          {!isLoggedIn ? (
            <>
              <NextLink href="/" className={getNavClass("/")}>Home</NextLink>
              <NextLink href="/candidate/jobs" className={getNavClass("/candidate/jobs")}>Job Openings</NextLink>
              <NextLink href="/candidate/about" className={getNavClass("/candidate/about")}>About Us</NextLink>
            </>
          ) : (
            <>
              <NextLink href="/candidate/dashboard" className={getNavClass("/candidate/dashboard")}>Dashboard</NextLink>
              <NextLink href="/candidate/jobs" className={getNavClass("/candidate/jobs")}>Job Openings</NextLink>
              <NextLink href="/candidate/about" className={getNavClass("/candidate/about")}>Divisions</NextLink>
              <NextLink href="/candidate/applications" className={getNavClass("/candidate/applications")}>My Applications</NextLink>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          
          <div className="hidden md:flex items-center gap-3">
            {!isLoggedIn ? (
                <>
                    <Button asChild variant="ghost" size="sm" className="text-sm font-semibold">
                        <NextLink href="/login">Login</NextLink>
                    </Button>
                    <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700 text-sm font-bold px-5">
                        <NextLink href="/register">Sign Up</NextLink>
                    </Button>
                </>
            ) : (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="relative h-9 w-9 rounded-full focus-visible:ring-0 focus-visible:ring-offset-0 p-0">
                            <Avatar className="h-9 w-9 border border-blue-100 transition-all hover:border-blue-400">
                                <AvatarImage src="/avatar-placeholder.png" alt="User" />
                                {/* Tampilkan Inisial Nama Asli User */}
                                <AvatarFallback className="bg-blue-50 text-blue-600 text-sm font-bold">
                                    {userInitial}
                                </AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-52 mt-1 shadow-md border-slate-200" align="end">
                        <DropdownMenuLabel className="px-3 py-2">
                            <span className="text-[11px] font-bold text-slate-900 uppercase tracking-wider">
                                {user?.name || "Account Settings"}
                            </span>
                        </DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                            <NextLink href="/candidate/profile" className="flex items-center px-3 py-2.5 cursor-pointer focus:bg-slate-50">
                                <UserCircle className="mr-2.5 h-4 w-4 text-slate-400"/> 
                                <span className="text-sm font-medium text-slate-600">Profile Settings</span>
                            </NextLink>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <NextLink href="/candidate/profile/security" className="flex items-center px-3 py-2.5 cursor-pointer focus:bg-slate-50">
                                <ShieldCheck className="mr-2.5 h-4 w-4 text-slate-400"/> 
                                <span className="text-sm font-medium text-slate-600">Security</span>
                            </NextLink>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={logout} className="flex items-center px-3 py-2.5 text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer font-semibold">
                            <LogOut className="mr-2.5 h-4 w-4"/> Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )}
          </div>

          {/* MOBILE TOGGLE (SHEET) */}
          <div className="md:hidden">
            {isMounted && (
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-9 w-9"><Menu className="h-5 w-5"/></Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-72 flex flex-col h-full">
                        <SheetHeader className="text-left mb-6">
                            <SheetTitle className="flex items-center gap-3">
                                <div className="relative w-9 h-9 bg-white rounded-full flex items-center justify-center overflow-hidden border border-slate-100 shadow-sm shrink-0">
                                    <Image 
                                        src="/logo.png" 
                                        alt="Solomon Logo" 
                                        width={36} 
                                        height={36} 
                                        className="object-cover" 
                                    />
                                </div>
                                <div className="flex flex-col justify-center leading-none text-left">
                                    <span className="font-bold text-base text-[#0b1e3b]">Solomon</span>
                                    <span className="font-semibold text-[10px] text-slate-500 tracking-wider">Indo Global</span>
                                </div>
                            </SheetTitle>
                        </SheetHeader>
                        
                        <div className="flex-1 flex flex-col gap-1 overflow-y-auto">
                            {!isLoggedIn ? (
                                <>
                                    <NextLink href="/" onClick={closeSheet} className={getMobileNavClass("/")}>Home</NextLink>
                                    <NextLink href="/candidate/jobs" onClick={closeSheet} className={getMobileNavClass("/candidate/jobs")}>Job Openings</NextLink>
                                    <NextLink href="/candidate/about" onClick={closeSheet} className={getMobileNavClass("/candidate/about")}>About Us</NextLink>
                                </>
                            ) : (
                                <>
                                    <NextLink href="/candidate/dashboard" onClick={closeSheet} className={getMobileNavClass("/candidate/dashboard")}>Dashboard</NextLink>
                                    <NextLink href="/candidate/jobs" onClick={closeSheet} className={getMobileNavClass("/candidate/jobs")}>Job Openings</NextLink>
                                    <NextLink href="/candidate/about" onClick={closeSheet} className={getMobileNavClass("/candidate/about")}>Divisions</NextLink>
                                    <NextLink href="/candidate/applications" onClick={closeSheet} className={getMobileNavClass("/candidate/applications")}>My Applications</NextLink>
                                    
                                    <div className="my-4 border-t border-slate-100" />
                                    <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Account</p>
                                    
                                    <NextLink href="/candidate/profile" onClick={closeSheet} className={getMobileNavClass("/candidate/profile")}>Profile Settings</NextLink>
                                    <NextLink href="/candidate/profile/security" onClick={closeSheet} className={getMobileNavClass("/candidate/profile/security")}>Security</NextLink>
                                </>
                            )}
                        </div>

                        <div className="mt-auto border-t border-slate-100 pt-6">
                            {!isLoggedIn ? (
                                <div className="flex flex-col gap-3">
                                    <Button asChild className="w-full bg-blue-600 font-bold" onClick={closeSheet}>
                                        <NextLink href="/register">Sign Up Now</NextLink>
                                    </Button>
                                    <Button asChild variant="outline" className="w-full font-bold" onClick={closeSheet}>
                                        <NextLink href="/login">Login</NextLink>
                                    </Button>
                                </div>
                            ) : (
                                <Button variant="destructive" className="w-full font-bold gap-2" onClick={() => { logout(); closeSheet(); }}>
                                    <LogOut className="h-4 w-4" /> Logout
                                </Button>
                            )}
                        </div>
                    </SheetContent>
                </Sheet>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
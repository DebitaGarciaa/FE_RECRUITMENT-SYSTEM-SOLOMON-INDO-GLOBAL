"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import apiClient, { getToken } from "@/lib/axios"; 

const AUTH_TOKEN_KEY = "auth_token";

// --- 1. UPDATE INTERFACE DISINI ---
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  isProfileComplete?: boolean; // <--- KITA TAMBAHKAN INI (Tanda ? artinya boleh ada boleh tidak)
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  logout: () => void;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoggedIn: false,
  isLoading: true,
  logout: () => {},
  refreshUser: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    sessionStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem("user_role"); 
    setUser(null);
    setIsLoggedIn(false);
    window.dispatchEvent(new Event("storage")); 
    router.push("/login");
  };

  const fetchUserProfile = async () => {
    try {
      const response = await apiClient.get('/auth/me');
      
      // Ambil data user dari berbagai kemungkinan struktur response
      const userData = response.data.data || response.data.user || response.data;
      
      setUser({
        id: userData.id || userData.users_id || userData.userId,
        name: userData.full_name || userData.name || userData.email,
        email: userData.email,
        role: userData.role || 'candidate',
        
        // --- 2. UPDATE MAPPING DATA DISINI ---
        // Kalau Backend belum kirim status profil, kita anggap TRUE dulu biar dashboard kebuka.
        // Nanti kalau Backend sudah siap, ganti jadi: userData.is_profile_complete
        isProfileComplete: userData.isProfileComplete !== undefined ? userData.isProfileComplete : true,
      });

    } catch (error: any) {
      console.error("Gagal load profil:", error);
      
      if (error.response && (error.response.status === 401 || error.response.status === 404)) {
         logout();
      }
    }
  };

  const checkAuth = async () => {
    const token = getToken();
    if (token) {
      setIsLoggedIn(true);
      await fetchUserProfile();
    } else {
      setIsLoggedIn(false);
      setUser(null);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    checkAuth();
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, isLoading, logout, refreshUser: checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
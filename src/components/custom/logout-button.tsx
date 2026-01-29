// src/components/custom/logout-button.tsx
'use client';

import { LogOut } from 'lucide-react';
import { useAuth } from '@/providers/auth-provider';
import { useRouter } from 'next/navigation';

export function LogoutButton() {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/login');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  return (
    <button 
      onClick={handleLogout}
      className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-red-50 text-sm text-red-600 w-full text-left transition-colors font-medium hover:shadow-sm"
    >
      <LogOut className="h-4.5 w-4.5" /> Logout
    </button>
  );
}
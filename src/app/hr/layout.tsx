import React from 'react';

// Sesuaikan path import ini dengan lokasi komponen SidebarAdmin Anda
import SidebarAdmin from '@/components/custom/sidebar-admin'; 

export default function HRLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 1. CONTAINER UTAMA: Tetap h-screen dan overflow-x-hidden
    <div className="flex min-h-screen w-full bg-blue-50 font-sans overflow-x-hidden">
      
      {/* 2. SIDEBAR (STICKY & H-SCREEN) */}
      <aside className="w-64 shrink-0 sticky top-0 h-screen overflow-y-auto overflow-x-hidden border-r border-gray-200 bg-white z-30">
        <div className="flex flex-col h-full py-6"> 
          <SidebarAdmin />
        </div>
      </aside>

      {/* 3. KONTEN UTAMA (REVISI KRITIS SCROLL) */}
      {/* FIX: Tambahkan h-screen. Ini membatasi tinggi seluruh area konten 
        (termasuk padding) agar tingginya maksimal setinggi layar.
        Karena PageTalentPool menggunakan flex-1, ia akan mengisi ruang yang dibatasi ini.
      */}
      <main className="flex-1 flex flex-col min-w-0 h-screen"> 
        {children}
      </main>
      
    </div>
  );
}
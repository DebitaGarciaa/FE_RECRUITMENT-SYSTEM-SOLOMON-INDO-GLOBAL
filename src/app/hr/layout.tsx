import React from 'react';
// Pastikan path import ini benar sesuai lokasi file Anda di branch ini
import SidebarAdmin from '@/components/custom/sidebar-admin'; 

export default function HRLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 1. CONTAINER UTAMA
    // Gunakan 'min-h-screen' (bukan h-screen) agar tinggi mengikuti konten.
    // 'bg-blue-50' agar konsisten dengan halaman Candidates yang Anda buat.
    <div className="flex min-h-screen w-full bg-blue-50 font-sans">
      
      {/* 2. SIDEBAR (STICKY)
          'sticky top-0 h-screen': Kunci sidebar agar tetap diam saat layar discroll.
          'overflow-y-auto': Sidebar bisa discroll sendiri jika menu-nya panjang.
      */}
      <aside className="w-64 shrink-0 sticky top-0 h-screen border-r border-gray-200 bg-white z-30 overflow-y-auto">
        <SidebarAdmin />
      </aside>

      {/* 3. KONTEN
          'flex-1': Mengambil sisa lebar.
          JANGAN pakai 'overflow-y-auto' di sini. Biarkan scrollbar browser yang bekerja.
      */}
      <main className="flex-1 flex flex-col min-w-0">
        {children}
      </main>
      
    </div>
  );
}
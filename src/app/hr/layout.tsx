import React from 'react';

// Sesuaikan path import ini dengan lokasi komponen SidebarAdmin Anda
import SidebarAdmin from '@/components/custom/sidebar-admin'; 

export default function HRLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 1. CONTAINER UTAMA: Mencegah scroll di seluruh layar.
    <div className="flex min-h-screen w-full bg-blue-50 font-sans overflow-x-hidden">
      
      {/* 2. SIDEBAR (STICKY)
          Penambahan: overflow-x-hidden untuk mencegah konten di dalam sidebar menyebabkan scroll horizontal.
      */}
      <aside className="w-64 shrink-0 sticky top-0 h-screen overflow-y-auto overflow-x-hidden border-r border-gray-200 bg-white z-30">
        <SidebarAdmin />
      </aside>

      {/* 3. KONTEN UTAMA
          min-w-0: Penting untuk memastikan elemen flex-1 dapat menyusut dan tidak memicu overflow.
      */}
      <main className="flex-1 flex flex-col min-w-0">
        {children}
      </main>
      
    </div>
  );
}
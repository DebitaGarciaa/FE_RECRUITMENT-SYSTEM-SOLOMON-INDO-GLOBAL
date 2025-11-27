import React from 'react';

// Sesuaikan path import ini dengan lokasi komponen SidebarAdmin Anda
import SidebarAdmin from '@/components/custom/sidebar-admin'; 

export default function HRLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 1. CONTAINER UTAMA: 
    // Ubah 'min-h-screen' jadi 'h-screen' & 'overflow-hidden'.
    // Ini memastikan aplikasi pas satu layar, tidak ada scrollbar browser utama.
    <div className="flex h-screen w-full bg-blue-50 font-sans overflow-hidden">
      
      {/* 2. SIDEBAR */}
      {/* Hapus 'sticky top-0'. Cukup 'h-full' karena parent sudah h-screen. */}
      <aside className="w-64 shrink-0 h-full border-r border-gray-200 bg-white z-30 hidden md:block">
        <div className="flex flex-col h-full py-6"> 
          <SidebarAdmin />
        </div>
      </aside>

      {/* 3. KONTEN UTAMA */}
      {/* Tambahkan 'overflow-y-auto'. Ini membuat HANYA konten kanan yang bisa di-scroll. */}
      <main className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto"> 
        
        {/* WRAPPER BARU (PENTING UNTUK JARAK): 
            Tambahkan div ini dengan padding (p-6 atau p-8).
            Ini yang menjamin jarak konten ke pinggir layar selalu konsisten & rapi 
            sesuai request kamu soal "jarak".
        */}
        <div className="flex-1 p-6 md:p-8">
            {children}
        </div>

      </main>
      
    </div>
  );
}
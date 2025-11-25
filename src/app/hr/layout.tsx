import React from 'react';
// Sesuaikan path ini dengan lokasi komponen SidebarAdmin Anda
import SidebarAdmin from '@/components/custom/sidebar-admin'; 

export default function HRLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 1. Container Utama
    // 'flex': Menyusun Sidebar (kiri) dan Konten (kanan).
    // 'min-h-screen': Memastikan background terisi penuh ke bawah.
    <div className="flex min-h-screen w-full bg-slate-50 font-sans">
      
      {/* 2. Sidebar (Sticky)
          - 'sticky top-0 h-screen': Membuat sidebar tetap diam saat konten discroll.
          - 'overflow-y-auto': Sidebar punya scroll sendiri jika menunya terlalu panjang.
          - 'z-30': Memastikan sidebar ada di atas elemen lain jika terjadi tumpang tindih.
      */}
      <aside className="w-64 shrink-0 sticky top-0 h-screen overflow-y-auto border-r border-gray-200 bg-white z-30">
        <SidebarAdmin />
      </aside>

      {/* 3. Area Konten Utama
          - 'flex-1': Mengambil sisa lebar layar.
          - Tidak ada 'overflow-hidden' di sini, sehingga konten akan discroll menggunakan scrollbar browser (native).
      */}
      <main className="flex-1 flex flex-col min-w-0">
        {children}
      </main>
      
    </div>
  );
}
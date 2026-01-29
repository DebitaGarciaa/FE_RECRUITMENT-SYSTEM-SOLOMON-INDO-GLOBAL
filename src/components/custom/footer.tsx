"use client";

import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Mail, Youtube, MapPin } from "lucide-react";

// Komponen Ikon TikTok (Custom SVG)
const TiktokIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export function Footer() {
  const addressQuery = "Jl. Medokan Asri Bar. X No.N-15, Medokan Ayu, Kec. Rungkut, Surabaya, Jawa Timur 60299";
  const gmapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressQuery)}`;
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(addressQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <footer id="footer" className="bg-[#0b1e3b] text-white pt-16 pb-8 border-t border-slate-800/50">
      <div className="container mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="space-y-6">
            <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden shrink-0">
                    <Image src="/logo.png" alt="Solomon Logo" width={48} height={48} className="object-cover" />
                </div>
                <div className="flex flex-col justify-center">
                    <span className="font-bold text-lg leading-tight tracking-wide">Solomon</span>
                    <span className="font-bold text-lg leading-tight tracking-wide">Indo Global</span>
                </div>
            </div>

            <div className="flex gap-4">
               <Link href="https://www.facebook.com/bromenofficial/" target="_blank" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all"><Facebook className="h-5 w-5 text-white" /></Link>
               <Link href="https://www.tiktok.com/@bromen_id" target="_blank" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all"><TiktokIcon className="h-5 w-5 text-white" /></Link>
               <Link href="https://www.youtube.com/@BromenMedia" target="_blank" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all"><Youtube className="h-5 w-5 text-white" /></Link>
               <Link href="https://www.instagram.com/bromen.official/?hl=id" target="_blank" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all"><Instagram className="h-5 w-5 text-white" /></Link>
            </div>
            
            <div className="flex items-center gap-3 text-sm text-slate-300">
                <Mail className="h-5 w-5 text-white"/>
                <a href="mailto:hello@solomonindoglobal.com" className="hover:text-white transition-colors">hello@solomonindoglobal.com</a>
            </div>
          </div>

          <div className="md:pl-8">
            <h4 className="font-bold text-lg mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-slate-300">
              <li><Link href="/help-center" className="hover:text-white transition-colors">Help Center</Link></li>
              
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              
              <li><Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link></li>
              
              <li><Link href="/safety-guidelines" className="hover:text-white transition-colors">Safety Guidelines</Link></li>            </ul>
          </div>

          {/* KOLOM 3: Brands */}
          <div>
            <h4 className="font-bold text-lg mb-6">Brands</h4>
            <ul className="space-y-4 text-sm text-slate-300">
              <li><Link href="https://bromen.id/" target="_blank" className="hover:text-white transition-colors">Bromen</Link></li>
              <li><Link href="https://www.instagram.com/nachfordaily/" target="_blank" className="hover:text-white transition-colors">Nach</Link></li>
              <li><span className="text-slate-500 cursor-default">More to go!</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Location</h4>
            <div className="space-y-3">
                <div className="w-full h-40 bg-white p-1 rounded-lg shadow-lg overflow-hidden relative group">
                    <iframe title="Map Location" src={embedUrl} width="100%" height="100%" style={{border:0}} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="w-full h-full"></iframe>
                </div>
                <a href={gmapsLink} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 mt-3 text-xs text-slate-300 leading-relaxed hover:text-blue-300 transition-colors group">
                   <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-blue-400 group-hover:text-blue-300" />
                   <p>Jl. Medokan Asri Bar. X No.N-15, Medokan Ayu, Kec. Rungkut, Surabaya, Jawa Timur 60299</p>
                </a>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-700/50 pt-8 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} PT. Solomon Indo Global. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
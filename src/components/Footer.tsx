"use client";

import Link from "next/link";
import { useSettings } from "@/contexts/SettingsContext";

export default function Footer() {
  const { settings } = useSettings();
  return (
    <footer className="bg-zinc-900 py-12 md:py-20 text-white">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row gap-12 md:gap-16">
        <div className="w-full md:w-1/3">
          <span className="text-xl font-black text-white mb-4 block font-headline italic">FOX TRAVEL</span>
          <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-body">Kurator kendaraan premium pilihan untuk pengalaman berkendara yang tak terlupakan.</p>
          <div className="flex gap-4">
            <a className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-orange-600 transition-colors" href="#">
              <span className="material-symbols-outlined text-xl" data-icon="share">share</span>
            </a>
            <a className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-orange-600 transition-colors" href="#">
              <span className="material-symbols-outlined text-xl" data-icon="mail">mail</span>
            </a>
          </div>
        </div>
        
        <div className="w-full md:w-2/3 grid grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h4 className="font-label text-sm uppercase tracking-widest font-bold text-white mb-6">Navigasi</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-zinc-400 hover:text-white text-sm font-body transition-colors">Beranda</Link></li>
              <li><Link href="/kendaraan" className="text-zinc-400 hover:text-white text-sm font-body transition-colors">Kendaraan</Link></li>
              <li><Link href="/tentang" className="text-zinc-400 hover:text-white text-sm font-body transition-colors">Tentang Kami</Link></li>
              <li><Link href="/kontak" className="text-zinc-400 hover:text-white text-sm font-body transition-colors">Kontak</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-label text-sm uppercase tracking-widest font-bold text-white mb-6">Legalitas</h4>
            <ul className="space-y-3">
              <li><a className="text-zinc-400 hover:text-white text-sm font-body transition-colors" href="#">Privacy Policy</a></li>
              <li><a className="text-zinc-400 hover:text-white text-sm font-body transition-colors" href="#">Terms of Service</a></li>
              <li><a className="text-zinc-400 hover:text-white text-sm font-body transition-colors" href="#">Cookies Policy</a></li>
            </ul>
          </div>
          <div className="space-y-4 col-span-2 lg:col-span-1 mt-4 lg:mt-0">
            <h4 className="font-label text-sm uppercase tracking-widest font-bold text-white mb-6">Hubungi Kami</h4>
            <div className="text-sm text-zinc-400 space-y-3 font-body">
              <p className="flex items-start gap-2 max-w-xs leading-relaxed"><span className="material-symbols-outlined text-base mt-0.5 shrink-0" data-icon="location_on">location_on</span> <span className="whitespace-pre-wrap">{settings?.address || "Jakarta Selatan, Indonesia"}</span></p>
              <p className="flex items-center gap-2"><span className="material-symbols-outlined text-base" data-icon="call">call</span> {settings?.wa_number ? `+${settings.wa_number}` : "+62 812 3456 7890"}</p>
              <p className="flex items-center gap-2"><span className="material-symbols-outlined text-base" data-icon="schedule">schedule</span> Setiap Hari: 08:00 - 20:00</p>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 mt-12 md:mt-16 pt-8 border-t border-white/10">
        <p className="text-zinc-500 text-xs font-label tracking-widest uppercase">© 2024 Fox Travel Curator. All rights reserved.</p>
      </div>
    </footer>
  );
}

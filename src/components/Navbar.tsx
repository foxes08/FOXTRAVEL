"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    // Initialize state on mount
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  // Use solid white navbar if we are not on the homepage, OR if we have scrolled down
  const isSolid = !isHome || isScrolled;

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isSolid ? "bg-white/95 backdrop-blur-xl border-b border-zinc-200 shadow-sm py-3" : "bg-white/10 backdrop-blur-xl border-b border-white/10 py-5"}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8">
          <Link href="/" className={`text-2xl font-black italic tracking-tighter font-headline transition-colors relative z-50 ${isSolid ? "text-zinc-900" : "text-white"}`}>
            FOX TRAVEL
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 font-headline font-bold tracking-tight">
            <Link href="/" className={`${pathname === "/" ? "text-primary border-b-2 border-primary pb-1" : isSolid ? "text-zinc-600 hover:text-primary transition-colors" : "text-white/80 hover:text-primary transition-colors"}`}>
              Beranda
            </Link>
            <Link href="/kendaraan" className={`${pathname.startsWith("/kendaraan") ? "text-primary border-b-2 border-primary pb-1" : isSolid ? "text-zinc-600 hover:text-primary transition-colors" : "text-white/80 hover:text-primary transition-colors"}`}>
              Kendaraan
            </Link>
            <Link href="/tentang" className={`${pathname.startsWith("/tentang") ? "text-primary border-b-2 border-primary pb-1" : isSolid ? "text-zinc-600 hover:text-primary transition-colors" : "text-white/80 hover:text-primary transition-colors"}`}>
              Tentang
            </Link>
            <Link href="/testimoni" className={`${pathname.startsWith("/testimoni") ? "text-primary border-b-2 border-primary pb-1" : isSolid ? "text-zinc-600 hover:text-primary transition-colors" : "text-white/80 hover:text-primary transition-colors"}`}>
              Testimoni
            </Link>
            <Link href="/kontak" className={`${pathname.startsWith("/kontak") ? "text-primary border-b-2 border-primary pb-1" : isSolid ? "text-zinc-600 hover:text-primary transition-colors" : "text-white/80 hover:text-primary transition-colors"}`}>
              Kontak
            </Link>
          </div>

          <div className="flex items-center gap-4 relative z-50">
            {/* Desktop CTA Button */}
            <Link href="/kendaraan" className="hidden md:inline-block bg-primary hover:opacity-90 transition-all duration-300 text-white px-6 py-2.5 rounded-lg font-bold scale-95 active:scale-90 shadow-lg shadow-primary/20">
              Sewa Sekarang
            </Link>
            
            {/* Mobile Menu Toggle */}
            <button 
              className={`md:hidden p-2 rounded-lg transition-colors flex items-center justify-center ${isSolid ? "text-zinc-900 hover:bg-zinc-100" : "text-white hover:bg-white/10"}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <span className="material-symbols-outlined text-3xl">
                {isMobileMenuOpen ? "close" : "sort"}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Side Drawer Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Side Drawer Menu */}
      <div 
        className={`fixed top-0 right-0 h-full w-[85vw] max-w-sm bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden flex flex-col ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-8 border-b border-zinc-100">
          <span className="text-2xl font-black italic tracking-tighter font-headline text-zinc-900">
            FOX TRAVEL
          </span>
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-100 text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <div className="flex flex-col p-8 space-y-8 flex-1 overflow-y-auto">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className={`font-headline font-bold text-2xl flex items-center gap-4 ${pathname === "/" ? "text-primary" : "text-zinc-600 hover:text-primary transition-colors"}`}>
            <span className="material-symbols-outlined text-opacity-50">home</span>
            Beranda
          </Link>
          <Link href="/kendaraan" onClick={() => setIsMobileMenuOpen(false)} className={`font-headline font-bold text-2xl flex items-center gap-4 ${pathname.startsWith("/kendaraan") ? "text-primary" : "text-zinc-600 hover:text-primary transition-colors"}`}>
            <span className="material-symbols-outlined text-opacity-50">directions_car</span>
            Kendaraan
          </Link>
          <Link href="/tentang" onClick={() => setIsMobileMenuOpen(false)} className={`font-headline font-bold text-2xl flex items-center gap-4 ${pathname.startsWith("/tentang") ? "text-primary" : "text-zinc-600 hover:text-primary transition-colors"}`}>
            <span className="material-symbols-outlined text-opacity-50">info</span>
            Tentang
          </Link>
          <Link href="/testimoni" onClick={() => setIsMobileMenuOpen(false)} className={`font-headline font-bold text-2xl flex items-center gap-4 ${pathname.startsWith("/testimoni") ? "text-primary" : "text-zinc-600 hover:text-primary transition-colors"}`}>
            <span className="material-symbols-outlined text-opacity-50">star</span>
            Testimoni
          </Link>
          <Link href="/kontak" onClick={() => setIsMobileMenuOpen(false)} className={`font-headline font-bold text-2xl flex items-center gap-4 ${pathname.startsWith("/kontak") ? "text-primary" : "text-zinc-600 hover:text-primary transition-colors"}`}>
            <span className="material-symbols-outlined text-opacity-50">call</span>
            Kontak
          </Link>
        </div>

        <div className="p-8 border-t border-zinc-100 bg-zinc-50">
          <p className="text-zinc-500 text-sm mb-4 text-center font-medium">Sewa mobil aman dan mudah?</p>
          <Link href="/kendaraan" onClick={() => setIsMobileMenuOpen(false)} className="w-full bg-primary hover:bg-primary-fixed transition-all duration-300 text-white py-4 rounded-xl font-headline font-extrabold text-lg shadow-xl shadow-primary/20 flex items-center justify-center gap-2">
            Sewa Sekarang
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </div>
    </>
  );
}

"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useSettings } from "@/contexts/SettingsContext";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "";
  const isAdmin = pathname.startsWith("/admin");
  const { settings } = useSettings();

  if (isAdmin) {
    return <main>{children}</main>;
  }

  if (settings?.maintenance_mode) {
    return (
      <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden selection:bg-primary/30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl bg-white border border-zinc-200 p-12 rounded-3xl shadow-2xl">
          <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-8 border border-red-100 flex-shrink-0">
             <span className="material-symbols-outlined text-5xl text-red-500 animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>
               engineering
             </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-headline font-extrabold text-zinc-900 mb-6 leading-tight tracking-tight">
            Website Sedang <br/><span className="text-primary italic">Dalam Perbaikan</span>
          </h1>
          <p className="text-lg text-zinc-500 mb-10 leading-relaxed font-medium">
            FOX TRAVEL saat ini sedang dalam masa pemeliharaan sistem terpadu secara menyeluruh. Layanan pemesanan dan etalase armada ditutup sementara. Kami akan segera kembali beroperasi normal.
          </p>
          <a
            href={settings?.wa_number ? `https://wa.me/${settings.wa_number.replace(/\D/g, "")}` : "#"}
            className="inline-flex flex-wrap bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-xl font-bold font-headline text-lg items-center justify-center gap-3 shadow-lg shadow-green-500/20 transition-all hover:scale-105 active:scale-95"
          >
            <span className="material-symbols-outlined">forum</span>
            Butuh Bantuan Darurat?
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main>
        {children}
        {/* Floating WhatsApp Button */}
        <a
          className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center gap-3 group hover:pr-8 transition-all duration-300"
          href={settings?.wa_number ? `https://wa.me/${settings.wa_number.replace(/\D/g, "")}` : "#"}
          target="_blank"
        >
          <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
          </svg>
          <span className="hidden group-hover:block font-bold whitespace-nowrap overflow-hidden">
            Chat via WhatsApp
          </span>
        </a>
      </main>
      <Footer />
    </>
  );
}

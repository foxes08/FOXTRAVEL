"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/jadwal", label: "Jadwal Ketersediaan", icon: "event_upcoming" },
  { href: "/admin/armada", label: "Armada", icon: "directions_car" },
  { href: "/admin/pesan", label: "Pesan", icon: "chat_bubble" },
  { href: "/admin/testimoni", label: "Testimoni", icon: "star" },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: "settings" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [checking, setChecking] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      setChecking(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace("/admin/login");
      } else {
        setUserEmail(session.user.email ?? "");
        setChecking(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session && !isLoginPage) {
        router.replace("/admin/login");
      }
    });

    return () => subscription.unsubscribe();
  }, [router, isLoginPage]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (checking) {
    return (
      <div className="min-h-screen bg-[#f6f6f6] flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined text-4xl text-orange-600 animate-spin block mb-3">autorenew</span>
          <p className="text-zinc-500 text-sm font-body">Memeriksa sesi...</p>
        </div>
      </div>
    );
  }

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <div className="min-h-screen bg-[#f6f6f6] font-body text-zinc-900 selection:bg-orange-500/30 selection:text-orange-900">
      {/* Mobile Drawer Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 bottom-0 w-64 bg-zinc-50 border-r border-zinc-200/50 p-6 flex flex-col z-50 transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-1 mb-8 pt-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center text-white font-headline font-black italic text-xl shadow-lg shadow-orange-600/20">
              K
            </div>
            <div>
              <Link href="/admin">
                <h1 className="text-xl font-bold font-headline text-zinc-900 leading-tight tracking-tight hover:text-orange-600 transition-colors">
                  Fox Travel Admin
                </h1>
              </Link>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Panel Kontrol</p>
            </div>
          </div>
        </div>

        <nav className="flex flex-col gap-2 flex-grow overflow-y-auto hide-scrollbar">

          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive(item.href) && item.href !== "/admin/armada/tambah"
                  ? "bg-gradient-to-r from-orange-600 to-orange-400 text-white shadow-lg shadow-orange-500/20 scale-95"
                  : "text-zinc-500 hover:bg-zinc-200/50 hover:text-zinc-900 hover:translate-x-1 font-medium"
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: isActive(item.href) ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className={`text-sm tracking-wide ${isActive(item.href) ? "font-bold" : ""}`}>
                {item.label}
              </span>
            </Link>
          ))}
          
          <div className="h-px bg-zinc-200/50 my-2 mx-2"></div>
          
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-zinc-500 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all duration-200 w-full text-sm font-bold text-left group"
          >
            <span className="material-symbols-outlined transition-transform group-hover:-translate-x-1">logout</span>
            Keluar
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="lg:ml-64 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="sticky top-0 z-30 h-16 flex items-center justify-between px-6 lg:px-8 bg-[#f6f6f6]/80 backdrop-blur-xl border-b border-zinc-200/50">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-zinc-600 hover:bg-zinc-200/50 rounded-lg"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h2 className="text-lg lg:text-xl font-black italic tracking-tighter font-headline text-orange-600 hidden sm:block">
              Fox Travel Admin
            </h2>
          </div>

          <div className="flex items-center gap-4 lg:gap-6">
            <div className="hidden md:flex relative group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-[20px]">
                search
              </span>
              <input
                type="text"
                placeholder="Cari..."
                className="bg-white border-none rounded-full py-2 pl-10 pr-4 text-sm w-48 lg:w-64 focus:ring-2 focus:ring-orange-500/20 shadow-sm"
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-zinc-900 leading-none">Admin</p>
                <p className="text-[10px] text-zinc-500 truncate max-w-[100px]">{userEmail}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-bold font-headline ring-2 ring-orange-500/20">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 lg:p-10 pb-20 w-full">
          {children}
        </main>
      </div>
    </div>
  );
}

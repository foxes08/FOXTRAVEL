"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError("Email atau password salah. Silakan coba lagi.");
      setLoading(false);
    } else {
      router.push("/admin");
    }
  }

  return (
    <main className="min-h-screen flex flex-col md:flex-row bg-[#f6f6f6] font-body">
      {/* Left: Visual Panel — hidden on mobile */}
      <section className="relative hidden md:flex md:w-1/2 lg:w-3/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-800/60 to-orange-400/30 z-10" />
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHdDiko0eLp-RNWTxaOa0p5Li_NbTpQI_I0EnmeI3IT7gUIXWBlOqtNL9OY_wrAeB-KHu8rZrjEHWlYn57skJPLmuJgq1MRFh2UurLqVhyz2dP50_Fl3c9F09M6uJT0t1283uUDlgiT8L3d0vTU-peWlKQVT5LZdbIMA-ulwQBxf441Xtydx6I4Ok99V0ugE1-tOXZyZ-xxFwDa9LRwsvbIU7hsaFDCSbyUvxdSMWmw9b2HN2_Fc4zcY8qgMMt2dmzLlQOOCCMG9Q"
          alt="Fox Travel Admin"
          className="absolute inset-0 w-full h-full object-cover grayscale-[0.15]"
        />
        {/* Back to site */}
        <div className="absolute top-10 left-10 z-20">
          <Link href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-all text-sm font-label font-semibold tracking-wider">
            <span className="material-symbols-outlined text-base">arrow_back</span>
            KEMBALI KE SITUS
          </Link>
        </div>
        {/* Hero text */}
        <div className="relative z-20 flex flex-col justify-end p-16 w-full">
          <h2 className="font-headline text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tighter mb-4">
            DRIVE THE <span className="text-orange-300">FUTURE</span>.
          </h2>
          <p className="text-white/70 text-lg max-w-md font-body">
            Panel admin eksklusif untuk mengelola armada kurasi kendaraan performa tinggi FOX TRAVEL.
          </p>
        </div>
      </section>

      {/* Right: Login Form */}
      <section className="flex-1 flex flex-col justify-center items-center px-6 py-12 bg-white">
        <div className="w-full max-w-md">
          {/* Branding */}
          <div className="mb-10 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shadow-lg bg-gradient-to-br from-orange-600 to-orange-400">
                <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              </div>
              <h1 className="font-headline text-2xl font-extrabold tracking-tight text-zinc-900">Fox Travel Admin</h1>
            </div>
            <h2 className="font-headline text-3xl font-bold text-zinc-900 mb-2">Masuk ke Panel Kontrol</h2>
            <p className="text-zinc-500 font-body text-sm">Silakan masukkan kredensial administrasi Anda.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-widest" htmlFor="admin-email">
                <span className="material-symbols-outlined text-sm">person</span>
                EMAIL
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-4 bg-[#f0f1f1] border-none rounded-lg focus:ring-2 focus:ring-orange-500/40 outline-none text-zinc-900 font-body text-sm transition-all"
                placeholder="admin@kinetic.id"
              />
            </div>
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-widest" htmlFor="admin-password">
                <span className="material-symbols-outlined text-sm">lock</span>
                PASSWORD
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-4 bg-[#f0f1f1] border-none rounded-lg focus:ring-2 focus:ring-orange-500/40 outline-none text-zinc-900 font-body text-sm transition-all"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              id="admin-login-btn"
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-600 to-orange-400 text-white font-headline font-bold py-4 rounded-lg shadow-xl shadow-orange-500/20 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <><span className="material-symbols-outlined text-lg animate-spin">autorenew</span>MASUK...</>
              ) : (
                <>MASUK SEKARANG<span className="material-symbols-outlined">chevron_right</span></>
              )}
            </button>
          </form>

          {/* Mobile back link */}
          <div className="mt-10 text-center md:hidden">
            <Link href="/" className="text-zinc-400 hover:text-orange-600 transition-colors font-label text-sm font-bold inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              KEMBALI KE SITUS
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

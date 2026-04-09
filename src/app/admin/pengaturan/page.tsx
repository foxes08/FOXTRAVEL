"use client";

import { useState, useEffect } from "react";
import { useSettings } from "@/contexts/SettingsContext";
import { supabase } from "@/lib/supabase";

export default function Pengaturan() {
  const { settings, refreshSettings } = useSettings();
  
  const [profileForm, setProfileForm] = useState({
    wa_number: "",
    email: "",
    address: ""
  });
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState(false);

  const [passwordForm, setPasswordForm] = useState({
    newPassword: "",
    confirmPassword: ""
  });
  const [loadingPassword, setLoadingPassword] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [loadingMaintenance, setLoadingMaintenance] = useState(false);

  useEffect(() => {
    if (settings) {
      setProfileForm({
        wa_number: settings.wa_number || "",
        email: settings.email || "",
        address: settings.address || ""
      });
      setMaintenanceMode(settings.maintenance_mode || false);
    }
  }, [settings]);

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setLoadingProfile(true);
    
    // Simpan ke Supabase
    const { error } = await supabase
      .from("settings")
      .update({
        wa_number: profileForm.wa_number.replace(/\D/g, ""), // pastikan hanya angka yang masuk
        email: profileForm.email,
        address: profileForm.address
      })
      .eq("id", 1);
      
    if (!error) {
      await refreshSettings();
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    } else {
      alert("Gagal menyimpan profil: " + error.message);
    }
    setLoadingProfile(false);
  }

  async function handleSavePassword(e: React.FormEvent) {
    e.preventDefault();
    setPasswordError("");
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("Konfirmasi sandi tidak cocok!");
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPasswordError("Sandi terlalu pendek!");
      return;
    }

    setLoadingPassword(true);
    const { error } = await supabase.auth.updateUser({
      password: passwordForm.newPassword
    });

    if (!error) {
      setPasswordSuccess(true);
      setPasswordForm({ newPassword: "", confirmPassword: "" });
      setTimeout(() => setPasswordSuccess(false), 3000);
    } else {
      setPasswordError(error.message);
    }
    setLoadingPassword(false);
  }

  async function toggleMaintenance() {
    setLoadingMaintenance(true);
    const newValue = !maintenanceMode;
    const { error } = await supabase
      .from("settings")
      .update({ maintenance_mode: newValue })
      .eq("id", 1);
      
    if (!error) {
      setMaintenanceMode(newValue);
      await refreshSettings();
    } else {
      alert("Gagal mengubah status mode!");
    }
    setLoadingMaintenance(false);
  }

  return (
    <div className="max-w-6xl pt-4 pb-20">
      <div className="mb-10">
        <h1 className="text-3xl font-bold font-headline text-zinc-900 tracking-tight mb-2">Pengaturan Sistem</h1>
        <p className="text-zinc-500 font-medium tracking-wide">Kelola profil usaha, keamanan, dan preferensi web FOX TRAVEL secara terpadu.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Kolom Kiri: Profil Perusahaan */}
        <section className="bg-white rounded-3xl p-8 md:p-10 border border-zinc-200/60 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50/50 rounded-bl-full -z-10"></div>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined font-black">business</span>
            </div>
            <div>
              <h2 className="text-xl font-bold font-headline text-zinc-900 mb-1">Profil & Identitas Web</h2>
              <p className="text-xs text-zinc-500 font-medium leading-relaxed">Informasi kontak utama dan alamat resmi operasi perjalanan FOX TRAVEL.</p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[11px] font-black uppercase tracking-widest text-zinc-500">Koneksi WhatsApp Utama</label>
              <input required type="text" placeholder="Contoh: 62812345678" value={profileForm.wa_number} onChange={(e) => setProfileForm({...profileForm, wa_number: e.target.value})} className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200/80 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-bold text-zinc-900 transition-all outline-none" />
              <p className="text-[10px] text-zinc-400 font-medium">Full angka diawali kode negara (Misal: 62)</p>
            </div>
            <div className="space-y-2">
              <label className="block text-[11px] font-black uppercase tracking-widest text-zinc-500">Email Utama (CS)</label>
              <input required type="email" value={profileForm.email} onChange={(e) => setProfileForm({...profileForm, email: e.target.value})} className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200/80 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-bold text-zinc-900 transition-all outline-none" />
            </div>
            <div className="space-y-2">
              <label className="block text-[11px] font-black uppercase tracking-widest text-zinc-500">Alamat Kantor Fisik</label>
              <textarea required rows={4} value={profileForm.address} onChange={(e) => setProfileForm({...profileForm, address: e.target.value})} className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200/80 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-bold text-zinc-900 transition-all outline-none resize-none"></textarea>
            </div>
            
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between border-t border-zinc-100 mt-6 gap-4">
              {profileSuccess ? (
                <span className="text-sm font-bold text-green-600 flex items-center gap-2 bg-green-50 px-4 py-2 rounded-lg animate-pulse whitespace-nowrap"><span className="material-symbols-outlined text-[18px]">check_circle</span> Live Tersinkronisasi!</span>
              ) : <span></span>}
              <button disabled={loadingProfile} type="submit" className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 text-sm uppercase tracking-wider shrink-0">
                {loadingProfile ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </div>
          </form>
        </section>

        {/* Kolom Kanan: Tumpukan Keamanan & Maintenance */}
        <div className="space-y-8 flex flex-col h-full">

          {/* Sandi Admin */}
          <section className="bg-white rounded-3xl p-8 md:p-10 border border-zinc-200/60 shadow-sm space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-zinc-100 text-zinc-600 rounded-2xl flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined font-black">lock</span>
              </div>
              <div>
                <h2 className="text-xl font-bold font-headline text-zinc-900 mb-1">Keamanan Sandi Admin</h2>
                <p className="text-xs text-zinc-500 font-medium">Pergantian sandi perlindungan sistem.</p>
              </div>
            </div>

            <form onSubmit={handleSavePassword} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-[11px] font-black uppercase tracking-widest text-zinc-500">Sandi Akses Baru</label>
                  <input type="password" required value={passwordForm.newPassword} onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})} placeholder="Minimal 6 karakter" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200/80 rounded-xl focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 font-medium text-zinc-900 transition-all outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="block text-[11px] font-black uppercase tracking-widest text-zinc-500">Konfirmasi Sandi Baru</label>
                  <input type="password" required value={passwordForm.confirmPassword} onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})} placeholder="Ulangi sandi" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200/80 rounded-xl focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 font-medium text-zinc-900 transition-all outline-none" />
                </div>
              </div>
              
              {passwordError && (
                <div className="text-sm font-bold text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
                  {passwordError}
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between border-t border-zinc-100 mt-6 gap-4">
                {passwordSuccess ? (
                  <span className="text-sm font-bold text-green-600 flex items-center gap-2 bg-green-50 px-4 py-2 rounded-lg whitespace-nowrap"><span className="material-symbols-outlined text-[18px]">lock_reset</span> Terkunci Baru!</span>
                ) : <span></span>}
                <button disabled={loadingPassword} type="submit" className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-amber-600/20 transition-colors flex justify-center items-center gap-2 disabled:opacity-50 text-xs uppercase tracking-wider shrink-0">
                  {loadingPassword ? "Proses..." : "Update Sandi"}
                </button>
              </div>
            </form>
          </section>

          {/* Maintenance Mode */}
          <section className={`w-full bg-white rounded-3xl p-8 md:p-10 border shadow-sm transition-all duration-300 ${maintenanceMode ? 'border-red-200 shadow-red-900/5' : 'border-zinc-200/60'}`}>
            <div className="flex items-start gap-4 mb-6">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm transition-colors ${maintenanceMode ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                <span className="material-symbols-outlined font-black animate-pulse">{maintenanceMode ? 'coffee' : 'power'}</span>
              </div>
              <div>
                <h2 className={`text-xl font-bold font-headline mb-1 ${maintenanceMode ? 'text-red-600' : 'text-zinc-900'}`}>
                  {maintenanceMode ? 'Operasi Libur' : 'Sistem Bekerja'}
                </h2>
                <p className="text-xs text-zinc-500 font-medium leading-relaxed">
                  Tutup sementara akses pelanggan untuk melakukan pemesanan dari halaman publik.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-50 border border-zinc-100">
              <span className="text-sm font-bold text-zinc-700">Batasi Akses Publik</span>
              <button 
                type="button"
                disabled={loadingMaintenance}
                onClick={toggleMaintenance}
                className={`shrink-0 relative inline-flex h-10 w-20 items-center rounded-full transition-colors focus:outline-none disabled:opacity-50 shadow-inner ${maintenanceMode ? 'bg-red-500 hover:bg-red-600' : 'bg-zinc-300 hover:bg-zinc-400'}`}
              >
                <span className={`inline-block h-8 w-8 transform rounded-full bg-white shadow-md transition-transform duration-300 ease-in-out ${maintenanceMode ? 'translate-x-[42px]' : 'translate-x-[4px]'}`} />
              </button>
            </div>
          </section>

        </div>

      </div>
    </div>
  );
}

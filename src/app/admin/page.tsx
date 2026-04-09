"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useSettings } from "@/contexts/SettingsContext";

interface Stats {
  vehiclesTotal: number;
  vehiclesActiveToday: number;
  testimonialsPending: number;
  messagesUnread: number;
}

interface UpcomingSchedule {
  id: string;
  start_date: string;
  end_date: string;
  type: string;
  vehicles: { name: string } | null;
}

interface RecentMessage {
  id: number;
  name: string;
  message: string;
  created_at: string;
  is_read: boolean;
}

export default function AdminDashboard() {
  const { settings } = useSettings();
  const [stats, setStats] = useState<Stats>({ vehiclesTotal: 0, vehiclesActiveToday: 0, testimonialsPending: 0, messagesUnread: 0 });
  const [upcomingSchedules, setUpcomingSchedules] = useState<UpcomingSchedule[]>([]);
  const [recentMessages, setRecentMessages] = useState<RecentMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const today = new Date().toISOString().split("T")[0];

      const [vehiclesRes, activeSchedulesRes, testimoRes, messagesRes, upcomingRes, recMsgRes] = await Promise.all([
        supabase.from("vehicles").select("id", { count: "exact", head: true }),
        supabase.from("schedules").select("id", { count: "exact", head: true }).lte("start_date", today).gte("end_date", today).neq("type", "cancelled"),
        supabase.from("testimonials").select("id", { count: "exact", head: true }).eq("is_approved", false),
        supabase.from("contacts").select("id", { count: "exact", head: true }).eq("is_read", false),
        supabase.from("schedules").select("id, start_date, end_date, type, vehicles(name)").gte("end_date", today).neq("type", "cancelled").order("start_date", { ascending: true }).limit(3),
        supabase.from("contacts").select("id, name, message, created_at, is_read").order("created_at", { ascending: false }).limit(3),
      ]);

      setStats({
        vehiclesTotal: vehiclesRes.count ?? 0,
        vehiclesActiveToday: activeSchedulesRes.count ?? 0,
        testimonialsPending: testimoRes.count ?? 0,
        messagesUnread: messagesRes.count ?? 0,
      });
      setUpcomingSchedules((upcomingRes.data as any[]) ?? []);
      setRecentMessages(recMsgRes.data ?? []);
      setLoading(false);
    }
    loadData();
  }, []);

  const statCards = [
    { label: "Pesan Masuk", value: stats.messagesUnread, icon: "mark_email_unread", href: "/admin/pesan", color: "text-red-600 bg-red-100", urgent: stats.messagesUnread > 0 },
    { label: "Armada Jalan", value: stats.vehiclesActiveToday, icon: "local_shipping", href: "/admin/jadwal", color: "text-emerald-600 bg-emerald-100", urgent: false },
    { label: "Testimoni Baru", value: stats.testimonialsPending, icon: "pending_actions", href: "/admin/testimoni", color: "text-amber-600 bg-amber-100", urgent: stats.testimonialsPending > 0 },
    { label: "Inventori Total", value: stats.vehiclesTotal, icon: "garage", href: "/admin/armada", color: "text-blue-600 bg-blue-100", urgent: false },
  ];

  function getStatusLabel(type: string) {
    if (type === "maintenance") return <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded text-[10px] font-black uppercase">Servis</span>;
    if (type === "completed") return <span className="bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded text-[10px] font-black uppercase">Selesai</span>;
    return <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded text-[10px] font-black uppercase">Disewa</span>;
  }

  return (
    <div className="space-y-12 pb-20">
      
      {/* Maintenance Radar Alerts */}
      {settings?.maintenance_mode && (
        <div className="bg-red-500 text-white rounded-2xl p-4 flex items-center justify-between shadow-xl shadow-red-500/20 animate-in slide-in-from-top-10">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined animate-pulse">emergency</span>
            <div>
              <h4 className="font-bold font-headline text-sm">Mode Libur Sedang Aktif!</h4>
              <p className="text-xs text-white/80 font-medium">Halaman reservasi pelanggan saat ini ditutup. Matikan mode ini jika operasional sudah kembali normal.</p>
            </div>
          </div>
          <Link href="/admin/pengaturan" className="bg-white text-red-600 px-4 py-2 rounded-lg text-xs font-bold hover:bg-red-50 transition-colors">
            Cek Pengaturan
          </Link>
        </div>
      )}

      {/* Header Section */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl lg:text-4xl font-black font-headline tracking-tight text-zinc-900 mb-2">Ringkasan Operasional</h2>
          <p className="text-zinc-500 font-medium text-sm">Pemantauan armada, jadwal sewa, dan umpan balik FOX TRAVEL.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/jadwal" className="px-6 py-2.5 bg-zinc-900 border border-zinc-700 rounded-lg text-white font-bold hover:bg-zinc-800 transition-colors flex items-center gap-2 text-sm shadow-sm">
            <span className="material-symbols-outlined text-sm">date_range</span>
            Lihat Full Kalender
          </Link>
        </div>
      </section>

      {/* Summary Cards Bento Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="bg-white p-6 rounded-2xl shadow-sm hover:-translate-y-1 transition-transform duration-300 border border-zinc-100"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`p-3 rounded-xl ${card.color}`}>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{card.icon}</span>
              </div>
              {card.urgent && (
                <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.6)]"></span>
              )}
            </div>
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1 font-headline">{card.label}</p>
            <h3 className={`text-3xl font-black font-headline ${loading ? "text-transparent bg-zinc-200 rounded animate-pulse w-16 h-10" : "text-zinc-900"}`}>
              {loading ? "" : card.value}
            </h3>
          </Link>
        ))}
      </section>

      {/* Main Content Area - Split Intel Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Widget Penggabungan (Lg:2 Col) - Intel Operational */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 bg-zinc-900 p-2 rounded-3xl shadow-xl border border-zinc-800/50 relative">
          
          {/* Half 1: Jadwal */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md">
            <div className="flex items-center justify-between mb-6">
               <h3 className="text-white font-headline font-bold flex items-center gap-2">
                 <span className="material-symbols-outlined text-orange-500">garage</span>
                 Jadwal Ketersediaan
               </h3>
               <Link href="/admin/jadwal" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-colors"><span className="material-symbols-outlined text-sm">open_in_new</span></Link>
            </div>
            
            <div className="space-y-4">
              {loading ? (
                <div className="animate-pulse space-y-4">
                  {[1,2,3].map(i => <div key={i} className="h-16 bg-white/5 rounded-xl border border-white/5"></div>)}
                </div>
              ) : upcomingSchedules.length > 0 ? (
                upcomingSchedules.map(sc => (
                  <div key={sc.id} className="bg-white/10 border border-white/10 p-4 rounded-xl flex flex-col items-start gap-2 group hover:bg-white/15 transition-colors">
                    <div className="flex justify-between w-full">
                      <span className="text-sm font-bold text-white truncate max-w-[150px]">{sc.vehicles?.name}</span>
                      {getStatusLabel(sc.type)}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium">
                      <span className="material-symbols-outlined text-[14px]">calendar_clock</span>
                      {new Date(sc.start_date).toLocaleDateString('id-ID', {day:'numeric', month:'short'})} - {new Date(sc.end_date).toLocaleDateString('id-ID', {day:'numeric', month:'short'})}
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center flex flex-col items-center opacity-50">
                   <span className="material-symbols-outlined text-4xl text-white mb-2">free_cancellation</span>
                   <p className="text-white text-xs">Kosong, tak ada pergerakan.</p>
                </div>
              )}
            </div>
          </div>

          {/* Half 2: Pesan */}
          <div className="bg-white rounded-2xl p-6 shadow-[-10px_0_20px_rgba(0,0,0,0.1)] relative overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-6">
               <h3 className="text-zinc-900 font-headline font-bold flex items-center gap-2">
                 <span className="material-symbols-outlined text-purple-600">forum</span>
                 Pesan Terbaru
               </h3>
               <Link href="/admin/pesan" className="text-xs font-bold text-zinc-400 hover:text-purple-600 transition-colors uppercase tracking-widest">Semua</Link>
            </div>

            <div className="space-y-4 flex-1">
              {loading ? (
                <div className="animate-pulse space-y-4">
                  {[1,2,3].map(i => <div key={i} className="h-16 bg-zinc-100 rounded-xl"></div>)}
                </div>
              ) : recentMessages.length > 0 ? (
                recentMessages.map(msg => (
                  <Link href="/admin/pesan" key={msg.id} className={`block p-4 rounded-xl border transition-all ${msg.is_read ? 'bg-zinc-50 border-zinc-100 opacity-60' : 'bg-purple-50 border-purple-100 hover:shadow-md'}`}>
                    <div className="flex items-center justify-between mb-1 text-xs">
                      <span className={`font-bold ${msg.is_read ? 'text-zinc-700' : 'text-purple-900'}`}>{msg.name}</span>
                      <span className="text-zinc-400 font-medium text-[10px]">{new Date(msg.created_at).toLocaleTimeString('id-ID', {hour:'2-digit', minute:'2-digit'})}</span>
                    </div>
                    <p className={`text-xs line-clamp-1 ${msg.is_read ? 'text-zinc-500' : 'text-purple-700 font-semibold'}`}>"{msg.message}"</p>
                  </Link>
                ))
              ) : (
                <div className="py-10 text-center flex flex-col items-center opacity-50">
                   <span className="material-symbols-outlined text-4xl text-zinc-400 mb-2">drafts</span>
                   <p className="text-zinc-500 text-xs font-medium">Belum ada pelanggan mengetuk.</p>
                </div>
              )}
            </div>
          </div>
          
        </div>

        {/* Action Panel */}
        <div className="flex flex-col gap-6">
          <div className="bg-orange-50 p-6 rounded-2xl flex items-center gap-6 border border-orange-100 relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-32 h-32 bg-orange-200/50 rounded-full blur-3xl -z-10 group-hover:scale-150 transition-transform"></div>
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-orange-600 shadow-sm shrink-0">
              <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>public</span>
            </div>
            <div>
              <h4 className="font-bold text-orange-950 font-headline">Halaman Publik</h4>
              <p className="text-xs text-orange-800/70 mt-1 mb-3">Tinjau etalase utama FOX TRAVEL.</p>
              <Link href="/" target="_blank" className="text-orange-600 font-black text-[10px] uppercase tracking-widest border-b-2 border-orange-300 hover:text-orange-800 transition-colors">Buka Website</Link>
            </div>
          </div>

          <div className="flex-1 bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
            <h4 className="font-bold text-zinc-900 font-headline mb-4">Pintu Langsung</h4>
            <div className="space-y-3">
              <Link href="/admin/armada?action=add" className="flex items-center justify-between p-3 rounded-xl hover:bg-zinc-50 transition-colors border border-transparent hover:border-zinc-100 group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-600 group-hover:text-primary group-hover:bg-orange-50 transition-colors">
                    <span className="material-symbols-outlined text-sm">add_circle</span>
                  </div>
                  <span className="text-sm font-bold text-zinc-700">Daftarkan Mobil Baru</span>
                </div>
                <span className="material-symbols-outlined text-zinc-300 group-hover:text-primary transition-colors text-[20px]">chevron_right</span>
              </Link>
              <Link href="/admin/pengaturan" className="flex items-center justify-between p-3 rounded-xl hover:bg-zinc-50 transition-colors border border-transparent hover:border-zinc-100 group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-600 group-hover:text-primary group-hover:bg-orange-50 transition-colors">
                    <span className="material-symbols-outlined text-sm">settings</span>
                  </div>
                  <span className="text-sm font-bold text-zinc-700">Sistem & Sandi</span>
                </div>
                <span className="material-symbols-outlined text-zinc-300 group-hover:text-primary transition-colors text-[20px]">chevron_right</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

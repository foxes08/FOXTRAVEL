"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Vehicle {
  id: string;
  name: string;
}

interface Schedule {
  id: string;
  vehicle_id: string;
  start_date: string;
  end_date: string;
  type: string;
  notes: string;
  vehicles: { name: string } | null;
}

export default function AdminJadwal() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [editId, setEditId] = useState<string | null>(null);
  
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  const [form, setForm] = useState({
    vehicle_id: "",
    start_date: "",
    end_date: "",
    type: "rented",
    notes: "",
  });

  async function loadData() {
    // Muat jadwal
    const { data: scheduleData } = await supabase
      .from("schedules")
      .select("*, vehicles(name)")
      .order("start_date", { ascending: false });
    
    // Muat daftar kendaraan untuk dropdown
    const { data: vehicleData } = await supabase
      .from("vehicles")
      .select("id, name")
      .eq("is_available", true)
      .order("name");

    setSchedules(scheduleData ?? []);
    setVehicles(vehicleData ?? []);
    setLoading(false);
  }

  useEffect(() => { loadData(); }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    let result;
    
    if (modalMode === "add") {
      result = await supabase.from("schedules").insert([form]);
    } else {
      result = await supabase.from("schedules").update(form).eq("id", editId);
    }
    
    if (!result.error) {
      setForm({ vehicle_id: "", start_date: "", end_date: "", type: "rented", notes: "" });
      setShowModal(false);
      loadData();
    } else {
      alert("Gagal menyimpan jadwal: " + result.error.message);
    }
    setSaving(false);
  }

  function openAddModal() {
    setModalMode("add");
    setEditId(null);
    setForm({ vehicle_id: "", start_date: "", end_date: "", type: "rented", notes: "" });
    setShowModal(true);
  }

  function openEditModal(sc: Schedule) {
    setModalMode("edit");
    setEditId(sc.id);
    setForm({
      vehicle_id: sc.vehicle_id,
      start_date: sc.start_date,
      end_date: sc.end_date,
      type: sc.type,
      notes: sc.notes || "",
    });
    setShowModal(true);
  }

  function confirmDelete(id: string) {
    setShowDeleteConfirm(id);
  }

  async function executeDelete() {
    if (!showDeleteConfirm) return;
    const id = showDeleteConfirm;
    setDeleting(id);
    await supabase.from("schedules").delete().eq("id", id);
    setSchedules((s) => s.filter((x) => x.id !== id));
    setShowDeleteConfirm(null);
    setDeleting(null);
  }

  function getStatusStyle(type: string) {
    if (type === "maintenance") return "bg-red-100 text-red-700 border border-red-200";
    if (type === "completed") return "bg-emerald-100 text-emerald-700 border border-emerald-200";
    if (type === "cancelled") return "bg-zinc-100 text-zinc-700 border border-zinc-200";
    return "bg-blue-100 text-blue-700 border border-blue-200";
  }

  function getStatusLabel(type: string) {
     if (type === "maintenance") return "Servis";
     if (type === "completed") return "Selesai";
     if (type === "cancelled") return "Batal";
     return "Disewa";
  }

  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-zinc-200/50">
        <div>
          <h1 className="text-3xl font-black font-headline tracking-tight text-zinc-900 mb-2">Jadwal & Ketersediaan</h1>
          <p className="text-zinc-500 font-medium text-sm">Kelola tanggal pemesanan dan jadwal offline armada FOX TRAVEL.</p>
        </div>
        <button
          onClick={openAddModal}
          className="px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-400 text-white rounded-xl font-bold shadow-lg shadow-orange-500/20 hover:scale-[1.02] flex items-center gap-2 text-sm justify-center transition-transform"
        >
          <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
            calendar_add_on
          </span>
          Atur Jadwal Baru
        </button>
      </section>

      {/* Form Tambah Jadwal Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-[#fafafa] rounded-[2rem] w-full max-w-4xl shadow-2xl p-8 lg:p-10 border border-white/20 animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-200/50">
              <div>
                <h3 className="font-headline font-black text-2xl text-zinc-900 tracking-tight">{modalMode === "add" ? "Atur Jadwal Baru" : "Edit Jadwal Ketersediaan"}</h3>
                <p className="text-zinc-500 text-sm font-medium mt-1">Isi rentang waktu dan ubah status operasional.</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all shadow-sm">
                 <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6 overflow-y-auto pr-2">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Pilih Kendaraan *</label>
              <select
                required
                value={form.vehicle_id}
                onChange={(e) => setForm({ ...form, vehicle_id: e.target.value })}
                className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-4 py-3 text-sm text-zinc-900 font-bold focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option value="" disabled>-- Pilih Armada FOX TRAVEL --</option>
                {vehicles.map((v) => (
                  <option key={v.id} value={v.id}>{v.name}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Tanggal Mulai (Start) *</label>
              <input
                type="date"
                required
                value={form.start_date}
                onChange={(e) => setForm({ ...form, start_date: e.target.value })}
                className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-4 py-3 text-sm text-zinc-900 font-bold focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Tanggal Berakhir (End) *</label>
              <input
                type="date"
                required
                value={form.end_date}
                min={form.start_date}
                onChange={(e) => setForm({ ...form, end_date: e.target.value })}
                className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-4 py-3 text-sm text-zinc-900 font-bold focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Status Kegiatan *</label>
              <select
                required
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-4 py-3 text-sm text-zinc-900 font-bold focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option value="rented">Disewa (Memblokir Kalender)</option>
                <option value="maintenance">Perbaikan / Servis (Memblokir Kalender)</option>
                <option value="completed">Telah Selesai (Tersedia Kembali)</option>
                <option value="cancelled">Dibatalkan (Tersedia Kembali)</option>
              </select>
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Keterangan / Catatan Admin</label>
              <input
                type="text"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Cth: Disewa oleh PT. Sinar Abadi untuk operasional VIP."
                className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-4 py-3 text-sm text-zinc-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
          </div>

          <div className="flex justify-end pt-6 border-t border-zinc-200/50 mt-6 gap-3">
            <button
               type="button"
               onClick={() => setShowModal(false)}
               className="px-6 py-3 bg-white text-zinc-500 font-bold rounded-xl text-sm shadow-sm border border-zinc-200 hover:bg-zinc-50 transition-all uppercase tracking-widest"
            >
               Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-8 py-3 bg-zinc-900 text-white font-bold rounded-xl text-sm uppercase tracking-widest shadow-lg hover:bg-orange-600 hover:shadow-orange-500/20 transition-all disabled:opacity-50"
            >
              {saving ? "Menyimpan Data..." : modalMode === "add" ? "Simpan Jadwal" : "Perbarui Jadwal"}
            </button>
          </div>
        </form>
      </div>
    </div>
    )}

      {/* Tabel Daftar Jadwal (Editorial Format) */}
      <section className="bg-white rounded-2xl overflow-hidden shadow-sm border border-zinc-200/60">
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-zinc-50 border-b border-zinc-100/80">
                <th className="px-6 md:px-8 py-5 text-[10px] md:text-xs uppercase tracking-widest font-black text-zinc-400 font-headline">Armada (Mobil)</th>
                <th className="px-6 md:px-8 py-5 text-[10px] md:text-xs uppercase tracking-widest font-black text-zinc-400 font-headline">Periode Tidak Tersedia</th>
                <th className="px-6 md:px-8 py-5 text-[10px] md:text-xs uppercase tracking-widest font-black text-zinc-400 font-headline">Status</th>
                <th className="px-6 md:px-8 py-5 text-[10px] md:text-xs uppercase tracking-widest font-black text-zinc-400 font-headline">Catatan</th>
                <th className="px-6 md:px-8 py-5 text-[10px] md:text-xs uppercase tracking-widest font-black text-zinc-400 font-headline text-right">Hapus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {loading && [1, 2, 3].map((i) => (
                <tr key={i} className="animate-pulse">
                  <td className="px-6 md:px-8 py-6"><div className="h-6 w-32 bg-zinc-100 rounded-lg" /></td>
                  <td className="px-6 md:px-8 py-6"><div className="h-6 w-40 bg-zinc-100 rounded-lg" /></td>
                  <td className="px-6 md:px-8 py-6"><div className="h-6 w-20 bg-zinc-100 rounded-lg" /></td>
                  <td className="px-6 md:px-8 py-6"><div className="h-6 w-48 bg-zinc-100 rounded-lg" /></td>
                  <td className="px-6 md:px-8 py-6"><div className="h-8 w-8 bg-zinc-100 rounded-lg ml-auto" /></td>
                </tr>
              ))}
              {!loading && schedules.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-16 text-center text-zinc-400 text-sm">Belum ada armada yang diatur jadwal khususnya.</td>
                </tr>
              )}
              {!loading && schedules.map((sc) => {
                const sDate = new Date(sc.start_date).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
                const eDate = new Date(sc.end_date).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
                const isPast = new Date(sc.end_date) < new Date();
                
                return (
                  <tr key={sc.id} className={`hover:bg-zinc-50/70 transition-colors ${isPast ? "opacity-50" : ""}`}>
                    <td className="px-6 md:px-8 py-5">
                      <h4 className={`font-headline font-bold text-base ${isPast ? "line-through text-zinc-400" : "text-zinc-900"}`}>
                        {sc.vehicles?.name || "Mobil Dihapus"}
                      </h4>
                    </td>
                    <td className="px-6 md:px-8 py-5">
                      <div className="flex items-center gap-2 font-bold font-mono text-sm text-zinc-700">
                        {sDate} <span className="material-symbols-outlined text-sm text-zinc-300">arrow_right_alt</span> {eDate}
                      </div>
                    </td>
                    <td className="px-6 md:px-8 py-5">
                      <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full ${getStatusStyle(sc.type)}`}>
                        {getStatusLabel(sc.type)}
                      </span>
                    </td>
                    <td className="px-6 md:px-8 py-5">
                      <p className="text-xs font-medium text-zinc-500 line-clamp-2 max-w-[200px]">{sc.notes || "-"}</p>
                    </td>
                    <td className="px-6 md:px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(sc)}
                          className="w-10 h-10 rounded-xl hover:bg-blue-50 text-zinc-400 hover:text-blue-600 inline-flex items-center justify-center transition-colors border border-transparent hover:border-blue-200"
                          title="Edit Jadwal"
                        >
                          <span className="material-symbols-outlined text-[18px]">edit</span>
                        </button>
                        <button
                          onClick={() => confirmDelete(sc.id)}
                          className="w-10 h-10 rounded-xl hover:bg-red-50 text-zinc-400 hover:text-red-500 inline-flex items-center justify-center transition-colors border border-transparent hover:border-red-200"
                          title="Hapus / Buka Kembali Tersedia"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      {/* Modal Konfirmasi Hapus Khusus */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !deleting && setShowDeleteConfirm(null)} />
          <div className="relative bg-white rounded-3xl w-full max-w-sm shadow-2xl p-6 text-center animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 mt-2">
              <span className="material-symbols-outlined text-3xl">warning</span>
            </div>
            <h3 className="font-headline font-black text-xl text-zinc-900 mb-2">Hapus Jadwal?</h3>
            <p className="text-zinc-500 text-sm font-medium mb-8">
              Data riwayat sewa atau blokir jadwal ini akan dihapus permanen. Jadwal armada akan langsung kembali tersedia.
            </p>
            <div className="flex gap-3">
              <button
                disabled={!!deleting}
                onClick={() => setShowDeleteConfirm(null)}
                className="flex-1 py-3 bg-zinc-100 text-zinc-600 font-bold rounded-xl hover:bg-zinc-200 transition-colors disabled:opacity-50"
              >
                Batal
              </button>
              <button
                disabled={!!deleting}
                onClick={executeDelete}
                className="flex-1 py-3 bg-red-600 text-white font-bold rounded-xl shadow-lg shadow-red-500/20 hover:bg-red-700 transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
              >
                {deleting ? (
                   <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

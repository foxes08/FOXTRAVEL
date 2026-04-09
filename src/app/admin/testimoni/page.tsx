"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Testimonial {
  id: string;
  reviewer_name: string;
  reviewer_title: string | null;
  rating: number;
  content: string;
  is_approved: boolean;
  created_at: string;
}

export default function AdminTestimoni() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "pending" | "approved">("all");
  
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [editId, setEditId] = useState<string | null>(null);
  
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ reviewer_name: "", reviewer_title: "", rating: "5", content: "" });

  async function load() {
    const { data } = await supabase.from("testimonials").select("*").order("created_at", { ascending: false });
    setTestimonials(data ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function toggleApproval(id: string, current: boolean) {
    await supabase.from("testimonials").update({ is_approved: !current }).eq("id", id);
    setTestimonials((t) => t.map((x) => x.id === id ? { ...x, is_approved: !current } : x));
  }

  function confirmDelete(id: string) {
    setShowDeleteConfirm(id);
  }

  async function executeDelete() {
    if (!showDeleteConfirm) return;
    const id = showDeleteConfirm;
    setDeleting(id);
    await supabase.from("testimonials").delete().eq("id", id);
    setTestimonials((t) => t.filter((x) => x.id !== id));
    setShowDeleteConfirm(null);
    setDeleting(null);
  }

  function openAddModal() {
    setModalMode("add");
    setEditId(null);
    setForm({ reviewer_name: "", reviewer_title: "", rating: "5", content: "" });
    setShowModal(true);
  }

  function openEditModal(t: Testimonial) {
    setModalMode("edit");
    setEditId(t.id);
    setForm({
      reviewer_name: t.reviewer_name,
      reviewer_title: t.reviewer_title || "",
      rating: String(t.rating),
      content: t.content
    });
    setShowModal(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    let result;
    
    const payload: any = {
      reviewer_name: form.reviewer_name,
      reviewer_title: form.reviewer_title || null,
      rating: Number(form.rating),
      content: form.content,
    };

    if (modalMode === "add") {
      payload.is_approved = true; // Langsung tayang jika admin yang buat.
      result = await supabase.from("testimonials").insert(payload);
    } else {
      result = await supabase.from("testimonials").update(payload).eq("id", editId);
    }

    if (!result.error) {
      setForm({ reviewer_name: "", reviewer_title: "", rating: "5", content: "" });
      setShowModal(false);
      load();
    } else {
      alert("Gagal menyimpan testimoni: " + result.error.message);
    }
    setSaving(false);
  }

  const filtered = testimonials.filter((t) => {
    if (filter === "pending") return !t.is_approved;
    if (filter === "approved") return t.is_approved;
    return true;
  });

  const totalReviews = testimonials.length;
  const avgRating = totalReviews ? (testimonials.reduce((acc, t) => acc + t.rating, 0) / totalReviews).toFixed(1) : "0.0";
  const approvedCount = testimonials.filter(t => t.is_approved).length;

  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-zinc-200/50">
        <div>
          <h1 className="text-3xl font-black font-headline tracking-tight text-zinc-900 mb-2">Manajemen Testimoni</h1>
          <p className="text-zinc-500 font-medium text-sm">Kurasi pengalaman pelanggan FOX TRAVEL secara real-time.</p>
        </div>
        <div className="flex gap-4 font-headline text-sm font-bold">
          <button onClick={() => setFilter("all")} className={`pb-4 border-b-2 transition-colors ${filter === "all" ? "border-orange-600 text-orange-600" : "border-transparent text-zinc-400 hover:text-orange-500"}`}>Semua</button>
          <button onClick={() => setFilter("pending")} className={`pb-4 border-b-2 transition-colors ${filter === "pending" ? "border-orange-600 text-orange-600" : "border-transparent text-zinc-400 hover:text-orange-500"}`}>Menunggu</button>
          <button onClick={() => setFilter("approved")} className={`pb-4 border-b-2 transition-colors ${filter === "approved" ? "border-orange-600 text-orange-600" : "border-transparent text-zinc-400 hover:text-orange-500"}`}>Tayang</button>
        </div>
      </section>

      {/* Stats Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-8 rounded-2xl border border-zinc-200/60 shadow-sm flex flex-col justify-between">
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-1 font-headline">Total Reviews</p>
          <h3 className="text-4xl font-black font-headline text-zinc-900">{totalReviews}</h3>
          <div className="mt-4 flex items-center text-[11px] text-green-600 font-bold uppercase tracking-wider">
            <span className="material-symbols-outlined text-sm mr-1">trending_up</span> Database FOX TRAVEL
          </div>
        </div>
        
        <div className="bg-white p-8 rounded-2xl border border-zinc-200/60 shadow-sm flex flex-col justify-between">
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-1 font-headline">Rata-Rata Rating</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl font-black font-headline text-zinc-900">{avgRating}</h3>
            <span className="material-symbols-outlined text-orange-500 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          </div>
          <p className="mt-4 text-[11px] text-zinc-400 font-medium tracking-wide">Berdasarkan total ulasan masuk</p>
        </div>

        <div className="md:col-span-2 bg-gradient-to-br from-orange-600 to-orange-400 p-8 rounded-2xl shadow-lg shadow-orange-500/20 text-white flex justify-between items-center relative overflow-hidden group">
          <div className="z-10">
            <p className="text-white/80 text-[10px] font-black uppercase tracking-widest mb-1 font-headline">Status Tayang</p>
            <h3 className="text-3xl font-black font-headline">{approvedCount} / {totalReviews} Layak Publikasi</h3>
            <button onClick={openAddModal} className="mt-6 bg-white text-orange-600 px-5 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-orange-50 transition-colors shadow-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">add</span>
              Input Testimoni
            </button>
          </div>
          <span className="material-symbols-outlined text-8xl md:text-9xl opacity-10 absolute -right-4 -bottom-4 rotate-12 group-hover:rotate-45 group-hover:scale-110 transition-transform duration-700" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
        </div>
      </section>

      {/* Form Tambah/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-[#fafafa] rounded-[2rem] w-full max-w-4xl shadow-2xl p-8 lg:p-10 border border-white/20 animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-200/50">
              <div>
                <h3 className="font-headline font-black text-2xl text-zinc-900 tracking-tight">{modalMode === "add" ? "Input Ulasan Baru" : "Edit Ulasan Pelanggan"}</h3>
                <p className="text-zinc-500 text-sm font-medium mt-1">Ubah atau tambahkan apresiasi dari klien Anda.</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all shadow-sm">
                 <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6 overflow-y-auto pr-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Nama Pelanggan / Perusahaan *</label>
                  <input required value={form.reviewer_name} onChange={(e) => setForm(f => ({ ...f, reviewer_name: e.target.value }))} className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-4 py-3 text-sm text-zinc-900 font-bold focus:outline-none focus:ring-2 focus:ring-orange-400" placeholder="Aria Knight" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Level Jabatan / Detail Singkat</label>
                  <input value={form.reviewer_title} onChange={(e) => setForm(f => ({ ...f, reviewer_title: e.target.value }))} className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-4 py-3 text-sm text-zinc-900 font-bold focus:outline-none focus:ring-2 focus:ring-orange-400" placeholder="CEO, Studio 5" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="md:col-span-3 space-y-1.5">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex justify-between items-center block">
                    <span>Komentar / Ulasan Nyata *</span>
                    <span className="text-orange-600/70 normal-case tracking-normal font-bold">{form.content.length}/300 Max</span>
                  </label>
                  <textarea maxLength={300} required value={form.content} onChange={(e) => setForm(f => ({ ...f, content: e.target.value }))} rows={3} className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-4 py-3 text-sm text-zinc-900 font-bold focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none" placeholder="Layanan eksekutif yang sangat rapi..." />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Penilaian Bintang</label>
                  <select value={form.rating} onChange={(e) => setForm(f => ({ ...f, rating: e.target.value }))} className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-4 py-3 text-sm font-bold text-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400">
                    <option value="5">⭐⭐⭐⭐⭐</option>
                    <option value="4">⭐⭐⭐⭐</option>
                    <option value="3">⭐⭐⭐</option>
                    <option value="2">⭐⭐</option>
                    <option value="1">⭐</option>
                  </select>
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
                  {saving ? "Memproses..." : modalMode === "add" ? "Simpan Ulasan Baru" : "Perbarui Ulasan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus Khusus */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !deleting && setShowDeleteConfirm(null)} />
          <div className="relative bg-white rounded-3xl w-full max-w-sm shadow-2xl p-6 text-center animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 mt-2">
              <span className="material-symbols-outlined text-3xl">warning</span>
            </div>
            <h3 className="font-headline font-black text-xl text-zinc-900 mb-2">Hapus Testimoni?</h3>
            <p className="text-zinc-500 text-sm font-medium mb-8">
              Review dari klien ini akan diretas secara permanen dan tidak akan pernah tampil lagi.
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

      {/* Grid Iterasi Testimoni */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading && [1, 2, 3].map((i) => <div key={i} className="bg-white border border-zinc-200/60 rounded-2xl h-64 animate-pulse shadow-sm" />)}
        
        {!loading && filtered.length === 0 && (
          <div className="col-span-full border-2 border-dashed border-zinc-200 rounded-2xl p-16 text-center text-zinc-400">
            <span className="material-symbols-outlined text-4xl mb-4">rate_review</span>
            <p className="font-bold font-headline">Tidak Memiliki Ulasan Sama Sekali.</p>
          </div>
        )}

        {!loading && filtered.map((t) => (
          <div key={t.id} className={`bg-white rounded-2xl border flex flex-col justify-between overflow-hidden shadow-sm hover:-translate-y-1 transition-transform duration-300 ${!t.is_approved ? "border-red-200 bg-[#fff5f5]" : "border-zinc-200/60"}`}>
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h4 className="font-black font-headline text-lg text-zinc-900 break-words">{t.reviewer_name}</h4>
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">{t.reviewer_title || "Client"}</p>
                </div>
                <div className="flex gap-0.5 mt-1 shrink-0">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={`material-symbols-outlined text-sm ${i < t.rating ? "text-orange-500" : "text-zinc-200"}`} style={{ fontVariationSettings: i < t.rating ? "'FILL' 1" : "'FILL' 0" }}>star</span>
                  ))}
                </div>
              </div>
              <blockquote className="text-zinc-700 font-medium leading-relaxed italic text-[15px] break-words line-clamp-4">
                "{t.content}"
              </blockquote>
            </div>

            <div className="px-8 py-5 border-t border-zinc-100 flex items-center justify-between bg-zinc-50/50">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleApproval(t.id, t.is_approved)}
                  className={`w-10 h-6 rounded-full relative transition-colors cursor-pointer border ${t.is_approved ? "bg-orange-100 border-orange-200" : "bg-zinc-200 border-zinc-300"}`}
                  title={t.is_approved ? "Cabut Tayangan" : "Tayangkan di Frontpage"}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full transition-transform ${t.is_approved ? "left-[18px] bg-orange-600" : "left-1 bg-white shadow-sm"}`}></div>
                </button>
                <span className={`text-[10px] font-black uppercase tracking-widest ${t.is_approved ? "text-orange-600" : "text-zinc-400"}`}>
                  {t.is_approved ? "Tayang" : "Sembunyi"}
                </span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEditModal(t)} className="w-8 h-8 rounded-lg text-zinc-400 hover:text-blue-500 hover:bg-blue-50 flex items-center justify-center transition-colors shadow-sm bg-white border border-zinc-200" title="Edit">
                  <span className="material-symbols-outlined text-[18px]">edit</span>
                </button>
                <button onClick={() => confirmDelete(t.id)} className="w-8 h-8 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-red-50 flex items-center justify-center transition-colors shadow-sm bg-white border border-zinc-200" title="Hapus">
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

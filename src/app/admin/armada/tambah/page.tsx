"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function TambahArmada() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    type: "",
    price_per_day: "",
    image_url: "",
    features: "",
    is_available: true,
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const featuresArray = form.features
      .split(",")
      .map((f) => f.trim())
      .filter(Boolean);

    const { error } = await supabase.from("vehicles").insert({
      name: form.name,
      type: form.type,
      price_per_day: Number(form.price_per_day),
      image_url: form.image_url || null,
      features: featuresArray,
      is_available: form.is_available,
    });

    if (error) {
      setError("Gagal menyimpan. Periksa kembali data Anda: " + error.message);
      setSaving(false);
    } else {
      router.push("/admin/armada");
    }
  }

  return (
    <div className="max-w-3xl space-y-10">
      <div className="flex items-center gap-6">
        <Link href="/admin/armada" className="w-12 h-12 bg-white flex items-center justify-center rounded-2xl border border-zinc-200 shadow-sm hover:scale-105 hover:border-orange-200 hover:text-orange-600 transition-all text-zinc-500">
          <span className="material-symbols-outlined text-xl pb-0.5 pr-0.5">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-black font-headline tracking-tight text-zinc-900 mb-1">Tambah Unit Baru</h1>
          <p className="text-zinc-500 text-sm font-medium">Registrasi armada baru ke dalam sistem kurasi FOX TRAVEL.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-zinc-200/60 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Nama Kendaraan *</label>
            <input
              name="name" required value={form.name} onChange={handleChange}
              placeholder="cth: Porsche 911 Carrera S"
              className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:text-zinc-400 font-medium"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Tipe / Kategori *</label>
            <input
              name="type" required value={form.type} onChange={handleChange}
              placeholder="cth: Sport Performance"
              className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:text-zinc-400 font-medium"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Harga Sewa per Hari (Rp) *</label>
          <div className="relative">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 font-bold font-headline text-zinc-400">Rp</span>
            <input
              name="price_per_day" type="number" required value={form.price_per_day} onChange={handleChange}
              placeholder="5500000"
              className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl pl-12 pr-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all font-bold placeholder:font-medium placeholder:text-zinc-400"
            />
          </div>
          {form.price_per_day && (
            <p className="text-orange-600 text-[11px] font-bold mt-2 ml-1">
              Ditampilkan: Rp {Number(form.price_per_day).toLocaleString("id-ID")} / hari
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Media Showcase (URL Gambar Maks. Resolusi)</label>
          <input
            name="image_url" value={form.image_url} onChange={handleChange}
            placeholder="https://..."
            className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:text-zinc-400 font-medium"
          />
        </div>

        {form.image_url && (
          <div className="relative h-48 md:h-64 w-full rounded-2xl overflow-hidden border border-zinc-200 shadow-sm">
            <img src={form.image_url} alt="preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = "none")} />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-black/60 backdrop-blur text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Pratinjau Foto</span>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Fitur Teknis Kendaraan</label>
          <textarea
            name="features" value={form.features} onChange={handleChange}
            rows={4}
            placeholder="cth: 3.0L V6 Twin-Turbo, 0-100km/h in 3.4s, Ceramic Brakes"
            className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:text-zinc-400 font-medium resize-none"
          />
          <p className="text-zinc-400 text-[11px] font-medium ml-1">Gunakan koma (,) untuk memisahkan fitur.</p>
        </div>

        <div className="flex items-center gap-4 p-5 bg-orange-50/50 rounded-2xl border border-orange-100/50">
          <div className="relative flex items-center">
            <input
              type="checkbox" id="is_available" name="is_available"
              checked={form.is_available}
              onChange={handleChange}
              className="peer w-6 h-6 outline-none appearance-none rounded-md bg-white border-2 border-orange-200 checked:bg-orange-500 checked:border-orange-500 transition-colors cursor-pointer"
            />
            <span className="material-symbols-outlined text-[18px] text-white absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 peer-checked:opacity-100 scale-50 peer-checked:scale-100 transition-all">check</span>
          </div>
          <div>
            <label htmlFor="is_available" className="text-sm font-bold text-zinc-800 cursor-pointer block font-headline">Tayangkan Langsung</label>
            <p className="text-xs text-zinc-500 mt-0.5">Kendaraan siap dirental dan langsung masuk ke etalase publik.</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm font-bold px-5 py-4 rounded-xl shadow-sm">{error}</div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-zinc-100">
          <Link href="/admin/armada" className="sm:w-1/3 text-center border-2 border-zinc-200/80 text-zinc-600 font-bold py-4 rounded-xl hover:bg-zinc-50 hover:border-zinc-300 transition-all text-sm font-headline uppercase tracking-widest">
            Batal
          </Link>
          <button
            type="submit" disabled={saving}
            className="sm:w-2/3 bg-primary text-white font-bold py-4 rounded-xl transition-all text-sm font-headline uppercase tracking-widest shadow-lg shadow-orange-500/20 hover:scale-[1.02] active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 bg-gradient-to-br from-orange-600 to-orange-400"
          >
            {saving ? (
              <><span className="material-symbols-outlined text-[20px] animate-spin">autorenew</span>Memproses Data...</>
            ) : (
              <><span className="material-symbols-outlined text-[20px]">save</span>Simpan ke Database</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

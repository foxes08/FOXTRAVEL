"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function EditArmada() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [form, setForm] = useState({
    name: "", type: "", price_per_day: "", image_url: "", features: "", is_available: true,
    description: "", engine: "", transmission: "", power: "", capacity: "",
  });

  useEffect(() => {
    supabase.from("vehicles").select("*").eq("id", id).single().then(({ data }) => {
      if (data) {
        setForm({
          name: data.name,
          type: data.type,
          price_per_day: String(data.price_per_day),
          image_url: data.image_url ?? "",
          features: Array.isArray(data.features) ? data.features.join(", ") : "",
          is_available: data.is_available,
          description: data.description ?? "",
          engine: data.engine ?? "",
          transmission: data.transmission ?? "",
          power: data.power ?? "",
          capacity: data.capacity ?? "",
        });
      }
      setLoading(false);
    });
  }, [id]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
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

    const featuresArray = form.features.split(",").map((f) => f.trim()).filter(Boolean);
    let finalImageUrl = form.image_url || null;

    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2, 11)}_${Date.now()}.${fileExt}`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('vehicle-images')
        .upload(fileName, imageFile);

      if (uploadError) {
        setError("Gagal unggah foto lokal: " + uploadError.message);
        setSaving(false);
        return;
      }
      const { data: { publicUrl } } = supabase.storage.from('vehicle-images').getPublicUrl(fileName);
      finalImageUrl = publicUrl;
    }

    const { error } = await supabase.from("vehicles").update({
      name: form.name, type: form.type,
      price_per_day: Number(form.price_per_day),
      image_url: finalImageUrl,
      features: featuresArray,
      is_available: form.is_available,
      description: form.description,
      engine: form.engine,
      transmission: form.transmission,
      power: form.power,
      capacity: form.capacity,
    }).eq("id", id);

    if (error) { setError("Gagal menyimpan unit: " + error.message); setSaving(false); }
    else router.push("/admin/armada");
  }

  if (loading) return (
    <div className="flex items-center justify-center py-32">
      <span className="material-symbols-outlined text-4xl text-orange-600 animate-spin" style={{ fontVariationSettings: "'FILL' 1" }}>autorenew</span>
    </div>
  );

  return (
    <div className="max-w-3xl space-y-10">
      <div className="flex items-center gap-6">
        <Link href="/admin/armada" className="w-12 h-12 bg-white flex items-center justify-center rounded-2xl border border-zinc-200 shadow-sm hover:scale-105 hover:border-orange-200 hover:text-orange-600 transition-all text-zinc-500">
          <span className="material-symbols-outlined text-xl pb-0.5 pr-0.5">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-black font-headline tracking-tight text-zinc-900 mb-1">Edit Unit</h1>
          <p className="text-zinc-500 text-sm font-medium">Perbarui profil dan teknis kendaraan FOX TRAVEL.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-zinc-200/60 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Nama Kendaraan *</label>
            <input name="name" required value={form.name} onChange={handleChange} className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all font-medium" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Tipe / Kategori *</label>
            <input name="type" required value={form.type} onChange={handleChange} className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all font-medium" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Harga Sewa per Hari (Rp) *</label>
          <div className="relative">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 font-bold font-headline text-zinc-400">Rp</span>
            <input name="price_per_day" type="number" required value={form.price_per_day} onChange={handleChange} className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl pl-12 pr-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all font-bold placeholder:font-medium placeholder:text-zinc-400" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Deskripsi Unit *</label>
          <textarea name="description" required value={form.description} onChange={handleChange} rows={3} className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all font-medium resize-none" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Mesin *</label>
            <input name="engine" required value={form.engine} onChange={handleChange} placeholder="4.0L H6" className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all font-medium" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Transmisi *</label>
            <input name="transmission" required value={form.transmission} onChange={handleChange} placeholder="7-Speed PDK" className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all font-medium" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Tenaga *</label>
            <input name="power" required value={form.power} onChange={handleChange} placeholder="518 HP" className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all font-medium" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Kapasitas *</label>
            <input name="capacity" required value={form.capacity} onChange={handleChange} placeholder="2 Kursi" className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all font-medium" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block flex justify-between items-center">
             <span>Ganti Foto Eksterior Lokal (Media Showcase)</span>
             <span className="text-zinc-400 font-medium normal-case tracking-normal">Maks. 2MB</span>
          </label>
          <input 
             type="file" 
             accept="image/png, image/jpeg, image/webp"
             onChange={(e) => {
               if (e.target.files && e.target.files[0]) {
                 const file = e.target.files[0];
                 if (file.size > 2 * 1024 * 1024) {
                   setError("Ukuran gambar tidak boleh melebihi 2MB.");
                   return;
                 }
                 setError("");
                 setImageFile(file);
                 setForm({ ...form, image_url: URL.createObjectURL(file) });
               }
             }} 
             className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-4 py-3 text-sm font-bold text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all cursor-pointer file:mr-4 file:py-2.5 file:px-5 file:rounded-xl file:border-0 file:text-[11px] file:uppercase file:tracking-widest file:font-black file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100 placeholder:font-medium placeholder:text-zinc-400" 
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
          <textarea name="features" value={form.features} onChange={handleChange} rows={4} className="w-full bg-[#f6f6f6] border border-zinc-200/80 rounded-xl px-5 py-4 text-sm text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all font-medium resize-none" />
        </div>

        <div className="flex items-center gap-4 p-5 bg-orange-50/50 rounded-2xl border border-orange-100/50">
          <div className="relative flex items-center">
            <input type="checkbox" id="is_available" name="is_available" checked={form.is_available} onChange={handleChange} className="peer w-6 h-6 outline-none appearance-none rounded-md bg-white border-2 border-orange-200 checked:bg-orange-500 checked:border-orange-500 transition-colors cursor-pointer" />
            <span className="material-symbols-outlined text-[18px] text-white absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 peer-checked:opacity-100 transition-all">check</span>
          </div>
          <div>
            <label htmlFor="is_available" className="text-sm font-bold text-zinc-800 cursor-pointer block font-headline">Status Available (Ditayangkan)</label>
            <p className="text-xs text-zinc-500 mt-0.5">Toggle untuk menyembunyikan kendaraan ini dari publik.</p>
          </div>
        </div>

        {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm font-bold px-5 py-4 rounded-xl">{error}</div>}

        <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-zinc-100">
          <Link href="/admin/armada" className="sm:w-1/3 text-center border-2 border-zinc-200/80 text-zinc-600 font-bold py-4 rounded-xl hover:bg-zinc-50 hover:border-zinc-300 transition-all text-sm font-headline uppercase tracking-widest">
            Batal
          </Link>
          <button type="submit" disabled={saving} className="sm:w-2/3 bg-primary text-white font-bold py-4 rounded-xl transition-all text-sm font-headline uppercase tracking-widest shadow-lg shadow-orange-500/20 hover:scale-[1.02] active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 bg-gradient-to-br from-orange-600 to-orange-400">
            {saving ? <><span className="material-symbols-outlined text-[20px] animate-spin">autorenew</span>Memproses...</> : <><span className="material-symbols-outlined text-[20px]">update</span>Simpan Pembaruan</>}
          </button>
        </div>
      </form>
    </div>
  );
}

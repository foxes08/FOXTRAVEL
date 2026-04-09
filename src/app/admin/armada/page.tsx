"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

interface Vehicle {
  id: string;
  name: string;
  brand?: string;
  type: string;
  price_per_day: number;
  image_url: string | null;
  is_available: boolean;
  created_at: string;
  description?: string;
  engine?: string;
  transmission?: string;
  power?: string;
  capacity?: string;
  features?: string[];
  year?: number;
  plate_number?: string;
}

function formatPrice(price: number) {
  if (price >= 1_000_000) return `Rp ${(price / 1_000_000).toFixed(1).replace(".0", "")}jt`;
  return `Rp ${(price / 1000).toFixed(0)}rb`;
}

export default function AdminArmada() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<"all" | "available" | "offline">("all");

  // Modal State
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [editId, setEditId] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<Vehicle | null>(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [form, setForm] = useState({
    name: "", brand: "Toyota", type: "LMPV", price_per_day: "", image_url: "", features: "", is_available: true,
    description: "", engine: "", transmission_type: "Matic", transmission_gear: "", power: "", capacity: "",
    year: "", plate_number: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  }

  async function handleSubmitForm(e: React.FormEvent) {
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

    const payload = {
      name: form.name,
      brand: form.brand,
      type: form.type,
      price_per_day: Number(form.price_per_day),
      image_url: finalImageUrl,
      features: featuresArray,
      is_available: form.is_available,
      description: form.description,
      engine: form.engine,
      transmission: `${form.transmission_type} ${form.transmission_gear}`.trim(),
      power: form.power,
      capacity: form.capacity,
      year: form.year ? Number(form.year) : null,
      plate_number: form.plate_number || null,
    };

    if (modalMode === "add") {
       const { data: newVehicle, error: err } = await supabase.from("vehicles").insert(payload).select().single();
       if (err) {
         setError("Gagal menyimpan ke database: " + err.message);
         setSaving(false);
         return;
       }
       setVehicles([newVehicle as Vehicle, ...vehicles]);
    } else {
       const { data: updatedVehicle, error: err } = await supabase.from("vehicles").update(payload).eq("id", editId).select().single();
       if (err) {
         setError("Gagal menyimpan ke database: " + err.message);
         setSaving(false);
         return;
       }
       setVehicles(vehicles.map((v) => v.id === editId ? (updatedVehicle as Vehicle) : v));
    }

    closeModal();
  }

  function openAddModal() {
    setModalMode("add");
    setEditId(null);
    setForm({ name: "", brand: "Toyota", type: "LMPV", price_per_day: "", image_url: "", features: "", is_available: true, description: "", engine: "", transmission_type: "Matic", transmission_gear: "", power: "", capacity: "", year: "", plate_number: "" });
    setImageFile(null);
    setError("");
    setShowModal(true);
  }

  function openEditModal(v: Vehicle) {
    let tType = "Matic";
    let tGear = "";
    if (v.transmission) {
      const parts = v.transmission.split(" ");
      if (parts.length > 1) {
        tType = parts[0];
        tGear = parts.slice(1).join(" ");
      } else {
        tType = v.transmission;
      }
    }
    
    setModalMode("edit");
    setEditId(v.id);
    setForm({
      name: v.name,
      brand: v.brand || "Toyota",
      type: v.type,
      price_per_day: String(v.price_per_day),
      image_url: v.image_url || "",
      features: v.features ? v.features.join(", ") : "",
      is_available: v.is_available,
      description: v.description || "",
      engine: v.engine || "",
      transmission_type: tType,
      transmission_gear: tGear,
      power: v.power || "",
      capacity: v.capacity || "",
      year: v.year ? String(v.year) : "",
      plate_number: v.plate_number || ""
    });
    setImageFile(null);
    setError("");
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setSaving(false);
  }

  async function loadVehicles() {
    const { data } = await supabase.from("vehicles").select("*").order("created_at", { ascending: false });
    setVehicles((data as Vehicle[]) ?? []);
    setLoading(false);
  }

  useEffect(() => { 
    loadVehicles(); 
    if (typeof window !== "undefined" && window.location.search.includes("action=add")) {
      openAddModal();
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  async function toggleAvailability(id: string, current: boolean) {
    await supabase.from("vehicles").update({ is_available: !current }).eq("id", id);
    setVehicles((v) => v.map((x) => x.id === id ? { ...x, is_available: !current } : x));
  }

  function confirmDeleteVehicle(v: Vehicle) {
    setShowDeleteConfirm(v);
  }

  async function executeDelete() {
    if (!showDeleteConfirm) return;
    const id = showDeleteConfirm.id;
    setDeleting(id);
    await supabase.from("vehicles").delete().eq("id", id);
    setVehicles((v) => v.filter((x) => x.id !== id));
    setDeleting(null);
    setShowDeleteConfirm(null);
  }

  const availableCount = vehicles.filter(v => v.is_available).length;
  
  const filteredVehicles = vehicles.filter(v => {
    if (filterStatus === "available") return v.is_available;
    if (filterStatus === "offline") return !v.is_available;
    return true;
  });

  return (
    <div className="space-y-12 relative">
      {/* Page Header Asymmetry */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="text-orange-600 font-bold tracking-[0.2em] text-[10px] md:text-xs uppercase">Premium Fleet Control</span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mt-2 leading-[0.9] font-headline text-zinc-900">
            MANAJEMEN<br/><span className="text-zinc-300">ARMADA</span>
          </h1>
          <p className="mt-4 md:mt-6 text-zinc-500 text-sm md:text-base leading-relaxed max-w-lg font-body">
            Eksplorasi koleksi kendaraan performa tinggi. Kelola ketersediaan mobil dan tampilkan kendaraan terbaik ke pelanggan.
          </p>
        </div>
        <div className="flex gap-3 md:gap-4 shrink-0">
          <button className="px-5 md:px-8 py-3 md:py-4 bg-white text-zinc-700 font-bold rounded-xl shadow-sm border border-zinc-200 flex items-center gap-2 hover:bg-zinc-50 transition-all text-sm group">
            <span className="material-symbols-outlined text-[20px] group-hover:text-orange-600 transition-colors">filter_list</span>
            Filters
          </button>
          <button
            onClick={openAddModal}
            className="px-5 md:px-8 py-3 md:py-4 bg-gradient-to-br from-orange-600 to-orange-400 text-white font-bold rounded-xl shadow-lg shadow-orange-500/20 flex items-center gap-2 active:scale-95 hover:-translate-y-1 transition-all text-sm"
          >
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
            Unit Baru
          </button>
        </div>
      </section>

      {/* Status Overview Chips */}
      <section className="flex flex-wrap gap-2 md:gap-3">
        <button 
           onClick={() => setFilterStatus("all")}
           className={`px-5 md:px-6 py-2 font-bold rounded-full text-xs font-headline border shadow-sm transition-colors cursor-pointer ${filterStatus === "all" ? "bg-orange-100 text-orange-800 border-orange-200" : "bg-white text-zinc-500 border-zinc-200 hover:bg-zinc-50"}`}>
          Semua ({vehicles.length})
        </button>
        <button 
           onClick={() => setFilterStatus("available")}
           className={`px-5 md:px-6 py-2 font-bold rounded-full text-xs font-headline border shadow-sm transition-colors cursor-pointer ${filterStatus === "available" ? "bg-emerald-100 text-emerald-800 border-emerald-200" : "bg-white text-zinc-500 border-zinc-200 hover:bg-zinc-50"}`}>
          Katalog Aktif ({availableCount})
        </button>
        <button 
           onClick={() => setFilterStatus("offline")}
           className={`px-5 md:px-6 py-2 font-bold rounded-full text-xs font-headline border shadow-sm transition-colors cursor-pointer ${filterStatus === "offline" ? "bg-zinc-800 text-white border-zinc-700" : "bg-white text-zinc-500 border-zinc-200 hover:bg-zinc-50"}`}>
          Draft ({vehicles.length - availableCount})
        </button>
      </section>

      {/* Fleet Table (Editorial Style) */}
      <section className="bg-white rounded-2xl overflow-hidden shadow-sm border border-zinc-200/60">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-zinc-50 border-b border-zinc-100/80">
                <th className="px-6 md:px-8 py-5 text-[10px] md:text-xs uppercase tracking-widest font-black text-zinc-400 font-headline w-2/5">Unit Detail</th>
                <th className="px-6 md:px-8 py-5 text-[10px] md:text-xs uppercase tracking-widest font-black text-zinc-400 font-headline hidden md:table-cell">Kategori</th>
                <th className="px-6 md:px-8 py-5 text-[10px] md:text-xs uppercase tracking-widest font-black text-zinc-400 font-headline hidden lg:table-cell">Harga Harian</th>
                <th className="px-6 md:px-8 py-5 text-[10px] md:text-xs uppercase tracking-widest font-black text-zinc-400 font-headline">Status</th>
                <th className="px-6 md:px-8 py-5 text-[10px] md:text-xs uppercase tracking-widest font-black text-zinc-400 font-headline text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {loading && [1, 2, 3].map((i) => (
                <tr key={i} className="animate-pulse">
                  <td className="px-6 md:px-8 py-6"><div className="h-16 bg-zinc-100 rounded-xl" /></td>
                  <td className="px-6 md:px-8 py-6 hidden md:table-cell"><div className="h-6 w-24 bg-zinc-100 rounded-lg" /></td>
                  <td className="px-6 md:px-8 py-6 hidden lg:table-cell"><div className="h-6 w-20 bg-zinc-100 rounded-lg" /></td>
                  <td className="px-6 md:px-8 py-6"><div className="h-8 w-20 bg-zinc-100 rounded-full" /></td>
                  <td className="px-6 md:px-8 py-6"><div className="h-8 w-16 bg-zinc-100 rounded-lg ml-auto" /></td>
                </tr>
              ))}
              {!loading && filteredVehicles.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-zinc-400 text-sm">Belum ada kendaraan dalam kategori ini.</td>
                </tr>
              )}
              {!loading && filteredVehicles.map((v) => (
                <tr key={v.id} className="hover:bg-zinc-50/70 transition-colors group">
                  <td className="px-4 md:px-8 py-4 md:py-6">
                    <div className="flex items-center gap-4 md:gap-5">
                      <div className="relative w-20 h-14 md:w-28 md:h-20 rounded-xl overflow-hidden bg-zinc-100 shrink-0 border border-zinc-200/50">
                        {v.image_url ? (
                          <img
                            src={v.image_url}
                            alt={v.name}
                            className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-zinc-300">
                            <span className="material-symbols-outlined text-[24px]">directions_car</span>
                          </div>
                        )}
                      </div>
                      <div>
                        <h4 className="font-headline font-bold text-zinc-900 text-base md:text-lg mb-0.5 group-hover:text-orange-600 transition-colors flex items-center gap-2">
                           {v.name}
                        </h4>
                        <div className="flex gap-2 items-center">
                          <p className="text-[10px] md:text-xs text-zinc-400 font-bold uppercase tracking-wider">{v.type} {v.year ? `• ${v.year}` : ""}</p>
                          {v.plate_number && (
                            <span className="px-1.5 py-0.5 border border-zinc-200 bg-zinc-50 rounded text-[9px] font-black font-mono tracking-widest text-zinc-600">
                              {v.plate_number}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 md:px-8 py-6 font-mono text-sm font-bold text-zinc-600 hidden md:table-cell uppercase bg-transparent">
                     {v.type.split(" ")[0]}
                  </td>
                  <td className="px-6 md:px-8 py-6 hidden lg:table-cell">
                    <p className="text-base font-black text-orange-600 font-headline">{formatPrice(v.price_per_day)}</p>
                  </td>
                  <td className="px-6 md:px-8 py-6">
                    <button
                      onClick={() => toggleAvailability(v.id, v.is_available)}
                      className={`px-3 md:px-4 py-1.5 md:py-2 text-[10px] font-black uppercase tracking-wider rounded-full border border-transparent hover:scale-105 transition-all w-28 md:w-32 text-center ${
                        v.is_available
                          ? "bg-emerald-50 text-emerald-600 shadow-sm shadow-emerald-500/10 hover:border-emerald-200"
                          : "bg-zinc-100 text-zinc-400 hover:text-zinc-600 hover:border-zinc-300"
                      }`}
                    >
                      {v.is_available ? "Katalog Aktif" : "Draft"}
                    </button>
                  </td>
                  <td className="px-4 md:px-8 py-6 text-right">
                    <div className="flex justify-end gap-1.5 md:gap-2">
                      <button
                        onClick={() => openEditModal(v)}
                        className="p-2 md:p-3 hover:bg-orange-50 text-zinc-400 hover:text-orange-600 border border-transparent hover:border-orange-200/50 rounded-xl transition-all"
                        title="Edit Unit"
                      >
                        <span className="material-symbols-outlined text-[20px]">edit_square</span>
                      </button>
                      <button
                        onClick={() => confirmDeleteVehicle(v)}
                        disabled={deleting === v.id}
                        className="p-2 md:p-3 hover:bg-red-50 text-zinc-400 hover:text-red-600 border border-transparent hover:border-red-200/50 rounded-xl transition-all"
                        title="Hapus Unit"
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          {deleting === v.id ? "autorenew" : "delete"}
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modal Tambah/Edit Unit */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm" onClick={closeModal} />
          <div className="relative bg-white rounded-[2rem] w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden ring-1 ring-zinc-200 animate-in fade-in zoom-in-95 duration-200">
             {/* Header */}
             <div className="p-6 md:p-8 border-b border-zinc-100 flex items-center justify-between shrink-0 bg-white z-10">
               <div>
                 <h2 className="text-2xl font-black font-headline text-zinc-900 mb-1">
                   {modalMode === "add" ? "Tambah Unit Baru" : "Detail Edit Kendaraan"}
                 </h2>
                 <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">
                   {modalMode === "add" ? "Registrasi Armada FOX TRAVEL" : "Perbarui Spesifikasi"}
                 </p>
               </div>
               <button onClick={closeModal} className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500 hover:bg-zinc-200 hover:text-zinc-900 transition-colors">
                 <span className="material-symbols-outlined">close</span>
               </button>
             </div>
             {/* Body */}
             <div className="p-6 md:p-8 overflow-y-auto flex-1 bg-zinc-50/50 relative">
                <form id="addVehicleForm" onSubmit={handleSubmitForm} className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Nama Kendaraan *</label>
                      <input name="name" required value={form.name} onChange={handleChange} placeholder="cth: Alphard" className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm font-bold text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:font-medium placeholder:text-zinc-400" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Merek *</label>
                      <select name="brand" required value={form.brand} onChange={handleChange} className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm font-bold text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 cursor-pointer">
                        <option value="Toyota">Toyota</option>
                        <option value="Honda">Honda</option>
                        <option value="Daihatsu">Daihatsu</option>
                        <option value="Mitsubishi">Mitsubishi</option>
                        <option value="Suzuki">Suzuki</option>
                        <option value="Nissan">Nissan</option>
                        <option value="Hyundai">Hyundai</option>
                        <option value="Wuling">Wuling</option>
                        <option value="Isuzu">Isuzu</option>
                        <option value="Mercedes-Benz">Mercedes-Benz</option>
                        <option value="BMW">BMW</option>
                        <option value="Jeep">Jeep</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Kategori / Tipe *</label>
                      <select name="type" required value={form.type} onChange={handleChange} className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm font-bold text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 cursor-pointer">
                        <option value="LMPV">LMPV (Avanza, Xpander)</option>
                        <option value="Premium MPV">Premium MPV (Alphard)</option>
                        <option value="Compact SUV">Compact SUV (HR-V, Creta)</option>
                        <option value="Medium SUV">Medium SUV (CR-V, Fortuner)</option>
                        <option value="Big SUV">Big SUV (Land Cruiser)</option>
                        <option value="City Car">City Car (Brio, Agya)</option>
                        <option value="Hatchback">Hatchback (Yaris, Swift)</option>
                        <option value="Sedan">Sedan</option>
                        <option value="Minibus">Minibus / Microbus (Hiace)</option>
                        <option value="Commercial">Komersil / Pick Up</option>
                        <option value="Sports Car">Sports Car</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Harga Sewa per Hari (Rp) *</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold font-headline text-zinc-400">Rp</span>
                        <input name="price_per_day" type="number" required value={form.price_per_day} onChange={handleChange} placeholder="5500000" className="w-full bg-white border border-zinc-200 rounded-xl pl-12 pr-4 py-3 text-sm font-black text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:font-medium placeholder:text-zinc-400" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Tahun Produksi</label>
                      <input name="year" type="number" required value={form.year} onChange={handleChange} placeholder="2024" className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm font-bold text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:font-medium placeholder:text-zinc-400" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block text-red-500">Plat Nomor (Rahasia Admin) *</label>
                      <input name="plate_number" type="text" required value={form.plate_number} onChange={handleChange} placeholder="B 1234 KIN" className="w-full bg-white border border-red-200 rounded-xl px-4 py-3 text-sm font-bold font-mono text-zinc-900 focus:outline-none focus:border-red-400 focus:ring-4 focus:ring-red-500/10 transition-all placeholder:font-medium placeholder:text-zinc-400 uppercase" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Deskripsi Unit *</label>
                    <textarea name="description" required value={form.description} onChange={handleChange} rows={3} placeholder="Ceritakan pengalaman dan karakter berkendara mobil ini..." className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3.5 text-sm font-bold text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:font-medium placeholder:text-zinc-400 resize-none" />
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Isi Mesin (Tanpa CC) *</label>
                      <input name="engine" type="number" required value={form.engine} onChange={handleChange} placeholder="cth: 1000" className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm font-bold text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:font-medium placeholder:text-zinc-400" />
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Transmisi & Gigi *</label>
                      <div className="flex gap-2">
                         <select name="transmission_type" required value={form.transmission_type} onChange={handleChange as any} className="w-1/2 bg-white border border-zinc-200 rounded-xl px-2 py-3 text-sm font-bold text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 cursor-pointer">
                           <option value="Matic">Matic</option>
                           <option value="Manual">Manual</option>
                         </select>
                         <input name="transmission_gear" type="number" required value={form.transmission_gear} onChange={handleChange} placeholder="Gigi" className="w-1/2 bg-white border border-zinc-200 rounded-xl px-3 py-3 text-sm font-bold text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:font-medium placeholder:text-zinc-400 text-center" />
                      </div>
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Isi Tenaga (Tanpa HP) *</label>
                      <input name="power" type="number" required value={form.power} onChange={handleChange} placeholder="cth: 800" className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm font-bold text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:font-medium placeholder:text-zinc-400" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Isi Kursi (Tanpa Kursi) *</label>
                      <input name="capacity" type="number" required value={form.capacity} onChange={handleChange} placeholder="cth: 7" className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm font-bold text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:font-medium placeholder:text-zinc-400" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block flex justify-between items-center">
                      <span>{modalMode === "add" ? "File Foto Lokal (Media Showcase)" : "Ganti Foto Lokal"}</span>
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
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-sm font-bold text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all cursor-pointer file:mr-4 file:py-2.5 file:px-5 file:rounded-xl file:border-0 file:text-[11px] file:uppercase file:tracking-widest file:font-black file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100" 
                    />
                  </div>

                  {form.image_url && (
                    <div className="relative h-40 w-full rounded-2xl overflow-hidden border border-zinc-200 shadow-sm bg-white p-2">
                      <div className="w-full h-full rounded-xl overflow-hidden relative">
                        <img src={form.image_url} alt="preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = "none")} />
                        <div className="absolute top-3 left-3 px-3 py-1 bg-black/60 backdrop-blur text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Pratinjau</div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black font-headline text-zinc-500 uppercase tracking-widest block">Fitur Teknis Kendaraan</label>
                    <textarea name="features" value={form.features} onChange={handleChange} rows={3} placeholder="Pemisah koma. cth: 3.0L V6 Twin-Turbo, 0-100km/h 3s" className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3.5 text-sm font-bold text-zinc-900 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:font-medium placeholder:text-zinc-400 resize-none" />
                  </div>

                  {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm font-bold px-5 py-4 rounded-xl shadow-sm flex items-center gap-2"><span className="material-symbols-outlined">error</span> {error}</div>}
                  
                </form>
             </div>
             {/* Footer */}
             <div className="p-6 md:px-8 md:py-6 border-t border-zinc-100 bg-white flex items-center justify-between shrink-0 z-10">
                <div className="flex items-center gap-3">
                  <div className="relative flex items-center justify-center">
                    <input type="checkbox" id="is_available_modal" name="is_available" checked={form.is_available} onChange={handleChange} className="peer w-5 h-5 outline-none appearance-none rounded bg-zinc-100 border border-zinc-300 checked:bg-orange-500 checked:border-orange-500 transition-colors cursor-pointer" />
                    <span className="material-symbols-outlined text-[14px] text-white absolute pointer-events-none opacity-0 peer-checked:opacity-100 scale-50 peer-checked:scale-100 transition-all">check</span>
                  </div>
                  <label htmlFor="is_available_modal" className="text-xs font-black text-zinc-700 cursor-pointer uppercase tracking-widest">Tayang Langsung</label>
                </div>
                
                <div className="flex gap-3">
                  <button type="button" onClick={closeModal} className="px-5 py-2.5 font-bold text-zinc-500 hover:bg-zinc-100 rounded-xl uppercase tracking-widest text-[11px] transition-colors">Batal</button>
                  <button type="submit" form="addVehicleForm" disabled={saving} className="px-6 py-2.5 bg-zinc-900 text-white font-black rounded-xl text-[11px] uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 disabled:opacity-50 transition-all flex items-center gap-2">
                    {saving ? <><span className="material-symbols-outlined text-[16px] animate-spin">autorenew</span>Memproses...</> : <><span className="material-symbols-outlined text-[16px]">save</span>Simpan Profil</>}
                  </button>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* SweetAlert-style Custom Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm" onClick={() => setShowDeleteConfirm(null)} />
           <div className="relative bg-white rounded-3xl w-full max-w-sm flex flex-col items-center p-8 text-center shadow-2xl animate-in zoom-in-95 duration-200">
             <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-5">
               <span className="material-symbols-outlined text-3xl">warning</span>
             </div>
             <h3 className="text-xl font-black font-headline text-zinc-900 mb-2">Hapus Armada?</h3>
             <p className="text-sm font-medium text-zinc-500 mb-8 max-w-[250px]">
               Anda akan menghapus permanen <strong>{showDeleteConfirm.name}</strong>. Semua data spesifikasi akan ikut terhapus.
             </p>
             <div className="flex gap-3 w-full">
               <button onClick={() => setShowDeleteConfirm(null)} className="flex-1 py-3.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-600 font-bold rounded-xl text-xs uppercase tracking-widest transition-colors">
                 Batal
               </button>
               <button onClick={executeDelete} disabled={deleting === showDeleteConfirm.id} className="flex-1 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs uppercase tracking-widest transition-colors shadow-lg shadow-red-600/20 flex justify-center items-center gap-2">
                 {deleting === showDeleteConfirm.id ? <span className="material-symbols-outlined animate-spin text-[16px]">autorenew</span> : null}
                 Ya, Hapus
               </button>
             </div>
           </div>
        </div>
      )}
    </div>
  );
}

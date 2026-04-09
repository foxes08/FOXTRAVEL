"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface Vehicle {
  id: string;
  name: string;
  brand?: string;
  type: string;
  price_per_day: number;
  image_url: string | null;
  features: string[];
  is_available: boolean;
  year?: number;
}

interface Schedule {
  vehicle_id: string;
  start_date: string;
  end_date: string;
  type: string;
}

function formatPrice(price: number) {
  if (price >= 1_000_000) return `Rp ${(price / 1_000_000).toFixed(1).replace('.0', '')}jt`;
  return `Rp ${(price / 1000).toFixed(0)}rb`;
}

function getInitials(name: string) {
  return name.split(' ')[0];
}

export default function ClientKendaraanList({
  vehicles,
  schedules,
}: {
  vehicles: Vehicle[];
  schedules: Schedule[];
}) {
  const searchParams = useSearchParams();

  const [startDate, setStartDate] = useState(searchParams?.get("start_date") || "");
  const [endDate, setEndDate] = useState(searchParams?.get("end_date") || "");
  const [filterBrand, setFilterBrand] = useState("Semua");
  const [filterType, setFilterType] = useState(searchParams?.get("type") || "Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const brands = ["Semua", "Toyota", "Honda", "Daihatsu", "Mitsubishi", "Suzuki", "Nissan", "Hyundai", "Wuling", "Isuzu", "Mercedes-Benz", "BMW", "Jeep", "Lainnya"];
  const types = ["Semua", "LMPV", "Premium MPV", "Compact SUV", "Medium SUV", "Big SUV", "City Car", "Hatchback", "Sedan", "Minibus", "Commercial", "Sports Car"];

  function isUnavailable(vehicleId: string) {
    if (!startDate || !endDate) return false;
    
    const userStart = new Date(startDate).getTime();
    const userEnd = new Date(endDate).getTime();

    if (userStart > userEnd) return false;

    return schedules.some(s => {
      if (s.vehicle_id !== vehicleId) return false;
      if (s.type === "completed" || s.type === "cancelled") return false;
      
      const sStart = new Date(s.start_date).getTime();
      const sEnd = new Date(s.end_date).getTime();
      
      return Math.max(userStart, sStart) <= Math.min(userEnd, sEnd);
    });
  }

  const filteredVehicles = useMemo(() => {
    return vehicles.filter(v => {
       if (!v.is_available) return false;
       if (isUnavailable(v.id)) return false;
       
       const matchBrand = filterBrand === "Semua" || v.brand === filterBrand;
       const matchType = filterType === "Semua" || v.type === filterType;
       const matchSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase());
       return matchBrand && matchType && matchSearch;
    });
  }, [vehicles, filterBrand, filterType, searchQuery, startDate, endDate, schedules]);

  return (
    <section className="max-w-7xl mx-auto px-8">
      {/* Date Navigation Bar */}
      <div className="bg-white p-6 md:p-8 border border-zinc-200 shadow-xl shadow-zinc-200/50 rounded-3xl mb-12 flex flex-col md:flex-row items-center gap-6 justify-between transition-all group hover:border-orange-200 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-orange-600 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="flex-1 w-full relative z-10 flex flex-col md:flex-row gap-6 md:gap-10 items-center">
          <div className="w-full md:w-auto">
            <h3 className="font-headline font-black text-xl text-zinc-900 mb-1">Cek Ketersediaan</h3>
            <p className="text-zinc-500 font-medium text-xs">Pilih rentang tanggal untuk melihat status aktual armada.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto flex-1">
            <div className="flex-1 w-full bg-[#f6f6f6] border border-zinc-200/60 rounded-xl px-4 py-3 relative">
              <label className="text-[10px] font-black uppercase text-zinc-500 tracking-widest block mb-1">Pengambilan</label>
              <input 
                type="date" 
                value={startDate}
                min={new Date().toISOString().split('T')[0]} 
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-transparent text-sm font-bold text-zinc-900 focus:outline-none appearance-none cursor-pointer" 
              />
            </div>
            <span className="material-symbols-outlined text-zinc-300 rotate-90 sm:rotate-0">arrow_forward</span>
            <div className="flex-1 w-full bg-[#f6f6f6] border border-zinc-200/60 rounded-xl px-4 py-3 relative">
              <label className="text-[10px] font-black uppercase text-zinc-500 tracking-widest block mb-1">Pengembalian</label>
              <input 
                type="date" 
                value={endDate}
                min={startDate || new Date().toISOString().split('T')[0]}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-transparent text-sm font-bold text-zinc-900 focus:outline-none appearance-none cursor-pointer" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Brand & Category Filters & Text Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between w-full">
         <div className="relative w-full md:w-80">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-zinc-400">search</span>
            <input 
               type="text" 
               placeholder="Cari nama unit..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="pl-12 pr-4 py-3 bg-white border border-zinc-200 rounded-xl text-sm font-bold text-zinc-900 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 w-full shadow-sm hover:border-zinc-300 transition-all placeholder:font-medium placeholder:text-zinc-400"
            />
         </div>
         
         <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto items-center">
           <span className="text-[10px] font-black uppercase text-zinc-400 tracking-widest hidden sm:inline-block mr-2">Cepat: </span>
           <select value={filterBrand} onChange={(e) => setFilterBrand(e.target.value)} className="pl-4 pr-10 py-3 bg-white border border-zinc-200 rounded-xl text-sm font-bold text-zinc-600 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 cursor-pointer w-full sm:w-48 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23A1A1AA%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_1rem_center] bg-[length:12px] shadow-sm hover:border-zinc-300 transition-all">
              {brands.map(b => <option key={b} value={b}>{b === "Semua" ? "Semua Merk" : b}</option>)}
           </select>
           <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="pl-4 pr-10 py-3 bg-white border border-zinc-200 rounded-xl text-sm font-bold text-zinc-600 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 cursor-pointer w-full sm:w-48 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23A1A1AA%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_1rem_center] bg-[length:12px] shadow-sm hover:border-zinc-300 transition-all">
              {types.map(t => <option key={t} value={t}>{t === "Semua" ? "Semua Kategori" : t}</option>)}
           </select>
         </div>
      </div>

      {vehicles.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-zinc-100">
          <span className="material-symbols-outlined text-5xl text-zinc-300 mb-4 block">directions_car</span>
          <h3 className="font-headline font-bold text-zinc-400 text-xl mb-2">Belum Ada Armada</h3>
          <p className="text-zinc-400 text-sm">Data kendaraan akan muncul di sini setelah ditambahkan melalui panel admin.</p>
        </div>
      )}

      {vehicles.length > 0 && filteredVehicles.length === 0 && (
        <div className="text-center py-24 bg-white rounded-[2rem] border border-dashed border-zinc-200">
          <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="material-symbols-outlined text-4xl text-zinc-400">search_off</span>
          </div>
          <h3 className="font-headline font-black text-zinc-900 text-2xl mb-3">Kendaraan Tidak Ditemukan</h3>
          <p className="text-zinc-500 text-sm max-w-md mx-auto mb-8 font-medium leading-relaxed">
            Yahh... sepertinya kriteria idaman Anda terlalu spesifik atau mobil sedang dibooking orang lain. Coba geser tanggal pemesanan, atau jelajahi koleksi merek dan kategori keren kami yang lain!
          </p>
          <button 
             onClick={() => {
                setSearchQuery("");
                setFilterBrand("Semua");
                setFilterType("Semua");
                setStartDate("");
                setEndDate("");
             }}
             className="px-6 py-2.5 bg-zinc-900 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-orange-600 transition-colors shadow-lg shadow-zinc-900/10"
          >
             Reset Filter Pencarian
          </button>
        </div>
      )}

      {vehicles.length > 0 && filteredVehicles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((vehicle) => {
            return (
              <div key={vehicle.id} className="group relative bg-white rounded-3xl overflow-hidden border border-zinc-100 hover:border-orange-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-2 transition-all duration-500 flex flex-col">
                <div className="aspect-[4/3] overflow-hidden relative bg-zinc-100">
                  {vehicle.image_url ? (
                    <img
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      src={vehicle.image_url}
                      alt={vehicle.name}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-6xl text-zinc-300">directions_car</span>
                    </div>
                  )}
                  <div className="absolute top-5 right-5">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur text-[10px] font-black uppercase tracking-widest rounded-lg border border-white/20 shadow-sm text-zinc-800">
                      {getInitials(vehicle.name)}
                    </span>
                  </div>
                </div>
                
                <div className="relative p-7 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-lg md:text-xl font-headline font-extrabold text-zinc-900 group-hover:text-orange-600 transition-colors flex items-center gap-2">
                        {vehicle.name}
                        {vehicle.year && <span className="text-[10px] font-bold bg-zinc-100 text-zinc-500 px-1.5 py-0.5 rounded-md leading-none">{vehicle.year}</span>}
                      </h3>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-zinc-500 text-[10px] bg-zinc-100 px-2 py-1 rounded font-bold uppercase tracking-widest">{vehicle.brand || "Umum"}</span>
                        <span className="text-zinc-500 text-[10px] bg-zinc-100 px-2 py-1 rounded font-bold uppercase tracking-widest">{vehicle.type}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto pt-6 border-t border-zinc-100 flex items-center justify-between">
                    <div>
                      <span className="block text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Mulai Dari</span>
                      <span className="text-zinc-900 font-black text-xl leading-none block font-headline">{formatPrice(vehicle.price_per_day)}</span>
                      <span className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1">/ hari</span>
                    </div>

                    <a href={`https://wa.me/6281234567890?text=Halo%20FOX TRAVEL,%20saya%20tertarik%20menyewa%20${vehicle.name}${startDate ? `%20untuk%20tanggal%20${startDate}%20sampai%20${endDate}` : ''}`} target="_blank" rel="noreferrer" className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-white hover:bg-orange-600 hover:scale-110 hover:-rotate-12 transition-all shadow-lg shadow-zinc-900/20 relative z-30">
                      <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                    </a>
                  </div>
                </div>
                <Link className="absolute inset-0 z-10" href={`/kendaraan/${vehicle.id}`} />
              </div>
            );
          })}
        </div>
      )}

      {vehicles.length > 0 && (
        <div className="mt-20 text-center">
          <p className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em]">
             FOX TRAVEL Premium Garage © {new Date().getFullYear()}
          </p>
        </div>
      )}
    </section>
  );
}

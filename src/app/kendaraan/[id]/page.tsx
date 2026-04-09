import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function VehicleDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // Fetch Vehicle Data
  const { data: vehicle, error } = await supabase
    .from("vehicles")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !vehicle) {
    console.error("Fetch Error Detail:", error);
    notFound();
  }

  const isCurrentlyAvailable = vehicle.is_available;

  // Formatting currency
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const whatsappMessage = `Halo FOX TRAVEL, saya tertarik menyewa ${vehicle.name}. Apakah unit masih tersedia untuk dipesan?`;

  return (
    <div className="pt-24 pb-20 bg-[#f8f9fa] min-h-screen">
      {/* Detail Navigation */}
      <div className="max-w-7xl mx-auto px-8 py-6 mb-4">
        <Link href="/kendaraan" className="inline-flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-orange-600 transition-colors uppercase tracking-widest">
           <span className="material-symbols-outlined text-[18px]">arrow_back</span>
           Kembali ke Katalog
        </Link>
      </div>

      {/* Hero Gallery Section */}
      <section className="max-w-7xl mx-auto px-8 mb-12 md:mb-16">
        <div className="w-full relative overflow-hidden rounded-[2rem] shadow-2xl shadow-zinc-200/50 group bg-zinc-100 aspect-[4/3] md:aspect-[21/9]">
          {vehicle.image_url ? (
            <img alt={vehicle.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" src={vehicle.image_url} />
          ) : (
            <div className="w-full h-full flex justify-center items-center">
               <span className="material-symbols-outlined text-6xl text-zinc-300">directions_car</span>
            </div>
          )}
        </div>
      </section>

      {/* Product Content Area */}
      <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-2">
          {/* Header Info */}
          <div className="mb-10">
            <div className="flex items-center gap-4 mb-5">
              <span className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase border ${isCurrentlyAvailable ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-red-50 text-red-600 border-red-200"}`}>
                {isCurrentlyAvailable ? "Tersedia" : "Sedang Disewa/Servis"}
              </span>
              <div className="flex items-center gap-1.5 text-zinc-400">
                <span className="text-[10px] font-bold uppercase tracking-widest bg-zinc-100 px-3 py-1.5 rounded-full">{vehicle.type}</span>
                {vehicle.year && (
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-zinc-100 px-3 py-1.5 rounded-full">{vehicle.year}</span>
                )}
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-black font-headline tracking-tighter text-zinc-900 mb-6 leading-none group">
              {vehicle.name}
            </h1>
            <p className="text-lg md:text-xl text-zinc-500 max-w-2xl leading-relaxed font-medium">
              {vehicle.description || "Pengalaman berkendara murni dengan performa premium. Rasakan sensasi terbaik di jalan raya."}
            </p>
          </div>

          {/* Bento Grid Specifications */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 hover:border-orange-200 hover:shadow-lg hover:-translate-y-1 transition-all group">
              <span className="material-symbols-outlined text-orange-400 mb-3 text-[28px] group-hover:scale-110 transition-transform">speed</span>
              <div className="text-[10px] text-zinc-400 font-black uppercase tracking-widest mb-1.5">Mesin</div>
              <div className="font-bold text-base md:text-lg text-zinc-900">{vehicle.engine ? `${vehicle.engine} cc` : "-"}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 hover:border-orange-200 hover:shadow-lg hover:-translate-y-1 transition-all group">
              <span className="material-symbols-outlined text-orange-400 mb-3 text-[28px] group-hover:scale-110 transition-transform">settings_input_component</span>
              <div className="text-[10px] text-zinc-400 font-black uppercase tracking-widest mb-1.5">Transmisi</div>
              <div className="font-bold text-base md:text-lg text-zinc-900">{vehicle.transmission ? `${vehicle.transmission} Speed` : "-"}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 hover:border-orange-200 hover:shadow-lg hover:-translate-y-1 transition-all group">
              <span className="material-symbols-outlined text-orange-400 mb-3 text-[28px] group-hover:scale-110 transition-transform">local_fire_department</span>
              <div className="text-[10px] text-zinc-400 font-black uppercase tracking-widest mb-1.5">Tenaga</div>
              <div className="font-bold text-base md:text-lg text-zinc-900">{vehicle.power ? `${vehicle.power} HP` : "-"}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 hover:border-orange-200 hover:shadow-lg hover:-translate-y-1 transition-all group">
              <span className="material-symbols-outlined text-orange-400 mb-3 text-[28px] group-hover:scale-110 transition-transform">chair</span>
              <div className="text-[10px] text-zinc-400 font-black uppercase tracking-widest mb-1.5">Kapasitas</div>
              <div className="font-bold text-base md:text-lg text-zinc-900">{vehicle.capacity ? `${vehicle.capacity} Kursi` : "-"}</div>
            </div>
          </div>

          {/* Detailed Specs (Features Array converted to List) */}
          {vehicle.features && vehicle.features.length > 0 && (
            <div className="space-y-8 bg-white p-8 md:p-10 rounded-[2rem] border border-zinc-100 shadow-sm">
              <h3 className="text-2xl font-black font-headline text-zinc-900">Fitur & Kelengkapan Ekstra</h3>
              <div className="grid md:grid-cols-2 gap-y-5 gap-x-12">
                {vehicle.features.map((feature: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-4 py-3 border-b border-zinc-50 last:border-0 md:last:border-b">
                    <span className="material-symbols-outlined text-orange-500 mt-0.5 text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <span className="font-bold text-zinc-700 leading-snug">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Booking Sidebar */}
        <aside className="sticky top-32 space-y-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-2xl shadow-zinc-200/50 border border-zinc-100">
            <div className="mb-8 text-center lg:text-left">
              <div className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Sewa Harian Mulai Dari</div>
              <div className="flex items-baseline justify-center lg:justify-start gap-2">
                <span className="text-5xl font-black text-zinc-900 tracking-tighter font-headline">{formatPrice(vehicle.price_per_day)}</span>
              </div>
            </div>

            {isCurrentlyAvailable ? (
              <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-xl mb-8 border border-emerald-100">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-sm shadow-emerald-500"></div>
                <p className="text-xs font-bold text-emerald-900 uppercase tracking-widest">Unit Siap Disewa</p>
              </div>
            ) : (
              <div className="flex items-center gap-3 p-4 bg-red-50 rounded-xl mb-8 border border-red-100">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm shadow-red-500"></div>
                <p className="text-xs font-bold text-red-900 uppercase tracking-widest">Sedang Digunakan</p>
              </div>
            )}

            <a 
              href={`https://wa.me/628123456789?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank" rel="noreferrer"
              className={`flex items-center justify-center gap-3 w-full py-5 rounded-2xl font-black font-headline text-sm md:text-base uppercase tracking-widest transition-all shadow-xl ${
                isCurrentlyAvailable 
                  ? "bg-gradient-to-r from-zinc-900 to-zinc-800 text-white hover:scale-[1.02] active:scale-95 shadow-zinc-900/20" 
                  : "bg-zinc-100 text-zinc-400 pointer-events-none"
              }`}
            >
              <span className="material-symbols-outlined">{isCurrentlyAvailable ? "chat" : "lock"}</span>
              {isCurrentlyAvailable ? "Sewa via WhatsApp" : "Jadwal Penuh"}
            </a>
            
            <p className="text-center text-[10px] font-bold text-zinc-400 mt-6 leading-relaxed uppercase tracking-wider">
              *Syarat & Ketentuan Berlaku.
            </p>
          </div>

          {/* Secondary Visual Context */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl text-center border border-zinc-100 shadow-sm">
              <span className="material-symbols-outlined text-orange-400 mb-2 text-[28px]">verified_user</span>
              <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Asuransi Premium</div>
            </div>
            <div className="bg-white p-5 rounded-2xl text-center border border-zinc-100 shadow-sm">
              <span className="material-symbols-outlined text-orange-400 mb-2 text-[28px]">support_agent</span>
              <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Bantuan 24 Jam</div>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

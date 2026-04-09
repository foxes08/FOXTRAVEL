import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: cars } = await supabase.from('vehicles').select('*').eq('is_available', true).limit(3);
  const { data: settings } = await supabase.from('settings').select('*').eq('id', 1).single();

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Full Width Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            alt="Premium Sports Car"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqPHlvMPi16MRzLnzbo8gAIwJbZhW_JY8vBFPbaKa3sOFyUBTkFfip6Oc_n0oTVAKa2ZWi16vMc8TCSGRk5NMV7Zr3TCU44-D5mAnwVKAkfNP1v9evP8U2zNzSfg3xVd_7fe2RCXI8KhopVAqul4a58a4ZnXVnzBJpuvFJ0DAI-CC_PYt3-Ls-N_tQuq8z1ZwPqQc6PbptHe4z9VJpXEtGGnLdGCxB_IJA2_ObEjvr3QxOnbkAY0tPggQdqdCfwHLZa9RTJy1zM3s"
          />
          {/* Dark Overlay for Legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full py-20">
          <div className="max-w-3xl mb-12 pt-12 md:pt-0">
            <h1 className="text-6xl md:text-8xl font-headline font-extrabold tracking-tighter text-white leading-[0.9] mb-8">
              Sewa Kendaraan <span className="text-primary italic">Termudah</span> & Terlengkap
            </h1>
            <p className="text-white/80 text-xl max-w-xl mb-10 font-body leading-relaxed">
              Rasakan pengalaman liburan yang menyenangkan dengan armada terawat kami. Perjalanan bersama orang-orang tersayang dimulai dari sini.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/kendaraan" className="bg-primary text-on-primary px-10 py-4 rounded-lg font-bold text-lg shadow-2xl shadow-primary/40 hover:bg-primary-fixed transition-all hover:-translate-y-1 inline-block">
                Lihat Armada
              </Link>
              <Link href="/tentang" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all hover:-translate-y-1 inline-block">
                Tentang Kami
              </Link>
            </div>
          </div>
          {/* Booking Widget */}
          <form action="/kendaraan" method="GET" className="w-full bg-white/10 backdrop-blur-2xl border border-white/20 p-6 rounded-2xl shadow-2xl mt-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-primary-fixed-dim uppercase tracking-widest font-label ml-1">
                  Tipe Kendaraan
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/50" data-icon="directions_car">
                    directions_car
                  </span>
                  <select name="type" className="w-full bg-white/10 border-white/20 text-white pl-10 pr-4 py-3 rounded-xl focus:ring-primary focus:border-primary appearance-none font-medium">
                    <option className="bg-zinc-900" value="">Semua Tipe</option>
                    <option className="bg-zinc-900" value="LMPV">LMPV</option>
                    <option className="bg-zinc-900" value="Premium MPV">Premium MPV</option>
                    <option className="bg-zinc-900" value="Compact SUV">Compact SUV</option>
                    <option className="bg-zinc-900" value="Medium SUV">Medium SUV</option>
                    <option className="bg-zinc-900" value="City Car">City Car</option>
                    <option className="bg-zinc-900" value="Sedan">Sedan</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" data-icon="keyboard_arrow_down">
                    keyboard_arrow_down
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-primary-fixed-dim uppercase tracking-widest font-label ml-1">
                  Tanggal Ambil
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/50" data-icon="calendar_today">
                    calendar_today
                  </span>
                  <input name="start_date" className="w-full bg-white/10 border-white/20 text-white pl-10 pr-4 py-3 rounded-xl focus:ring-primary focus:border-primary font-medium" type="date" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-primary-fixed-dim uppercase tracking-widest font-label ml-1">
                  Tanggal Kembali
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/50" data-icon="event_repeat">
                    event_repeat
                  </span>
                  <input name="end_date" className="w-full bg-white/10 border-white/20 text-white pl-10 pr-4 py-3 rounded-xl focus:ring-primary focus:border-primary font-medium" type="date" required />
                </div>
              </div>
              <div className="flex items-end">
                <button type="submit" className="cursor-pointer w-full bg-primary hover:bg-primary-fixed text-on-primary py-3.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined" data-icon="search">search</span>
                  Cek Ketersediaan
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tight text-on-surface mb-4">Armada Pilihan</h2>
              <p className="text-on-surface-variant font-body">Varian kendaraan andalan keluarga dan rombongan wisata untuk menemani tujuan rekreasi Anda dengan aman.</p>
            </div>
            <Link className="text-primary font-bold flex items-center gap-2 group" href="/kendaraan">
              Lihat Semua
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cars?.map((car: any) => (
              <div key={car.id} className="bg-surface-container-lowest p-5 rounded-xl group hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between">
                <div>
                  <div className="aspect-[16/10] overflow-hidden rounded-lg mb-6 bg-zinc-100 flex items-center justify-center">
                    {car.image_url ? (
                      <img alt={car.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={car.image_url} />
                    ) : (
                      <span className="material-symbols-outlined text-4xl text-zinc-300">directions_car</span>
                    )}
                  </div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold font-headline mb-1 truncate max-w-[200px]" title={car.name}>{car.name}</h3>
                      <p className="text-on-surface-variant text-sm font-label uppercase tracking-wider">{car.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center flex-wrap gap-4 py-4 border-y border-outline-variant/10 text-on-surface-variant text-sm">
                    {car.features?.slice(0, 3).map((feat: string, i: number) => (
                      <span key={i} className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-base">check_circle</span> {feat}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex justify-between items-center">
                  <p className="text-lg font-black text-primary font-headline">
                    {car.price_per_day >= 1_000_000 ? `Rp ${(car.price_per_day / 1_000_000).toFixed(1).replace('.0', '')}jt` : `Rp ${(car.price_per_day / 1000).toFixed(0)}rb`}
                    <span className="text-xs text-on-surface-variant font-normal">/hari</span>
                  </p>
                  <a href={`/kendaraan/${car.id}`} className="p-2 flex items-center justify-center rounded-full border border-outline/20 hover:bg-primary hover:text-on-primary transition-colors">
                    <span className="material-symbols-outlined">chevron_right</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Benefits */}
      <section className="py-32 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img alt="Interior" className="w-full h-64 object-cover rounded-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEwyyL76quQXuBHG38co-iDC24vfM6kQ3LDd_e9mtLv0TLmuCsIza6lUOrOgFLS8PjGC1ieDppJxcXzg_AZcELJYvbSv5Rl35dxiyQQrPPusdRVwfu5eTaA8xx3EPwqj61y1P0C02v__-4IgeMIfhTZkNG1F6ynyDYYgkL7FmBCjmD5-oMrtH2IgZfM-jJE4QQmTezUCP7IPM6J2tEMZHHZ9xADN67rh7jruUQobcB2WIHEGdrudD_-HjGrmQjpfJIGONRZBvOmlw" />
                <div className="bg-primary p-8 rounded-xl text-on-primary">
                  <p className="text-5xl font-black mb-2">10+</p>
                  <p className="font-label text-xs uppercase tracking-widest opacity-80">Tahun Pengalaman</p>
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="bg-surface-container-highest p-8 rounded-xl">
                  <p className="text-4xl font-black mb-2">500+</p>
                  <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant">Klien Puas</p>
                </div>
                <img alt="Car Detail" className="w-full h-64 object-cover rounded-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCND7aIxFqz7K-UdwhiR1MMZKFfmonSdOt9POmqg9k2WFM5EsRpa2VULe85sgcza9_5m-MVq0OxLxmqCgfTWQCRA_G7pPzdkx2-BGPPQt6JbItEI1PiMOlDtp37yRoYcjMB2j4tZy27PcXe0kx9m7WrfTdIgqBH7IBe_4rJe5lHlKi8_MdA1GVP4_1w2F9EhkVVRlEIOufY2Qer8kf24Ok3bOJMDS25Je1jwL0YSx9DVji1fTICJ9m0HyNrI7upPVaOj19KVSFCX9E" />
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tight text-on-surface mb-8 leading-tight">Mengapa Memilih Layanan Fox Travel?</h2>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 shrink-0 bg-primary-container/20 rounded-full flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined" data-icon="verified_user">verified_user</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 font-headline">Keamanan Terjamin</h4>
                  <p className="text-on-surface-variant leading-relaxed">Seluruh unit kami telah melewati inspeksi ketat dan dilengkapi asuransi komprehensif.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 shrink-0 bg-primary-container/20 rounded-full flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined" data-icon="schedule">schedule</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 font-headline">Layanan 24/7</h4>
                  <p className="text-on-surface-variant leading-relaxed">Tim bantuan kami siap membantu Anda kapanpun dan dimanapun Anda membutuhkan.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 shrink-0 bg-primary-container/20 rounded-full flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined" data-icon="sell">sell</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 font-headline">Harga Transparan</h4>
                  <p className="text-on-surface-variant leading-relaxed">Tanpa biaya tersembunyi. Apa yang Anda lihat di aplikasi adalah yang Anda bayar.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Rent */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-8 text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tight text-on-surface mb-4">Proses Sewa Mudah</h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">Hanya dalam tiga langkah praktis, keluarga Anda sudah siap berwisata menggunakan mobil impian.</p>
        </div>
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-[40px] left-[16.66%] right-[16.66%] h-px border-t-2 border-dashed border-outline-variant/30 -z-10"></div>
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 bg-primary/10 rounded-2xl shadow-lg flex items-center justify-center text-primary mb-8 border border-primary/20">
              <span className="material-symbols-outlined text-5xl" data-icon="car_rental">car_rental</span>
            </div>
            <span className="text-primary font-black text-sm font-label mb-2">STEP 01</span>
            <h3 className="text-2xl font-bold font-headline mb-4">Pilih Armada</h3>
            <p className="text-on-surface-variant leading-relaxed text-center">Jelajahi koleksi kami dan pilih kendaraan yang paling sesuai dengan kebutuhan Anda.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 bg-primary/10 rounded-2xl shadow-lg flex items-center justify-center text-primary mb-8 border border-primary/20">
              <span className="material-symbols-outlined text-5xl" data-icon="chat_bubble">chat_bubble</span>
            </div>
            <span className="text-primary font-black text-sm font-label mb-2">STEP 02</span>
            <h3 className="text-2xl font-bold font-headline mb-4">Hubungi Kami</h3>
            <p className="text-on-surface-variant leading-relaxed text-center">Konfirmasi ketersediaan dan detail penyewaan melalui admin WhatsApp kami.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 bg-primary/10 rounded-2xl shadow-lg flex items-center justify-center text-primary mb-8 border border-primary/20">
              <span className="material-symbols-outlined text-5xl" data-icon="speed">speed</span>
            </div>
            <span className="text-primary font-black text-sm font-label mb-2">STEP 03</span>
            <h3 className="text-2xl font-bold font-headline mb-4">Berangkat</h3>
            <p className="text-on-surface-variant leading-relaxed text-center">Unit akan disiapkan sesuai jadwal atau diantar langsung ke titik penjemputan wisata Anda.</p>
          </div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="pb-32 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="bg-zinc-900 rounded-3xl p-12 lg:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl">
            
            <div className="relative z-10 max-w-2xl text-center md:text-left">
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs block mb-4 border border-primary/20 px-3 py-1 rounded-full w-fit mx-auto md:mx-0 bg-primary/5">Pesan Langsung</span>
              <h2 className="text-4xl md:text-5xl font-headline font-extrabold text-white leading-tight mb-6">
                Butuh Kendaraan Dalam <span className="text-primary italic">Jumlah Banyak?</span>
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Menyiapkan perjalanan study tour, liburan akbar keluarga, hingga acara kantor yang membutuhkan mobilisasi banyak peserta? Tim Fox Travel siap menyiapkan penawaran sewa rombongan untuk Anda. Cukup satu klik untuk berkonsultasi via WhatsApp.
              </p>
            </div>
            
            <div className="relative z-10 shrink-0">
              <a href={settings?.wa_number ? `https://wa.me/${settings.wa_number.replace(/\D/g, "")}` : "#"} target="_blank" className="group flex items-center justify-center gap-4 bg-[#25D366] text-white px-8 py-5 rounded-xl hover:opacity-90 hover:scale-105 transition-all shadow-xl shadow-green-500/20 active:scale-95">
                <span className="material-symbols-outlined text-3xl" data-icon="chat">chat</span>
                <div className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-widest opacity-80 mb-0.5">Respon 24/7</span>
                  <span className="block font-headline font-bold text-lg leading-none">WhatsApp Kami</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

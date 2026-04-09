import { supabase } from '@/lib/supabase';

interface Testimonial {
  id: string;
  reviewer_name: string;
  reviewer_title: string | null;
  rating: number;
  content: string;
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 text-primary">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rating ? 'opacity-100' : 'opacity-20'}>★</span>
      ))}
    </div>
  );
}

export default async function Testimoni() {
  const { data: testimonials, error } = await supabase
    .from('testimonials')
    .select('*')
    .eq('is_approved', true)
    .order('created_at', { ascending: false });

  return (
    <div className="pt-32 pb-20 min-h-screen">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm block mb-4">Pengalaman Klien</span>
            <h1 className="font-headline font-extrabold text-6xl lg:text-7xl leading-[1.1] tracking-tighter text-on-surface mb-8">
              Cerita<br/>
              <span className="text-primary italic">Perjalanan</span> Mereka.
            </h1>
            <p className="text-on-surface-variant text-xl max-w-md leading-relaxed">
              Membentuk kenangan tak terlupakan. Dengarkan langsung pengalaman asli keluarga liburan, instansi, dan rombongan perjalanan bersama FOX TRAVEL.
            </p>
          </div>
          <div className="relative h-[400px] bg-zinc-100 rounded-3xl overflow-hidden shadow-2xl skew-y-2 hover:skew-y-0 transition-transform duration-700 border border-zinc-200">
            <img className="w-full h-full object-cover grayscale opacity-80" src="/alphard.jpg" alt="Armada Alphard" />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/40 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Testimonial Bento Grid */}
      <section className="max-w-7xl mx-auto px-8 mb-32">

        {error && (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-5xl text-zinc-300 mb-4 block">error</span>
            <p className="text-zinc-500">Gagal memuat testimoni. Silakan coba lagi.</p>
          </div>
        )}

        {!error && (!testimonials || testimonials.length === 0) && (
          <div className="text-center py-20 border-2 border-dashed border-zinc-200 rounded-3xl">
            <span className="material-symbols-outlined text-5xl text-zinc-300 mb-4 block">rate_review</span>
            <h3 className="font-headline font-bold text-zinc-400 text-xl mb-2">Belum Ada Testimoni</h3>
            <p className="text-zinc-400 text-sm">Ulasan dari klien akan muncul di sini setelah disetujui admin.</p>
          </div>
        )}

        {testimonials && testimonials.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              {/* All testimonial cards have uniform design */}
              {(testimonials as Testimonial[]).map((t) => (
                  <div key={t.id} className="h-[400px] bg-zinc-50 p-10 rounded-3xl shadow-sm border border-zinc-200 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="flex gap-1 text-primary mb-6 text-lg"><StarRating rating={t.rating} /></div>
                      <p className="text-zinc-600 leading-relaxed mb-8 italic line-clamp-6">"{t.content}"</p>
                    </div>
                    <div>
                      <h4 className="font-headline font-bold text-zinc-900">{t.reviewer_name}</h4>
                      {t.reviewer_title && <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">{t.reviewer_title}</p>}
                    </div>
                  </div>
              ))}

              {/* Static stat card at end */}
              <div className="h-[400px] bg-primary text-white p-10 md:p-12 rounded-3xl shadow-xl shadow-primary/20 flex flex-col justify-center items-center text-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.1),transparent)] pointer-events-none"></div>
                <span className="material-symbols-outlined text-6xl mb-6 opacity-80 group-hover:scale-125 transition-transform">travel_explore</span>
                <p className="font-headline font-bold text-2xl lg:text-3xl leading-snug mb-8 relative z-10">
                  Lebih dari 95% pelanggan keluarga kami merekomendasikan layanan Fox Travel pada kerabat terdekatnya.
                </p>
                <div className="flex gap-4 items-center opacity-80">
                  <span className="w-12 h-px bg-white"></span>
                  <span className="text-xs uppercase tracking-[0.2em] font-bold">Data Internal FOX TRAVEL</span>
                  <span className="w-12 h-px bg-white"></span>
                </div>
              </div>

            </div>

            <div className="mt-16 text-center">
              <p className="text-zinc-400 text-xs font-bold uppercase tracking-[0.2em]">
                Menampilkan {testimonials.length} Ulasan Terverifikasi
              </p>
            </div>
          </>
        )}
      </section>

      {/* Trust / CTA */}
      <section className="max-w-7xl mx-auto px-8 mb-10">
        <div className="bg-zinc-900 rounded-3xl py-20 px-10 relative overflow-hidden flex flex-col items-center text-center shadow-2xl">
          <h2 className="text-4xl lg:text-6xl font-headline font-extrabold text-white mb-16 relative z-10 max-w-3xl leading-[1.15]">
            Jadilah Bagian Dari<br/>Pengalaman <span className="text-primary">Liburan</span><br/>Terbaik Kami.
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 relative z-10">
            <button className="bg-primary hover:bg-primary-fixed text-white font-bold font-headline py-4 px-12 rounded-xl transition-all text-lg shadow-lg shadow-primary/20 hover:scale-105 active:scale-95">
              Pesan Armada
            </button>
            <a href="/kontak" className="border border-white/20 text-white font-bold font-headline py-4 px-12 rounded-xl hover:bg-white/10 transition-all text-lg hover:scale-105 active:scale-95 inline-block">
              Konsultasi
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

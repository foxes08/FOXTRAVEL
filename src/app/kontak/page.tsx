"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useSettings } from "@/contexts/SettingsContext";

export default function Kontak() {
  const { settings } = useSettings();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from("contacts").insert([
      { name: form.name, email: form.email, phone: form.phone, message: form.message, is_read: false }
    ]);
    setLoading(false);
    if (!error) {
      setSuccess(true);
      setForm({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setSuccess(false), 5000);
    } else {
      alert("Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.");
    }
  }

  return (
    <div className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm block mb-4">Hubungi Kami</span>
            <h1 className="font-headline font-extrabold text-7xl lg:text-8xl leading-[0.9] tracking-tighter text-on-surface mb-8">
              Ayo <span className="text-primary">Bicara</span> Perjalanan.
            </h1>
            <p className="text-on-surface-variant text-lg max-w-xl leading-relaxed">
              Punya pertanyaan tentang armada kami atau ingin penawaran khusus? Tim kami siap membantu mewujudkan perjalanan impian Anda.
            </p>
          </div>
          <div className="relative h-[350px] lg:h-[400px] bg-zinc-100 rounded-3xl overflow-hidden shadow-lg border border-zinc-200">
            <iframe 
              src="https://maps.google.com/maps?q=SCBD,+Jakarta+Selatan&t=&z=14&ie=UTF8&iwloc=&output=embed" 
              className="w-full h-full border-0" 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-8 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Info Panel (Left 5 Cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white p-10 rounded-2xl shadow-xl border border-zinc-200 space-y-10">
              <div>
                <h3 className="font-headline font-bold text-2xl mb-6 flex items-center gap-3 text-zinc-900">
                  <span className="material-symbols-outlined text-primary" data-icon="location_on">location_on</span>
                  Lokasi Kami
                </h3>
                <p className="text-zinc-500 font-medium leading-relaxed text-lg whitespace-pre-wrap">
                  {settings?.address || "Jalan Sudirman Kav. 52-53,\nSenayan, Kebayoran Baru,\nJakarta Selatan, 12190"}
                </p>
              </div>
              <div className="space-y-6">
                <a className="flex items-center gap-5 group" href={settings?.wa_number ? `tel:+${settings.wa_number}` : "tel:+62215550123"}>
                  <div className="w-12 h-12 bg-zinc-50 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 border border-zinc-100">
                    <span className="material-symbols-outlined" data-icon="call">call</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Telepon</p>
                    <p className="font-headline font-bold text-xl text-zinc-900">{settings?.wa_number ? `+${settings.wa_number}` : "+62 21 555 0123"}</p>
                  </div>
                </a>
                <a className="flex items-center gap-5 group" href={settings?.email ? `mailto:${settings.email}` : "mailto:hello@kinetic.com"}>
                  <div className="w-12 h-12 bg-zinc-50 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 border border-zinc-100">
                    <span className="material-symbols-outlined" data-icon="alternate_email">alternate_email</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Email</p>
                    <p className="font-headline font-bold text-xl text-zinc-900">{settings?.email || "hello@kinetic.com"}</p>
                  </div>
                </a>
              </div>
              {/* WhatsApp CTA */}
              <a className="block bg-[#25D366] text-white p-6 rounded-xl hover:opacity-90 transition-all shadow-lg shadow-green-500/20 active:scale-[0.98] border border-[#25D366]/20" href={settings?.wa_number ? `https://wa.me/${settings.wa_number.replace(/\D/g, "")}` : "#"} target="_blank">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Respon Cepat</p>
                    <h4 className="font-headline font-extrabold text-xl">Chat di WhatsApp</h4>
                  </div>
                  <span className="material-symbols-outlined text-4xl" data-icon="forum">forum</span>
                </div>
              </a>
            </div>
          </div>
          
          {/* Contact Form (Right 7 Cols) */}
          <div className="lg:col-span-7">
              <div className="bg-white p-10 lg:p-14 rounded-2xl border border-zinc-200 shadow-xl">
                <h2 className="font-headline font-extrabold text-3xl mb-10 text-zinc-900">Kirim Pesan</h2>
                {success && (
                  <div className="bg-green-50/50 text-green-700 p-6 rounded-2xl border border-green-200 text-center mb-8">
                    <span className="material-symbols-outlined text-4xl mb-2">check_circle</span>
                    <h3 className="font-headline font-bold text-xl mb-1">Pesan Terkirim!</h3>
                    <p className="text-sm">Tim FOX TRAVEL akan segera merespon inquiry Anda.</p>
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500">Nama Lengkap</label>
                      <input required value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} className="w-full bg-zinc-50 border border-zinc-200 px-5 py-4 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary text-zinc-900 font-medium transition-all outline-none placeholder:text-zinc-400" placeholder="John Doe" type="text" />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500">Alamat Email</label>
                      <input required value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} className="w-full bg-zinc-50 border border-zinc-200 px-5 py-4 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary text-zinc-900 font-medium transition-all outline-none placeholder:text-zinc-400" placeholder="john@example.com" type="email" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500">Nomor Telepon / WhatsApp</label>
                    <input required value={form.phone} onChange={(e) => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full bg-zinc-50 border border-zinc-200 px-5 py-4 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary text-zinc-900 font-medium transition-all outline-none placeholder:text-zinc-400" placeholder="Contoh: 08123456789" type="text" />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500">Pesan Anda</label>
                    <textarea required value={form.message} onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))} className="w-full bg-zinc-50 border border-zinc-200 px-5 py-4 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary text-zinc-900 font-medium transition-all outline-none placeholder:text-zinc-400 resize-none" placeholder="Ceritakan detail rencana perjalanan Anda..." rows={6}></textarea>
                  </div>
                  <button disabled={loading} className="w-full bg-primary text-white rounded-xl py-5 font-headline font-extrabold text-lg uppercase tracking-[0.1em] flex items-center justify-center gap-3 hover:bg-primary-fixed shadow-xl shadow-primary/20 active:scale-[0.98] transition-all group disabled:opacity-50" type="submit">
                    {loading ? "Mengirim Pesan..." : "Kirim Pesan"}
                    {!loading && <span className="material-symbols-outlined transition-transform group-hover:translate-x-2" data-icon="arrow_forward">arrow_forward</span>}
                  </button>
                </form>
              </div>
          </div>
        </div>
      </section>

    </div>
  );
}

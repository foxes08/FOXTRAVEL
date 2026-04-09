"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

export default function AdminPesan() {
  const [messages, setMessages] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Contact | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  async function load() {
    const { data } = await supabase.from("contacts").select("*").order("created_at", { ascending: false });
    setMessages(data ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function markRead(id: string) {
    await supabase.from("contacts").update({ is_read: true }).eq("id", id);
    setMessages((m) => m.map((x) => x.id === id ? { ...x, is_read: true } : x));
  }

  async function deleteMessage(id: string) {
    if (!confirm("Hapus pesan ini secara permanen?")) return;
    await supabase.from("contacts").delete().eq("id", id);
    setMessages((m) => m.filter((x) => x.id !== id));
    if (selected?.id === id) setSelected(null);
  }

  function openMessage(msg: Contact) {
    setSelected(msg);
    if (!msg.is_read) markRead(msg.id);
  }

  const unread = messages.filter((m) => !m.is_read).length;

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col md:flex-row -m-6 lg:-m-10 bg-white">
      {/* List Pane */}
      <aside className={`w-full md:w-[350px] lg:w-96 bg-[#f0f1f1]/50 border-r border-zinc-200/60 flex flex-col transition-all ${selected ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-6 md:p-8 flex-shrink-0">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold font-headline text-zinc-900">Inbox.</h2>
            {unread > 0 && (
              <span className="bg-gradient-to-r from-orange-600 to-orange-400 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-md shadow-orange-500/20">{unread} BARU</span>
            )}
          </div>
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
            <button onClick={() => setFilter('all')} className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shadow-sm transition-colors ${filter === 'all' ? 'bg-zinc-900 text-white' : 'bg-zinc-200 text-zinc-600 hover:bg-zinc-300 cursor-pointer'}`}>Semua Pesan</button>
            <button onClick={() => setFilter('unread')} className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shadow-sm transition-colors ${filter === 'unread' ? 'bg-zinc-900 text-white' : 'bg-zinc-200 text-zinc-600 hover:bg-zinc-300 cursor-pointer'}`}>Belum Dibaca</button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto px-4 md:px-6 space-y-2 pb-6">
          {loading && [1, 2, 3].map((i) => <div key={i} className="bg-white rounded-2xl h-24 animate-pulse shadow-sm" />)}
          {!loading && messages.filter(m => filter === 'all' || !m.is_read).length === 0 && (
            <div className="text-center py-10">
              <span className="material-symbols-outlined text-4xl text-zinc-300 block mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>inbox</span>
              <p className="text-zinc-500 font-bold text-sm">Tidak ada pesan.</p>
            </div>
          )}
          {!loading && messages.filter(m => filter === 'all' || !m.is_read).map((msg) => (
            <div
              key={msg.id}
              onClick={() => openMessage(msg)}
              className={`p-4 md:p-5 rounded-2xl cursor-pointer transition-all border ${
                selected?.id === msg.id 
                  ? "bg-white border-orange-400 shadow-[0_4px_20px_-4px_rgba(249,115,22,0.15)]" 
                  : msg.is_read 
                    ? "bg-transparent border-transparent hover:bg-white" 
                    : "bg-white border-zinc-200 shadow-sm"
              }`}
            >
              <div className="flex gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-headline font-black text-lg ${!msg.is_read && selected?.id !== msg.id ? 'bg-orange-100 text-orange-600' : 'bg-zinc-200 text-zinc-500'}`}>
                  {msg.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-0.5">
                    <h3 className="text-sm font-bold font-headline truncate text-zinc-900 pr-2">{msg.name}</h3>
                    <span className="text-[10px] text-zinc-400 font-bold tracking-wider shrink-0 mt-0.5">
                      {new Date(msg.created_at).toLocaleDateString("id-ID", { day: "2-digit", month: "short" })}
                    </span>
                  </div>
                  <p className={`text-xs truncate ${!msg.is_read && selected?.id !== msg.id ? 'text-zinc-900 font-bold' : 'text-zinc-500 font-medium'}`}>{msg.message}</p>
                </div>
                {!msg.is_read && selected?.id !== msg.id && (
                  <div className="w-2.5 h-2.5 bg-orange-500 rounded-full shrink-0 self-center"></div>
                )}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Detail Pane / Reader */}
      <section className={`flex-1 flex flex-col bg-white relative ${!selected ? 'hidden md:flex' : 'flex'}`}>
        {!selected ? (
          <div className="flex flex-col items-center justify-center h-full">
            <span className="material-symbols-outlined text-6xl text-zinc-200 mb-6" style={{ fontVariationSettings: "'FILL' 1" }}>mark_email_read</span>
            <p className="text-zinc-400 font-bold font-headline tracking-wide uppercase text-sm">Pilih pesan di samping.</p>
          </div>
        ) : (
          <>
            {/* Thread Header */}
            <div className="h-24 flex items-center justify-between px-6 md:px-10 border-b border-zinc-100 shrink-0">
              <div className="flex items-center gap-4">
                <button onClick={() => setSelected(null)} className="md:hidden w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600">
                  <span className="material-symbols-outlined text-sm">arrow_back_ios_new</span>
                </button>
                <div className="w-12 h-12 rounded-full overflow-hidden bg-orange-100 text-orange-700 font-black font-headline text-xl flex items-center justify-center border border-orange-200">
                  {selected.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="font-bold font-headline text-lg sm:text-xl text-zinc-900 tracking-tight leading-none mb-1">{selected.name}</h2>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                    <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Client Inquiry</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button title="Lampirkan ke Kendaraan (Coming Soon)" className="w-10 h-10 rounded-xl hover:bg-zinc-100 text-zinc-400 hover:text-zinc-900 flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined">directions_car</span>
                </button>
                <button onClick={() => deleteMessage(selected.id)} className="w-10 h-10 rounded-xl hover:bg-red-50 text-zinc-400 hover:text-red-500 flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            </div>

            {/* Message Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-12 hide-scrollbar bg-white">
              <div className="max-w-3xl">
                {/* Email-like Metadata Header */}
                <div className="mb-10 pb-8 border-b border-zinc-100">
                  <h3 className="font-headline font-black text-2xl text-zinc-900 tracking-tight mb-8">Pesan Masuk Klien</h3>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-[100px_1fr] items-baseline gap-2">
                      <span className="text-[11px] font-black text-zinc-400 uppercase tracking-widest">Dari</span>
                      <span className="text-sm font-bold text-zinc-900">{selected.name} <span className="font-normal text-zinc-500 ml-1">&lt;{selected.email}&gt;</span></span>
                    </div>
                    
                    {selected.phone && (
                      <div className="grid grid-cols-[100px_1fr] items-baseline gap-2">
                        <span className="text-[11px] font-black text-zinc-400 uppercase tracking-widest">Telepon</span>
                        <span className="text-sm font-bold text-zinc-900">{selected.phone}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-[100px_1fr] items-baseline gap-2">
                      <span className="text-[11px] font-black text-zinc-400 uppercase tracking-widest">Diterima</span>
                      <span className="text-sm font-medium text-zinc-600">
                        {new Date(selected.created_at).toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute:"2-digit" })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Plain Document Text */}
                <div className="text-[15px] text-zinc-800 leading-loose font-medium whitespace-pre-wrap">
                  {selected.message}
                </div>
              </div>
            </div>

            {/* Reply Actions */}
            <div className="p-6 md:px-10 border-t border-zinc-100 bg-white">
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`mailto:${selected.email}?subject=Re: Inquiry di FOX TRAVEL`}
                  className="flex-1 bg-zinc-900 text-white font-headline font-black uppercase text-[11px] tracking-widest py-4 rounded-xl hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <span className="material-symbols-outlined text-base">reply</span>
                  Balas via Email
                </a>
                {selected.phone && (
                  <a
                    href={`https://wa.me/${selected.phone.replace(/\D/g, "")}?text=Halo ${selected.name}, kami dari tim FOX TRAVEL merespon inquiry Anda...`}
                    target="_blank"
                    className="flex-1 bg-[#25D366] text-white font-headline font-black uppercase text-[11px] tracking-widest py-4 rounded-xl hover:bg-[#1ebd5a] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20"
                  >
                    <span className="material-symbols-outlined text-base">chat</span>
                    Balas via WhatsApp
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

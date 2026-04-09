import { supabase } from '@/lib/supabase';
import ClientKendaraanList from '@/components/ClientKendaraanList';
import { Suspense } from 'react';

export default async function Kendaraan() {
  const { data: vehicles, error: vError } = await supabase
    .from('vehicles')
    .select('*')
    .eq('is_available', true)
    .order('created_at', { ascending: false });

  // Only get schedules that haven't ended yet
  const today = new Date().toISOString().split('T')[0];
  const { data: schedules, error: sError } = await supabase
    .from('schedules')
    .select('vehicle_id, start_date, end_date, type')
    .gte('end_date', today);

  const safeVehicles = vehicles ?? [];
  const safeSchedules = schedules ?? [];

  return (
    <div className="pt-32 pb-24 bg-[#f6f6f6] min-h-screen font-body selection:bg-orange-500/20 selection:text-orange-900">
      {/* Header Section */}
      <header className="max-w-7xl mx-auto px-8 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16 border-b border-zinc-200/50 pb-16">
          <div>
            <h1 className="text-6xl md:text-8xl font-headline font-black tracking-tighter text-zinc-900 leading-[0.85] mb-8">
              Koleksi<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400 italic">Armada</span>
            </h1>
          </div>
          <div className="space-y-6">
            <p className="text-zinc-500 font-medium text-lg leading-relaxed max-w-md">
              Temukan kendaraan impian Anda dari koleksi kurasi terbaik kami. Mulai dari mobil sport eksotis hingga SUV premium untuk perjalanan eksklusif Anda.
            </p>
            <div className="flex items-center gap-8 border-l-2 border-orange-200 pl-6">
              <div className="flex -space-x-4">
                <div className="w-12 h-12 rounded-full border-4 border-[#f6f6f6] bg-orange-200 shadow-sm"></div>
                <div className="w-12 h-12 rounded-full border-4 border-[#f6f6f6] bg-zinc-300 shadow-sm"></div>
                <div className="w-12 h-12 rounded-full border-4 border-[#f6f6f6] bg-zinc-800 flex items-center justify-center text-white font-bold text-xs shadow-sm">
                  +5k
                </div>
              </div>
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] leading-tight">
                Trips<br />Completed
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Database Error Check */}
      {vError && (
        <div className="max-w-7xl mx-auto px-8 mb-16">
          <div className="bg-red-50 text-red-600 border border-red-200 p-6 rounded-2xl text-sm font-bold shadow-sm">
            <span className="material-symbols-outlined align-middle mr-2">error</span>
            Gagal memuat data armada dari basis data: {vError.message}
          </div>
        </div>
      )}

      {/* Client List Component - Handles UI, Dates, and Grid */}
      {!vError && (
        <Suspense fallback={<div className="py-32 text-center text-zinc-400 font-bold font-label uppercase tracking-widest animate-pulse">Menyelaraskan Data Tanggal...</div>}>
          <ClientKendaraanList vehicles={safeVehicles} schedules={safeSchedules} />
        </Suspense>
      )}
    </div>
  );
}

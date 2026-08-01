import React from 'react';
import {
  Clock,
  UserCheck,
  HeartPulse,
  Activity,
  Syringe,
  DollarSign,
  Pill,
  TestTube,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export const TodayActivityTimeline: React.FC = () => {
  const activities = [
    {
      id: 'ACT-01',
      time: '10:45 WIB',
      title: 'Pemeriksaan ANC Selesai',
      patient: 'Ibu Dewi Rahmawati (RM-2026-0891)',
      details: 'G2P1A0 - UK 34 Minggu. TD: 120/80 mmHg, DJJ: 140 bpm. Resep Fe & Kalsium diteruskan ke Farmasi.',
      type: 'anc',
      icon: HeartPulse,
      badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
    },
    {
      id: 'ACT-02',
      time: '10:30 WIB',
      title: 'Pembayaran Lunas Kasir',
      patient: 'Sdr. Ahmad Subagyo (Suami Ibu Siti Aminah)',
      details: 'Invoice INV/202607/0088 Paket VK Persalinan VIP. Nominal: Rp 4.050.000 (Lunas Transfer QRIS).',
      type: 'billing',
      icon: DollarSign,
      badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    },
    {
      id: 'ACT-03',
      time: '10:15 WIB',
      title: 'Pembukaan 8 cm - Inpartu Kala I VK 01',
      patient: 'Ibu Ratna Pertiwi (RM-2026-0412)',
      details: 'Partograf AI Aktif. Kontraksi 4x/10m (45s). Ketuban Jernih. Bidan Jaga: Bidan Ani Haryanti.',
      type: 'partus',
      icon: Activity,
      badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    },
    {
      id: 'ACT-04',
      time: '09:50 WIB',
      title: 'Imunisasi HB-0 & Vitamin K1 Diberikan',
      patient: 'Bayi Ny. Siti Aminah (BBL-2026-012)',
      details: 'BB: 3.200 gram, PB: 49 cm, APGAR 9/10. Vaksinasi HB-0 dipaha kanan & Vit K paha kiri aman.',
      type: 'immunization',
      icon: Syringe,
      badgeColor: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
    },
    {
      id: 'ACT-05',
      time: '09:20 WIB',
      title: 'Pendaftaran Pasien Baru Poli KB',
      patient: 'Ibu Nita Triana (RM-2026-0902)',
      details: 'Registrasi Akseptor KB Suntik 3 Bulan (Triclofem). Loket 1 Pendaftaran.',
      type: 'registration',
      icon: UserCheck,
      badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
    },
    {
      id: 'ACT-06',
      time: '08:45 WIB',
      title: 'Penyerahan Obat Resep Racikan',
      patient: 'Ibu Maria Ulfa (RM-2026-0105)',
      details: 'Edukasi dosis Nifedipine 10mg (3x1) & Suplemen Asam Folat oleh Apoteker Dwi S.',
      type: 'pharmacy',
      icon: Pill,
      badgeColor: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300',
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">
            Aktivitas Operasional Hari Ini
          </h3>
        </div>
        <span className="text-xs text-slate-400 font-medium">Real-time Timeline Feed</span>
      </div>

      <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
        {activities.map((act) => {
          const Icon = act.icon;
          return (
            <div key={act.id} className="relative group">
              <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-white dark:bg-slate-900 border-2 border-rose-500 flex items-center justify-center text-rose-500">
                <Icon className="w-3 h-3" />
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-all space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {act.title}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${act.badgeColor}`}>
                    {act.time}
                  </span>
                </div>

                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {act.patient}
                </p>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                  {act.details}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

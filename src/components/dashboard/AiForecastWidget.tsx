import React from 'react';
import {
  TrendingUp,
  Sparkles,
  Calendar,
  Activity,
  DollarSign,
  Users,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const AiForecastWidget: React.FC = () => {
  const forecasts = [
    {
      title: 'Prediksi Pasien Minggu Depan',
      metric: '+18% Kenaikan',
      detail: 'Diperkirakan 185 Pasien ANC & Imunisasi berdasarkan grafik kunjungan bulanan.',
      icon: Users,
      trend: 'up',
      color: 'bg-rose-500 text-white',
    },
    {
      title: 'Prediksi Persalinan VK Minggu Ini',
      metric: '6 - 8 Persalinan',
      detail: '5 Ibu hamil masuk usia gestasi 38-40 minggu dengan skor KSPR siap melahirkan.',
      icon: Activity,
      trend: 'stable',
      color: 'bg-amber-500 text-white',
    },
    {
      title: 'Prediksi Pendapatan Kasir',
      metric: 'Rp 82.500.000',
      detail: 'Estimasi omset bruto pekan ini dari 6 Paket VK Persalinan & ANC Terjadwal.',
      icon: DollarSign,
      trend: 'up',
      color: 'bg-emerald-500 text-white',
    },
    {
      title: 'Prediksi Beban Kerja Bidan Shift',
      metric: 'Tinggi (Peak Kamis-Sabtu)',
      detail: 'Direkomendasikan menambah 1 Bidan Jaga On-Call pada Shift Malam Jumat.',
      icon: TrendingUp,
      trend: 'warning',
      color: 'bg-purple-500 text-white',
    },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900 rounded-3xl p-6 text-white shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-rose-500/30 text-amber-300 flex items-center justify-center font-bold border border-rose-400/30">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-bold font-serif text-white">
              Smart AI Predictive Operational Forecast
            </h3>
            <p className="text-xs text-rose-200/80">Proyeksi otomatis minggu depan berbasis pembelajaran data historis</p>
          </div>
        </div>

        <span className="text-[10px] uppercase font-extrabold px-3 py-1 rounded-full bg-white/10 text-rose-200 border border-white/20">
          AI Engine v4.2
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {forecasts.map((f, i) => {
          const Icon = f.icon;
          return (
            <div
              key={i}
              className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 hover:border-rose-400/40 transition-all space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className={`w-8 h-8 rounded-lg ${f.color} flex items-center justify-center font-bold shadow-sm`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-extrabold text-amber-300 bg-amber-400/20 px-2 py-0.5 rounded-full border border-amber-400/30">
                  {f.metric}
                </span>
              </div>

              <h4 className="font-bold text-xs text-white">{f.title}</h4>
              <p className="text-[11px] text-rose-100/80 leading-relaxed">{f.detail}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

import React from 'react';
import {
  Sparkles,
  AlertTriangle,
  CalendarX,
  TrendingDown,
  Pill,
  ArrowRight,
  MessageSquare,
  Baby,
  Activity,
  CheckCircle,
  Zap
} from 'lucide-react';
import { NavView } from '../../types';

interface SmartAiInsightPanelProps {
  onNavigate: (view: NavView) => void;
  onOpenAiAssistant: () => void;
}

export const SmartAiInsightPanel: React.FC<SmartAiInsightPanelProps> = ({
  onNavigate,
  onOpenAiAssistant,
}) => {
  const aiInsights = [
    {
      id: 'AI-01',
      title: 'Deteksi Risiko Preeklamsia & KSPR Tinggi (2 Pasien)',
      category: 'Klinis Medis',
      description: 'Ibu Dewi Rahmawati (TD: 145/95 mmHg) dan Ibu Maria Ulfa (KSPR 10). Direkomendasikan evaluasi proteinuria & siapkan protokol MgSO4.',
      severity: 'high',
      icon: AlertTriangle,
      badgeColor: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 border-red-200 dark:border-red-900',
      actionText: 'Lihat EMR Pasien',
      navTarget: 'emr' as NavView,
    },
    {
      id: 'AI-02',
      title: 'Prediksi 5 Persalinan Murni Minggu Ini',
      category: 'Ruang VK & Bidan',
      description: 'Berdasarkan HPL & Kategori Skor Bishop, 3 pasien ANC diperkirakan masuk VK antara Kamis - Sabtu. Siapkan Bed Nifas 02 & 03.',
      severity: 'medium',
      icon: Activity,
      badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-200 dark:border-amber-900',
      actionText: 'Pantau Partograf AI',
      navTarget: 'partograph' as NavView,
    },
    {
      id: 'AI-03',
      title: '14 Pasien Belum Kontrol Ulang ANC (Jadwal Terlewat)',
      category: 'PWS-KIA & CRM',
      description: 'Sistem otomatis mendeteksi 14 pasien terlambat >5 hari dari jadwal ANC. Gunakan fitur WhatsApp Auto-Reminder untuk jangkauan.',
      severity: 'medium',
      icon: CalendarX,
      badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border-blue-200 dark:border-blue-900',
      actionText: 'Kirim WA Reminder',
      navTarget: 'crm' as NavView,
    },
    {
      id: 'AI-04',
      title: 'Stok Vaksin HBO & MgSO4 Kritis (Perlu Reorder)',
      category: 'Apotek & Gudang',
      description: 'Stok Magnesium Sulfat 40% tersisa 12 vial (Prediksi habis dalam 3 hari). Otomatis buat DRAFT PO ke Supplier Farmasi.',
      severity: 'high',
      icon: Pill,
      badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-200 dark:border-rose-900',
      actionText: 'Buka Farmasi',
      navTarget: 'pharmacy' as NavView,
    },
    {
      id: 'AI-05',
      title: 'Jadwal Imunisasi BCG & Polio Bayi (8 Bayi Lahir)',
      category: 'Poli Anak & BBL',
      description: '8 Bayi usia 1 bulan memerlukan imunisasi rutin minggu ini. Undangan otomatis telah disiapkan.',
      severity: 'low',
      icon: Baby,
      badgeColor: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border-purple-200 dark:border-purple-900',
      actionText: 'Lihat Poli BBL',
      navTarget: 'newborn' as NavView,
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-rose-200/80 dark:border-slate-800 p-6 shadow-sm relative overflow-hidden">
      {/* Subtle Glow background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white flex items-center justify-center font-bold shadow-md shadow-rose-500/20">
            <Sparkles className="w-5 h-5 text-amber-200 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">
                Smart AI Assistant & Executive Insights
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 text-[10px] font-extrabold uppercase border border-rose-200 dark:border-rose-800">
                Live AI
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Rekomendasikan tindakan klinis, keselamatan ibu & bayi, pencegahan stok habis, serta peningkatan okupansi.
            </p>
          </div>
        </div>

        <button
          onClick={onOpenAiAssistant}
          className="px-4 py-2 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white rounded-xl text-xs font-bold shadow-md shadow-rose-950/20 transition-all flex items-center gap-2"
        >
          <MessageSquare className="w-4 h-4 text-amber-200" />
          <span>Tanya Smart AI</span>
        </button>
      </div>

      {/* Insight Items List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {aiInsights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800/80 transition-all flex flex-col justify-between space-y-3 group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase border ${item.badgeColor}`}>
                    {item.category}
                  </span>
                  <Zap className="w-3.5 h-3.5 text-amber-500 opacity-80" />
                </div>

                <div className="flex items-start gap-2">
                  <Icon className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs leading-snug">
                    {item.title}
                  </h4>
                </div>

                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                <button
                  onClick={() => onNavigate(item.navTarget)}
                  className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 flex items-center gap-1 group-hover:translate-x-0.5 transition-all"
                >
                  <span>{item.actionText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

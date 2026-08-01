import React from 'react';
import {
  UserPlus,
  Users,
  FileText,
  HeartPulse,
  Activity,
  Baby,
  Syringe,
  ShieldCheck,
  Building,
  Pill,
  TestTube,
  CreditCard,
  Package,
  MessageSquare,
  BarChart,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { NavView } from '../../types';

interface QuickAccessGridProps {
  onNavigate: (view: NavView) => void;
  onOpenNewPatient: () => void;
}

export const QuickAccessGrid: React.FC<QuickAccessGridProps> = ({
  onNavigate,
  onOpenNewPatient,
}) => {
  const shortcuts = [
    {
      title: 'Daftar Pasien Baru',
      desc: 'Registrasi & No. RM Auto',
      icon: UserPlus,
      color: 'bg-rose-500 text-white',
      hoverBorder: 'hover:border-rose-300 dark:hover:border-rose-800',
      action: onOpenNewPatient,
    },
    {
      title: 'Pendaftaran & Antrian',
      desc: 'Antrian Poli & Pemanggilan',
      icon: Users,
      color: 'bg-blue-500 text-white',
      hoverBorder: 'hover:border-blue-300 dark:hover:border-blue-800',
      nav: 'queues' as NavView,
    },
    {
      title: 'Rekam Medis (EMR)',
      desc: 'SOAP & Riwayat Obstetri',
      icon: FileText,
      color: 'bg-indigo-500 text-white',
      hoverBorder: 'hover:border-indigo-300 dark:hover:border-indigo-800',
      nav: 'emr' as NavView,
    },
    {
      title: 'Poli ANC Ibu Hamil',
      desc: 'Skor KSPR & HPL AI',
      icon: HeartPulse,
      color: 'bg-rose-600 text-white',
      hoverBorder: 'hover:border-rose-400 dark:hover:border-rose-700',
      nav: 'anc' as NavView,
    },
    {
      title: 'Partograf VK Persalinan',
      desc: 'Kala I-IV Standar WHO',
      icon: Activity,
      color: 'bg-amber-500 text-white',
      hoverBorder: 'hover:border-amber-300 dark:hover:border-amber-800',
      nav: 'partograph' as NavView,
    },
    {
      title: 'Bayi Baru Lahir (BBL)',
      desc: 'APGAR, HB-0 & Vit K1',
      icon: Baby,
      color: 'bg-cyan-500 text-white',
      hoverBorder: 'hover:border-cyan-300 dark:hover:border-cyan-800',
      nav: 'newborn' as NavView,
    },
    {
      title: 'Imunisasi & Poli KB',
      desc: 'Jadwal Vaksin & Akseptor',
      icon: Syringe,
      color: 'bg-purple-500 text-white',
      hoverBorder: 'hover:border-purple-300 dark:hover:border-purple-800',
      nav: 'kb' as NavView,
    },
    {
      title: 'Farmasi & Apotek',
      desc: 'Resep, Racikan & Stok',
      icon: Pill,
      color: 'bg-emerald-600 text-white',
      hoverBorder: 'hover:border-emerald-300 dark:hover:border-emerald-800',
      nav: 'pharmacy' as NavView,
    },
    {
      title: 'Laboratorium Kebidanan',
      desc: 'Hb, Protein Urine, Gol. Darah',
      icon: TestTube,
      color: 'bg-teal-500 text-white',
      hoverBorder: 'hover:border-teal-300 dark:hover:border-teal-800',
      nav: 'laboratorium' as NavView,
    },
    {
      title: 'Kasir & Payment',
      desc: 'Billing, Paket VIP & QRIS',
      icon: CreditCard,
      color: 'bg-emerald-500 text-white',
      hoverBorder: 'hover:border-emerald-400 dark:hover:border-emerald-700',
      nav: 'billing' as NavView,
    },
    {
      title: 'CRM & WA Reminder',
      desc: 'Pengingat Kontrol Otomatis',
      icon: MessageSquare,
      color: 'bg-green-600 text-white',
      hoverBorder: 'hover:border-green-300 dark:hover:border-green-800',
      nav: 'crm' as NavView,
    },
    {
      title: 'PWS-KIA & Kohort',
      desc: 'Laporan Dinkes & Puskesmas',
      icon: BarChart,
      color: 'bg-orange-500 text-white',
      hoverBorder: 'hover:border-orange-300 dark:hover:border-orange-800',
      nav: 'pws-kia' as NavView,
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">
            Akses Cepat Modul Operasional (Quick Access)
          </h3>
        </div>
        <span className="text-xs text-slate-400">12 Shortcut Utama</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {shortcuts.map((sc, i) => {
          const Icon = sc.icon;
          return (
            <button
              key={i}
              onClick={() => {
                if (sc.action) sc.action();
                else if (sc.nav) onNavigate(sc.nav);
              }}
              className={`p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 transition-all text-left flex flex-col justify-between space-y-2 group ${sc.hoverBorder}`}
            >
              <div className={`w-9 h-9 rounded-xl ${sc.color} flex items-center justify-center font-bold transition-transform group-hover:scale-110 shadow-sm`}>
                <Icon className="w-4 h-4" />
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-xs group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                  {sc.title}
                </h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                  {sc.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

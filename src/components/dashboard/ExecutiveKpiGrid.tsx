import React from 'react';
import {
  Users,
  HeartPulse,
  Activity,
  Baby,
  CalendarCheck,
  DollarSign,
  Pill,
  Syringe,
  AlertTriangle,
  TrendingUp,
  Clock,
  Building,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { Patient, PartographSession, BedItem, QueueItem } from '../../types';

interface ExecutiveKpiGridProps {
  patients: Patient[];
  partographs: PartographSession[];
  beds: BedItem[];
  queues: QueueItem[];
  timeFilter: string;
}

export const ExecutiveKpiGrid: React.FC<ExecutiveKpiGridProps> = ({
  patients,
  partographs,
  beds,
  queues,
}) => {
  const ancPatientsCount = patients.filter((p) => p.status === 'Hamil (ANC)' || p.status === 'Persalinan (VK)').length;
  const activePartus = partographs.filter((p) => p.status === 'Aktif').length;
  const highRiskCount = patients.filter((p) => p.riskCategory !== 'Rendah').length;
  const occupiedBeds = beds.filter((b) => b.status === 'Terisi').length;
  const borPercentage = beds.length > 0 ? Math.round((occupiedBeds / beds.length) * 100) : 0;

  const kpiItems = [
    {
      title: 'Total Pasien Hari Ini',
      value: '28 Pasien',
      subtext: '18 Baru | 10 Pasien Lama',
      icon: Users,
      badge: 'Registrasi Active',
      color: 'bg-blue-500',
      lightBg: 'bg-blue-50 dark:bg-blue-950/40',
      badgeBg: 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200',
      iconColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      title: 'Ibu Hamil Aktif (ANC)',
      value: `${ancPatientsCount} Pasien`,
      subtext: `${highRiskCount} Pasien KSPR Resti (Tinggi)`,
      icon: HeartPulse,
      badge: 'ANC Poli',
      color: 'bg-rose-500',
      lightBg: 'bg-rose-50 dark:bg-rose-950/40',
      badgeBg: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200',
      iconColor: 'text-rose-600 dark:text-rose-400',
    },
    {
      title: 'Persalinan VK Aktif',
      value: `${activePartus} Ibu`,
      subtext: 'Kala I & Kala II Terpau AI',
      icon: Activity,
      badge: 'Kamar Bersalin',
      color: 'bg-amber-500',
      lightBg: 'bg-amber-50 dark:bg-amber-950/40',
      badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200',
      iconColor: 'text-amber-600 dark:text-amber-400',
    },
    {
      title: 'BOR Bed VK & Nifas',
      value: `${occupiedBeds} / ${beds.length} Bed`,
      subtext: `${borPercentage}% Tingkat Hunian Kamar`,
      icon: Building,
      badge: 'Rawat Inap',
      color: 'bg-emerald-500',
      lightBg: 'bg-emerald-50 dark:bg-emerald-950/40',
      badgeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      title: 'Bayi Baru Lahir (BBL)',
      value: '4 Bayi',
      subtext: '4 Sehat / 0 Asfiksia Berat',
      icon: Baby,
      badge: 'Perinatologi',
      color: 'bg-cyan-500',
      lightBg: 'bg-cyan-50 dark:bg-cyan-950/40',
      badgeBg: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/60 dark:text-cyan-200',
      iconColor: 'text-cyan-600 dark:text-cyan-400',
    },
    {
      title: 'Jadwal Bidan & Dokter',
      value: '6 On-Duty',
      subtext: '3 Bidan Utama | 2 Perawat | 1 Sp.OG',
      icon: CalendarCheck,
      badge: 'Shift Pagi & 24J',
      color: 'bg-indigo-500',
      lightBg: 'bg-indigo-50 dark:bg-indigo-950/40',
      badgeBg: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200',
      iconColor: 'text-indigo-600 dark:text-indigo-400',
    },
    {
      title: 'Pendapatan Kasir Today',
      value: 'Rp 14.850.000',
      subtext: '3 Tagihan Pending (Rp 2.100.000)',
      icon: DollarSign,
      badge: 'Keuangan',
      color: 'bg-emerald-600',
      lightBg: 'bg-emerald-50 dark:bg-emerald-950/40',
      badgeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      title: 'Imunisasi & KB Today',
      value: '12 Layanan',
      subtext: '7 Vaksin Bayi | 5 Akseptor KB',
      icon: Syringe,
      badge: 'Poli Anak & KB',
      color: 'bg-purple-500',
      lightBg: 'bg-purple-50 dark:bg-purple-950/40',
      badgeBg: 'bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-200',
      iconColor: 'text-purple-600 dark:text-purple-400',
    },
    {
      title: 'Obat & BMHP Restock',
      value: '3 Item Kritis',
      subtext: 'MgSO4 (12 vial), Oxytocin (15 amp)',
      icon: Pill,
      badge: 'Alert Farmasi',
      color: 'bg-red-500',
      lightBg: 'bg-red-50 dark:bg-red-950/40',
      badgeBg: 'bg-red-100 text-red-800 dark:bg-red-900/60 dark:text-red-200',
      iconColor: 'text-red-600 dark:text-red-400',
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-4">
      {kpiItems.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div
            key={idx}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${item.lightBg} ${item.iconColor} flex items-center justify-center font-bold transition-transform group-hover:scale-105`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${item.badgeBg}`}>
                {item.badge}
              </span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">
              {item.title}
            </p>

            <div className="flex items-baseline justify-between mt-1">
              <span className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-serif">
                {item.value}
              </span>
            </div>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 font-medium flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>{item.subtext}</span>
            </p>
          </div>
        );
      })}
    </div>
  );
};

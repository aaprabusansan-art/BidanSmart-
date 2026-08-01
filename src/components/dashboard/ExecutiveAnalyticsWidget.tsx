import React, { useState } from 'react';
import {
  TrendingUp,
  BarChart3,
  Users,
  DollarSign,
  Activity,
  Calendar,
  Filter,
  CheckCircle,
  Building
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface ExecutiveAnalyticsWidgetProps {
  timeFilter: string;
  onChangeTimeFilter: (filter: string) => void;
}

export const ExecutiveAnalyticsWidget: React.FC<ExecutiveAnalyticsWidgetProps> = ({
  timeFilter,
  onChangeTimeFilter,
}) => {
  const [activeTab, setActiveTab] = useState<'kunjungan' | 'pendapatan' | 'layanan' | 'occupancy'>('kunjungan');

  const monthlyData = [
    { month: 'Jan', anc: 85, partus: 18, imunisasi: 65, pendapatan: 68, occupancy: 72 },
    { month: 'Feb', anc: 92, partus: 22, imunisasi: 70, pendapatan: 74, occupancy: 78 },
    { month: 'Mar', anc: 88, partus: 20, imunisasi: 75, pendapatan: 72, occupancy: 75 },
    { month: 'Apr', anc: 104, partus: 25, imunisasi: 82, pendapatan: 88, occupancy: 82 },
    { month: 'Mei', anc: 110, partus: 28, imunisasi: 90, pendapatan: 95, occupancy: 86 },
    { month: 'Jun', anc: 125, partus: 32, imunisasi: 98, pendapatan: 108, occupancy: 90 },
    { month: 'Jul', anc: 118, partus: 29, imunisasi: 95, pendapatan: 102, occupancy: 85 },
    { month: 'Agu', anc: 130, partus: 35, imunisasi: 105, pendapatan: 118, occupancy: 92 },
    { month: 'Sep', anc: 122, partus: 30, imunisasi: 100, pendapatan: 112, occupancy: 88 },
    { month: 'Okt', anc: 135, partus: 34, imunisasi: 110, pendapatan: 124, occupancy: 94 },
    { month: 'Nov', anc: 140, partus: 36, imunisasi: 115, pendapatan: 130, occupancy: 95 },
    { month: 'Des', anc: 152, partus: 40, imunisasi: 125, pendapatan: 145, occupancy: 98 },
  ];

  const serviceDistribution = [
    { name: 'Pemeriksaan ANC', value: 45, color: '#f43f5e' },
    { name: 'Persalinan VK Murni', value: 20, color: '#f59e0b' },
    { name: 'Poli BBL & Imunisasi', value: 18, color: '#06b6d4' },
    { name: 'Poli KB & Kesehatan Reproduksi', value: 12, color: '#8b5cf6' },
    { name: 'Poli Umum Kebidanan', value: 5, color: '#10b981' },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-6">
      
      {/* Top Filter & Tab Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">
              Executive Clinical & Financial Analytics
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Grafik performa kunjungan pasien, tren persalinan, pendapatan kasir, dan okupansi kamar bersalin.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Time Filter Pills */}
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl text-xs font-semibold">
            {['Hari Ini', 'Minggu Ini', 'Bulan Ini', 'Tahun Ini'].map((tf) => (
              <button
                key={tf}
                onClick={() => onChangeTimeFilter(tf)}
                className={`px-3 py-1.5 rounded-xl transition-all ${
                  timeFilter === tf
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Category Switcher Tabs */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
        <button
          onClick={() => setActiveTab('kunjungan')}
          className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all border ${
            activeTab === 'kunjungan'
              ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300'
              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Users className="w-4 h-4 text-rose-500" />
          <span>Tren Kunjungan Pasien</span>
        </button>

        <button
          onClick={() => setActiveTab('pendapatan')}
          className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all border ${
            activeTab === 'pendapatan'
              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <DollarSign className="w-4 h-4 text-emerald-500" />
          <span>Pendapatan Klinik (Juta Rp)</span>
        </button>

        <button
          onClick={() => setActiveTab('layanan')}
          className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all border ${
            activeTab === 'layanan'
              ? 'bg-purple-50 dark:bg-purple-950/60 border-purple-300 dark:border-purple-800 text-purple-700 dark:text-purple-300'
              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Activity className="w-4 h-4 text-purple-500" />
          <span>Distribusi Layanan Kebidanan</span>
        </button>

        <button
          onClick={() => setActiveTab('occupancy')}
          className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all border ${
            activeTab === 'occupancy'
              ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800 text-amber-700 dark:text-amber-300'
              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Building className="w-4 h-4 text-amber-500" />
          <span>Okupansi Bed VK & Nifas (%)</span>
        </button>
      </div>

      {/* Recharts Render Area */}
      <div className="h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          {activeTab === 'kunjungan' ? (
            <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="ancGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="partusGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="anc" name="Kunjungan ANC" stroke="#f43f5e" fillOpacity={1} fill="url(#ancGradient)" strokeWidth={2} />
              <Area type="monotone" dataKey="partus" name="Persalinan VK" stroke="#f59e0b" fillOpacity={1} fill="url(#partusGradient)" strokeWidth={2} />
            </AreaChart>
          ) : activeTab === 'pendapatan' ? (
            <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(val: any) => [`Rp ${val} Juta`, 'Pendapatan']} />
              <Bar dataKey="pendapatan" name="Omset Bruto (Juta Rp)" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          ) : activeTab === 'layanan' ? (
            <PieChart>
              <Pie
                data={serviceDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }: any) => `${name} (${(percent * 100).toFixed(0)}%)`}
              >
                {serviceDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          ) : (
            <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="occGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(val: any) => [`${val}%`, 'Bed Occupancy Rate']} />
              <Area type="monotone" dataKey="occupancy" name="Tingkat Hunian Bed (%)" stroke="#8b5cf6" fill="url(#occGrad)" strokeWidth={2} />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

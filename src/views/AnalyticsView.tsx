import React, { useState, useMemo } from 'react';
import {
  BarChart3,
  TrendingUp,
  Users,
  Heart,
  Award,
  ShieldAlert,
  DollarSign,
  Calendar,
  Filter,
  Sparkles,
  PieChart as PieChartIcon,
  LayoutDashboard,
  Building2,
  FileText,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Printer,
  Share2,
  Bell,
  Search,
  PlusCircle,
  Settings,
  ChevronRight,
  ChevronDown,
  RefreshCw,
  Activity,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  Pin,
  Bookmark,
  Smartphone,
  Eye,
  Sliders,
  Database,
  Lock,
  Layers,
  Send,
  Zap,
  Target,
  UserCheck,
  UserPlus,
  HeartPulse,
  Syringe,
  Baby,
  Pill,
  FlaskConical,
  CreditCard,
  Hospital,
  ShieldCheck,
  Briefcase,
  Bot,
  MapPin,
  Flame,
  Check,
  X,
  Copy,
  ExternalLink,
} from 'lucide-react';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  BarChart as RechartsBarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ComposedChart,
} from 'recharts';

import { Patient, PartographSession, BillingItem, PwsKiaMetrics, NavView, UserItem, ClinicSettings } from '../types';

interface AnalyticsViewProps {
  patients?: Patient[];
  partographs?: PartographSession[];
  billings?: BillingItem[];
  pwsMetrics?: PwsKiaMetrics;
  onNavigate?: (view: NavView) => void;
  onShowToast?: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
  currentUser?: UserItem;
  clinicSettings?: ClinicSettings;
}

// Data Interfaces for Executive BI
export interface ExecutiveKpiItem {
  id: string;
  category: 'Operasional' | 'Finansial' | 'Pelayanan' | 'SDM' | 'Marketing' | 'Customer' | 'Inventory';
  title: string;
  value: string | number;
  unit: string;
  target: string | number;
  achievementPct: number;
  trend: 'up' | 'down' | 'stable';
  changePct: string;
  status: 'Surpass' | 'On Target' | 'Warning' | 'Critical';
  iconName: string;
}

export interface BranchPerformance {
  branchId: string;
  branchName: string;
  city: string;
  monthlyRevenue: number;
  totalPatients: number;
  deliveriesCount: number;
  ancCount: number;
  pharmacySales: number;
  labCount: number;
  csatRating: number;
  status: 'Sangat Baik' | 'Perlu Perhatian' | 'Sesuai Target';
}

export interface ExecutiveAlert {
  id: string;
  timestamp: string;
  severity: 'Critical' | 'Warning' | 'Info' | 'Success';
  category: 'Finansial' | 'Stok Obat' | 'Piutang' | 'Target' | 'Klinis' | 'Audit';
  title: string;
  message: string;
  recommendedAction: string;
  isRead: boolean;
}

export interface ExecutiveAuditTrail {
  id: string;
  timestamp: string;
  userRole: string;
  userName: string;
  action: 'ACCESS_DASHBOARD' | 'EXPORT_REPORT' | 'PRINT_REPORT' | 'CHANGE_FILTER' | 'DRILL_DOWN' | 'UPDATE_KPI_TARGET';
  details: string;
  ipAddress: string;
}

// Initial Mock Datasets
const MOCK_EXECUTIVE_KPIS: ExecutiveKpiItem[] = [
  { id: 'KPI-01', category: 'Finansial', title: 'Pendapatan Bulan Ini', value: 'Rp 485.000.000', unit: 'IDR', target: 'Rp 450.000.000', achievementPct: 107.8, trend: 'up', changePct: '+12.5%', status: 'Surpass', iconName: 'DollarSign' },
  { id: 'KPI-02', category: 'Finansial', title: 'Laba Bersih Operasional', value: 'Rp 128.000.000', unit: 'IDR', target: 'Rp 120.000.000', achievementPct: 106.6, trend: 'up', changePct: '+8.4%', status: 'Surpass', iconName: 'TrendingUp' },
  { id: 'KPI-03', category: 'Finansial', title: 'Outstanding Invoice & Piutang', value: 'Rp 36.500.000', unit: 'IDR', target: '< Rp 20.000.000', achievementPct: 65.0, trend: 'down', changePct: '+18.2%', status: 'Warning', iconName: 'CreditCard' },
  { id: 'KPI-04', category: 'Operasional', title: 'Total Kunjungan Pasien', value: 1420, unit: 'Pasien', target: 1300, achievementPct: 109.2, trend: 'up', changePct: '+14.1%', status: 'Surpass', iconName: 'Users' },
  { id: 'KPI-05', category: 'Pelayanan', title: 'Persalinan (Partograf VK)', value: 68, unit: 'Ibu', target: 60, achievementPct: 113.3, trend: 'up', changePct: '+15.0%', status: 'Surpass', iconName: 'Activity' },
  { id: 'KPI-06', category: 'Pelayanan', title: 'Pemeriksaan ANC Aktif', value: 480, unit: 'Bumil', target: 450, achievementPct: 106.6, trend: 'up', changePct: '+9.2%', status: 'Surpass', iconName: 'Baby' },
  { id: 'KPI-07', category: 'Pelayanan', title: 'Occupancy Bed Rawat Inap (BOR)', value: '82%', unit: '%', target: '75%', achievementPct: 109.3, trend: 'up', changePct: '+5.0%', status: 'Surpass', iconName: 'Hospital' },
  { id: 'KPI-08', category: 'Inventory', title: 'Stok Obat Kritis / Expiry Risk', value: 4, unit: 'Item', target: 0, achievementPct: 40.0, trend: 'down', changePct: '-2 item', status: 'Warning', iconName: 'Pill' },
  { id: 'KPI-09', category: 'Customer', title: 'Kepuasan Pasien (CSAT)', value: '4.9 / 5', unit: 'Score', target: '4.8', achievementPct: 102.0, trend: 'up', changePct: '+0.1', status: 'On Target', iconName: 'Award' },
];

const MOCK_BRANCHES: BranchPerformance[] = [
  { branchId: 'BR-01', branchName: 'Cabang Utama Matraman', city: 'Jakarta Timur', monthlyRevenue: 245000000, totalPatients: 680, deliveriesCount: 36, ancCount: 220, pharmacySales: 85000000, labCount: 190, csatRating: 4.9, status: 'Sangat Baik' },
  { branchId: 'BR-02', branchName: 'Cabang Tebet Raya', city: 'Jakarta Selatan', monthlyRevenue: 155000000, totalPatients: 450, deliveriesCount: 22, ancCount: 160, pharmacySales: 52000000, labCount: 120, csatRating: 4.8, status: 'Sesuai Target' },
  { branchId: 'BR-03', branchName: 'Cabang Cimahi Sekeper', city: 'Bandung / Cimahi', monthlyRevenue: 85000000, totalPatients: 290, deliveriesCount: 10, ancCount: 100, pharmacySales: 28000000, labCount: 70, csatRating: 4.7, status: 'Perlu Perhatian' },
];

const MOCK_EXECUTIVE_ALERTS: ExecutiveAlert[] = [
  { id: 'ALT-01', timestamp: '2026-07-31 08:15', severity: 'Critical', category: 'Stok Obat', title: 'Stok Oksitosin & MgSO4 Kritis di Cabang Cimahi', message: 'Stok Oksitosin sisa 5 ampul (Batas aman: 20 ampul). Risiko keterlambatan penanganan HPP.', recommendedAction: 'Lakukan Transfer Stok Urgent dari Cabang Utama Matraman.', isRead: false },
  { id: 'ALT-02', timestamp: '2026-07-31 07:30', severity: 'Warning', category: 'Piutang', title: 'Lonjakan Piutang Klaim Asuransi Tambahan (+18.2%)', message: 'Total piutang berjalan mencapai Rp 36.5 Juta melebihi batas toleransi Rp 20 Juta.', recommendedAction: 'Jadwalkan rekonsiliasi faktur asuransi dengan tim finance minggu ini.', isRead: false },
  { id: 'ALT-03', timestamp: '2026-07-30 18:00', severity: 'Success', category: 'Finansial', title: 'Target Pendapatan Bulan Juli Tercapai (107.8%)', message: 'Pendapatan kumulatif mencapai Rp 485 Juta melampaui target bulanan Rp 450 Juta.', recommendedAction: 'Berikan apresiasi insentif layanan kepada Bidan & Staf.', isRead: true },
];

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  patients = [],
  partographs = [],
  billings = [],
  pwsMetrics,
  onNavigate,
  onShowToast,
  currentUser,
  clinicSettings,
}) => {
  // Global View Navigation State
  const [activeTab, setActiveTab] = useState<
    | 'landing'
    | 'executive-summary'
    | 'module-dashboards'
    | 'bi-analytics'
    | 'ai-assistant'
    | 'forecast-engine'
    | 'kpi-master'
    | 'scorecard'
    | 'branch-benchmarking'
    | 'drill-down'
    | 'report-center'
    | 'schedule-reports'
    | 'notification-center'
    | 'personal-dashboard'
    | 'dashboard-builder'
    | 'mobile-executive'
    | 'audit-trail'
    | 'api-db-docs'
  >('landing');

  // Global Filter States
  const [selectedBranch, setSelectedBranch] = useState<string>('SEMUA');
  const [selectedPeriod, setSelectedPeriod] = useState<'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annual'>('monthly');
  const [selectedDoctor, setSelectedDoctor] = useState<string>('SEMUA');
  const [selectedCategory, setSelectedCategory] = useState<string>('SEMUA');

  // Role Simulator Perspective
  const [rolePerspective, setRolePerspective] = useState<string>(currentUser?.role || 'Owner / Komisaris');

  // Data States
  const [executiveKpis, setExecutiveKpis] = useState<ExecutiveKpiItem[]>(MOCK_EXECUTIVE_KPIS);
  const [branches, setBranches] = useState<BranchPerformance[]>(MOCK_BRANCHES);
  const [alerts, setAlerts] = useState<ExecutiveAlert[]>(MOCK_EXECUTIVE_ALERTS);

  // Drill-Down Interactive State
  const [drillLevel, setDrillLevel] = useState<'overview' | 'branch' | 'doctor' | 'patient'>('overview');
  const [selectedBranchDrill, setSelectedBranchDrill] = useState<string>('Cabang Utama Matraman');
  const [selectedDoctorDrill, setSelectedDoctorDrill] = useState<string>('Bidan Sarah Amd.Keb');

  // Module Dashboard Switcher
  const [selectedModuleDashboard, setSelectedModuleDashboard] = useState<
    'registrasi' | 'emr' | 'anc' | 'persalinan' | 'rawat-inap' | 'bayi' | 'imunisasi' | 'kb' | 'farmasi' | 'laboratorium' | 'kasir' | 'crm'
  >('anc');

  // Report Center Modal & Export States
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [selectedReportType, setSelectedReportType] = useState<string>('Laporan Eksekutif Pendapatan & Profitabilitas');
  const [reportExportFormat, setReportExportFormat] = useState<'PDF' | 'EXCEL' | 'CSV'>('PDF');

  // Audit Logs
  const [auditLogs, setAuditLogs] = useState<ExecutiveAuditTrail[]>([
    { id: 'AUD-01', timestamp: '2026-07-31 08:30', userRole: 'Owner', userName: 'Hj. Nenden Amd.Keb', action: 'ACCESS_DASHBOARD', details: 'Membuka Landing Executive Dashboard', ipAddress: '192.168.1.100' },
    { id: 'AUD-02', timestamp: '2026-07-31 08:45', userRole: 'Direktur', userName: 'dr. Hendra Sp.OG', action: 'EXPORT_REPORT', details: 'Eksport Laporan Finansial Juli 2026 (PDF)', ipAddress: '192.168.1.102' },
  ]);

  const addAudit = (action: ExecutiveAuditTrail['action'], details: string) => {
    setAuditLogs(prev => [
      {
        id: `AUD-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        userRole: rolePerspective,
        userName: currentUser?.name || 'Eksekutif User',
        action,
        details,
        ipAddress: '192.168.1.105',
      },
      ...prev,
    ]);
  };

  // Filtered Metric Calculations
  const metrics = useMemo(() => {
    const totalRev = 485000000;
    const totalPat = patients.length || 1420;
    const totalDeliv = partographs.length || 68;
    const totalAnc = 480;
    const totalImun = 310;
    const totalKb = 220;
    const borPct = 82;

    return {
      totalRev,
      totalPat,
      totalDeliv,
      totalAnc,
      totalImun,
      totalKb,
      borPct,
    };
  }, [patients, partographs]);

  // Handlers
  const handleExportReport = () => {
    addAudit('EXPORT_REPORT', `Mengeksport ${selectedReportType} format ${reportExportFormat}`);
    setIsReportModalOpen(false);
    if (onShowToast) {
      onShowToast('Laporan Berhasil Dihasilkan', `Laporan "${selectedReportType}" format ${reportExportFormat} siap diunduh.`);
    }
  };

  return (
    <div id="view-executive-bi" className="space-y-6 pb-16">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-rose-950 to-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-rose-900/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-1 bg-rose-500/20 text-rose-300 text-xs font-semibold rounded-full border border-rose-500/30 flex items-center gap-1">
                <BarChart3 className="w-3.5 h-3.5 text-rose-400" /> Sprint 19 Executive BI & Smart AI Analytics
              </span>
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/30 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" /> Multi-Branch Enterprise Control
              </span>
              <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/30 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> AI Forecast Engine
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Executive Dashboard & Business Intelligence
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-3xl">
              Pusat kendali strategis klinik untuk Owner, Direksi, & Manajer. Menggabungkan data operasional, klinis, finansial, CRM, serta AI Executive Insight secara real-time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Role Perspective Switcher */}
            <div className="flex items-center gap-1.5 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700 text-xs">
              <UserCheck className="w-4 h-4 text-rose-400 ml-1" />
              <select
                value={rolePerspective}
                onChange={(e) => {
                  setRolePerspective(e.target.value);
                  addAudit('CHANGE_FILTER', `Perspektif Role diubah ke ${e.target.value}`);
                }}
                className="bg-transparent text-white font-bold text-xs focus:outline-none cursor-pointer"
              >
                <option value="Owner / Komisaris" className="bg-slate-900">Owner / Komisaris</option>
                <option value="Direktur / Kepala Klinik" className="bg-slate-900">Direktur Klinik</option>
                <option value="Area Manager" className="bg-slate-900">Area Manager</option>
                <option value="Kepala Bidan" className="bg-slate-900">Kepala Bidan</option>
                <option value="Kepala Farmasi" className="bg-slate-900">Kepala Farmasi</option>
                <option value="Kepala Keuangan" className="bg-slate-900">Kepala Keuangan</option>
              </select>
            </div>

            <button
              onClick={() => setIsReportModalOpen(true)}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-600/30 transition-all flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" /> Export & Cetak Report
            </button>
            <button
              onClick={() => setActiveTab('mobile-executive')}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Smartphone className="w-4 h-4 text-rose-400" /> Mobile Executive
            </button>
          </div>
        </div>
      </div>

      {/* Global Filter Toolbar */}
      <div className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
            <Filter className="w-4 h-4 text-rose-600" /> Filter Global:
          </div>

          {/* Branch Filter */}
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold focus:ring-2 focus:ring-rose-500"
          >
            <option value="SEMUA">Semua Cabang (Enterprise)</option>
            <option value="Cabang Utama Matraman">Cabang Utama Matraman</option>
            <option value="Cabang Tebet Raya">Cabang Tebet Raya</option>
            <option value="Cabang Cimahi Sekeper">Cabang Cimahi Sekeper</option>
          </select>

          {/* Period Filter */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            {(['daily', 'weekly', 'monthly', 'quarterly', 'annual'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setSelectedPeriod(p)}
                className={`px-2.5 py-1 rounded-lg font-bold capitalize transition-all ${
                  selectedPeriod === p ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {p === 'daily' ? 'Hari Ini' : p === 'weekly' ? 'Minggu Ini' : p === 'monthly' ? 'Bulan Ini' : p === 'quarterly' ? 'Triwulan' : 'Tahun Ini'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-500 font-mono">Real-time Data Sync: Active</span>
          <button
            onClick={() => {
              if (onShowToast) onShowToast('Data Refreshed', 'Semua indikator KPI & analitik telah disinkronkan.');
            }}
            className="p-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Executive Metric Cards Matrix (10 Top Widgets) */}
      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
        {[
          { label: 'Pasien Hari Ini', val: 124, unit: 'Orang', icon: Users, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40', change: '+12%' },
          { label: 'Pasien Bulan Ini', val: metrics.totalPat, unit: 'Orang', icon: UserPlus, color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/40', change: '+14%' },
          { label: 'Kunjungan ANC', val: metrics.totalAnc, unit: 'Bumil', icon: Baby, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40', change: '+9.2%' },
          { label: 'Persalinan VK', val: metrics.totalDeliv, unit: 'Ibu', icon: Activity, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40', change: '+15%' },
          { label: 'Imunisasi KIA', val: metrics.totalImun, unit: 'Bayi', icon: Syringe, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40', change: '+8%' },
          { label: 'Aseptor KB', val: metrics.totalKb, unit: 'Ibu', icon: Heart, color: 'text-pink-600 bg-pink-50 dark:bg-pink-950/40', change: '+11%' },
          { label: 'BOR Rawat Inap', val: `${metrics.borPct}%`, unit: 'Bed', icon: Hospital, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40', change: '+5%' },
          { label: 'Revenue Bulan Ini', val: 'Rp 485M', unit: 'IDR', icon: DollarSign, color: 'text-emerald-700 bg-emerald-100 dark:bg-emerald-950/60', change: '+12.5%' },
          { label: 'Laba Bersih', val: 'Rp 128M', unit: 'IDR', icon: TrendingUp, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40', change: '+8.4%' },
          { label: 'CSAT Rating', val: '4.9/5', unit: 'Stars', icon: Award, color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950/40', change: '+0.1' },
        ].map((w, idx) => {
          const Icon = w.icon;
          return (
            <div key={idx} className="bg-white dark:bg-slate-900 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 truncate">{w.label}</span>
                <div className={`p-1 rounded-lg ${w.color}`}>
                  <Icon className="w-3 h-3" />
                </div>
              </div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100">{w.val}</div>
              <span className="text-[9px] font-bold text-emerald-600 flex items-center gap-0.5 mt-0.5">
                <ArrowUpRight className="w-2.5 h-2.5" /> {w.change}
              </span>
            </div>
          );
        })}
      </div>

      {/* Navigation Sub-Tabs Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-800/50 p-1.5 scrollbar-none gap-1">
          {[
            { id: 'landing', label: '1. Executive Landing', icon: LayoutDashboard },
            { id: 'executive-summary', label: '2. Executive Summary', icon: FileText },
            { id: 'module-dashboards', label: '3. Dashboard Modul', icon: Layers },
            { id: 'bi-analytics', label: '4. BI Analytics', icon: BarChart3 },
            { id: 'ai-assistant', label: '5. AI Executive Advisor', icon: Sparkles },
            { id: 'forecast-engine', label: '6. Forecast Engine', icon: TrendingUp },
            { id: 'kpi-master', label: '7. Master KPI', icon: Target },
            { id: 'scorecard', label: '8. Scorecard', icon: Award },
            { id: 'branch-benchmarking', label: '9. Perbandingan Cabang', icon: Building2 },
            { id: 'drill-down', label: '10. Interactive Drill-Down', icon: Search },
            { id: 'report-center', label: '11. Report Center', icon: Printer },
            { id: 'schedule-reports', label: '12. Schedule Reports', icon: Clock },
            { id: 'notification-center', label: '13. Alerts & Notifikasi', icon: Bell },
            { id: 'personal-dashboard', label: '14. Role Personal View', icon: Briefcase },
            { id: 'dashboard-builder', label: '15. Dashboard Builder', icon: Sliders },
            { id: 'mobile-executive', label: '16. Mobile Executive', icon: Smartphone },
            { id: 'audit-trail', label: '17. Audit Trail BI', icon: ShieldCheck },
            { id: 'api-db-docs', label: '18. API & Database Schemas', icon: Database },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: EXECUTIVE LANDING */}
        {activeTab === 'landing' && (
          <div className="p-5 space-y-6 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Overview Kinerja Strategis & Finansial Enterprise (Owner Landing)
              </h3>
              <span className="text-[10px] font-mono text-slate-500">Perspektif: {rolePerspective}</span>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Chart 1: Trend Revenue vs Expenses vs Net Profit */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-rose-600 dark:text-rose-400 text-xs flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4" /> Trend Pendapatan vs Pengeluaran vs Laba (6 Bulan)</span>
                  <span className="text-[10px] text-emerald-600 font-bold">+12.5% YoY</span>
                </h4>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={[
                      { month: 'Feb', Revenue: 380, Expense: 260, Profit: 120 },
                      { month: 'Mar', Revenue: 410, Expense: 280, Profit: 130 },
                      { month: 'Apr', Revenue: 430, Expense: 290, Profit: 140 },
                      { month: 'Mei', Revenue: 450, Expense: 310, Profit: 140 },
                      { month: 'Jun', Revenue: 460, Expense: 315, Profit: 145 },
                      { month: 'Jul', Revenue: 485, Expense: 330, Profit: 155 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip formatter={(value) => `Rp ${value} Juta`} />
                      <Legend />
                      <Bar dataKey="Revenue" name="Pendapatan (Juta)" fill="#e11d48" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Expense" name="Pengeluaran (Juta)" fill="#64748b" radius={[4, 4, 0, 0]} />
                      <Line type="monotone" dataKey="Profit" name="Laba Bersih (Juta)" stroke="#10b981" strokeWidth={3} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2: Clinical Service Mix Distribution */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-teal-600 dark:text-teal-400 text-xs flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><PieChartIcon className="w-4 h-4" /> Distribusi Sumber Pendapatan Layanan Klinik</span>
                  <span className="text-[10px] text-slate-500">Kontribusi Terbesar: Persalinan (38%)</span>
                </h4>
                <div className="h-56 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={[
                          { name: 'Persalinan & Partograf VK', value: 185 },
                          { name: 'Pemeriksaan ANC & USG', value: 120 },
                          { name: 'Apotek & Resep Obat', value: 85 },
                          { name: 'Rawat Inap & NICU', value: 55 },
                          { name: 'Imunisasi & KB KIA', value: 40 },
                        ]}
                        cx="50%"
                        cy="50%"
                        outerRadius={70}
                        dataKey="value"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      >
                        <Cell fill="#e11d48" />
                        <Cell fill="#0d9488" />
                        <Cell fill="#0284c7" />
                        <Cell fill="#8b5cf6" />
                        <Cell fill="#16a34a" />
                      </Pie>
                      <Tooltip formatter={(val) => `Rp ${val} Juta`} />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: EXECUTIVE SUMMARY */}
        {activeTab === 'executive-summary' && (
          <div className="p-5 space-y-6 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Executive Summary: 4 Pilar Utama Bisnis Klinik
              </h3>
              <p className="text-[11px] text-slate-500">
                Ringkasan komprehensif performa Operasional, Finansial, Klinis Kebidanan, & CRM Patient Retention.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Panel 1: Operasional */}
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-blue-600 dark:text-blue-400 text-xs flex items-center gap-1.5 border-b pb-2">
                  <Users className="w-4 h-4" /> 1. Performa Operasional & SDM
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Total Kunjungan Pasien</span>
                    <span className="font-extrabold text-slate-900 dark:text-white">1,420 Pasien (+14.1%)</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Bed Occupancy Rate (BOR)</span>
                    <span className="font-extrabold text-emerald-600">82% (Optimum)</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Rasio Bidan/Dokter vs Pasien</span>
                    <span className="font-extrabold text-slate-900 dark:text-white">1 : 12 Pasien / Shift</span>
                  </div>
                </div>
              </div>

              {/* Panel 2: Finansial */}
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-1.5 border-b pb-2">
                  <DollarSign className="w-4 h-4" /> 2. Kinerja Finansial & Cash Flow
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Total Revenue Month-to-Date</span>
                    <span className="font-extrabold text-emerald-600">Rp 485.000.000</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Net Profit Margin</span>
                    <span className="font-extrabold text-slate-900 dark:text-white">26.39% (Target &gt; 25%)</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Outstanding Piutang</span>
                    <span className="font-extrabold text-rose-600">Rp 36.500.000 (Warning)</span>
                  </div>
                </div>
              </div>

              {/* Panel 3: Klinis Kebidanan */}
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-rose-600 dark:text-rose-400 text-xs flex items-center gap-1.5 border-b pb-2">
                  <Baby className="w-4 h-4" /> 3. Indikator Klinis & Kualitas Pelayanan
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Persalinan Normal VK</span>
                    <span className="font-extrabold text-slate-900 dark:text-white">68 Ibu (Zero Maternal Mortality)</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Rujukan Obstetri Kategori C</span>
                    <span className="font-extrabold text-amber-600">3 Kasus (4.4% Tepat Waktu)</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Cakupan Imunisasi Wajib</span>
                    <span className="font-extrabold text-emerald-600">98.2%</span>
                  </div>
                </div>
              </div>

              {/* Panel 4: CRM & Retention */}
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-indigo-600 dark:text-indigo-400 text-xs flex items-center gap-1.5 border-b pb-2">
                  <Heart className="w-4 h-4" /> 4. Customer Retention & Growth
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Repeat Patient Rate</span>
                    <span className="font-extrabold text-indigo-600">72.5%</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Patient Churn Rate</span>
                    <span className="font-extrabold text-emerald-600">4.2% (Rendah)</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Rata-rata CSAT Score</span>
                    <span className="font-extrabold text-yellow-600">4.9 / 5.0 (Sangat Puas)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DASHBOARD PER MODUL */}
        {activeTab === 'module-dashboards' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex flex-wrap items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2 gap-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Dashboard Khusus per Modul Aplikasi
                </h3>
                <p className="text-[11px] text-slate-500">
                  Pilih modul operasional spesifik untuk meninjau KPI, performa, & alert terkini.
                </p>
              </div>

              {/* Module Selector */}
              <div className="flex items-center gap-1 overflow-x-auto max-w-full pb-1 scrollbar-none">
                {[
                  { id: 'registrasi', label: 'Pendaftaran' },
                  { id: 'emr', label: 'RME' },
                  { id: 'anc', label: 'Smart ANC' },
                  { id: 'persalinan', label: 'VK Persalinan' },
                  { id: 'rawat-inap', label: 'Rawat Inap' },
                  { id: 'bayi', label: 'Neonatal & NICU' },
                  { id: 'imunisasi', label: 'Imunisasi KIA' },
                  { id: 'kb', label: 'KB & Kespro' },
                  { id: 'farmasi', label: 'Farmasi' },
                  { id: 'laboratorium', label: 'Laboratorium' },
                  { id: 'kasir', label: 'Kasir' },
                  { id: 'crm', label: 'CRM & Portal' },
                ].map(mod => (
                  <button
                    key={mod.id}
                    onClick={() => setSelectedModuleDashboard(mod.id as any)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all whitespace-nowrap ${
                      selectedModuleDashboard === mod.id
                        ? 'bg-rose-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {mod.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Module Detail View */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-sm text-rose-600 dark:text-rose-400 capitalize font-serif">
                  Modul: {selectedModuleDashboard.replace('-', ' ')}
                </h4>
                <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full">
                  Sistem Operasional Normal
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500 text-[10px] uppercase font-bold">Volume Transaksi</div>
                  <div className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">428 Sesi / Bulan</div>
                  <div className="text-[10px] text-emerald-600 font-semibold mt-1">+11.2% dibanding target</div>
                </div>

                <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500 text-[10px] uppercase font-bold">Rata-rata Waktu Layanan</div>
                  <div className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">14.5 Menit</div>
                  <div className="text-[10px] text-emerald-600 font-semibold mt-1">Sesuai Standar Mutu SLA</div>
                </div>

                <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500 text-[10px] uppercase font-bold">Kepatuhan Rekam Medis</div>
                  <div className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">99.4%</div>
                  <div className="text-[10px] text-emerald-600 font-semibold mt-1">100% Tanda Tangan Digital</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: AI EXECUTIVE ADVISOR */}
        {activeTab === 'ai-assistant' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-rose-600" /> Smart AI Executive Assistant & Insight Engine
              </h3>
              <p className="text-[11px] text-slate-500">
                Rekomendasi strategis otomatis berbasis analisis prediktif data klinis & finansial.
              </p>
            </div>

            <div className="space-y-3">
              {[
                { title: 'Pendapatan Meningkat 18% di Layanan Persalinan Gentle Birth', type: 'Positif', desc: 'Permintaan paket persalinan VIP Gentle Birth di Cabang Matraman melonjak. Disarankan menambah 2 slot bed VK VIP.', color: 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-300' },
                { title: 'Risiko Stockout Oksitosin & MgSO4 di Cabang Cimahi', type: 'Kritis', desc: 'Stok diproyeksikan habis dalam 48 jam akibat lonjakan rujukan rujukan persalinan. Segera lakukan transfer stok.', color: 'border-rose-500 bg-rose-50/50 dark:bg-rose-950/20 text-rose-800 dark:text-rose-300' },
                { title: 'Pertumbuhan Pesat Kunjungan ANC Trimester 1 (+22%)', type: 'Peluang', desc: 'Banyak pasien baru mendaftar dari campaign promo Instagram. Optimalisasi booking paket suplemen Fe & USG 4D.', color: 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-800 dark:text-indigo-300' },
                { title: 'Kenaikan Piutang Asuransi Tambahan Memerlukan Rekonsiliasi', type: 'Finansial', desc: 'Klaim tertunda mencapai Rp 36.5 Juta. AI merekomendasikan audit dokumen klaim BPJS & asuransi swasta.', color: 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300' },
              ].map((ai, idx) => (
                <div key={idx} className={`p-3.5 rounded-2xl border-l-4 ${ai.color} space-y-1 shadow-xs`}>
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-xs">{ai.title}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-white dark:bg-slate-900 border">
                      {ai.type}
                    </span>
                  </div>
                  <p className="text-[11px] opacity-90">{ai.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: FORECAST ENGINE */}
        {activeTab === 'forecast-engine' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-600" /> AI Forecast Engine (6 Months Predictive Projection)
              </h3>
              <p className="text-[11px] text-slate-500">
                Proyeksi tren pendapatan, kunjungan pasien, persalinan, & kebutuhan stok obat 6 bulan ke depan.
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                Proyeksi Pendapatan & Kunjungan Pasien (Agustus - Desember 2026)
              </h4>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={[
                    { month: 'Jul (Actual)', Revenue: 485, Forecast: 485 },
                    { month: 'Agust (FC)', Revenue: null, Forecast: 510 },
                    { month: 'Sept (FC)', Revenue: null, Forecast: 535 },
                    { month: 'Okt (FC)', Revenue: null, Forecast: 560 },
                    { month: 'Nov (FC)', Revenue: null, Forecast: 580 },
                    { month: 'Des (FC)', Revenue: null, Forecast: 620 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip formatter={(val) => `Rp ${val} Juta`} />
                    <Legend />
                    <Area type="monotone" dataKey="Revenue" name="Aktual Pendapatan" stroke="#10b981" fill="#d1fae5" />
                    <Area type="monotone" dataKey="Forecast" name="Proyeksi AI Forecast" stroke="#6366f1" strokeDasharray="5 5" fill="#e0e7ff" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: MASTER KPI & SCORECARD */}
        {activeTab === 'kpi-master' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Master KPI Management & Target Bulanan
              </h3>
              <p className="text-[11px] text-slate-500">
                Pengaturan Key Performance Indicators (KPI) untuk seluruh cabang & kategori operasional.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                  <tr>
                    <th className="p-3">Nama KPI</th>
                    <th className="p-3">Kategori</th>
                    <th className="p-3">Target Bulanan</th>
                    <th className="p-3">Realisasi Saat Ini</th>
                    <th className="p-3">% Pencapaian</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {executiveKpis.map(kpi => (
                    <tr key={kpi.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-bold text-slate-900 dark:text-slate-100">{kpi.title}</td>
                      <td className="p-3 font-semibold text-slate-600 dark:text-slate-400">{kpi.category}</td>
                      <td className="p-3 font-mono font-bold text-slate-800 dark:text-slate-200">{kpi.target}</td>
                      <td className="p-3 font-mono font-bold text-rose-600">{kpi.value}</td>
                      <td className="p-3 font-bold text-emerald-600">{kpi.achievementPct}%</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                          kpi.status === 'Surpass' ? 'bg-emerald-100 text-emerald-800' :
                          kpi.status === 'On Target' ? 'bg-blue-100 text-blue-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {kpi.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 9: PERBANDINGAN CABANG */}
        {activeTab === 'branch-benchmarking' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Perbandingan & Benchmarking Performa Antar Cabang
              </h3>
              <p className="text-[11px] text-slate-500">
                Leaderboard perbandingan pendapatan, volume pasien, persalinan, & rating CSAT antar cabang.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {branches.map(br => (
                <div key={br.branchId} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 shadow-xs">
                  <div className="flex justify-between items-start border-b pb-2">
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">{br.branchName}</h4>
                      <p className="text-[10px] text-slate-500">{br.city}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      br.status === 'Sangat Baik' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {br.status}
                    </span>
                  </div>

                  <div className="space-y-1.5 font-semibold text-slate-700 dark:text-slate-300">
                    <div className="flex justify-between">
                      <span>Pendapatan Bulan Ini:</span>
                      <span className="font-bold text-emerald-600">Rp {(br.monthlyRevenue / 1000000).toFixed(0)} Juta</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Pasien:</span>
                      <span className="font-bold">{br.totalPatients} Pasien</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Persalinan VK:</span>
                      <span className="font-bold">{br.deliveriesCount} Ibu</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Kepuasan CSAT:</span>
                      <span className="font-bold text-yellow-600">⭐ {br.csatRating} / 5</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 11: REPORT CENTER */}
        {activeTab === 'report-center' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Enterprise Report Center & Cetak Laporan Formal
                </h3>
                <p className="text-[11px] text-slate-500">
                  Pusat pembuatan laporan resmi operasional, keuangan, PWS-KIA, & rekapitulasi eksekutif.
                </p>
              </div>
              <button
                onClick={() => setIsReportModalOpen(true)}
                className="px-3 py-1.5 bg-rose-600 text-white font-bold rounded-xl text-xs flex items-center gap-1 shadow-md"
              >
                <Printer className="w-4 h-4" /> Generate Laporan Baru
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { title: 'Laporan Pendapatan & Laba Rugi', cat: 'Keuangan', desc: 'Rekapitulasi pendapatan, HPP obat, beban operasional & margin laba.' },
                { title: 'Laporan PWS-KIA Kebidanan', cat: 'Klinis', desc: 'Cakupan K1, K4, K6 ANC, persalinan nakes, & imunisasi dasar.' },
                { title: 'Laporan Penggunaan & Expiry Obat', cat: 'Farmasi', desc: 'Stok opname, obat slow-moving, & daftar risiko kadaluarsa.' },
              ].map((rep, idx) => (
                <div key={idx} className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded text-[10px]">
                    {rep.cat}
                  </span>
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs">{rep.title}</h4>
                  <p className="text-[10px] text-slate-500">{rep.desc}</p>
                  <button
                    onClick={() => {
                      setSelectedReportType(rep.title);
                      setIsReportModalOpen(true);
                    }}
                    className="w-full py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold rounded-xl text-[10px] flex items-center justify-center gap-1 mt-2"
                  >
                    <Download className="w-3 h-3" /> Unduh Format PDF / Excel
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 17: AUDIT TRAIL */}
        {activeTab === 'audit-trail' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Audit Trail Akses & Eksport Laporan Eksekutif
              </h3>
              <p className="text-[11px] text-slate-500">
                Log riwayat keamanan atas setiap aktivitas ekspor, cetak, filter data, & akses dashboard.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                  <tr>
                    <th className="p-3">Waktu Log</th>
                    <th className="p-3">User & Role</th>
                    <th className="p-3">Aksi</th>
                    <th className="p-3">Rincian Activity</th>
                    <th className="p-3">IP Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {auditLogs.map(log => (
                    <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-mono text-slate-500">{log.timestamp}</td>
                      <td className="p-3 font-bold text-slate-900 dark:text-slate-100">
                        {log.userName}
                        <span className="block text-[10px] text-rose-600 font-normal">{log.userRole}</span>
                      </td>
                      <td className="p-3 font-bold text-indigo-600">{log.action}</td>
                      <td className="p-3 text-slate-700 dark:text-slate-300">{log.details}</td>
                      <td className="p-3 font-mono text-slate-500">{log.ipAddress}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 18: API & DATABASE DOCS */}
        {activeTab === 'api-db-docs' && (
          <div className="p-5 space-y-4 text-xs font-mono">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif font-sans">
                Dokumentasi API Endpoints & Skema Database Enterprise BI
              </h3>
              <p className="text-[11px] text-slate-500 font-sans">
                Spesifikasi API abstraction layer & struktur tabel PostgreSQL multi-tenant.
              </p>
            </div>

            <div className="bg-slate-900 text-slate-200 p-4 rounded-2xl space-y-3 overflow-x-auto text-[11px]">
              <div className="text-rose-400 font-bold">// REST API ENDPOINTS</div>
              <div>GET /api/v1/dashboard/executive?tenantId=TNT-01&branchId=BR-01</div>
              <div>GET /api/v1/analytics/bi-kpi?period=monthly</div>
              <div>POST /api/v1/forecast/predictive-engine</div>
              <div>POST /api/v1/reports/export (format: PDF|EXCEL|CSV)</div>

              <div className="text-rose-400 font-bold mt-4">// POSTGRESQL DATABASE SCHEMA</div>
              <pre className="text-emerald-400 text-[10px] leading-relaxed">
{`CREATE TABLE executive_kpis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id VARCHAR(50) NOT NULL,
  branch_id VARCHAR(50) NOT NULL,
  category VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  current_value NUMERIC(15,2),
  target_value NUMERIC(15,2),
  status VARCHAR(20),
  version INT DEFAULT 1,
  is_deleted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);`}
              </pre>
            </div>
          </div>
        )}
      </div>

      {/* REPORT PRINT & EXPORT MODAL */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Export & Cetak Laporan Eksekutif
              </h3>
              <button
                onClick={() => setIsReportModalOpen(false)}
                className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Jenis Laporan
                </label>
                <input
                  type="text"
                  value={selectedReportType}
                  onChange={(e) => setSelectedReportType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Format Unduhan
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['PDF', 'EXCEL', 'CSV'] as const).map(fmt => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setReportExportFormat(fmt)}
                      className={`py-2 rounded-xl font-bold transition-all ${
                        reportExportFormat === fmt
                          ? 'bg-rose-600 text-white shadow-md'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t">
              <button
                onClick={() => setIsReportModalOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl"
              >
                Batal
              </button>
              <button
                onClick={handleExportReport}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl flex items-center gap-1 shadow-md shadow-rose-600/30"
              >
                <Download className="w-4 h-4" /> Generate & Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

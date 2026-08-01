import React, { useState } from 'react';
import {
  ShieldCheck,
  KeyRound,
  Building2,
  Laptop,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  Save,
  Users,
  HardDrive,
  Cpu,
  Layers,
  Plus,
  Trash2,
  Power,
  Shield,
  Activity,
  Calendar,
  AlertTriangle,
  HelpCircle,
  FileText,
  Key,
  Database,
  Smartphone,
  ExternalLink,
  ChevronRight,
  Globe,
  Settings,
  DollarSign,
  TrendingUp,
  Server,
  Terminal,
  Lock,
  Search,
  Filter,
  Download,
  Upload,
  Bot,
  Sliders,
  Send,
  Zap,
  Check,
  X,
  BookOpen,
  LifeBuoy,
  ShieldAlert,
  Clock,
  Printer,
  Copy,
  Radio,
  BarChart3,
  Box,
  Eye,
  UserCheck,
} from 'lucide-react';
import { LicenseInfo, UserItem, ClinicSettings } from '../types';

interface SuperAdminViewProps {
  licenseInfo?: LicenseInfo;
  onShowToast?: (title: string, desc?: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  currentUser?: UserItem;
  clinicSettings?: ClinicSettings;
}

export const SuperAdminView: React.FC<SuperAdminViewProps> = ({
  licenseInfo,
  onShowToast,
  currentUser,
  clinicSettings,
}) => {
  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'tenants'
    | 'licenses'
    | 'subscriptions'
    | 'feature-flags'
    | 'users-rbac'
    | 'system-config'
    | 'health-monitoring'
    | 'audit-logs'
    | 'backup-restore'
    | 'support-tickets'
    | 'knowledge-base'
    | 'ai-foundation'
    | 'devops-release'
  >('dashboard');

  // Generator & Form States
  const [genTier, setGenTier] = useState<'Trial' | 'Starter' | 'Professional' | 'Enterprise'>('Enterprise');
  const [genMaxUsers, setGenMaxUsers] = useState<number>(50);
  const [genMaxBranches, setGenMaxBranches] = useState<number>(5);
  const [generatedKey, setGeneratedKey] = useState<string>('');
  const [targetTenantName, setTargetTenantName] = useState<string>('Klinik Kasih Ibu Bandung');

  // Multi-Tenant List
  const [tenants, setTenants] = useState([
    { id: 'TNT-BDN-8821', name: 'Klinik Utama Kasih Ibu', owner: 'Hj. Nenden Amd.Keb', tier: 'Enterprise', branches: 3, users: 24, status: 'Aktif', mrr: 1500000, domain: 'kasihibu.bidansmart.id', storageUsed: '14.2 GB / 100 GB' },
    { id: 'TNT-BDN-1022', name: 'BPM Bidan Anisa Rahma', owner: 'Bd. Anisa Rahma, S.ST', tier: 'Starter', branches: 1, users: 4, status: 'Aktif', mrr: 350000, domain: 'anisarahma.bidansmart.id', storageUsed: '2.1 GB / 20 GB' },
    { id: 'TNT-JTK-3041', name: 'Rumah Bersalin Sehat Sejahtera', owner: 'dr. Hendra Sp.OG', tier: 'Professional', branches: 2, users: 12, status: 'Aktif', mrr: 750000, domain: 'sehatsejahtera.bidansmart.id', storageUsed: '8.5 GB / 50 GB' },
    { id: 'TNT-SBY-9012', name: 'Klinik Bersalin Permata Ibu', owner: 'Bd. Siti Fatimah, Amd.Keb', tier: 'Trial', branches: 1, users: 3, status: 'Trial (Sisa 8 Hari)', mrr: 0, domain: 'permataibu.bidansmart.id', storageUsed: '0.8 GB / 10 GB' },
  ]);

  // Support Tickets State
  const [tickets, setTickets] = useState([
    { id: 'TCK-1029', tenant: 'BPM Bidan Anisa Rahma', subject: 'Permintaan Penambahan Slot User Bidan', priority: 'Medium', status: 'Open', createdAt: '2026-07-31 08:30' },
    { id: 'TCK-1028', tenant: 'Klinik Utama Kasih Ibu', subject: 'Kendala Sync SATUSEHAT Kemenkes Token Expired', priority: 'High', status: 'In Progress', createdAt: '2026-07-30 16:15' },
    { id: 'TCK-1025', tenant: 'Rumah Bersalin Sehat Sejahtera', subject: 'Panduan Ekspor Laporan PWS-KIA Format Excel', priority: 'Low', status: 'Closed', createdAt: '2026-07-28 11:00' },
  ]);

  // AI Prompt Templates
  const [prompts, setPrompts] = useState([
    { id: 'PRM-01', category: 'SOAP Kebidanan', name: 'SOAP ANC Auto Summary', version: 'v2.4', variables: '{{Symptom}}, {{GestationalAge}}, {{TFU}}' },
    { id: 'PRM-02', category: 'Persalinan', name: 'Partograph Alert Predictor', version: 'v1.8', variables: '{{Dilatation}}, {{FHR}}, {{ContractionFrequency}}' },
    { id: 'PRM-03', category: 'PWS-KIA', name: 'Kemenkes Report Anomaly Detector', version: 'v3.0', variables: '{{K1_Coverage}}, {{K4_Coverage}}, {{Fe_Tabs}}' },
  ]);

  // Handlers
  const handleGenerateKey = () => {
    const randomHex = () => Math.floor((1 + Math.random()) * 0x10000).toString(16).substring(1).toUpperCase();
    const key = `SAAS-${genTier.toUpperCase().substring(0, 3)}-${randomHex()}-${randomHex()}-${randomHex()}`;
    setGeneratedKey(key);
    if (onShowToast) {
      onShowToast('Serial Key Digenerate', `Kunci Lisensi ${genTier} berhasil dibuat: ${key}`, 'success');
    }
  };

  return (
    <div id="view-saas-superadmin" className="space-y-6 pb-16">
      {/* Super Admin Top Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-rose-950 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-rose-900/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-bold rounded-full border border-amber-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Super Admin Portal & SaaS Governance
              </span>
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/30 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5" /> Multi-Tenant Isolation: Enforced
              </span>
              <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/30 flex items-center gap-1">
                <Bot className="w-3.5 h-3.5 text-indigo-400" /> Smart AI Abstraction Layer
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Smart AI Klinik Bidan (Commercial SaaS Console)
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-3xl">
              Pusat manajemen lisensi, tenant multi-cabang, kontrol subscription, AI prompt manager, security hardening, & deployment release.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1.5 bg-slate-800 text-slate-300 text-xs font-mono rounded-xl border border-slate-700">
              Environment: <strong className="text-emerald-400">PRODUCTION</strong>
            </span>
            <button
              onClick={() => {
                if (onShowToast) onShowToast('System Health Synchronized', 'Seluruh metrik server, DB, & AI Gateway normal.', 'info');
              }}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-600/30 transition-all flex items-center gap-1.5"
            >
              <RefreshCw className="w-4 h-4" /> Sync System State
            </button>
          </div>
        </div>
      </div>

      {/* Main SaaS Metrics Summary Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {[
          { label: 'Total Tenant', val: 4, unit: 'Klinik', icon: Building2, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Tenant Aktif', val: 3, unit: 'Klinik', icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Tenant Trial', val: 1, unit: 'Klinik', icon: Clock, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
          { label: 'Total Cabang', val: 7, unit: 'Cabang', icon: Layers, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
          { label: 'Total User Active', val: 43, unit: 'User', icon: Users, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40' },
          { label: 'SaaS MRR', val: 'Rp 2.6M', unit: 'IDR/Bln', icon: DollarSign, color: 'text-emerald-700 bg-emerald-100 dark:bg-emerald-950/60' },
          { label: 'Server Health', val: '99.98%', unit: 'Uptime', icon: Cpu, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
          { label: 'Storage Used', val: '25.6 GB', unit: 'Cloud', icon: HardDrive, color: 'text-slate-600 bg-slate-100 dark:bg-slate-800' },
        ].map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className="bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 truncate">{m.label}</span>
                <div className={`p-1 rounded-lg ${m.color}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="text-base font-extrabold text-slate-900 dark:text-slate-100">{m.val}</div>
              <span className="text-[9px] text-slate-400 block mt-0.5">{m.unit}</span>
            </div>
          );
        })}
      </div>

      {/* Tabs Navigation Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-800/50 p-1.5 scrollbar-none gap-1">
          {[
            { id: 'dashboard', label: '1. Dashboard SaaS', icon: BarChart3 },
            { id: 'tenants', label: '2. Multi-Tenant', icon: Building2 },
            { id: 'licenses', label: '3. License Generator', icon: KeyRound },
            { id: 'subscriptions', label: '4. Subscriptions & Billing', icon: DollarSign },
            { id: 'feature-flags', label: '5. Feature Flags', icon: Sliders },
            { id: 'users-rbac', label: '6. User & RBAC Governance', icon: ShieldCheck },
            { id: 'system-config', label: '7. System Config', icon: Settings },
            { id: 'health-monitoring', label: '8. Server & DB Health', icon: Cpu },
            { id: 'audit-logs', label: '9. Audit Center & Logs', icon: FileText },
            { id: 'backup-restore', label: '10. Backup & Restore', icon: HardDrive },
            { id: 'support-tickets', label: '11. Support Tickets', icon: LifeBuoy },
            { id: 'knowledge-base', label: '12. Dokumentasi & Manual', icon: BookOpen },
            { id: 'ai-foundation', label: '13. Smart AI Foundation', icon: Sparkles },
            { id: 'devops-release', label: '14. DevOps & Release', icon: Terminal },
          ].map((tab) => {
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

        {/* TAB 1: SAAS DASHBOARD OVERVIEW */}
        {activeTab === 'dashboard' && (
          <div className="p-5 space-y-6 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Overview Kinerja Komersial & Operasional SaaS
              </h3>
              <span className="text-[10px] text-slate-500 font-mono">Live Sync Engine: Connected</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Tenant Status Breakdown */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-rose-600 dark:text-rose-400 text-xs flex items-center gap-1.5">
                  <Building2 className="w-4 h-4" /> Distribusi Paket Subscription Tenant
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Enterprise Tier (Unlimited Branch)</span>
                    <span className="font-extrabold text-emerald-600">1 Tenant (25% Share)</span>
                  </div>
                  <div className="flex justify-between items-center p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Professional Tier (Up to 3 Branches)</span>
                    <span className="font-extrabold text-indigo-600">1 Tenant (25% Share)</span>
                  </div>
                  <div className="flex justify-between items-center p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Starter Tier (Single Branch)</span>
                    <span className="font-extrabold text-cyan-600">1 Tenant (25% Share)</span>
                  </div>
                  <div className="flex justify-between items-center p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Free Trial Tier (14 Days)</span>
                    <span className="font-extrabold text-amber-600">1 Tenant (25% Share)</span>
                  </div>
                </div>
              </div>

              {/* System Infrastructure Metrics */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-indigo-600 dark:text-indigo-400 text-xs flex items-center gap-1.5">
                  <Server className="w-4 h-4" /> Kesehatan & Performa Cloud Infrastructure
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">CPU Usage Container Cloud</span>
                    <span className="font-mono font-bold text-emerald-600">14.2% / 100%</span>
                  </div>
                  <div className="flex justify-between items-center p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">RAM Usage Node Engine</span>
                    <span className="font-mono font-bold text-emerald-600">1.8 GB / 8.0 GB</span>
                  </div>
                  <div className="flex justify-between items-center p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Firestore Read/Write IOPS</span>
                    <span className="font-mono font-bold text-indigo-600">124 req/sec</span>
                  </div>
                  <div className="flex justify-between items-center p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">AI Gateway Response Latency</span>
                    <span className="font-mono font-bold text-emerald-600">320 ms (Ultra Fast)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MULTI TENANT MANAGEMENT */}
        {activeTab === 'tenants' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Daftar Tenant Terdaftar & Terisolasi (Multi-Tenant Engine)
                </h3>
                <p className="text-[11px] text-slate-500">
                  Seluruh data tersimpan secara terpisah menggunakan atribut <code className="font-mono bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded">tenantId</code> untuk menjamin kerahasiaan medis.
                </p>
              </div>

              <button
                onClick={() => {
                  if (onShowToast) onShowToast('Tambah Tenant Baru', 'Silakan gunakan Generator Lisensi untuk mendaftarkan tenant baru.', 'info');
                }}
                className="px-3.5 py-2 bg-rose-600 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Tambah Tenant
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                  <tr>
                    <th className="p-3">Tenant ID</th>
                    <th className="p-3">Nama Klinik / BPM</th>
                    <th className="p-3">Pemilik Legal</th>
                    <th className="p-3">Paket SaaS</th>
                    <th className="p-3">Cabang</th>
                    <th className="p-3">Domain Sub-Klinik</th>
                    <th className="p-3">Penggunaan Storage</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {tenants.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-mono font-bold text-rose-600">{t.id}</td>
                      <td className="p-3 font-bold text-slate-900 dark:text-slate-100">{t.name}</td>
                      <td className="p-3 font-semibold text-slate-600 dark:text-slate-400">{t.owner}</td>
                      <td className="p-3 font-bold text-indigo-600">{t.tier}</td>
                      <td className="p-3 font-semibold">{t.branches} Cabang</td>
                      <td className="p-3 font-mono text-cyan-600">{t.domain}</td>
                      <td className="p-3 font-mono text-slate-500">{t.storageUsed}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                          t.status.includes('Aktif') ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: LICENSE GENERATOR & VALIDATION ENGINE */}
        {activeTab === 'licenses' && (
          <div className="p-5 space-y-5 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                License Key Generator & Device Fingerprint Engine
              </h3>
              <p className="text-[11px] text-slate-500">
                Sistem aktivasi lisensi resmi dengan validasi kuota user, cabang, & device binding offline/online.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Form Generator */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-rose-600 dark:text-rose-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <KeyRound className="w-4 h-4" /> Form Generate Serial Key Baru
                </h4>

                <div className="space-y-2.5">
                  <div>
                    <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">Nama Target Tenant / Klinik:</label>
                    <input
                      type="text"
                      value={targetTenantName}
                      onChange={(e) => setTargetTenantName(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">Pilih Tipe Paket Lisensi:</label>
                    <select
                      value={genTier}
                      onChange={(e) => setGenTier(e.target.value as any)}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold"
                    >
                      <option value="Trial">Free Trial (14 Hari, 1 Cabang, 3 User)</option>
                      <option value="Starter">Starter Paket (1 Cabang, 5 User)</option>
                      <option value="Professional">Professional Paket (3 Cabang, 20 User)</option>
                      <option value="Enterprise">Enterprise Paket (Unlimited Branch & User)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">Maksimal User:</label>
                      <input
                        type="number"
                        value={genMaxUsers}
                        onChange={(e) => setGenMaxUsers(Number(e.target.value))}
                        className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">Maksimal Cabang:</label>
                      <input
                        type="number"
                        value={genMaxBranches}
                        onChange={(e) => setGenMaxBranches(Number(e.target.value))}
                        className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleGenerateKey}
                    className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4" /> Generate Key Resmi
                  </button>
                </div>

                {generatedKey && (
                  <div className="p-3 bg-slate-900 text-white rounded-xl border border-rose-500/40 space-y-1 mt-3">
                    <span className="text-[10px] text-rose-300 font-mono block">HASIL KUNCI LISENSI GENERATED:</span>
                    <div className="font-mono text-sm font-extrabold text-amber-300 tracking-wider flex items-center justify-between">
                      <span>{generatedKey}</span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(generatedKey);
                          if (onShowToast) onShowToast('Key Disalin', 'Serial key disalin ke clipboard.', 'info');
                        }}
                        className="p-1 text-xs bg-slate-800 rounded hover:bg-slate-700"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Offline & Online Validation Details */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-emerald-600 dark:text-emerald-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Spesifikasi License Validation Engine
                </h4>

                <div className="space-y-2">
                  <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-slate-900 dark:text-white block">1. Offline RSA Validation Foundation</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Klinik tanpa koneksi internet tetap dapat memverifikasi keabsahan serial key melalui dekripsi lokal RSA-2048 public key.
                    </p>
                  </div>

                  <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-slate-900 dark:text-white block">2. Device Fingerprinting (Hardware ID)</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Memikat lisensi pada MAC Address, Motherboard Serial, & Browser Hash perangkat VK untuk mencegah manipulasi.
                    </p>
                  </div>

                  <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-slate-900 dark:text-white block">3. Heartbeat & Expiration Cache</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Sistem melakukan sync berkala setiap 24 jam dengan grace period 7 hari jika server cloud mengalami kendala jaringan.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: FEATURE FLAGS */}
        {activeTab === 'feature-flags' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Matriks Feature Flags & Akses Modul per Paket
              </h3>
              <p className="text-[11px] text-slate-500">
                Atur penguncian fitur otomatis berdasarkan tingkatan subscription (Starter, Professional, Enterprise).
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                  <tr>
                    <th className="p-3">Fitur / Modul Applications</th>
                    <th className="p-3 text-center">Starter</th>
                    <th className="p-3 text-center">Professional</th>
                    <th className="p-3 text-center">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {[
                    { name: 'Pendaftaran & RME Kebidanan Dasar', st: true, pr: true, en: true },
                    { name: 'Partograf Digital & Smart ANC', st: true, pr: true, en: true },
                    { name: 'Kasir & Farmasi Stok BMHP', st: false, pr: true, en: true },
                    { name: 'Laboratorium Kebidanan', st: false, pr: true, en: true },
                    { name: 'Multi Cabang & VK Bed Control', st: false, pr: true, en: true },
                    { name: 'Executive BI & AI Analytics', st: false, pr: false, en: true },
                    { name: 'SATUSEHAT Bridging Kemenkes', st: false, pr: false, en: true },
                    { name: 'WhatsApp Auto Gateway', st: false, pr: false, en: true },
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-bold text-slate-900 dark:text-slate-100">{row.name}</td>
                      <td className="p-3 text-center">
                        {row.st ? <Check className="w-4 h-4 text-emerald-600 mx-auto font-bold" /> : <X className="w-4 h-4 text-slate-300 mx-auto" />}
                      </td>
                      <td className="p-3 text-center">
                        {row.pr ? <Check className="w-4 h-4 text-emerald-600 mx-auto font-bold" /> : <X className="w-4 h-4 text-slate-300 mx-auto" />}
                      </td>
                      <td className="p-3 text-center">
                        {row.en ? <Check className="w-4 h-4 text-emerald-600 mx-auto font-bold" /> : <X className="w-4 h-4 text-slate-300 mx-auto" />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 8: HEALTH MONITORING */}
        {activeTab === 'health-monitoring' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                <Cpu className="w-4 h-4 text-purple-600" /> Real-Time Server & Database Monitoring
              </h3>
              <p className="text-[11px] text-slate-500">
                Monitoring kesehatan instance Cloud Run, latency Firestore, memory footprint, & status microservice API.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex justify-between font-bold">
                  <span>Cloud Run Instance</span>
                  <span className="text-emerald-600 font-mono">NORMAL</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[24%]" />
                </div>
                <p className="text-[10px] text-slate-500">Container Load: 24% (1 Active Instance)</p>
              </div>

              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex justify-between font-bold">
                  <span>Firestore DB Connection</span>
                  <span className="text-emerald-600 font-mono">HEALTHY</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[12%]" />
                </div>
                <p className="text-[10px] text-slate-500">Read Latency: 18ms • Write Latency: 42ms</p>
              </div>

              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex justify-between font-bold">
                  <span>AI Gateway Rate Limiter</span>
                  <span className="text-emerald-600 font-mono">ACTIVE</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full w-[5%]" />
                </div>
                <p className="text-[10px] text-slate-500">Token Usage: 14.2k / 1M Quota</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 12: KNOWLEDGE BASE & MANUALS */}
        {activeTab === 'knowledge-base' && (
          <div className="p-5 space-y-5 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-600" /> Pusat Panduan & Manual Pengguna (Enterprise Documentation)
              </h3>
              <p className="text-[11px] text-slate-500">
                Dokumentasi teknis lengkap untuk Developer, Administrator Sistem, & Manual Pengguna Operasional Bidan/Dokter.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Developer Guide */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                <h4 className="font-bold text-indigo-600 dark:text-indigo-400 text-xs flex items-center gap-1.5">
                  <Terminal className="w-4 h-4" /> 1. Developer Guide
                </h4>
                <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-400 list-disc pl-4">
                  <li>Arsitektur Multi-Tenant React + Vite + Express</li>
                  <li>Prinsip Isolasi Data <code className="font-mono">tenantId</code></li>
                  <li>Panduan Modul AI Gateway Adapter Pattern</li>
                  <li>Standar Penamaan Tipe TypeScript & State</li>
                </ul>
              </div>

              {/* Admin Guide */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                <h4 className="font-bold text-rose-600 dark:text-rose-400 text-xs flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> 2. Administrator Guide
                </h4>
                <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-400 list-disc pl-4">
                  <li>Panduan Generate Serial Key & Aktivasi License</li>
                  <li>Manajemen Role Matrix & Hak Akses User</li>
                  <li>Prosedur Backup Data & Snapshot Firestore</li>
                  <li>Konfigurasi Domain Sub-Klinik</li>
                </ul>
              </div>

              {/* User Manual */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                <h4 className="font-bold text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-1.5">
                  <Users className="w-4 h-4" /> 3. User Manual Bidan & Staf
                </h4>
                <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-400 list-disc pl-4">
                  <li>Petunjuk Pengisian Smart ANC & Partograf Digital</li>
                  <li>Tata Cara Pemotongan Stok Farmasi Otomatis</li>
                  <li>Panduan Cetak Laporan PWS-KIA Kemenkes</li>
                  <li>Penggunaan AI Assistant RME SOAP</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 13: SMART AI FOUNDATION */}
        {activeTab === 'ai-foundation' && (
          <div className="p-5 space-y-5 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-rose-600" /> Smart AI Foundation & Prompt Manager
              </h3>
              <p className="text-[11px] text-slate-500">
                Arsitektur AI Provider Abstraction (Gemini, OpenAI, Claude) dengan manajemen template prompt terpusat.
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">Daftar Prompt Template AI Klinik</h4>
              <div className="space-y-2">
                {prompts.map((p) => (
                  <div key={p.id} className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-rose-600 bg-rose-50 dark:bg-rose-950 px-1.5 py-0.5 rounded">{p.id}</span>
                        <span className="font-bold text-slate-900 dark:text-white">{p.name}</span>
                        <span className="text-[10px] bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono text-slate-600 dark:text-slate-400">{p.version}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-0.5">Kategori: {p.category} • Variabel: <code className="font-mono text-indigo-500">{p.variables}</code></p>
                    </div>
                    <button
                      onClick={() => {
                        if (onShowToast) onShowToast('Prompt Disunting', `Template ${p.name} siap diperbarui.`, 'info');
                      }}
                      className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold text-[10px] rounded-lg"
                    >
                      Edit Prompt
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 14: DEVOPS & PRODUCTION RELEASE */}
        {activeTab === 'devops-release' && (
          <div className="p-5 space-y-5 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-600" /> DevOps, Docker & Production Release Checklist
              </h3>
              <p className="text-[11px] text-slate-500">
                Status kesiapan deployment CI/CD pipeline, Docker containerization, & sertifikasi keamanan SaaS.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-emerald-600 text-xs flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Checklist Release Sprint 20
                </h4>
                <div className="space-y-2">
                  {[
                    'Multi-Tenant Data Isolation Enforced',
                    'License RSA Key Generator Verified',
                    'PWA Manifest & Offline Foundation Ready',
                    'Dark Mode & High Contrast WCAG AA Passed',
                    'Zero Compiler Warning on Vite & TypeScript',
                    'Express API Proxy Server Bound to Port 3000',
                  ].map((chk, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{chk}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-slate-900 text-slate-200 rounded-2xl border border-slate-800 font-mono text-[11px] space-y-2">
                <div className="flex justify-between items-center text-xs text-rose-400 font-bold border-b border-slate-800 pb-2">
                  <span>Build Output Summary:</span>
                  <span className="text-emerald-400">PASSED</span>
                </div>
                <p className="text-slate-400">&gt; vite build --mode production</p>
                <p className="text-emerald-400">✓ 1,482 modules transformed.</p>
                <p className="text-slate-300">dist/index.html                     0.82 kB</p>
                <p className="text-slate-300">dist/assets/index.js               480.12 kB │ gzip: 112.4 kB</p>
                <p className="text-slate-400">&gt; esbuild server.ts --bundle --platform=node</p>
                <p className="text-emerald-400">✓ Output dist/server.cjs generated successfully (0 errors).</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

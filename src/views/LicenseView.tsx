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
  Settings
} from 'lucide-react';
import { LicenseInfo } from '../types';
import {
  INITIAL_LICENSE_DATA,
  LicenseDetail,
  ClinicBranch,
  RegisteredDevice,
  generateRandomLicenseKey,
  validateLicenseKeyFormat
} from '../lib/licenseService';

interface LicenseViewProps {
  licenseInfo: LicenseInfo;
  onOpenLicenseModal: () => void;
  onOpenSetupWizard?: () => void;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
}

export const LicenseView: React.FC<LicenseViewProps> = ({
  licenseInfo,
  onOpenLicenseModal,
  onOpenSetupWizard,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'branches' | 'devices' | 'features' | 'superadmin'>('overview');
  const [licenseData, setLicenseData] = useState<LicenseDetail>(INITIAL_LICENSE_DATA);

  // Form states
  const [newBranch, setNewBranch] = useState({
    name: '',
    address: '',
    city: 'Bandung',
    headMidwife: '',
  });
  const [showAddBranch, setShowAddBranch] = useState(false);

  // Super Admin Generator Tool State
  const [genTier, setGenTier] = useState<'Starter' | 'Professional' | 'Enterprise'>('Enterprise');
  const [generatedKey, setGeneratedKey] = useState('');

  // Handle Save Clinic Profile
  const [clinicForm, setClinicForm] = useState({
    clinicName: licenseData.tenant.clinicName,
    ownerName: licenseData.tenant.legalOwner,
    sipbNumber: licenseData.tenant.sipbNumber,
    phone: licenseData.tenant.phone,
    address: licenseData.tenant.fullAddress,
  });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveClinic = (e: React.FormEvent) => {
    e.preventDefault();
    setLicenseData({
      ...licenseData,
      tenant: {
        ...licenseData.tenant,
        clinicName: clinicForm.clinicName,
        legalOwner: clinicForm.ownerName,
        sipbNumber: clinicForm.sipbNumber,
        phone: clinicForm.phone,
        fullAddress: clinicForm.address,
      }
    });
    setSavedSuccess(true);
    onShowToast('Identitas Disimpan', 'Profil legal klinik berhasil diperbarui.', 'success');
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  // Add Branch Handler
  const handleAddBranch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBranch.name) return;

    if (licenseData.branches.length >= licenseData.quota.maxBranches) {
      onShowToast(
        'Batas Cabang Tercapai',
        `Paket ${licenseData.tier} membatasi maksimal ${licenseData.quota.maxBranches} cabang. Silakan upgrade paket.`,
        'warning'
      );
      return;
    }

    const created: ClinicBranch = {
      id: `BRN-00${licenseData.branches.length + 1}`,
      code: `KIB-C${licenseData.branches.length + 1}`,
      name: newBranch.name,
      address: newBranch.address || 'Jl. Utama',
      city: newBranch.city,
      province: 'Jawa Barat',
      phone: '022-7788990',
      headMidwife: newBranch.headMidwife || 'Bd. Pelaksana, Amd.Keb',
      isDefault: false,
      isActive: true,
      registeredDate: new Date().toISOString().split('T')[0],
    };

    setLicenseData({
      ...licenseData,
      branches: [...licenseData.branches, created],
      quota: {
        ...licenseData.quota,
        activeBranches: licenseData.quota.activeBranches + 1,
      }
    });

    setNewBranch({ name: '', address: '', city: 'Bandung', headMidwife: '' });
    setShowAddBranch(false);
    onShowToast('Cabang Ditambahkan', `Cabang ${created.name} berhasil didaftarkan.`, 'success');
  };

  // Toggle Branch Status
  const handleToggleBranch = (id: string) => {
    setLicenseData({
      ...licenseData,
      branches: licenseData.branches.map(b => b.id === id ? { ...b, isActive: !b.isActive } : b)
    });
    onShowToast('Status Cabang Diperbarui', 'Perubahan status operasional cabang berhasil.', 'info');
  };

  // Disconnect Device Handler
  const handleDisconnectDevice = (deviceId: string, name: string) => {
    setLicenseData({
      ...licenseData,
      devices: licenseData.devices.filter(d => d.id !== deviceId),
      quota: {
        ...licenseData.quota,
        activeDevices: Math.max(0, licenseData.quota.activeDevices - 1),
      }
    });
    onShowToast('Perangkat Diputuskan', `Akses perangkat "${name}" telah dicabut.`, 'warning');
  };

  // Handle Generate License Key
  const handleGenerateKey = () => {
    const key = generateRandomLicenseKey(genTier);
    setGeneratedKey(key);
    onShowToast('Serial Key Dibuat', `Kunci lisensi ${genTier} berhasil divalidasi.`, 'success');
  };

  return (
    <div id="view-license" className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-rose-100 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-[10px] font-extrabold uppercase border border-emerald-200 dark:border-emerald-800">
            <ShieldCheck className="w-3.5 h-3.5" /> Lisensi SaaS Komersial Terverifikasi
          </div>
          <h1 className="text-xl sm:text-2xl font-bold font-serif text-slate-900 dark:text-white mt-1">
            Lisensi Aplikasi, Multi-Branch & Quota SaaS
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Aktivasi Serial Key, Manajemen Perangkat Binding, Cabang Klinik, & Feature Flags.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onOpenSetupWizard && (
            <button
              onClick={onOpenSetupWizard}
              className="px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 border border-slate-200 dark:border-slate-700"
            >
              <Settings className="w-4 h-4 text-rose-500" />
              <span>Setup Wizard</span>
            </button>
          )}

          <button
            onClick={onOpenLicenseModal}
            className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md shadow-rose-200 dark:shadow-none transition-all flex items-center gap-1.5"
          >
            <KeyRound className="w-4 h-4" />
            <span>Kelola / Perbarui Key</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto pb-1 gap-2 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'overview'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Activity className="w-4 h-4" /> Status & Kuota Lisensi
        </button>

        <button
          onClick={() => setActiveTab('branches')}
          className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'branches'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Building2 className="w-4 h-4" /> Cabang Klinik ({licenseData.branches.length}/{licenseData.quota.maxBranches})
        </button>

        <button
          onClick={() => setActiveTab('devices')}
          className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'devices'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Laptop className="w-4 h-4" /> Perangkat Terdaftar ({licenseData.devices.length}/{licenseData.quota.maxDevices})
        </button>

        <button
          onClick={() => setActiveTab('features')}
          className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'features'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" /> Feature Flags Paket
        </button>

        <button
          onClick={() => setActiveTab('superadmin')}
          className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'superadmin'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Shield className="w-4 h-4 text-amber-400" /> Super Admin SaaS Directory
        </button>
      </div>

      {/* TAB 1: OVERVIEW & QUOTAS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Active License Card (5 Cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-800 to-rose-950 text-white p-6 rounded-3xl shadow-xl space-y-5 border border-rose-900/30">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-rose-400" />
                  <h3 className="font-bold text-base font-serif">Paket {licenseData.tier} BidanSmart</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px] uppercase border border-emerald-500/30">
                  {licenseData.status}
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-slate-400 text-[10px] block uppercase font-bold">SERIAL LICENSE KEY:</span>
                  <strong className="text-base font-mono tracking-wider text-rose-300 block bg-black/40 p-2.5 rounded-xl border border-white/10 mt-1">
                    {licenseData.licenseKey}
                  </strong>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <span className="text-slate-400 text-[10px] block">Masa Berlaku s/d</span>
                    <strong className="text-white text-xs">{licenseData.validUntil}</strong>
                    <span className="text-[10px] text-emerald-400 block mt-0.5">{licenseData.daysRemaining} hari tersisa</span>
                  </div>

                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <span className="text-slate-400 text-[10px] block">Perangkat Terdaftar</span>
                    <strong className="text-white text-xs">{licenseData.quota.activeDevices} / {licenseData.quota.maxDevices} Device</strong>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-[11px] text-rose-200 space-y-1">
                <strong className="block text-rose-300">Garansi Update & Garansi Data:</strong>
                <p>Terhubung langsung dengan server Cloud AI Studio untuk integrasi SATUSEHAT Kemenkes RI.</p>
              </div>
            </div>

            {/* Quota Progress Meters (7 Cols) */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 space-y-5 shadow-sm">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm font-serif">
                Monitoring Kuota & Kapasitas Penggunaan SaaS
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Users Quota */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-rose-500" /> Batas Pengguna (Users)
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                      {licenseData.quota.activeUsers} / {licenseData.quota.maxUsers}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-rose-500 rounded-full"
                      style={{ width: `${(licenseData.quota.activeUsers / licenseData.quota.maxUsers) * 100}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    Sisa slot user: <strong className="text-emerald-500">{licenseData.quota.maxUsers - licenseData.quota.activeUsers} akun</strong>
                  </p>
                </div>

                {/* Branches Quota */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-cyan-500" /> Batas Cabang Klinik
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                      {licenseData.quota.activeBranches} / {licenseData.quota.maxBranches}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-cyan-500 rounded-full"
                      style={{ width: `${(licenseData.quota.activeBranches / licenseData.quota.maxBranches) * 100}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    Sisa slot cabang: <strong className="text-cyan-500">{licenseData.quota.maxBranches - licenseData.quota.activeBranches} cabang</strong>
                  </p>
                </div>

                {/* Storage Quota */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                      <HardDrive className="w-4 h-4 text-amber-500" /> Penyimpanan Cloud (RME & Lampiran)
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                      {(licenseData.quota.storageMbUsed / 1024).toFixed(1)} GB / {(licenseData.quota.storageMbLimit / 1024).toFixed(0)} GB
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{ width: `${(licenseData.quota.storageMbUsed / licenseData.quota.storageMbLimit) * 100}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    Kapasitas terpakai: <strong className="text-amber-500">{((licenseData.quota.storageMbUsed / licenseData.quota.storageMbLimit) * 100).toFixed(1)}%</strong>
                  </p>
                </div>

                {/* AI Token Quota */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                      <Cpu className="w-4 h-4 text-emerald-500" /> Token AI Kebidanan Bulanan
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                      {(licenseData.quota.aiMonthlyTokenUsed / 1000).toFixed(0)}k / {(licenseData.quota.aiMonthlyTokenLimit / 1000).toFixed(0)}k
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${(licenseData.quota.aiMonthlyTokenUsed / licenseData.quota.aiMonthlyTokenLimit) * 100}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    Reset otomatis setiap tanggal 1 bulan berikutnya.
                  </p>
                </div>

              </div>
            </div>

          </div>

          {/* Form Edit Identitas Klinik */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 space-y-4 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm font-serif">
              Pengaturan Identitas Legal & Kontak Klinik
            </h3>

            <form onSubmit={handleSaveClinic} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Klinik Kebidanan / BPM</label>
                  <input
                    type="text"
                    value={clinicForm.clinicName}
                    onChange={(e) => setClinicForm({ ...clinicForm, clinicName: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-semibold text-slate-900 dark:text-white"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Penanggung Jawab Bidan Owner</label>
                  <input
                    type="text"
                    value={clinicForm.ownerName}
                    onChange={(e) => setClinicForm({ ...clinicForm, ownerName: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-semibold text-slate-900 dark:text-white"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Nomor SIPB Bidan (Surat Izin Praktik)</label>
                  <input
                    type="text"
                    value={clinicForm.sipbNumber}
                    onChange={(e) => setClinicForm({ ...clinicForm, sipbNumber: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-mono text-slate-900 dark:text-white"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">No. WhatsApp Official Klinik</label>
                  <input
                    type="text"
                    value={clinicForm.phone}
                    onChange={(e) => setClinicForm({ ...clinicForm, phone: e.target.value })}
                    className="w-full p-2.5 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-mono text-slate-900 dark:text-white"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Alamat Lengkap Praktik Utama</label>
                <textarea
                  rows={2}
                  value={clinicForm.address}
                  onChange={(e) => setClinicForm({ ...clinicForm, address: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                {savedSuccess ? (
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Pengaturan Identitas Berhasil Disimpan!
                  </span>
                ) : <div />}

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Perubahan Identitas</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: MULTI-BRANCH MANAGEMENT */}
      {activeTab === 'branches' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base font-serif">
                  Manajemen Cabang Klinik & Jaringan Rumah Bersalin
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Paket {licenseData.tier} Anda mendukung hingga {licenseData.quota.maxBranches} cabang. Terdaftar: {licenseData.branches.length} cabang.
                </p>
              </div>

              <button
                onClick={() => setShowAddBranch(!showAddBranch)}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Cabang Baru</span>
              </button>
            </div>

            {/* Add Branch Form Modal/Inline */}
            {showAddBranch && (
              <form onSubmit={handleAddBranch} className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-rose-200 dark:border-rose-900/50 space-y-3">
                <h4 className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">Form Cabang Baru</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="font-semibold block mb-1 text-slate-700 dark:text-slate-300">Nama Cabang / Unit</label>
                    <input
                      type="text"
                      placeholder="contoh: Cabang Cimahi Selatan"
                      value={newBranch.name}
                      onChange={(e) => setNewBranch({ ...newBranch, name: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                      required
                    />
                  </div>

                  <div>
                    <label className="font-semibold block mb-1 text-slate-700 dark:text-slate-300">Kota / Kabupaten</label>
                    <input
                      type="text"
                      placeholder="contoh: Bandung"
                      value={newBranch.city}
                      onChange={(e) => setNewBranch({ ...newBranch, city: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                      required
                    />
                  </div>

                  <div>
                    <label className="font-semibold block mb-1 text-slate-700 dark:text-slate-300">Penanggung Jawab Bidan</label>
                    <input
                      type="text"
                      placeholder="contoh: Bd. Dewi Kartika, S.ST"
                      value={newBranch.headMidwife}
                      onChange={(e) => setNewBranch({ ...newBranch, headMidwife: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="font-semibold block mb-1 text-slate-700 dark:text-slate-300">Alamat Cabang</label>
                    <input
                      type="text"
                      placeholder="Jl. Raya No. X"
                      value={newBranch.address}
                      onChange={(e) => setNewBranch({ ...newBranch, address: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAddBranch(false)}
                    className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-rose-600 text-white text-xs font-bold rounded-xl shadow-sm"
                  >
                    Simpan Cabang
                  </button>
                </div>
              </form>
            )}

            {/* Branch Cards List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {licenseData.branches.map((b) => (
                <div
                  key={b.id}
                  className={`p-5 rounded-2xl border transition-all space-y-3 relative ${
                    b.isDefault
                      ? 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/60'
                      : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                          {b.code}
                        </span>
                        {b.isDefault && (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-rose-500 text-white">
                            Pusat
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white font-serif mt-1">
                        {b.name}
                      </h4>
                    </div>

                    <button
                      onClick={() => handleToggleBranch(b.id)}
                      className={`p-1.5 rounded-lg border text-xs font-bold transition-all ${
                        b.isActive
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-300'
                          : 'bg-slate-200 text-slate-500 border-slate-300'
                      }`}
                      title="Alihkan status aktif"
                    >
                      <Power className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-xs space-y-1 text-slate-600 dark:text-slate-400">
                    <p className="line-clamp-2">{b.address}, {b.city}</p>
                    <p className="text-[11px]">PJ: <strong className="text-slate-900 dark:text-white">{b.headMidwife}</strong></p>
                    <p className="text-[10px] text-slate-400">Telp: {b.phone}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}

      {/* TAB 3: REGISTERED DEVICES BINDING */}
      {activeTab === 'devices' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base font-serif">
                Perangkat Terdaftar & Device Fingerprint Binding
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Otorisasi perangkat Laptop/Tablet/PC di ruang VK bersalin untuk mencegah akses unauthorized.
              </p>
            </div>

            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono font-bold text-xs rounded-xl border border-slate-200 dark:border-slate-700">
              Terpakai: {licenseData.devices.length} / {licenseData.quota.maxDevices} Device
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {licenseData.devices.map((dev) => (
              <div
                key={dev.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex justify-between items-start space-y-2"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {dev.deviceType === 'Tablet' ? (
                      <Smartphone className="w-4 h-4 text-cyan-500" />
                    ) : (
                      <Laptop className="w-4 h-4 text-rose-500" />
                    )}
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white">{dev.deviceName}</h4>
                  </div>

                  <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5">
                    <p>OS / Browser: <strong className="text-slate-700 dark:text-slate-300">{dev.os} • {dev.browser}</strong></p>
                    <p>MAC Fingerprint: <code className="font-mono text-[10px] text-amber-500">{dev.macFingerprint}</code></p>
                    <p>IP Address: <span className="font-mono text-[10px] text-slate-400">{dev.ipAddress}</span></p>
                    <p className="text-[10px] text-slate-400">Terakhir aktif: {dev.lastActiveAt} ({dev.assignedBranch})</p>
                  </div>
                </div>

                <button
                  onClick={() => handleDisconnectDevice(dev.id, dev.deviceName)}
                  className="px-2.5 py-1.5 bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-300 text-[10px] font-bold rounded-lg border border-rose-200 dark:border-rose-900 hover:bg-rose-100 transition-colors flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" /> Putuskan
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: FEATURE FLAGS MATRIX */}
      {activeTab === 'features' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4 shadow-sm">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base font-serif">
              Matriks Fitur & Modul Aktif Paket {licenseData.tier}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Seluruh modul di bawah ini dikontrol otomatis secara terpusat dari Lisensi Komersial SaaS.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { key: 'anc_rme', name: 'RME Kebidanan & ANC', desc: 'Rekam Medis Elektronik Ibu Hamil & Nifas' },
              { key: 'partograph_ai', name: 'Partograf WHO Digital AI', desc: 'Pencatatan fase aktif persalinan & Alert' },
              { key: 'pharmacy_bmhp', name: 'Farmasi & Stok BMHP', desc: 'Resep digital & potong stok otomatis' },
              { key: 'lab_kebidanan', name: 'Laboratorium Kebidanan', desc: 'Pemeriksaan HB, Protein, Triple Eliminasi' },
              { key: 'billing_paket', name: 'Kasir & Billing Paket', desc: 'Cetak kwitansi paket bersalin' },
              { key: 'pws_kia', name: 'Laporan PWS-KIA Kemenkes', desc: 'Rekapitulasi bulanan K1, K4, K6, Fe' },
              { key: 'ai_soap_generator', name: 'Smart AI Assistant SOAP', desc: 'Otomatisasi resume medis SOAP' },
              { key: 'multi_branch', name: 'Multi Cabang Klinik', desc: 'Dukungan jaringan klinik & VK' },
              { key: 'hrd_payroll', name: 'HRD & Payroll Bidan', desc: 'Gaji, Jasa Medis & Absensi' },
              { key: 'whatsapp_gateway', name: 'WhatsApp Auto Gateway', desc: 'Pengingat otomatis jadwal kontrol ANC' },
              { key: 'satusehat_bridging', name: 'SATUSEHAT Kemenkes RI', desc: 'Bridging API resmi Kemenkes' },
              { key: 'telemedicine_ai', name: 'Konsultasi Telemedis', desc: 'Layanan konsultasi Bidan via Web' },
            ].map((f) => {
              const isEnabled = (licenseData.features as any)[f.key];
              return (
                <div
                  key={f.key}
                  className={`p-4 rounded-2xl border flex items-start gap-3 transition-all ${
                    isEnabled
                      ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-60'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      isEnabled ? 'bg-emerald-500 text-white' : 'bg-slate-300 dark:bg-slate-700 text-slate-500'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{f.name}</h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{f.desc}</p>
                    <span
                      className={`text-[9px] font-extrabold uppercase tracking-wider block mt-1 ${
                        isEnabled ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
                      }`}
                    >
                      {isEnabled ? 'Fitur Aktif' : 'Membutuhkan Upgrade'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 5: SUPER ADMIN SAAS DIRECTORY */}
      {activeTab === 'superadmin' && (
        <div className="space-y-6">
          <div className="bg-slate-950 text-slate-100 p-6 rounded-3xl border border-slate-800 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-extrabold text-[10px] uppercase border border-amber-500/30">
                    Super Admin SaaS Platform
                  </span>
                  <Shield className="w-4 h-4 text-amber-400" />
                </div>
                <h3 className="text-lg font-bold font-serif text-white mt-1">
                  Direktori Tenant & Generator Serial Key Komersial
                </h3>
              </div>
            </div>

            {/* Generator Tool */}
            <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider">Generator Kunci Lisensi Baru</h4>
              <div className="flex flex-col sm:flex-row gap-3 items-end">
                <div className="flex-1">
                  <label className="text-[11px] font-semibold text-slate-300 block mb-1">Pilih Paket SaaS Target:</label>
                  <select
                    value={genTier}
                    onChange={(e) => setGenTier(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  >
                    <option value="Starter">Starter (1 Cabang, 10 User)</option>
                    <option value="Professional">Professional (3 Cabang, 50 User)</option>
                    <option value="Enterprise">Enterprise (Unlimited, SATUSEHAT Ready)</option>
                  </select>
                </div>

                <button
                  onClick={handleGenerateKey}
                  className="px-5 py-2.5 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
                >
                  Generate Serial Key
                </button>
              </div>

              {generatedKey && (
                <div className="p-3 bg-black/60 rounded-xl border border-rose-500/30 flex justify-between items-center text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block">HASIL SERIAL KEY GENERATOR:</span>
                    <strong className="font-mono text-rose-300 text-sm tracking-wider">{generatedKey}</strong>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generatedKey);
                      onShowToast('Disalin', 'Serial key disalin ke clipboard.', 'info');
                    }}
                    className="px-3 py-1 bg-rose-950 text-rose-300 text-[10px] font-bold rounded-lg border border-rose-800"
                  >
                    Salin
                  </button>
                </div>
              )}
            </div>

            {/* Directory Tenant Table Placeholder */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-300">Daftar Tenant Terdaftar di System Cloud:</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 text-[11px] uppercase">
                      <th className="py-2 px-3">Tenant ID</th>
                      <th className="py-2 px-3">Nama Klinik / BPM</th>
                      <th className="py-2 px-3">Paket</th>
                      <th className="py-2 px-3">Cabang</th>
                      <th className="py-2 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    <tr>
                      <td className="py-2.5 px-3 font-mono text-cyan-400">TNT-BDN-8821</td>
                      <td className="py-2.5 px-3 font-semibold text-white">Klinik Utama Kasih Ibu</td>
                      <td className="py-2.5 px-3">Enterprise</td>
                      <td className="py-2.5 px-3">3 Cabang</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">Aktif</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-mono text-cyan-400">TNT-BDN-1022</td>
                      <td className="py-2.5 px-3 font-semibold text-white">BPM Bidan Anisa Rahma</td>
                      <td className="py-2.5 px-3">Starter</td>
                      <td className="py-2.5 px-3">1 Cabang</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">Aktif</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

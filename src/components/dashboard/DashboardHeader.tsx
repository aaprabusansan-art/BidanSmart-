import React, { useState } from 'react';
import {
  Sparkles,
  Search,
  PlusCircle,
  Building2,
  Calendar,
  CloudSun,
  ShieldCheck,
  UserCheck,
  Bell,
  ChevronDown,
  Layers,
  Settings,
  X
} from 'lucide-react';
import { NavView, Patient, UserItem } from '../../types';

interface DashboardHeaderProps {
  currentUser?: UserItem;
  clinicName: string;
  activeBranch: string;
  branches: string[];
  onChangeBranch: (branch: string) => void;
  activeRole: string;
  roles: string[];
  onChangeRole: (role: string) => void;
  licenseStatus: string;
  onOpenNewPatient: () => void;
  onOpenGlobalSearch: () => void;
  onNavigate: (view: NavView) => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  currentUser,
  clinicName,
  activeBranch,
  branches,
  onChangeBranch,
  activeRole,
  roles,
  onChangeRole,
  licenseStatus,
  onOpenNewPatient,
  onOpenGlobalSearch,
  onNavigate,
}) => {
  const currentDateFormatted = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showBranchDropdown, setShowBranchDropdown] = useState(false);

  return (
    <div className="space-y-4">
      {/* Top Utility Bar: Weather, Date, Branch & Role Switchers */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-white dark:bg-slate-900 p-3 px-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        
        {/* Left: Weather & Date */}
        <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-1.5 font-medium">
            <Calendar className="w-4 h-4 text-rose-500" />
            <span>{currentDateFormatted}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-semibold bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 rounded-xl border border-amber-200 dark:border-amber-900/50">
            <CloudSun className="w-4 h-4" />
            <span>29°C Bandung • Cerah Berawan</span>
          </div>
        </div>

        {/* Right: Branch Selector & Role Context Simulator */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Branch Switcher */}
          <div className="relative">
            <button
              onClick={() => {
                setShowBranchDropdown(!showBranchDropdown);
                setShowRoleDropdown(false);
              }}
              className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl font-semibold flex items-center gap-1.5 transition-all border border-slate-200 dark:border-slate-700"
            >
              <Building2 className="w-3.5 h-3.5 text-cyan-500" />
              <span>{activeBranch}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showBranchDropdown && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl z-30 p-2 space-y-1">
                <div className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1">Pilih Cabang Operasional</div>
                {branches.map((b) => (
                  <button
                    key={b}
                    onClick={() => {
                      onChangeBranch(b);
                      setShowBranchDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${
                      activeBranch === b
                        ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{b}</span>
                    {activeBranch === b && <span className="w-2 h-2 rounded-full bg-rose-500" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Role Switcher Simulator */}
          <div className="relative">
            <button
              onClick={() => {
                setShowRoleDropdown(!showRoleDropdown);
                setShowBranchDropdown(false);
              }}
              className="px-3 py-1.5 bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 rounded-xl font-bold flex items-center gap-1.5 transition-all border border-rose-200 dark:border-rose-900/60"
            >
              <UserCheck className="w-3.5 h-3.5 text-rose-500" />
              <span>Role: {activeRole}</span>
              <ChevronDown className="w-3 h-3 text-rose-400" />
            </button>

            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl z-30 p-2 space-y-1 max-h-60 overflow-y-auto">
                <div className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1">Simulasi Role Dashboard</div>
                {roles.map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      onChangeRole(r);
                      setShowRoleDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold ${
                      activeRole === r
                        ? 'bg-rose-600 text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* License Badge */}
          <div className="px-2.5 py-1 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-extrabold text-[10px] uppercase flex items-center gap-1 border border-emerald-200 dark:border-emerald-800">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>{licenseStatus || 'SaaS Enterprise Active'}</span>
          </div>

        </div>

      </div>

      {/* Main Hero Banner Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-700 via-rose-600 to-pink-700 p-6 sm:p-8 text-white shadow-xl shadow-rose-950/10">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 w-64 h-64 rounded-full bg-pink-500/10 blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Smart AI Integrated Executive Platform</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight">
              Selamat Datang, {currentUser?.name || 'Bidan Hj. Siti Nurhaliza, S.ST'}
            </h1>

            <p className="text-xs sm:text-sm text-rose-100/90 leading-relaxed">
              Pusat Kendali Operasional Klinik Utama Kebidanan <strong>{clinicName}</strong> ({activeBranch}).
              Sistem Smart AI memantau risiko medis, persalinan VK, ketersediaan bed, dan kinerja keuangan real-time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Global Search Button */}
            <button
              onClick={onOpenGlobalSearch}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs font-bold backdrop-blur-md transition-all flex items-center gap-2"
            >
              <Search className="w-4 h-4 text-rose-200" />
              <span>Cari Pasien / RM (Ctrl+K)</span>
            </button>

            {/* Quick Add Patient */}
            <button
              onClick={onOpenNewPatient}
              className="px-4 py-2.5 bg-white text-rose-700 hover:bg-rose-50 rounded-xl text-xs font-bold shadow-lg shadow-rose-950/20 transition-all flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4 text-rose-600" />
              <span>Daftar Pasien Baru</span>
            </button>

            {/* Navigate to AI */}
            <button
              onClick={() => onNavigate('smart-ai')}
              className="px-4 py-2.5 bg-rose-950/60 hover:bg-rose-950/80 text-rose-200 border border-rose-400/40 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Smart AI Assistant</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

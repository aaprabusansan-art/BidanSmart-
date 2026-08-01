import React from 'react';
import {
  LayoutDashboard,
  UserPlus,
  FileText,
  Baby,
  Activity,
  Users,
  Sparkles,
  CreditCard,
  Pill,
  FlaskConical,
  BarChart3,
  TrendingUp,
  Settings,
  Key,
  ChevronRight,
  ShieldAlert,
  Hospital,
  ShieldCheck,
  UserCheck,
  Database,
  HeartPulse,
  Syringe,
  Heart,
  Smartphone,
  Shield,
} from 'lucide-react';
import { NavView, LicenseInfo } from '../types';

interface SidebarProps {
  activeView?: NavView;
  currentView?: NavView;
  onNavigate: (view: NavView) => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
  licenseInfo?: LicenseInfo;
  license?: LicenseInfo;
  onOpenLicenseModal?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  currentView,
  onNavigate,
  isOpenMobile = false,
  onCloseMobile = () => {},
  licenseInfo,
  license,
  onOpenLicenseModal,
}) => {
  const currentActiveView = activeView || currentView || 'dashboard';
  const currentLicense = licenseInfo || license;

  const menuItems = [
    { id: 'dashboard' as NavView, label: 'Dashboard Eksekutif', icon: LayoutDashboard },
    { id: 'registration' as NavView, label: 'Pendaftaran Pasien', icon: UserPlus, badge: 'Smart AI' },
    { id: 'emr' as NavView, label: 'Rekam Medis (RME)', icon: FileText, badge: 'RME' },
    { id: 'anc' as NavView, label: 'Smart ANC (Antenatal)', icon: Baby, badge: 'Kebidanan' },
    { id: 'partograph' as NavView, label: 'Smart Persalinan & Partograf', icon: Activity, badge: 'VK' },
    { id: 'maternity-inpatient' as NavView, label: 'Rawat Inap Ibu (Ranap)', icon: Hospital, badge: 'Ranap' },
    { id: 'newborn-nicu' as NavView, label: 'Perawatan Bayi & NICU', icon: HeartPulse, badge: 'Neonatal' },
    { id: 'immunization-growth' as NavView, label: 'Imunisasi & Tumbuh Kembang (KIA)', icon: Syringe, badge: 'Anak' },
    { id: 'family-planning' as NavView, label: 'Smart KB & Kespro (Family Planning)', icon: Heart, badge: 'KB' },
    { id: 'queue-beds' as NavView, label: 'Antrean & Bed VK', icon: Users },
    { id: 'smart-ai' as NavView, label: 'Smart AI Assistant', icon: Sparkles, highlight: true },
    { id: 'crm-portal' as NavView, label: 'Smart CRM & Patient Portal', icon: Smartphone, badge: 'Portal & Mobile' },
    { id: 'billing' as NavView, label: 'Kasir & Billing', icon: CreditCard },
    { id: 'pharmacy' as NavView, label: 'Apotek & Stok Obat', icon: Pill },
    { id: 'laboratory' as NavView, label: 'Laboratorium Klinik', icon: FlaskConical, badge: 'Lab' },
    { id: 'reports' as NavView, label: 'Laporan PWS-KIA', icon: BarChart3 },
    { id: 'analytics' as NavView, label: 'Analitik & Performance', icon: TrendingUp, badge: 'AI' },
    { id: 'users-roles' as NavView, label: 'User & Hak Akses', icon: UserCheck, badge: 'Matrix' },
    { id: 'security-audit' as NavView, label: 'Keamanan & Audit Log', icon: ShieldCheck },
    { id: 'master-data' as NavView, label: 'Master Data Klinik', icon: Database, badge: 'Config' },
    { id: 'settings' as NavView, label: 'Pengaturan & Header', icon: Settings },
    { id: 'license' as NavView, label: 'Lisensi & Klinik', icon: Key },
    { id: 'saas-superadmin' as NavView, label: 'Super Admin SaaS', icon: Shield, badge: 'SaaS' },
    { id: 'error-pages' as NavView, label: 'Diagnosis System & Error', icon: ShieldAlert, badge: 'PWA' },
  ];

  const handleItemClick = (id: NavView) => {
    onNavigate(id);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="sidebar-main"
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 bg-slate-900 text-slate-200 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-10 border-r border-slate-800 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Header inside sidebar for mobile */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center text-white font-bold text-sm">
              <Hospital className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-white font-serif">Klinik & Rumah Bersalin</h2>
              <p className="text-[10px] text-rose-300 font-medium">BidanSmart AI Edition</p>
            </div>
          </div>
          <button
            onClick={onCloseMobile}
            className="lg:hidden text-slate-400 hover:text-white p-1"
          >
            ✕
          </button>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            Menu Utama Operations
          </div>

          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentActiveView === item.id;

            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-900/30'
                    : item.highlight
                    ? 'bg-slate-800/80 text-rose-300 hover:bg-slate-800 hover:text-rose-200 border border-rose-500/30'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-white' : item.highlight ? 'text-rose-400' : 'text-slate-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {item.badge && (
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-white/80" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer: Commercial License Info Box */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/60">
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Status Lisensi</span>
              <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-1.5 py-0.5 rounded font-bold">
                AKTIF
              </span>
            </div>
            <p className="font-bold text-slate-200 text-xs truncate">{currentLicense?.ownerName || 'Bidan Praktik Mandiri'}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">S/N: {currentLicense?.licenseKey || 'N/A'}</p>
            
            <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
              <span>Berlaku s/d</span>
              <span className="text-slate-300 font-semibold">{currentLicense?.validUntil || '-'}</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

import React from 'react';
import {
  Stethoscope,
  Search,
  Key,
  PhoneCall,
  Menu,
  ShieldCheck,
  AlertTriangle,
  Bell,
  Sparkles,
  Command,
  Sun,
  Moon,
  LogOut,
  User,
} from 'lucide-react';
import { LicenseInfo, NavView, NotificationItem, UserItem } from '../types';

interface HeaderProps {
  licenseInfo: LicenseInfo;
  activeView: NavView;
  currentUser?: UserItem | null;
  onNavigate: (view: NavView) => void;
  onOpenLicenseModal: () => void;
  onOpenCommandPalette?: () => void;
  onOpenNotificationDrawer?: () => void;
  onToggleMobileSidebar?: () => void;
  onLogout?: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  notifications?: NotificationItem[];
}

export const Header: React.FC<HeaderProps> = ({
  licenseInfo,
  activeView,
  currentUser,
  onNavigate,
  onOpenLicenseModal,
  onOpenCommandPalette,
  onOpenNotificationDrawer,
  onToggleMobileSidebar,
  onLogout,
  searchQuery,
  onSearchChange,
  notifications = [],
}) => {
  const isLicenseActive = licenseInfo?.status === 'Aktif Terverifikasi' || licenseInfo?.status === 'Demo / Trial';
  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  return (
    <header id="header-main" className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-rose-100 dark:border-slate-800 px-4 lg:px-6 py-3 transition-all">
      <div className="flex items-center justify-between gap-3 max-w-7xl mx-auto">
        
        {/* Left Section: Mobile Menu Toggle & Brand */}
        <div className="flex items-center gap-3">
          <button
            id="btn-toggle-mobile-sidebar"
            onClick={onToggleMobileSidebar}
            className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Toggle Menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div 
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => onNavigate('dashboard')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-rose-400 flex items-center justify-center text-white shadow-md shadow-rose-200 dark:shadow-none group-hover:scale-105 transition-transform">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight leading-none font-serif">
                  BidanSmart
                </span>
                <span className="bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[10px] font-extrabold px-1.5 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-0.5 border border-rose-200 dark:border-rose-900">
                  <Sparkles className="w-2.5 h-2.5" /> AI
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
                Sistem Klinik Bidan & Rumah Bersalin
              </p>
            </div>
          </div>
        </div>

        {/* Center: Search Patient Bar / Command Palette Trigger */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
          <button
            onClick={onOpenCommandPalette}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-rose-300 pl-3.5 pr-3 py-2 rounded-full text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between transition-all shadow-inner cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Search className="w-4 h-4 text-rose-500" />
              <span>Cari Pasien, RM, NIK, atau Modul...</span>
            </span>
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-mono font-extrabold text-slate-400 bg-white dark:bg-slate-900 border rounded-md shadow-xs">
              <Command className="w-3 h-3" /> K
            </kbd>
          </button>
        </div>

        {/* Right Section: Emergency Call, License Status, Notifications & User */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Emergency PONEK Call */}
          <a
            id="link-ponek-call"
            href="tel:119"
            className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-full text-xs font-semibold border border-rose-200 transition-colors"
            title="Telepon Rujukan Darurat PONEK / Ambulans"
          >
            <PhoneCall className="w-3.5 h-3.5 text-rose-600 animate-pulse" />
            <span>Rujukan 119</span>
          </a>

          {/* Clinical Notifications Drawer Trigger */}
          <button
            onClick={onOpenNotificationDrawer}
            className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
            title="Pemberitahuan Klinis"
          >
            <Bell className="w-5 h-5" />
            {unreadNotifCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-600 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center animate-pulse">
                {unreadNotifCount}
              </span>
            )}
          </button>

          {/* Commercial License Status Badge */}
          <button
            id="btn-license-badge"
            onClick={onOpenLicenseModal}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border shadow-xs ${
              isLicenseActive
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                : 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
            }`}
          >
            {isLicenseActive ? (
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            )}
            <span className="hidden sm:inline">Lisensi:</span>
            <span className="capitalize font-bold">{licenseInfo?.tier}</span>
          </button>

          {/* Quick License Key Trigger */}
          <button
            id="btn-open-license-settings"
            onClick={onOpenLicenseModal}
            className="p-2 text-slate-500 dark:text-slate-400 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
            title="Kelola Lisensi & Pengaturan Klinik"
          >
            <Key className="w-4 h-4" />
          </button>

          {/* Midwife User Profile & Logout */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
            <div
              className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => onNavigate('security-audit')}
              title="Keamanan & Profil Pengguna"
            >
              <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-950 border border-rose-300 dark:border-rose-800 flex items-center justify-center text-rose-700 dark:text-rose-300 font-bold text-xs">
                {currentUser?.name ? currentUser.name.split(' ')[0]?.[0] : 'S'}
              </div>
              <div className="hidden lg:block text-left text-xs">
                <p className="font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  {currentUser?.name || 'Bidan Hjh. Siti, S.ST'}
                </p>
                <p className="text-slate-400 text-[10px]">
                  {currentUser?.role || 'Owner'} &bull; {currentUser?.clinicBranch || 'Pusat'}
                </p>
              </div>
            </div>

            {onLogout && (
              <button
                onClick={onLogout}
                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-800 rounded-lg transition-colors ml-1"
                title="Keluar Sesi (Logout)"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};

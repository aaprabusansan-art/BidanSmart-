import React, { useState } from 'react';
import {
  ShieldAlert,
  FileQuestion,
  ServerCrash,
  WifiOff,
  Wrench,
  ArrowLeft,
  RefreshCw,
  Home,
  Headphones
} from 'lucide-react';

interface ErrorPagesViewProps {
  onGoToDashboard: () => void;
  onShowToast: (title: string, desc?: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
}

export const ErrorPagesView: React.FC<ErrorPagesViewProps> = ({
  onGoToDashboard,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<'403' | '404' | '500' | 'offline' | 'maintenance'>('404');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              System Health & Diagnostics
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">PWA & Exception Pages</span>
          </div>
          <h1 className="text-xl font-bold font-serif text-slate-900 dark:text-white mt-1">
            Halaman Error & Diagnosis Sistem (403, 404, 500, Offline, Maintenance)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Pratinjau tampilan status kesalahan dan koneksi jaringan untuk menjaga pengalaman pengguna BidanSmart AI.
          </p>
        </div>

        <button
          onClick={onGoToDashboard}
          className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 hover:opacity-90 transition-all self-start md:self-auto"
        >
          <Home className="w-4 h-4" /> Kembali ke Dashboard
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('403')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === '403'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <ShieldAlert className="w-4 h-4" /> 403 Forbidden
        </button>

        <button
          onClick={() => setActiveTab('404')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === '404'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <FileQuestion className="w-4 h-4" /> 404 Not Found
        </button>

        <button
          onClick={() => setActiveTab('500')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === '500'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <ServerCrash className="w-4 h-4" /> 500 Server Error
        </button>

        <button
          onClick={() => setActiveTab('offline')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'offline'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <WifiOff className="w-4 h-4" /> Mode Offline / PWA
        </button>

        <button
          onClick={() => setActiveTab('maintenance')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'maintenance'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Wrench className="w-4 h-4" /> Pemeliharaan Sistem
        </button>
      </div>

      {/* Card Content Screen */}
      <div className="bg-white dark:bg-slate-900 p-8 md:p-16 rounded-3xl border border-slate-200 dark:border-slate-800 text-center max-w-3xl mx-auto shadow-sm my-8">
        
        {/* 403 State */}
        {activeTab === '403' && (
          <div className="space-y-6">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-rose-100 text-rose-600 dark:bg-rose-950/80 dark:text-rose-400 flex items-center justify-center shadow-lg">
              <ShieldAlert className="w-10 h-10" />
            </div>
            <div>
              <span className="font-mono text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-widest">HTTP 403 Forbidden</span>
              <h2 className="text-2xl md:text-3xl font-bold font-serif text-slate-900 dark:text-white mt-1">
                Akses Dibatasi atau Tidak Diizinkan
              </h2>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto mt-2 leading-relaxed">
                Akun pengguna Anda saat ini tidak memiliki wewenang (Role Permission) untuk mengakses fitur medis ini. Silakan hubungi Super Admin Klinik atau Manager Klinik untuk pembaruan lisensi peranan.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={onGoToDashboard}
                className="px-5 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition-all"
              >
                Kembali ke Dashboard
              </button>
            </div>
          </div>
        )}

        {/* 404 State */}
        {activeTab === '404' && (
          <div className="space-y-6">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-100 text-amber-600 dark:bg-amber-950/80 dark:text-amber-400 flex items-center justify-center shadow-lg">
              <FileQuestion className="w-10 h-10" />
            </div>
            <div>
              <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest">HTTP 404 Not Found</span>
              <h2 className="text-2xl md:text-3xl font-bold font-serif text-slate-900 dark:text-white mt-1">
                Halaman Tidak Ditemukan
              </h2>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto mt-2 leading-relaxed">
                Tautan yang Anda tuju mungkin telah dipindahkan, dihapus, atau nama modul tidak valid dalam sistem BidanSmart AI.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={onGoToDashboard}
                className="px-5 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-500 transition-all shadow-md"
              >
                Kembali ke Beranda Klinik
              </button>
            </div>
          </div>
        )}

        {/* 500 State */}
        {activeTab === '500' && (
          <div className="space-y-6">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 flex items-center justify-center shadow-lg">
              <ServerCrash className="w-10 h-10" />
            </div>
            <div>
              <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">HTTP 500 Internal Error</span>
              <h2 className="text-2xl md:text-3xl font-bold font-serif text-slate-900 dark:text-white mt-1">
                Terjadi Kesalahan Server Internal
              </h2>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto mt-2 leading-relaxed">
                Sistem mendeteksi kendala pada pemrosesan server. Laporan kesalahan otomatis telah dikirim ke Tim Audit IT Klinik.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => onShowToast('Muat Ulang', 'Memuat ulang sesi koneksi...', 'info')}
                className="px-5 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition-all inline-flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> Coba Muat Ulang
              </button>
            </div>
          </div>
        )}

        {/* Offline State */}
        {activeTab === 'offline' && (
          <div className="space-y-6">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-cyan-100 text-cyan-700 dark:bg-cyan-950/80 dark:text-cyan-300 flex items-center justify-center shadow-lg">
              <WifiOff className="w-10 h-10" />
            </div>
            <div>
              <span className="font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest">Koneksi Internet Terputus</span>
              <h2 className="text-2xl md:text-3xl font-bold font-serif text-slate-900 dark:text-white mt-1">
                Mode Offline PWA Aktif
              </h2>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto mt-2 leading-relaxed">
                BidanSmart AI tetap menyimpan draf rekam medis dan partograf lokal secara aman (Local Sync Cache). Data akan disinkronkan otomatis saat koneksi terhubung kembali.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => onShowToast('Status Jaringan', 'Mengecek ulang sinyal internet...', 'success')}
                className="px-5 py-2.5 rounded-xl bg-cyan-600 text-white text-xs font-semibold hover:bg-cyan-500 transition-all shadow-md inline-flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> Cek Ulang Sinyal
              </button>
            </div>
          </div>
        )}

        {/* Maintenance State */}
        {activeTab === 'maintenance' && (
          <div className="space-y-6">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300 flex items-center justify-center shadow-lg">
              <Wrench className="w-10 h-10" />
            </div>
            <div>
              <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Pemeliharaan Terjadwal Kemenkes</span>
              <h2 className="text-2xl md:text-3xl font-bold font-serif text-slate-900 dark:text-white mt-1">
                Sistem Sedang Dalam Pemeliharaan
              </h2>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto mt-2 leading-relaxed">
                Kami sedang memperbarui modul Bridging SATUSEHAT & Smart AI. Layanan akan kembali normal dalam estimasi 15 menit.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => onShowToast('Bantuan Tech', 'Menghubungi Tim Support SaaS...', 'info')}
                className="px-5 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition-all inline-flex items-center gap-2"
              >
                <Headphones className="w-4 h-4" /> Hubungi Support 24/7
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

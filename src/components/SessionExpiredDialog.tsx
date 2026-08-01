import React, { useEffect, useState } from 'react';
import { Clock, ShieldAlert, LogOut, RefreshCw } from 'lucide-react';

interface SessionExpiredDialogProps {
  isOpen: boolean;
  onExtendSession: () => void;
  onLogout: () => void;
}

export const SessionExpiredDialog: React.FC<SessionExpiredDialogProps> = ({
  isOpen,
  onExtendSession,
  onLogout,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(60);

  useEffect(() => {
    if (!isOpen) {
      setSecondsLeft(60);
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onLogout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, onLogout]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-rose-200 dark:border-rose-900 text-center relative">
        
        <div className="w-14 h-14 bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-200 dark:border-amber-800 animate-bounce">
          <Clock className="w-7 h-7" />
        </div>

        <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white">Sesi Login Segera Berakhir</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
          Sesuai standar keamanan data medis RME Kemenkes, sesi login Anda akan ditutup otomatis demi menjaga kerahasiaan data pasien.
        </p>

        <div className="my-5 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
          <span className="text-3xl font-extrabold font-mono text-rose-600 dark:text-rose-400">
            00:{secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}
          </span>
          <p className="text-[11px] font-semibold text-slate-400 mt-0.5">Waktu tersisa sebelum auto-logout</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onLogout}
            className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar Sesi</span>
          </button>

          <button
            onClick={() => {
              setSecondsLeft(60);
              onExtendSession();
            }}
            className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-md shadow-rose-900/30 transition-all flex items-center justify-center gap-1.5"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Perpanjang Sesi</span>
          </button>
        </div>

      </div>
    </div>
  );
};

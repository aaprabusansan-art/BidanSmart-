import React, { useState, useEffect } from 'react';
import { Search, FileText, Activity, Users, Sparkles, CreditCard, Pill, BarChart3, Settings, Key, X, ArrowRight } from 'lucide-react';
import { NavView, Patient } from '../types';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: NavView) => void;
  patients: Patient[];
  onOpenNewPatientModal: () => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  patients,
  onOpenNewPatientModal,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled outside or via event
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickNavItems: { id: NavView; label: string; icon: any; category: string }[] = [
    { id: 'dashboard', label: 'Dashboard Eksekutif', icon: Activity, category: 'Menu Navigasi' },
    { id: 'emr', label: 'Rekam Medis (RME ANC/PNC/KB)', icon: FileText, category: 'Menu Navigasi' },
    { id: 'partograph', label: 'Partograf Digital AI (WHO)', icon: Activity, category: 'Menu Navigasi' },
    { id: 'queue-beds', label: 'Antrean & Bed VK Bersalin', icon: Users, category: 'Menu Navigasi' },
    { id: 'smart-ai', label: 'Smart AI Clinical Assistant', icon: Sparkles, category: 'Menu Navigasi' },
    { id: 'billing', label: 'Kasir, Billing & Kwitansi', icon: CreditCard, category: 'Menu Navigasi' },
    { id: 'pharmacy', label: 'Apotek & Stok BMHP', icon: Pill, category: 'Menu Navigasi' },
    { id: 'reports', label: 'Laporan PWS-KIA & Kohort', icon: BarChart3, category: 'Menu Navigasi' },
    { id: 'analytics', label: 'Analitik & Performa Klinik', icon: BarChart3, category: 'Menu Navigasi' },
    { id: 'settings', label: 'Pengaturan Klinik & Cetak Header', icon: Settings, category: 'Menu Navigasi' },
    { id: 'license', label: 'Manajemen Lisensi Komersial', icon: Key, category: 'Menu Navigasi' },
  ];

  const filteredNav = quickNavItems.filter((i) =>
    i.label.toLowerCase().includes(query.toLowerCase())
  );

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.rmNumber.toLowerCase().includes(query.toLowerCase()) ||
      p.nik.includes(query)
  );

  const handleSelectNav = (view: NavView) => {
    onNavigate(view);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-rose-100 dark:border-slate-800 overflow-hidden my-auto flex flex-col max-h-[80vh]">
        
        {/* Search Header */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-slate-50/80 dark:bg-slate-900">
          <Search className="w-5 h-5 text-rose-500 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari pasien (Nama/RM/NIK), modul sistem, atau tindakan..."
            className="w-full bg-transparent border-none text-slate-800 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none"
          />
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Command Body */}
        <div className="p-3 overflow-y-auto space-y-4 max-h-[60vh]">
          
          {/* Quick Action Trigger */}
          <div>
            <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider px-3 mb-1.5">
              Tindakan Cepat
            </div>
            <button
              onClick={() => {
                onOpenNewPatientModal();
                onClose();
              }}
              className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-rose-50 dark:hover:bg-slate-800 flex items-center justify-between text-xs font-bold text-rose-700 dark:text-rose-400 transition-colors group"
            >
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4 text-rose-500" />
                + Registrasi Pasien Baru (ANC / VK / PNC / KB)
              </span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Patient Matches */}
          {query.trim().length > 0 && (
            <div>
              <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider px-3 mb-1.5">
                Hasil Pencarian Pasien ({filteredPatients.length})
              </div>
              {filteredPatients.length === 0 ? (
                <p className="text-xs text-slate-400 px-3 py-2 italic">Tidak ditemukan pasien dengan kata kunci "{query}".</p>
              ) : (
                <div className="space-y-1">
                  {filteredPatients.slice(0, 5).map((p) => (
                    <div
                      key={p.id}
                      onClick={() => handleSelectNav('emr')}
                      className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-all flex items-center justify-between group"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                          {p.name}
                          <span className="text-[10px] bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 px-1.5 py-0.5 rounded-md font-mono">
                            {p.rmNumber}
                          </span>
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          Usia: {p.age} thn | Status: {p.status} | Risiko: {p.riskCategory}
                        </p>
                      </div>
                      <span className="text-[11px] font-semibold text-rose-600 group-hover:underline">
                        Buka RME &rarr;
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Module Navigation Items */}
          <div>
            <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider px-3 mb-1.5">
              Navigasi Modul BidanSmart AI
            </div>
            <div className="space-y-1">
              {filteredNav.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectNav(item.id)}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover:text-rose-600 transition-colors" />
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono group-hover:text-slate-600">
                      Buka
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Footer Hint */}
        <div className="p-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-[11px] text-slate-400">
          <span>Gunakan <kbd className="px-1.5 py-0.5 bg-white dark:bg-slate-800 border rounded text-[10px] font-mono">Esc</kbd> untuk menutup</span>
          <span>BidanSmart Commercial SaaS v2.5</span>
        </div>

      </div>
    </div>
  );
};

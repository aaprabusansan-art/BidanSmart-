import React, { useState, useEffect } from 'react';
import { Search, X, User, FileText, Pill, Activity, ArrowRight } from 'lucide-react';
import { NavView, Patient } from '../../types';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  patients: Patient[];
  onNavigate: (view: NavView) => void;
  onSelectPatient?: (patient: Patient) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  patients,
  onNavigate,
  onSelectPatient,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.rmNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.phone.includes(searchTerm)
  );

  const modulesList = [
    { title: 'Pendaftaran & Antrian', nav: 'queues' as NavView },
    { title: 'Rekam Medis (EMR)', nav: 'emr' as NavView },
    { title: 'Poli ANC Ibu Hamil', nav: 'anc' as NavView },
    { title: 'Partograf VK Persalinan', nav: 'partograph' as NavView },
    { title: 'Bayi Baru Lahir (BBL)', nav: 'newborn' as NavView },
    { title: 'Apotek & Farmasi', nav: 'pharmacy' as NavView },
    { title: 'Kasir & Payment', nav: 'billing' as NavView },
    { title: 'Laporan PWS-KIA', nav: 'pws-kia' as NavView },
  ].filter((m) => m.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-start justify-center pt-20 p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-rose-500" />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari Pasien, No RM, Obat, atau Navigasi Modul (misal: 'Dewi', 'RM-001', 'ANC')..."
            className="flex-1 bg-transparent text-sm font-semibold text-slate-800 dark:text-slate-100 outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results Area */}
        <div className="p-4 flex-1 overflow-y-auto space-y-4 text-xs">
          
          {/* Patient Results */}
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400 mb-2">Pasien Terdaftar ({filteredPatients.length})</div>
            {filteredPatients.length === 0 ? (
              <p className="text-slate-400 italic">Tidak ada pasien ditemukan.</p>
            ) : (
              <div className="space-y-1.5">
                {filteredPatients.slice(0, 5).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      if (onSelectPatient) onSelectPatient(p);
                      onNavigate('emr');
                      onClose();
                    }}
                    className="w-full text-left p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-slate-100 dark:border-slate-800 flex items-center justify-between transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 font-bold flex items-center justify-center">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-xs">{p.name} ({p.rmNumber})</h4>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">{p.status} • KSPR: {p.riskCategory} • {p.phone}</p>
                      </div>
                    </div>

                    <ArrowRight className="w-4 h-4 text-rose-500" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Module Navigation Shortcuts */}
          {modulesList.length > 0 && (
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400 mb-2">Pintasan Modul Aplikasi</div>
              <div className="grid grid-cols-2 gap-2">
                {modulesList.map((m, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onNavigate(m.nav);
                      onClose();
                    }}
                    className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800 text-left font-bold text-slate-800 dark:text-slate-200 text-xs"
                  >
                    {m.title}
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 flex items-center justify-between">
          <span>Tekan ESC atau Ctrl+K untuk menutup</span>
          <span>BidanSmart AI Global Search</span>
        </div>

      </div>
    </div>
  );
};

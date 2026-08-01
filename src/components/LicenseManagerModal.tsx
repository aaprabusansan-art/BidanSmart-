import React, { useState } from 'react';
import { Key, ShieldCheck, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { LicenseInfo } from '../types';

interface LicenseManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  licenseInfo: LicenseInfo;
  onVerifyKey: (key: string) => Promise<{ success: boolean; message: string }>;
}

export const LicenseManagerModal: React.FC<LicenseManagerModalProps> = ({
  isOpen,
  onClose,
  licenseInfo,
  onVerifyKey,
}) => {
  const [inputKey, setInputKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!isOpen) return null;

  const handleVerify = async (keyToUse?: string) => {
    const key = (keyToUse || inputKey).trim();
    if (!key) {
      setMessage({ type: 'error', text: 'Silakan masukkan Kunci Lisensi.' });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const res = await onVerifyKey(key);
      if (res.success) {
        setMessage({ type: 'success', text: res.message });
      } else {
        setMessage({ type: 'error', text: res.message });
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: 'Gagal memverifikasi lisensi.' });
    } finally {
      setLoading(false);
    }
  };

  const presetKeys = [
    { label: 'ENTERPRISE SAAS (SAIK Format)', key: 'SAIK-2026-X892-PRO-9988' },
    { label: 'PRO EDITION (5.000 Pasien)', key: 'BIDAN-SMART-9921-X81A-ULTIMATE' },
    { label: 'ENTERPRISE HOSPITAL (Multi Cabang)', key: 'BIDAN-ENTERPRISE-MATERNITY' },
    { label: 'MASTER VIP ALL-ACCESS', key: 'BIDAN-MASTER-VIP' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-rose-100 overflow-hidden my-8 animate-in fade-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-rose-600 via-rose-500 to-rose-700 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors text-xs font-bold"
          >
            ✕
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white border border-white/30">
              <Key className="w-6 h-6" />
            </div>
            <div>
              <span className="bg-white/20 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Aktivasi Lisensi Komersial
              </span>
              <h3 className="font-bold text-xl text-white font-serif mt-1">
                BidanSmart AI License Manager
              </h3>
              <p className="text-xs text-rose-100">
                Aktivasi lisensi resmi untuk Klinik Bidan Praktik Mandiri & Rumah Bersalin
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Active Status Banner */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Status Lisensi Saat Ini</p>
                <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  {licenseInfo.tier}
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded-full uppercase font-extrabold">
                    {licenseInfo.status}
                  </span>
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">Pemilik: <strong>{licenseInfo.ownerName}</strong></p>
              </div>
            </div>

            <div className="text-left sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-200">
              <p className="text-[11px] text-slate-400">Masa Aktif s/d</p>
              <p className="text-sm font-bold text-slate-800">{licenseInfo.validUntil}</p>
            </div>
          </div>

          {/* Alert Message */}
          {message && (
            <div
              className={`p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2.5 ${
                message.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}
            >
              {message.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span>{message.text}</span>
            </div>
          )}

          {/* Form Input */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Kunci Lisensi Produk (License Key)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputKey}
                  onChange={(e) => setInputKey(e.target.value)}
                  placeholder="Contoh: BIDAN-SMART-9921-X81A-ULTIMATE"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-mono tracking-wider focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none uppercase"
                />
                <button
                  onClick={() => handleVerify()}
                  disabled={loading}
                  className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md shadow-rose-200 disabled:opacity-50 transition-all flex items-center gap-1.5"
                >
                  {loading ? 'Memverifikasi...' : 'Aktivasi Lisensi'}
                </button>
              </div>
            </div>
          </div>

          {/* Demo Preset Keys */}
          <div>
            <span className="text-xs font-bold text-slate-600 block mb-2">
              Pilih Lisensi Demo Komersial Cepat (Uji Coba Langsung):
            </span>
            <div className="space-y-2">
              {presetKeys.map((p) => (
                <div
                  key={p.key}
                  onClick={() => {
                    setInputKey(p.key);
                    handleVerify(p.key);
                  }}
                  className="p-3 rounded-xl border border-slate-200 hover:border-rose-400 hover:bg-rose-50/50 cursor-pointer transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-rose-500 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="text-xs font-bold text-slate-800">{p.label}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{p.key}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-rose-600 group-hover:underline">
                    Gunakan Kunci Ini &rarr;
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Features Included List */}
          <div className="pt-2">
            <h5 className="text-xs font-bold text-slate-800 mb-2">Fitur Terbuka Pada Lisensi Ini:</h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
              {licenseInfo.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl transition-colors"
          >
            Tutup Manager
          </button>
        </div>

      </div>
    </div>
  );
};

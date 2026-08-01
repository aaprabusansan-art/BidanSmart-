import React, { useState } from 'react';
import { X, Key, Building, User, Mail, Phone, MapPin, ShieldCheck, HelpCircle, Sparkles } from 'lucide-react';
import { LicenseInfo } from '../types';

interface FirstActivationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onActivate: (key: string, clinicData: any) => Promise<{ success: boolean; message: string }>;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'error') => void;
}

export const FirstActivationModal: React.FC<FirstActivationModalProps> = ({
  isOpen,
  onClose,
  onActivate,
  onShowToast,
}) => {
  const [form, setForm] = useState({
    clinicName: '',
    ownerName: '',
    email: '',
    phone: '',
    city: '',
    province: '',
    licenseKey: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.licenseKey) {
      setErrorMsg('Masukkan License Key komersial Anda.');
      return;
    }
    setErrorMsg('');
    setIsLoading(true);

    try {
      const res = await onActivate(form.licenseKey, form);
      setIsLoading(false);
      if (res.success) {
        onShowToast('Aktivasi Berhasil!', res.message, 'success');
        onClose();
      } else {
        setErrorMsg(res.message);
      }
    } catch (err) {
      setIsLoading(false);
      setErrorMsg('Gagal menghubungkan server lisensi. Silakan coba lagi.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-rose-100 dark:border-slate-800 relative my-8">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="p-3.5 bg-gradient-to-tr from-rose-600 to-rose-500 text-white rounded-2xl shadow-md shadow-rose-900/20">
            <Key className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider border border-rose-200 dark:border-rose-900">
                Aktivasi Lisensi SaaS Pertama
              </span>
              <Sparkles className="w-4 h-4 text-rose-500" />
            </div>
            <h2 className="text-xl font-bold font-serif text-slate-900 dark:text-white mt-1">
              Selamat Datang di BidanSmart AI
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Lengkapi formulir pendaftaran klinik dan verifikasi Lisensi untuk mengaktifkan RME.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-5 p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nama Klinik / Bidan Mandiri
              </label>
              <div className="relative">
                <Building className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={form.clinicName}
                  onChange={(e) => setForm({ ...form, clinicName: e.target.value })}
                  placeholder="Klinik Kebidanan Siti..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:border-rose-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nama Bidan Pemilik
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={form.ownerName}
                  onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                  placeholder="Bidan Siti, S.ST"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:border-rose-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Email Terdaftar
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="siti@klinik.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:border-rose-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nomor WhatsApp
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="081234567890"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:border-rose-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Kota / Kabupaten
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Jakarta Selatan"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:border-rose-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Provinsi
              </label>
              <input
                type="text"
                value={form.province}
                onChange={(e) => setForm({ ...form, province: e.target.value })}
                placeholder="DKI Jakarta"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:border-rose-500 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Serial License Key Komersial (SaaS Key)
            </label>
            <div className="relative">
              <Key className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-rose-500" />
              <input
                type="text"
                value={form.licenseKey}
                onChange={(e) => setForm({ ...form, licenseKey: e.target.value })}
                placeholder="Gunakan: BIDAN-SMART-9921-X81A-ULTIMATE"
                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-rose-300 dark:border-rose-800 bg-rose-50/50 dark:bg-slate-800 text-xs font-mono font-bold text-rose-700 dark:text-rose-300 focus:border-rose-600 focus:outline-none uppercase"
                required
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Gunakan key demo: <span className="font-mono text-rose-600 font-bold">BIDAN-SMART-9921-X81A-ULTIMATE</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-3">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:flex-1 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-rose-900/30 transition-all flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isLoading ? 'Verifikasi Lisensi...' : 'Verifikasi & Aktifkan Lisensi'}</span>
            </button>

            <a
              href="https://wa.me/6281298765432?text=Halo%20Tim%20Sales%20BidanSmart%20AI,%20saya%20ingin%20membeli%20Lisensi"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-4 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl transition-all text-center flex items-center justify-center gap-1.5"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Hubungi Sales</span>
            </a>
          </div>

        </form>

      </div>
    </div>
  );
};

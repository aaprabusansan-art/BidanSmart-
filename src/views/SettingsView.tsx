import React, { useState } from 'react';
import { Settings, Building, FileText, PhoneCall, Moon, Sun, Globe, Save, CheckCircle2, ShieldCheck, Printer } from 'lucide-react';
import { ClinicSettings, LicenseInfo } from '../types';

interface SettingsViewProps {
  settings: ClinicSettings;
  onUpdateSettings: (newSettings: ClinicSettings) => void;
  licenseInfo: LicenseInfo;
  onOpenLicenseModal: () => void;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'error') => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
  licenseInfo,
  onOpenLicenseModal,
  onShowToast,
}) => {
  const [form, setForm] = useState<ClinicSettings>(settings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(form);
    onShowToast('Pengaturan Berhasil Disimpan', 'Konfigurasi klinik dan cetak nota telah diperbarui.', 'success');
  };

  return (
    <div id="view-settings" className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 rounded-2xl p-6 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-rose-500/20 text-rose-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-rose-500/30">
              Konfigurasi Sistem Klinik
            </span>
          </div>
          <h1 className="text-2xl font-bold font-serif text-white">Pengaturan Klinik & Cetak Header</h1>
          <p className="text-xs text-slate-300 mt-1">
            Atur identitas Bidan, SIPB, nomor STR, format cetak kwitansi, resep, dan integrasi WhatsApp Auto.
          </p>
        </div>

        <button
          onClick={handleSubmit}
          className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-900/40 transition-all flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>Simpan Pengaturan</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Clinic Identity & Credentials */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base font-serif flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <Building className="w-5 h-5 text-rose-600" />
            Identitas Klinik & Legalitas Bidan Mandiri
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nama Klinik / Bidan Praktik Mandiri (BPM)
              </label>
              <input
                type="text"
                value={form.clinicName}
                onChange={(e) => setForm({ ...form, clinicName: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:border-rose-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nama Bidan Pemilik / Penganggung Jawab
              </label>
              <input
                type="text"
                value={form.ownerName}
                onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:border-rose-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nomor SIPB (Surat Izin Praktik Bidan)
              </label>
              <input
                type="text"
                value={form.sipbNumber}
                onChange={(e) => setForm({ ...form, sipbNumber: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono focus:border-rose-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nomor STRB (Surat Tanda Registrasi Bidan)
              </label>
              <input
                type="text"
                value={form.strNumber}
                onChange={(e) => setForm({ ...form, strNumber: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono focus:border-rose-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nomor Telepon / WhatsApp Klinik
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:border-rose-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Alamat Lengkap Klinik
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:border-rose-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Print Header Configuration */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base font-serif flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <Printer className="w-5 h-5 text-rose-600" />
            Format Cetak Kwitansi & Cop Surat Resep
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Header Kop Cetak Kwitansi / Struk Kasir
              </label>
              <textarea
                rows={3}
                value={form.headerKwitansiText}
                onChange={(e) => setForm({ ...form, headerKwitansiText: e.target.value })}
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono focus:border-rose-500 focus:outline-none"
              />
              <p className="text-[10px] text-slate-400 mt-1">Akan tercetak di bagian teratas struk transaksi pasien.</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Header Kop Cetak Resep & Surat Keterangan Hamil/Partus
              </label>
              <textarea
                rows={3}
                value={form.headerResepText}
                onChange={(e) => setForm({ ...form, headerResepText: e.target.value })}
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono focus:border-rose-500 focus:outline-none"
              />
              <p className="text-[10px] text-slate-400 mt-1">Digunakan untuk surat rujukan, lembar resep, dan keterangan medis.</p>
            </div>
          </div>
        </div>

        {/* WhatsApp & Preferences */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base font-serif flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <PhoneCall className="w-5 h-5 text-rose-600" />
            Integrasi WhatsApp Reminder & Pengaturan Tampilan
          </h3>

          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <input
                type="checkbox"
                checked={form.waAutoReminderEnabled}
                onChange={(e) => setForm({ ...form, waAutoReminderEnabled: e.target.checked })}
                className="w-4 h-4 text-rose-600 rounded-md focus:ring-rose-500"
              />
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Aktifkan WhatsApp Auto Reminder Kontrol ANC / HPL / KB Pasien
                </p>
                <p className="text-[11px] text-slate-400">
                  Sistem akan membuat teks reminder ramah otomatis berbasis AI saat mendekati jadwal kontrol.
                </p>
              </div>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Bahasa Antarmuka Aplikasi (Language)
                </label>
                <select
                  value={form.language}
                  onChange={(e) => setForm({ ...form, language: e.target.value as 'id' | 'en' })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:border-rose-500 focus:outline-none"
                >
                  <option value="id">Bahasa Indonesia (Standar Kemenkes RI)</option>
                  <option value="en">English (International Midwifery Standard)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Status Lisensi Komersial SaaS Saat Ini
                </label>
                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-between text-xs">
                  <span className="font-bold text-rose-600">{licenseInfo.tier}</span>
                  <button
                    type="button"
                    onClick={onOpenLicenseModal}
                    className="text-[10px] font-extrabold text-white bg-rose-600 hover:bg-rose-700 px-2.5 py-1 rounded-lg uppercase"
                  >
                    Kelola Lisensi &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-900/40 transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Seluruh Pengaturan</span>
          </button>
        </div>

      </form>

    </div>
  );
};

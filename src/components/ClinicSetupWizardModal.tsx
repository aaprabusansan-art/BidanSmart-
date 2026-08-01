import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Building,
  User,
  MapPin,
  ShieldCheck,
  Key,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Clock,
  Phone,
  Mail,
  Lock,
  Layers,
  FileText
} from 'lucide-react';
import { validateLicenseKeyFormat } from '../lib/licenseService';

interface ClinicSetupWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCompleteSetup: (setupData: any) => void;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
}

export const ClinicSetupWizardModal: React.FC<ClinicSetupWizardModalProps> = ({
  isOpen,
  onClose,
  onCompleteSetup,
  onShowToast,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [licenseKeyInput, setLicenseKeyInput] = useState('SAIK-2026-X892-PRO-9988');
  const [licenseError, setLicenseError] = useState('');

  // Step 1: Legal Profile
  const [profile, setProfile] = useState({
    clinicName: 'Klinik Bersalin Permata Bunda',
    ownerName: 'Bd. Hj. Endang Rahayu, S.ST',
    sipbNumber: '446.2/8812/SIPB-KMN/2026',
    npwpNumber: '82.910.331.0-422.000',
    email: 'admin@permatabunda.bidansmart.id',
    phone: '0813-2211-9988',
  });

  // Step 2: First Branch
  const [branch, setBranch] = useState({
    branchName: 'Cabang Utama Bandung Kota',
    address: 'Jl. Pajajaran No. 102',
    city: 'Bandung',
    province: 'Jawa Barat',
    timeZone: 'WIB (Asia/Jakarta)',
  });

  // Step 3: Super Admin Account
  const [adminAcc, setAdminAcc] = useState({
    adminName: 'Bd. Hj. Endang Rahayu, S.ST',
    adminEmail: 'endang.rahayu@permatabunda.bidansmart.id',
    adminPhone: '0813-2211-9988',
    password: 'Password123!',
    confirmPassword: 'Password123!',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    const val = validateLicenseKeyFormat(licenseKeyInput);
    if (!val.isValid) {
      setLicenseError(val.message);
      return;
    }
    setLicenseError('');
    setStep(2);
  };

  const handleNextStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handleNextStep3 = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminAcc.password !== adminAcc.confirmPassword) {
      onShowToast('Password Tidak Cocok', 'Konfirmasi password harus sama persis.', 'error');
      return;
    }
    if (adminAcc.password.length < 8) {
      onShowToast('Password Terlalu Pendek', 'Password minimal 8 karakter.', 'error');
      return;
    }
    setStep(4);
  };

  const handleFinalActivation = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onShowToast(
        'Aktivasi Tenant Successful!',
        `Klinik ${profile.clinicName} berhasil didaftarkan dengan Serial Key terverifikasi.`,
        'success'
      );
      onCompleteSetup({
        licenseKey: licenseKeyInput,
        profile,
        branch,
        adminAcc,
      });
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative text-slate-100 my-6">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Wizard Header */}
        <div className="mb-6 space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 font-extrabold text-[10px] uppercase tracking-wider">
              Setup Wizard Klinik Bidan & Tenant SaaS
            </span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-serif text-white">
            Wizard Aktivasi & Inisialisasi Klinik
          </h2>
          <p className="text-xs text-slate-400">
            Lengkapi data legalitas, cabang utama, dan akun Super Admin untuk mengaktifkan RME.
          </p>
        </div>

        {/* Step Indicator Bar */}
        <div className="grid grid-cols-4 gap-2 mb-8">
          {[
            { num: 1, title: 'Lisensi & Legal' },
            { num: 2, title: 'Cabang Utama' },
            { num: 3, title: 'Super Admin' },
            { num: 4, title: 'Aktivasi' },
          ].map((s) => (
            <div
              key={s.num}
              className={`p-2.5 rounded-xl border text-center transition-all ${
                step === s.num
                  ? 'bg-rose-950/80 border-rose-500/60 text-white shadow-lg'
                  : step > s.num
                  ? 'bg-slate-800/80 border-emerald-500/50 text-emerald-300'
                  : 'bg-slate-950/50 border-slate-800 text-slate-500'
              }`}
            >
              <div className="text-[10px] uppercase font-bold tracking-wider">Langkah {s.num}</div>
              <div className="text-xs font-semibold truncate mt-0.5">{s.title}</div>
            </div>
          ))}
        </div>

        {/* STEP 1: License Key & Legal Profile */}
        {step === 1 && (
          <form onSubmit={handleNextStep1} className="space-y-4">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
              <label className="text-xs font-bold text-slate-200 block flex items-center justify-between">
                <span>Serial License Key Komersial (16-Digit):</span>
                <span className="text-[10px] text-rose-400">Format: SAIK-XXXX-XXXX-XXXX</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={licenseKeyInput}
                  onChange={(e) => {
                    setLicenseKeyInput(e.target.value.toUpperCase());
                    setLicenseError('');
                  }}
                  placeholder="SAIK-2026-X892-PRO-9988"
                  className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-sm font-mono text-rose-300 font-bold focus:outline-none focus:border-rose-500 tracking-wider"
                  required
                />
                <Key className="w-4 h-4 text-slate-500 absolute right-3.5 top-3.5" />
              </div>
              {licenseError && <p className="text-[11px] font-semibold text-rose-400">{licenseError}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Nama Klinik Kebidanan / BPM</label>
                <input
                  type="text"
                  value={profile.clinicName}
                  onChange={(e) => setProfile({ ...profile, clinicName: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Nama Penanggung Jawab / Bidan Owner</label>
                <input
                  type="text"
                  value={profile.ownerName}
                  onChange={(e) => setProfile({ ...profile, ownerName: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">No. SIPB Bidan (Surat Izin Praktik)</label>
                <input
                  type="text"
                  value={profile.sipbNumber}
                  onChange={(e) => setProfile({ ...profile, sipbNumber: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">NPWP Klinik (Opsional)</label>
                <input
                  type="text"
                  value={profile.npwpNumber}
                  onChange={(e) => setProfile({ ...profile, npwpNumber: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Email Resmi Klinik</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">No. Telepon / WhatsApp</label>
                <input
                  type="text"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
                  required
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg flex items-center gap-2"
              >
                <span>Lanjut ke Cabang Utama</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: First Branch Setup */}
        {step === 2 && (
          <form onSubmit={handleNextStep2} className="space-y-4">
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Nama Cabang Klinik Utama</label>
                <input
                  type="text"
                  value={branch.branchName}
                  onChange={(e) => setBranch({ ...branch, branchName: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Alamat Lengkap Praktik</label>
                <textarea
                  rows={2}
                  value={branch.address}
                  onChange={(e) => setBranch({ ...branch, address: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Kota / Kabupaten</label>
                  <input
                    type="text"
                    value={branch.city}
                    onChange={(e) => setBranch({ ...branch, city: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Provinsi</label>
                  <input
                    type="text"
                    value={branch.province}
                    onChange={(e) => setBranch({ ...branch, province: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Zona Waktu</label>
                  <select
                    value={branch.timeZone}
                    onChange={(e) => setBranch({ ...branch, timeZone: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  >
                    <option value="WIB (Asia/Jakarta)">WIB (Asia/Jakarta)</option>
                    <option value="WITA (Asia/Makassar)">WITA (Asia/Makassar)</option>
                    <option value="WIT (Asia/Jayapura)">WIT (Asia/Jayapura)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali</span>
              </button>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg flex items-center gap-2"
              >
                <span>Lanjut ke Akun Admin</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: Super Admin Account */}
        {step === 3 && (
          <form onSubmit={handleNextStep3} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Nama Lengkap Bidan Super Admin</label>
                <input
                  type="text"
                  value={adminAcc.adminName}
                  onChange={(e) => setAdminAcc({ ...adminAcc, adminName: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Email Login Admin</label>
                <input
                  type="email"
                  value={adminAcc.adminEmail}
                  onChange={(e) => setAdminAcc({ ...adminAcc, adminEmail: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Password Baru (min 8 karakter)</label>
                <input
                  type="password"
                  value={adminAcc.password}
                  onChange={(e) => setAdminAcc({ ...adminAcc, password: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Konfirmasi Password</label>
                <input
                  type="password"
                  value={adminAcc.confirmPassword}
                  onChange={(e) => setAdminAcc({ ...adminAcc, confirmPassword: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  required
                />
              </div>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-[11px] text-slate-400">
              <span className="font-bold text-amber-400 block">Password Policy Checklist:</span>
              <span>- Minimal 8 Karakter • Mengandung Huruf Besar, Angka, dan Simbol Khusus</span>
            </div>

            <div className="pt-4 flex justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali</span>
              </button>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg flex items-center gap-2"
              >
                <span>Lanjut Ringkasan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 4: Summary & Final Activation */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Ringkasan Pendaftaran Tenant Klinik
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-500 block">Klinik & Legal:</span>
                  <strong className="text-white block">{profile.clinicName}</strong>
                  <span className="text-slate-400 text-[11px]">SIPB: {profile.sipbNumber}</span>
                </div>

                <div>
                  <span className="text-slate-500 block">Serial License Key:</span>
                  <strong className="text-rose-300 font-mono block">{licenseKeyInput}</strong>
                  <span className="text-emerald-400 text-[11px]">Status: Enterprise SaaS Active</span>
                </div>

                <div>
                  <span className="text-slate-500 block">Cabang Pertama:</span>
                  <strong className="text-white block">{branch.branchName}</strong>
                  <span className="text-slate-400 text-[11px]">{branch.city}, {branch.province}</span>
                </div>

                <div>
                  <span className="text-slate-500 block">Akun Super Admin:</span>
                  <strong className="text-white block">{adminAcc.adminName}</strong>
                  <span className="text-slate-400 text-[11px]">{adminAcc.adminEmail}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Ubah Data</span>
              </button>

              <button
                type="button"
                onClick={handleFinalActivation}
                disabled={isSubmitting}
                className="px-8 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-xs shadow-xl flex items-center gap-2"
              >
                {isSubmitting ? (
                  <span>Menginisialisasi Database Tenant...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Inisialisasi & Masuk Dashboard</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

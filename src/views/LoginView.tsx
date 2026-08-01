import React, { useState } from 'react';
import { Stethoscope, Lock, User, Eye, EyeOff, Sparkles, Key, KeyRound, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { UserItem } from '../types';

interface LoginViewProps {
  onLoginSuccess: (user: UserItem) => void;
  onOpenForgotPassword: () => void;
  onOpenFirstActivation: () => void;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'error') => void;
  onBackToLanding?: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onLoginSuccess,
  onOpenForgotPassword,
  onOpenFirstActivation,
  onShowToast,
  onBackToLanding,
}) => {
  const [usernameOrEmail, setUsernameOrEmail] = useState('bidansiti');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!usernameOrEmail || !password) {
      setErrorMsg('Harap isi username/email dan password.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      // Simulate login auth validation
      if (password === 'wrong') {
        setErrorMsg('Username atau password yang Anda masukkan salah.');
        onShowToast('Login Gagal', 'Kredensial tidak ditemukan atau password salah.', 'error');
        return;
      }

      // Mock User
      const loggedUser: UserItem = {
        id: 'USR-001',
        name: 'Bidan Hjh. Siti Nurhaliza, S.ST',
        email: usernameOrEmail.includes('@') ? usernameOrEmail : 'siti.nurhaliza@bidan-sitinurhaliza.com',
        username: usernameOrEmail.includes('@') ? 'bidansiti' : usernameOrEmail,
        role: usernameOrEmail.includes('admin') ? 'Super Admin' : 'Owner',
        status: 'Aktif',
        clinicBranch: 'Pusat Kebayoran',
        lastLogin: '2026-07-30 21:20 WIB',
        phone: '081298765432',
        sipbNumber: '446/SIPB/DINKES/2024/00821',
      };

      onShowToast('Autentikasi Berhasil', `Selamat datang kembali, ${loggedUser.name}!`, 'success');
      onLoginSuccess(loggedUser);
    }, 1000);
  };

  const setDemoCredentials = (uname: string, roleName: string) => {
    setUsernameOrEmail(uname);
    setPassword('password123');
    onShowToast(`Kredensial Demo Set`, `Username: ${uname} (${roleName})`, 'info');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900 flex items-center justify-center p-4 sm:p-6 text-slate-100 font-sans">
      
      <div className="max-w-4xl w-full bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-rose-100 dark:border-slate-800 overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Left Side: Modern Medical Branding & Illustration */}
        <div className="bg-gradient-to-br from-rose-900 via-rose-800 to-rose-950 p-8 sm:p-10 flex flex-col justify-between text-white relative overflow-hidden">
          
          <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
            <Stethoscope className="w-80 h-80 text-white" />
          </div>

          <div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-lg">
                <Stethoscope className="w-7 h-7" />
              </div>
              <div>
                <span className="font-extrabold text-2xl font-serif tracking-tight">BidanSmart</span>
                <span className="ml-1.5 bg-rose-500/40 text-rose-200 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider border border-rose-400/30">
                  AI Enterprise
                </span>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <h1 className="text-2xl sm:text-3xl font-bold font-serif leading-tight">
                Sistem Informasi Rekam Medis Kebidanan & Rumah Bersalin
              </h1>
              <p className="text-xs text-rose-100/80 leading-relaxed">
                Platform SaaS terintegrasi standar Kemenkes RI dengan Asisten AI Kebidanan, Partograf WHO Digital, PWS-KIA, dan Kasir Billing.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-rose-700/50 space-y-3">
            <div className="flex items-center gap-2 text-xs text-rose-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Sertifikasi Enkripsi Medis AES-256 & SATUSEHAT Ready</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-rose-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Multi-Role Access & SaaS Commercial License System</span>
            </div>

            <div className="pt-2 flex items-center justify-between text-[11px] text-rose-300/80 font-mono">
              <span>Status Sistem: ONLINE</span>
              <span>Versi v2.4.0 (Sprint 02)</span>
            </div>
          </div>

        </div>

        {/* Right Side: Login Form */}
        <div className="p-8 sm:p-10 flex flex-col justify-between bg-white dark:bg-slate-900">
          
          <div>
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold font-serif text-slate-900 dark:text-white">Login Pengguna</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Masukkan akun Bidan / Staf terdaftar untuk mengakses klinik.
                </p>
              </div>
              {onBackToLanding && (
                <button
                  type="button"
                  onClick={onBackToLanding}
                  className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline shrink-0 ml-2"
                >
                  ← Landing Page
                </button>
              )}
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Email / Username
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={usernameOrEmail}
                    onChange={(e) => setUsernameOrEmail(e.target.value)}
                    placeholder="bidansiti atau email@klinik.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white focus:bg-white focus:border-rose-500 focus:outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Password / Sandi
                  </label>
                  <button
                    type="button"
                    onClick={onOpenForgotPassword}
                    className="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                  >
                    Lupa Password?
                  </button>
                </div>

                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan sandi..."
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white focus:bg-white focus:border-rose-500 focus:outline-none transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs py-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-300 font-semibold">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-rose-600 rounded-md focus:ring-rose-500"
                  />
                  <span>Ingat Saya di Perangkat Ini</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-rose-900/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <span>Mengautentikasi...</span>
                ) : (
                  <>
                    <span>Masuk Aplikasi BidanSmart</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>

            {/* Social OAuth Login Placeholders */}
            <div className="mt-4">
              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
                <span className="flex-shrink mx-3 text-[10px] text-slate-400 font-semibold uppercase">Atau Masuk Dengan SSO</span>
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => onShowToast('SSO Google', 'Fitur SSO Google Workspace Klinik siap diaktifkan.', 'info')}
                  className="py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-2 transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  <span>Google SSO</span>
                </button>

                <button
                  type="button"
                  onClick={() => onShowToast('SSO Microsoft', 'Fitur SSO Microsoft 365 Klinik siap diaktifkan.', 'info')}
                  className="py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-2 transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 23 23">
                    <path fill="#f35325" d="M1 1h10v10H1z"/>
                    <path fill="#81bc06" d="M12 1h10v10H12z"/>
                    <path fill="#05a6f0" d="M1 12h10v10H1z"/>
                    <path fill="#ffba08" d="M12 12h10v10H12z"/>
                  </svg>
                  <span>Microsoft SSO</span>
                </button>
              </div>
            </div>

            {/* Quick Demo Login Pills */}
            <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-2">
                Pilih Akun Demo Cepat (Quick Login Role):
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setDemoCredentials('bidansiti', 'Owner Bidan')}
                  className="px-2.5 py-1 bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-[10px] font-bold rounded-lg border border-rose-200 dark:border-rose-900 hover:bg-rose-100 transition-colors"
                >
                  Owner (Bidan Siti)
                </button>
                <button
                  onClick={() => setDemoCredentials('superadmin', 'Super Admin')}
                  className="px-2.5 py-1 bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-[10px] font-bold rounded-lg border border-purple-200 dark:border-purple-900 hover:bg-purple-100 transition-colors"
                >
                  Super Admin
                </button>
                <button
                  onClick={() => setDemoCredentials('drandini', 'Dokter Sp.OG')}
                  className="px-2.5 py-1 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-[10px] font-bold rounded-lg border border-amber-200 dark:border-amber-900 hover:bg-amber-100 transition-colors"
                >
                  Dokter Sp.OG
                </button>
                <button
                  onClick={() => setDemoCredentials('anisakasir', 'Kasir')}
                  className="px-2.5 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10px] font-bold rounded-lg border border-blue-200 dark:border-blue-900 hover:bg-blue-100 transition-colors"
                >
                  Kasir
                </button>
                <button
                  onClick={() => setDemoCredentials('aptbambang', 'Apoteker')}
                  className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold rounded-lg border border-emerald-200 dark:border-emerald-900 hover:bg-emerald-100 transition-colors"
                >
                  Apoteker
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <button
              onClick={onOpenFirstActivation}
              className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 flex items-center justify-center gap-1.5 mx-auto"
            >
              <Key className="w-3.5 h-3.5 text-rose-500" />
              <span>Aktivasi License Key Baru Pertama Kali</span>
            </button>
            <p className="text-[10px] text-slate-400">
              &copy; 2026 BidanSmart AI Enterprise SaaS. All rights reserved.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

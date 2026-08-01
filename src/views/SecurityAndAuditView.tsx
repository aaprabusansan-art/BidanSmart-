import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  History,
  Laptop,
  Smartphone,
  Tablet,
  LogOut,
  Clock,
  Key,
  Lock,
  Download,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  User,
  Check,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { AuditLogItem, LoginHistoryItem, UserItem } from '../types';
import { mockAuditLogs, mockLoginHistory } from '../data/mockData';

interface SecurityAndAuditViewProps {
  currentUser: UserItem;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'error' | 'info') => void;
}

export const SecurityAndAuditView: React.FC<SecurityAndAuditViewProps> = ({
  currentUser,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<'sessions' | 'history' | 'audit' | 'profile'>('sessions');
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(mockAuditLogs);
  const [loginHistory, setLoginHistory] = useState<LoginHistoryItem[]>(mockLoginHistory);
  const [searchAudit, setSearchAudit] = useState('');
  const [sessionTimeoutMins, setSessionTimeoutMins] = useState(30);

  // Password Change Form State
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Password strength logic
  const getPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, label: 'Sangat Lemah', color: 'bg-slate-300' };
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 1) return { score: 25, label: 'Lemah', color: 'bg-rose-500' };
    if (score === 2) return { score: 50, label: 'Sedang', color: 'bg-amber-500' };
    if (score === 3) return { score: 75, label: 'Kuat', color: 'bg-emerald-500' };
    return { score: 100, label: 'Sangat Kuat (Aman)', color: 'bg-emerald-600' };
  };

  const passStrength = getPasswordStrength(newPassword);

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      onShowToast('Password Terlalu Pendek', 'Password minimal 8 karakter.', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      onShowToast('Konfirmasi Tidak Cocok', 'Password baru dan konfirmasi tidak sama.', 'error');
      return;
    }

    onShowToast('Password Diperbarui', 'Kata sandi akun Anda berhasil diperbarui.', 'success');
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleExportAudit = () => {
    onShowToast('Ekspor Audit Log', 'Laporan Audit Log berhasil diekspor ke file CSV/Excel.', 'success');
  };

  const handleTerminateAllSessions = () => {
    onShowToast('Sesi Ditutup', 'Seluruh perangkat lain yang terhubung telah dikeluarkan.', 'info');
  };

  const filteredAudits = auditLogs.filter(
    (a) =>
      a.userName.toLowerCase().includes(searchAudit.toLowerCase()) ||
      a.targetModule.toLowerCase().includes(searchAudit.toLowerCase()) ||
      a.details.toLowerCase().includes(searchAudit.toLowerCase()) ||
      a.action.toLowerCase().includes(searchAudit.toLowerCase())
  );

  return (
    <div id="view-security-audit" className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-emerald-500/30">
              SOC-2 & SATUSEHAT Medical Compliance
            </span>
            <Sparkles className="w-4 h-4 text-emerald-400" />
          </div>
          <h1 className="text-2xl font-bold font-serif text-white">Security Center & Audit Log</h1>
          <p className="text-xs text-slate-300 mt-1">
            Pantau sesi login aktif, histori akses, jejak rekam medis, serta konfigurasi keamanan kata sandi.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportAudit}
            className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-900/40 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor Audit Log</span>
          </button>
        </div>
      </div>

      {/* Security Metrics Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3.5">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-2xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-400">Skor Keamanan Sistem</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">98% (Tinggi)</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3.5">
          <div className="p-3 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-2xl">
            <Laptop className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-400">Sesi Login Aktif</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">2 Perangkat</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3.5">
          <div className="p-3 bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 rounded-2xl">
            <History className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-400">Audit Log Terhitung</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">1,248 Catatan</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3.5">
          <div className="p-3 bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 rounded-2xl">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-400">Timeout Sesi Otomatis</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">{sessionTimeoutMins} Menit</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1">
        <button
          onClick={() => setActiveTab('sessions')}
          className={`px-4 py-2.5 font-bold text-xs rounded-xl transition-all flex items-center gap-2 ${
            activeTab === 'sessions'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Laptop className="w-4 h-4" />
          <span>Sesi Aktif & Timeout</span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2.5 font-bold text-xs rounded-xl transition-all flex items-center gap-2 ${
            activeTab === 'history'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <History className="w-4 h-4" />
          <span>Histori Login</span>
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2.5 font-bold text-xs rounded-xl transition-all flex items-center gap-2 ${
            activeTab === 'audit'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Audit Log Sistem</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2.5 font-bold text-xs rounded-xl transition-all flex items-center gap-2 ${
            activeTab === 'profile'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Key className="w-4 h-4" />
          <span>Profil & Ganti Password</span>
        </button>
      </div>

      {/* TAB 1: SESSIONS MANAGEMENT */}
      {activeTab === 'sessions' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Perangkat & Sesi Terhubung Saat Ini</h3>
                <p className="text-xs text-slate-400">Daftar komputer / tablet yang sedang terhubung menggunakan akun Anda.</p>
              </div>
              <button
                onClick={handleTerminateAllSessions}
                className="px-3 py-1.5 bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 text-xs font-bold rounded-xl border border-rose-200 dark:border-rose-900 hover:bg-rose-100 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluarkan Perangkat Lain</span>
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded-xl">
                    <Laptop className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-slate-900 dark:text-white">MacBook Pro 16" (Perangkat Ini)</span>
                      <span className="bg-emerald-600 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                        Active Now
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Google Chrome &bull; IP: 182.253.120.44 &bull; Jakarta Selatan
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl">
                    <Tablet className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-xs text-slate-900 dark:text-white">Samsung Galaxy Tab S9 (VK Poli)</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Chrome Mobile &bull; IP: 182.253.120.45 &bull; Terakhir aktif 15 menit lalu
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onShowToast('Sesi Dikeluarkan', 'Tablet S9 telah dikeluarkan dari sesi.', 'info')}
                  className="px-2.5 py-1 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-bold"
                >
                  Log Out
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Pengaturan Timeout Sesi Idle</h3>
            <p className="text-xs text-slate-400">
              BidanSmart AI akan otomatis mengunci layar jika tidak ada aktivitas pengguna demi keamanan RME.
            </p>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Batas Waktu Idle (Menit)
              </label>
              <select
                value={sessionTimeoutMins}
                onChange={(e) => setSessionTimeoutMins(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold focus:outline-none focus:border-rose-500"
              >
                <option value={15}>15 Menit (Standar Tinggi Permenkes)</option>
                <option value={30}>30 Menit (Direkomendasikan Klinik)</option>
                <option value={60}>60 Menit (Klinik Ramai Transaksi)</option>
              </select>
            </div>

            <button
              onClick={() => onShowToast('Pengaturan Disimpan', `Batas idle timeout diset ${sessionTimeoutMins} menit.`, 'success')}
              className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-md transition-all"
            >
              Simpan Batas Timeout
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: LOGIN HISTORY */}
      {activeTab === 'history' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Histori Percobaan Login Pengguna ({loginHistory.length} Record)
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 font-bold uppercase border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-4">Waktu Login</th>
                  <th className="p-4">Pengguna</th>
                  <th className="p-4">Perangkat & Browser</th>
                  <th className="p-4">Lokasi & Alamat IP</th>
                  <th className="p-4">Status Hasil</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                {loginHistory.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                    <td className="p-4 font-mono text-[11px] text-slate-500">{item.timestamp}</td>
                    <td className="p-4">
                      <p className="font-bold text-slate-900 dark:text-white">{item.userName}</p>
                      <p className="text-[11px] text-slate-400">{item.email}</p>
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{item.device}</p>
                      <p className="text-[11px] text-slate-400">{item.browser}</p>
                    </td>
                    <td className="p-4">
                      <p className="font-mono text-slate-700 dark:text-slate-300">{item.ipAddress}</p>
                      <p className="text-[11px] text-slate-400">{item.location}</p>
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          item.status.includes('Berhasil')
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {item.status.includes('Berhasil') ? (
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <XCircle className="w-3 h-3 text-rose-600" />
                        )}
                        <span>{item.status}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: SYSTEM AUDIT LOG */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchAudit}
                onChange={(e) => setSearchAudit(e.target.value)}
                placeholder="Cari kata kunci audit, user, modul..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:border-rose-500"
              />
            </div>

            <button
              onClick={handleExportAudit}
              className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Ekspor Audit CSV</span>
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 font-bold uppercase border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="p-4">Waktu</th>
                    <th className="p-4">Aksi Audit</th>
                    <th className="p-4">Modul Target</th>
                    <th className="p-4">Pengguna</th>
                    <th className="p-4">Detail Perubahan Data</th>
                    <th className="p-4">Alamat IP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                  {filteredAudits.map((a) => (
                    <tr key={a.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                      <td className="p-4 font-mono text-[11px] text-slate-500">{a.timestamp}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-0.5 rounded-md font-mono text-[10px] font-extrabold bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700">
                          {a.action}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-slate-800 dark:text-slate-200">{a.targetModule}</td>
                      <td className="p-4">
                        <p className="font-bold text-slate-900 dark:text-white">{a.userName}</p>
                        <p className="text-[10px] text-slate-400">{a.role}</p>
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-300 max-w-xs">{a.details}</td>
                      <td className="p-4 font-mono text-[11px] text-slate-400">{a.ipAddress}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PROFILE & CHANGE PASSWORD */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Profile Details */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Informasi Profil Pengguna
            </h3>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-rose-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-md">
                {currentUser.name.split(' ')[0]?.[0] || 'B'}
              </div>
              <div>
                <h2 className="text-lg font-bold font-serif text-slate-900 dark:text-white">{currentUser.name}</h2>
                <p className="text-xs text-rose-600 font-bold">{currentUser.role} &bull; {currentUser.clinicBranch}</p>
              </div>
            </div>

            <div className="space-y-3 pt-2 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Email Terdaftar</label>
                <input
                  type="text"
                  value={currentUser.email}
                  disabled
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-700 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Username Login</label>
                <input
                  type="text"
                  value={currentUser.username}
                  disabled
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-700 cursor-not-allowed"
                />
              </div>

              {currentUser.sipbNumber && (
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Nomor SIPB Bidan Mandiri</label>
                  <input
                    type="text"
                    value={currentUser.sipbNumber}
                    disabled
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-rose-600 font-mono font-bold border border-slate-200 dark:border-slate-700 cursor-not-allowed"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Change Password Form */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
              Perbarui Kata Sandi (Change Password)
            </h3>

            <form onSubmit={handleChangePassword} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Password Lama
                </label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="Password saat ini..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Password Baru
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimal 8 karakter..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:border-rose-500"
                  required
                />

                {/* Password Strength Meter */}
                {newPassword && (
                  <div className="mt-2 space-y-1">
                    <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${passStrength.color}`}
                        style={{ width: `${passStrength.score}%` }}
                      ></div>
                    </div>
                    <p className="text-[10px] font-bold text-slate-500 flex justify-between">
                      <span>Kekuatan Password:</span>
                      <span className="font-extrabold">{passStrength.label}</span>
                    </p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Konfirmasi Password Baru
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi password baru..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
              >
                Simpan Password Baru
              </button>
            </form>
          </div>

        </div>
      )}

    </div>
  );
};

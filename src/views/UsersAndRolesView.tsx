import React, { useState } from 'react';
import {
  Users,
  ShieldCheck,
  UserPlus,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Edit3,
  Trash2,
  KeyRound,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Shield,
  Layers,
  Sparkles,
  Lock,
  Unlock,
  Check,
  Package,
  Award,
  Plus,
  Save,
  Building,
  Phone,
  Mail,
  User,
} from 'lucide-react';
import {
  UserItem,
  RoleDefinition,
  UserRole,
  PermissionAction,
  LicensePackageInfo,
} from '../types';
import { mockUsers, mockRoles, mockPackages } from '../data/mockData';

interface UsersAndRolesViewProps {
  onShowToast: (title: string, desc?: string, type?: 'success' | 'error' | 'info') => void;
  onOpenLicenseModal: () => void;
}

export const UsersAndRolesView: React.FC<UsersAndRolesViewProps> = ({
  onShowToast,
  onOpenLicenseModal,
}) => {
  const [activeTab, setActiveTab] = useState<'users' | 'roles' | 'packages'>('users');
  const [users, setUsers] = useState<UserItem[]>(mockUsers);
  const [roles, setRoles] = useState<RoleDefinition[]>(mockRoles);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');

  // User Modals State
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserItem | null>(null);
  const [selectedUserDetail, setSelectedUserDetail] = useState<UserItem | null>(null);

  // User Form State
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    username: '',
    role: 'Bidan' as UserRole,
    status: 'Aktif' as 'Aktif' | 'Nonaktif',
    clinicBranch: 'Pusat Kebayoran',
    phone: '',
    sipbNumber: '',
  });

  // Role Selection State
  const [selectedRole, setSelectedRole] = useState<RoleDefinition>(mockRoles[2]); // Default Bidan

  // Filtered Users
  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.clinicBranch.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  // Handlers
  const handleOpenAddUser = () => {
    setUserForm({
      name: '',
      email: '',
      username: '',
      role: 'Bidan',
      status: 'Aktif',
      clinicBranch: 'Pusat Kebayoran',
      phone: '',
      sipbNumber: '',
    });
    setEditingUser(null);
    setIsAddUserOpen(true);
  };

  const handleOpenEditUser = (user: UserItem) => {
    setUserForm({
      name: user.name,
      email: user.email,
      username: user.username,
      role: user.role,
      status: user.status,
      clinicBranch: user.clinicBranch,
      phone: user.phone,
      sipbNumber: user.sipbNumber || '',
    });
    setEditingUser(user);
    setIsAddUserOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingUser.id
            ? { ...u, ...userForm }
            : u
        )
      );
      onShowToast('Pengguna Diperbarui', `Data ${userForm.name} berhasil disimpan.`, 'success');
    } else {
      const newUser: UserItem = {
        id: 'USR-' + (users.length + 1).toString().padStart(3, '0'),
        ...userForm,
        lastLogin: 'Belum Pernah Login',
      };
      setUsers((prev) => [newUser, ...prev]);
      onShowToast('Pengguna Baru Ditambahkan', `${newUser.name} tersimpan dengan role ${newUser.role}.`, 'success');
    }
    setIsAddUserOpen(false);
  };

  const handleToggleUserStatus = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          const newStatus = u.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
          onShowToast('Status Pengguna Diubah', `${u.name} kini ${newStatus}.`, 'info');
          return { ...u, status: newStatus };
        }
        return u;
      })
    );
  };

  const handleResetPassword = (userName: string) => {
    onShowToast('Password Direset', `Instruksi reset password dikirim ke email ${userName}.`, 'info');
  };

  const handlePermissionToggle = (moduleKey: string, permAction: PermissionAction) => {
    const updatedRoles = roles.map((r) => {
      if (r.id === selectedRole.id) {
        const currentVal = r.permissions[moduleKey]?.[permAction] || false;
        const updatedModulePerms = {
          ...r.permissions[moduleKey],
          [permAction]: !currentVal,
        };
        const updatedPermissions = {
          ...r.permissions,
          [moduleKey]: updatedModulePerms,
        };
        const updatedRole = { ...r, permissions: updatedPermissions };
        setSelectedRole(updatedRole);
        return updatedRole;
      }
      return r;
    });

    setRoles(updatedRoles);
    onShowToast('Hak Akses Diperbarui', `Matriks permission ${selectedRole.name} disimpan.`, 'success');
  };

  const modulesList = [
    { key: 'emr', label: 'RME Kebidanan (ANC, PNC, BBL, KB)' },
    { key: 'partograph', label: 'Partograf Digital VK' },
    { key: 'queueBeds', label: 'Antrean Poli & Tempat Tidur VK' },
    { key: 'smartAI', label: 'Smart AI Assistant & Consultation' },
    { key: 'billing', label: 'Kasir, Billing & Kwitansi' },
    { key: 'pharmacy', label: 'Apotek & Stok Obat BMHP' },
    { key: 'reports', label: 'Laporan PWS-KIA & Dinkes' },
    { key: 'usersRoles', label: 'Manajemen User & Role' },
    { key: 'settings', label: 'Pengaturan Klinik & Header' },
  ];

  const actionsList: PermissionAction[] = [
    'View',
    'Create',
    'Update',
    'Delete',
    'Approve',
    'Export',
    'Print',
    'AIAccess',
    'Setting',
    'License',
  ];

  return (
    <div id="view-users-roles" className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-rose-500/20 text-rose-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-rose-500/30">
              Enterprise Authentication & Security
            </span>
            <Sparkles className="w-4 h-4 text-rose-400" />
          </div>
          <h1 className="text-2xl font-bold font-serif text-white">Manajemen Pengguna & Matriks Hak Akses</h1>
          <p className="text-xs text-slate-300 mt-1">
            Kelola akun Staf Bidan, Dokter, Kasir, Apoteker, Role & Permission, serta Limit Lisensi Paket SaaS.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleOpenAddUser}
            className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-900/40 transition-all flex items-center gap-2 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Tambah User Baru</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1">
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2.5 font-bold text-xs rounded-xl transition-all flex items-center gap-2 ${
            activeTab === 'users'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Pengguna ({users.length} Akun)</span>
        </button>

        <button
          onClick={() => setActiveTab('roles')}
          className={`px-4 py-2.5 font-bold text-xs rounded-xl transition-all flex items-center gap-2 ${
            activeTab === 'roles'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Role & Matriks Permission ({roles.length} Role)</span>
        </button>

        <button
          onClick={() => setActiveTab('packages')}
          className={`px-4 py-2.5 font-bold text-xs rounded-xl transition-all flex items-center gap-2 ${
            activeTab === 'packages'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Paket Lisensi & Limit SaaS</span>
        </button>
      </div>

      {/* TAB 1: USER MANAGEMENT */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari Nama, Email, Username, atau Cabang Klinik..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:border-rose-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:border-rose-500"
              >
                <option value="ALL">Semua Role Pengguna</option>
                {roles.map((r) => (
                  <option key={r.id} value={r.name}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* User Data Table */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 font-bold uppercase border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="p-4">Pengguna & Kredensial</th>
                    <th className="p-4">Role & Jabatan</th>
                    <th className="p-4">Cabang Klinik</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Aktivitas Login Terakhir</th>
                    <th className="p-4 text-right">Tindakan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-700 dark:text-slate-200">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-400">
                        Tidak ada pengguna yang cocok dengan kriteria pencarian.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-rose-100 dark:bg-rose-950 border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-extrabold flex items-center justify-center shrink-0">
                              {user.name.split(' ')[0]?.[0] || 'U'}
                            </div>
                            <div>
                              <p className="font-bold text-slate-900 dark:text-white text-xs">{user.name}</p>
                              <p className="text-[11px] text-slate-400">@{user.username} &bull; {user.email}</p>
                              {user.sipbNumber && (
                                <p className="text-[10px] text-rose-600 dark:text-rose-400 font-mono">SIPB: {user.sipbNumber}</p>
                              )}
                            </div>
                          </div>
                        </td>

                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-[11px] border border-slate-200 dark:border-slate-700">
                            {user.role}
                          </span>
                        </td>

                        <td className="p-4 font-semibold text-slate-600 dark:text-slate-300">
                          {user.clinicBranch}
                        </td>

                        <td className="p-4">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              user.status === 'Aktif'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            }`}
                          >
                            {user.status === 'Aktif' ? (
                              <>
                                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                <span>Aktif</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-3 h-3 text-rose-600" />
                                <span>Nonaktif</span>
                              </>
                            )}
                          </span>
                        </td>

                        <td className="p-4 font-mono text-[11px] text-slate-500">
                          {user.lastLogin}
                        </td>

                        <td className="p-4 text-right space-x-1">
                          <button
                            onClick={() => setSelectedUserDetail(user)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-800 transition-colors"
                            title="Detail Pengguna"
                          >
                            <User className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleOpenEditUser(user)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-800 transition-colors"
                            title="Edit Pengguna"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleResetPassword(user.name)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-slate-800 transition-colors"
                            title="Reset Password"
                          >
                            <KeyRound className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleToggleUserStatus(user.id)}
                            className={`p-1.5 rounded-lg transition-colors ${
                              user.status === 'Aktif'
                                ? 'text-emerald-600 hover:text-rose-600 hover:bg-rose-50'
                                : 'text-slate-400 hover:text-emerald-600 hover:bg-emerald-50'
                            }`}
                            title={user.status === 'Aktif' ? 'Nonaktifkan Akun' : 'Aktifkan Akun'}
                          >
                            {user.status === 'Aktif' ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs text-slate-500">
              <span>Menampilkan {filteredUsers.length} dari total {users.length} pengguna terdaftar</span>
              <div className="flex items-center gap-1 font-bold">
                <button className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-3">Halaman 1 dari 1</span>
                <button className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: ROLE & PERMISSION MATRIX */}
      {activeTab === 'roles' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Role Selection List */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-3 px-2">
              Daftar Role Sistem ({roles.length})
            </h3>
            <div className="space-y-1">
              {roles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelectedRole(r)}
                  className={`w-full p-3 rounded-xl text-left transition-all flex items-center justify-between ${
                    selectedRole.id === r.id
                      ? 'bg-rose-600 text-white font-bold shadow-md shadow-rose-900/20'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold'
                  }`}
                >
                  <div>
                    <p className="text-xs">{r.name}</p>
                    <p className={`text-[10px] mt-0.5 ${selectedRole.id === r.id ? 'text-rose-100' : 'text-slate-400'}`}>
                      {r.userCount} Pengguna
                    </p>
                  </div>
                  <ShieldCheck className={`w-4 h-4 ${selectedRole.id === r.id ? 'text-white' : 'text-slate-400'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Permission Matrix Grid */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 dark:border-slate-800 pb-4 gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold font-serif text-slate-900 dark:text-white">
                    Matriks Permission: {selectedRole.name}
                  </h2>
                  <span className="bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                    {selectedRole.isSystemRole ? 'System Default Role' : 'Custom Role'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {selectedRole.description}
                </p>
              </div>

              <button
                onClick={() => onShowToast('Role Disimpan', `Matriks hak akses untuk ${selectedRole.name} diperbarui.`, 'success')}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Matriks Permission</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                    <th className="p-3">Modul Sistem</th>
                    {actionsList.map((act) => (
                      <th key={act} className="p-3 text-center uppercase tracking-tight text-[10px]">
                        {act}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {modulesList.map((m) => (
                    <tr key={m.key} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-bold text-slate-900 dark:text-white">
                        {m.label}
                      </td>
                      {actionsList.map((act) => {
                        const isChecked = selectedRole.permissions[m.key]?.[act] || false;
                        return (
                          <td key={act} className="p-3 text-center">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handlePermissionToggle(m.key, act)}
                              className="w-4 h-4 text-rose-600 rounded-md focus:ring-rose-500 cursor-pointer"
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: PACKAGE TIERS */}
      {activeTab === 'packages' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockPackages.map((pkg) => (
            <div
              key={pkg.tier}
              className={`rounded-3xl p-6 border transition-all flex flex-col justify-between relative ${
                pkg.recommended
                  ? 'bg-gradient-to-b from-rose-950 via-slate-900 to-slate-950 text-white border-rose-500 shadow-2xl scale-105'
                  : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-200 dark:border-slate-800 shadow-xs'
              }`}
            >
              {pkg.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-rose-600 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md">
                  Paling Banyak Dipilih Bidan
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold font-serif">{pkg.tier}</h3>
                <p className="text-2xl font-extrabold font-serif text-rose-500 mt-2">{pkg.priceFormatted}</p>

                <div className="my-6 space-y-2 text-xs border-y border-slate-200/20 py-4 font-semibold">
                  <div className="flex justify-between">
                    <span className="opacity-70">Maks. Pengguna User:</span>
                    <span className="font-bold">{pkg.maxUsers} User</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">Maks. Cabang Klinik:</span>
                    <span className="font-bold">{pkg.maxBranches} Cabang</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">Kapasitas Cloud Storage:</span>
                    <span className="font-bold">{pkg.storageGb} GB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-70">Limit AI Requests / Hari:</span>
                    <span className="font-bold">{pkg.aiRequestsPerDay} Req</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase opacity-60">Fitur Utama Included:</p>
                  {pkg.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-200/20">
                <button
                  onClick={onOpenLicenseModal}
                  className={`w-full py-3 rounded-xl font-bold text-xs transition-all shadow-md cursor-pointer ${
                    pkg.recommended
                      ? 'bg-rose-600 hover:bg-rose-700 text-white'
                      : 'bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 text-white'
                  }`}
                >
                  Pilih / Upgrade Paket Ini &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit User Modal */}
      {isAddUserOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-rose-100 dark:border-slate-800 relative">
            <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white mb-4">
              {editingUser ? 'Edit Data Pengguna Staf' : 'Pendaftaran Pengguna Baru'}
            </h3>

            <form onSubmit={handleSaveUser} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nama Lengkap & Gelar
                </label>
                <input
                  type="text"
                  value={userForm.name}
                  onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                  placeholder="Bidan Rina Septiani, Amd.Keb"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={userForm.email}
                    onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                    placeholder="rina@klinik.com"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Username Login
                  </label>
                  <input
                    type="text"
                    value={userForm.username}
                    onChange={(e) => setUserForm({ ...userForm, username: e.target.value })}
                    placeholder="bidanrina"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Role / Hak Akses
                  </label>
                  <select
                    value={userForm.role}
                    onChange={(e) => setUserForm({ ...userForm, role: e.target.value as UserRole })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:border-rose-500"
                  >
                    {roles.map((r) => (
                      <option key={r.id} value={r.name}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Cabang Klinik Penugasan
                  </label>
                  <select
                    value={userForm.clinicBranch}
                    onChange={(e) => setUserForm({ ...userForm, clinicBranch: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:border-rose-500"
                  >
                    <option value="Pusat Kebayoran">Pusat Kebayoran</option>
                    <option value="Cabang Tebet">Cabang Tebet</option>
                    <option value="Semua Cabang">Semua Cabang</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nomor HP / WhatsApp
                </label>
                <input
                  type="text"
                  value={userForm.phone}
                  onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                  placeholder="081234567890"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:border-rose-500"
                />
              </div>

              {userForm.role === 'Bidan' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nomor SIPB Bidan
                  </label>
                  <input
                    type="text"
                    value={userForm.sipbNumber}
                    onChange={(e) => setUserForm({ ...userForm, sipbNumber: e.target.value })}
                    placeholder="446/SIPB/DINKES/2024/..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono focus:outline-none focus:border-rose-500"
                  />
                </div>
              )}

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAddUserOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-200"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold hover:bg-rose-700 shadow-md"
                >
                  Simpan Data Pengguna
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* User Detail Modal */}
      {selectedUserDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-rose-100 dark:border-slate-800 relative">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-950 border-2 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-extrabold text-2xl flex items-center justify-center mx-auto mb-3">
                {selectedUserDetail.name.split(' ')[0]?.[0]}
              </div>
              <h3 className="text-base font-bold font-serif text-slate-900 dark:text-white">
                {selectedUserDetail.name}
              </h3>
              <p className="text-xs text-rose-600 font-bold mt-0.5">{selectedUserDetail.role}</p>
            </div>

            <div className="my-5 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Username:</span>
                <span className="font-bold">@{selectedUserDetail.username}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Email:</span>
                <span className="font-bold">{selectedUserDetail.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Cabang Penugasan:</span>
                <span className="font-bold">{selectedUserDetail.clinicBranch}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">No HP / WA:</span>
                <span className="font-bold">{selectedUserDetail.phone}</span>
              </div>
              {selectedUserDetail.sipbNumber && (
                <div className="flex justify-between">
                  <span className="text-slate-400">SIPB Bidan:</span>
                  <span className="font-mono text-rose-600 font-bold">{selectedUserDetail.sipbNumber}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-700">
                <span className="text-slate-400">Login Terakhir:</span>
                <span className="font-mono font-bold">{selectedUserDetail.lastLogin}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedUserDetail(null)}
              className="w-full py-2.5 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-900"
            >
              Tutup Modal
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

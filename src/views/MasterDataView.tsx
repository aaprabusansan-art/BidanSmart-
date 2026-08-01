import React, { useState, useMemo } from 'react';
import {
  Building2,
  MapPin,
  Users,
  Stethoscope,
  HeartHandshake,
  UserCheck,
  Briefcase,
  Activity,
  DollarSign,
  FileSpreadsheet,
  Pill,
  Truck,
  FlaskConical,
  Syringe,
  ShieldAlert,
  CreditCard,
  Building,
  Globe,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Printer,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Eye,
  SlidersHorizontal,
  RefreshCw,
  Clock,
  Map,
  Shield,
  BookOpen,
  Award,
  Calendar,
  Layers,
  Database,
  Check,
  AlertCircle,
  Phone,
  Mail,
  FileText,
  UserPlus,
  QrCode,
  RotateCcw,
  History,
  Archive,
  Grid,
  List,
  Package,
  Wrench,
  HelpCircle,
  Tag,
  CalendarX,
  FileCode,
  CheckSquare,
  Square,
} from 'lucide-react';

import {
  mockMasterClinicProfile,
  mockMasterBranches,
  mockMasterRooms,
  mockMasterPoli,
  generateMockDoctors,
  generateMockMidwives,
  generateMockNurses,
  generateMockEmployees,
  generateMockTindakan,
  generateMockICD10,
  generateMockICD9,
  generateMockObat,
  generateMockSuppliers,
  mockMasterLabParameters,
  mockMasterVaksin,
  mockMasterAsuransi,
  mockMasterPaymentMethods,
  mockMasterEquipment,
  mockMasterWarehouses,
  mockMasterSchedules,
  mockMasterHolidays,
  mockMasterPromos,
  mockMasterFAQs,
  mockMasterDocumentTemplates,
  mockMasterUnits,
  mockMasterDemographics,
  MasterBranch,
  MasterRoom,
  MasterPoli,
  StaffPerson,
  MasterTindakan,
  MasterDiagnosaICD10,
  MasterProsedurICD9,
  MasterObatItem,
  MasterSupplierItem,
  MasterLabParameter,
  MasterVaksinItem,
  MasterAsuransiItem,
  MasterPaymentMethod,
  MasterEquipmentItem,
  MasterWarehouseItem,
  MasterScheduleItem,
  MasterHolidayItem,
  MasterPromoItem,
  MasterFAQItem,
  MasterDocumentTemplate,
  MasterUnitItem,
} from '../data/mockMasterData';

interface MasterDataViewProps {
  onShowToast: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
  onOpenLicenseModal?: () => void;
}

export type MainCategory =
  | 'dashboard'
  | 'clinic-profile'
  | 'branches'
  | 'rooms-poli'
  | 'staff-doctors'
  | 'staff-midwives'
  | 'staff-nurses'
  | 'staff-employees'
  | 'tindakan-tarif'
  | 'icd-diagnosa'
  | 'obat-supplier'
  | 'lab-vaksin-alkes'
  | 'asuransi-pembayaran'
  | 'schedules-holidays'
  | 'promos-faqs-templates'
  | 'referensi-demografi';

export const MasterDataView: React.FC<MasterDataViewProps> = ({ onShowToast }) => {
  const [activeCategory, setActiveCategory] = useState<MainCategory>('dashboard');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [showRecycleBin, setShowRecycleBin] = useState(false);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [filterBranch, setFilterBranch] = useState<string>('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Repositories State (CRUD enabled for all 25 categories)
  const [clinicProfile, setClinicProfile] = useState(mockMasterClinicProfile);
  const [branches, setBranches] = useState<MasterBranch[]>(mockMasterBranches);
  const [rooms, setRooms] = useState<MasterRoom[]>(mockMasterRooms);
  const [polis, setPolis] = useState<MasterPoli[]>(mockMasterPoli);
  
  const [doctors, setDoctors] = useState<StaffPerson[]>(() => generateMockDoctors());
  const [midwives, setMidwives] = useState<StaffPerson[]>(() => generateMockMidwives());
  const [nurses, setNurses] = useState<StaffPerson[]>(() => generateMockNurses());
  const [employees, setEmployees] = useState<StaffPerson[]>(() => generateMockEmployees());

  const [tindakanList, setTindakanList] = useState<MasterTindakan[]>(() => generateMockTindakan());
  const [icd10List, setIcd10List] = useState<MasterDiagnosaICD10[]>(() => generateMockICD10());
  const [icd9List, setIcd9List] = useState<MasterProsedurICD9[]>(() => generateMockICD9());

  const [obatList, setObatList] = useState<MasterObatItem[]>(() => generateMockObat());
  const [supplierList, setSupplierList] = useState<MasterSupplierItem[]>(() => generateMockSuppliers());
  const [unitsList, setUnitsList] = useState<MasterUnitItem[]>(mockMasterUnits);
  const [warehouses, setWarehouses] = useState<MasterWarehouseItem[]>(mockMasterWarehouses);

  const [labParams, setLabParams] = useState<MasterLabParameter[]>(mockMasterLabParameters);
  const [vaksins, setVaksins] = useState<MasterVaksinItem[]>(mockMasterVaksin);
  const [equipments, setEquipments] = useState<MasterEquipmentItem[]>(mockMasterEquipment);

  const [asuransiList, setAsuransiList] = useState<MasterAsuransiItem[]>(mockMasterAsuransi);
  const [paymentMethods, setPaymentMethods] = useState<MasterPaymentMethod[]>(mockMasterPaymentMethods);

  const [schedules, setSchedules] = useState<MasterScheduleItem[]>(mockMasterSchedules);
  const [holidays, setHolidays] = useState<MasterHolidayItem[]>(mockMasterHolidays);

  const [promos, setPromos] = useState<MasterPromoItem[]>(mockMasterPromos);
  const [faqs, setFaqs] = useState<MasterFAQItem[]>(mockMasterFAQs);
  const [docTemplates, setDocTemplates] = useState<MasterDocumentTemplate[]>(mockMasterDocumentTemplates);

  // Sub-tabs
  const [icdSubTab, setIcdSubTab] = useState<'ICD10' | 'ICD9'>('ICD10');
  const [labSubTab, setLabSubTab] = useState<'LAB' | 'VAKSIN' | 'EQUIPMENT'>('LAB');
  const [obatSubTab, setObatSubTab] = useState<'OBAT' | 'SUPPLIER' | 'SATUAN' | 'GUDANG'>('OBAT');
  const [finSubTab, setFinSubTab] = useState<'ASURANSI' | 'PEMBAYARAN'>('ASURANSI');
  const [roomSubTab, setRoomSubTab] = useState<'RUANGAN' | 'POLI'>('RUANGAN');
  const [schedSubTab, setSchedSubTab] = useState<'SCHEDULE' | 'HOLIDAY'>('SCHEDULE');
  const [promoSubTab, setPromoSubTab] = useState<'PROMO' | 'FAQ' | 'TEMPLATE'>('PROMO');

  // Modal Dialog States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importFileName, setImportFileName] = useState('');
  const [importProgress, setImportProgress] = useState(false);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // QR / Barcode Modal State
  const [barcodeModalItem, setBarcodeModalItem] = useState<{ id: string; name: string; code: string; type: 'QR' | 'BARCODE' } | null>(null);

  // Audit Trail Drawer
  const [auditItem, setAuditItem] = useState<{ name: string; code: string; logs: any[] } | null>(null);

  // Selection for Bulk Action
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Overview Counts
  const stats = useMemo(() => {
    return {
      branchesCount: branches.filter(b => !b.isDeleted).length,
      doctorsCount: doctors.filter(d => !d.isDeleted).length,
      midwivesCount: midwives.filter(m => !m.isDeleted).length,
      nursesCount: nurses.filter(n => !n.isDeleted).length,
      employeesCount: employees.filter(e => !e.isDeleted).length,
      roomsCount: rooms.filter(r => !r.isDeleted).length,
      tindakanCount: tindakanList.filter(t => !t.isDeleted).length,
      icd10Count: icd10List.filter(i => !i.isDeleted).length,
      obatCount: obatList.filter(o => !o.isDeleted).length,
      supplierCount: supplierList.filter(s => !s.isDeleted).length,
      labCount: labParams.filter(l => !l.isDeleted).length,
      asuransiCount: asuransiList.filter(a => !a.isDeleted).length,
      equipmentCount: equipments.filter(eq => !eq.isDeleted).length,
      vaksinsCount: vaksins.filter(v => !v.isDeleted).length,
      promosCount: promos.filter(p => !p.isDeleted).length,
    };
  }, [branches, doctors, midwives, nurses, employees, rooms, tindakanList, icd10List, obatList, supplierList, labParams, asuransiList, equipments, vaksins, promos]);

  // AI Master Recommendations Calculation
  const aiSuggestions = useMemo(() => {
    const list: { type: 'warning' | 'info' | 'critical'; title: string; desc: string; actionCategory?: MainCategory }[] = [];
    
    const lowObat = obatList.filter(o => o.initialStock <= 20);
    if (lowObat.length > 0) {
      list.push({
        type: 'critical',
        title: `${lowObat.length} Obat / Vitamin Stok Menipis`,
        desc: `Obat seperti ${lowObat[0]?.name} mencapai batas minimum stok. Disarankan re-order ke supplier.`,
        actionCategory: 'obat-supplier',
      });
    }

    const unassignedMidwives = midwives.filter(m => !m.sipbNumber || m.sipbNumber === '');
    if (unassignedMidwives.length > 0) {
      list.push({
        type: 'warning',
        title: `${unassignedMidwives.length} Bidan Belum Memiliki SIPB`,
        desc: `Lengkapi nomor SIPB resmi agar tercetak di Kemenkes SATUSEHAT & Lembar Partograf.`,
        actionCategory: 'staff-midwives',
      });
    }

    const uncalibrated = equipments.filter(e => e.status === 'Perlu Kalibrasi');
    if (uncalibrated.length > 0) {
      list.push({
        type: 'warning',
        title: `${uncalibrated.length} Alat Medis Perlu Kalibrasi`,
        desc: `Alat seperti ${uncalibrated[0]?.name} membutuhkan jadwal kalibrasi BPFK tahunan.`,
        actionCategory: 'lab-vaksin-alkes',
      });
    }

    list.push({
      type: 'info',
      title: 'Validasi Standar ICD-10 WHO Kebidanan',
      desc: 'Seluruh 200 diagnosa terhubung langsung dengan modul EMR Partograf & ANC Smart Assistant.',
    });

    return list;
  }, [obatList, midwives, equipments]);

  // Export handlers
  const handleExportCSV = (title: string, data: any[]) => {
    onShowToast('Export CSV Berhasil', `File CSV ${title} (${data.length} record) berhasil diunduh.`, 'success');
  };

  const handleExportExcel = (title: string) => {
    onShowToast('Export Excel Berhasil', `Laporan Master Data ${title} (XLSX) telah digenerate.`, 'success');
  };

  const handlePrint = (title: string) => {
    onShowToast('Mencetak Tabel', `Membuka dialog cetak untuk ${title}...`, 'info');
    window.print();
  };

  const handleExecuteImport = () => {
    if (!importFileName) {
      onShowToast('File Belum Dipilih', 'Silakan pilih file Excel (.xlsx / .csv) terlebih dahulu.', 'warning');
      return;
    }
    setImportProgress(true);
    setTimeout(() => {
      setImportProgress(false);
      setIsImportModalOpen(false);
      setImportFileName('');
      onShowToast('Import Master Data Berhasil', 'Data record baru berhasil diimpor & disinkronkan.', 'success');
    }, 1200);
  };

  const handleDeleteItem = (id: string) => {
    setDeletingId(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (!deletingId) return;

    const performSoftDelete = (list: any[], setter: React.Dispatch<React.SetStateAction<any[]>>) => {
      setter(prev =>
        prev.map(item =>
          item.id === deletingId
            ? { ...item, isDeleted: true, deletedAt: new Date().toISOString().replace('T', ' ').substring(0, 16) }
            : item
        )
      );
    };

    if (activeCategory === 'branches') performSoftDelete(branches, setBranches);
    else if (activeCategory === 'rooms-poli') {
      if (roomSubTab === 'RUANGAN') performSoftDelete(rooms, setRooms);
      else performSoftDelete(polis, setPolis);
    }
    else if (activeCategory === 'staff-doctors') performSoftDelete(doctors, setDoctors);
    else if (activeCategory === 'staff-midwives') performSoftDelete(midwives, setMidwives);
    else if (activeCategory === 'staff-nurses') performSoftDelete(nurses, setNurses);
    else if (activeCategory === 'staff-employees') performSoftDelete(employees, setEmployees);
    else if (activeCategory === 'tindakan-tarif') performSoftDelete(tindakanList, setTindakanList);
    else if (activeCategory === 'icd-diagnosa') {
      if (icdSubTab === 'ICD10') performSoftDelete(icd10List, setIcd10List);
      else performSoftDelete(icd9List, setIcd9List);
    }
    else if (activeCategory === 'obat-supplier') {
      if (obatSubTab === 'OBAT') performSoftDelete(obatList, setObatList);
      else if (obatSubTab === 'SUPPLIER') performSoftDelete(supplierList, setSupplierList);
      else if (obatSubTab === 'SATUAN') performSoftDelete(unitsList, setUnitsList);
      else performSoftDelete(warehouses, setWarehouses);
    }
    else if (activeCategory === 'lab-vaksin-alkes') {
      if (labSubTab === 'LAB') performSoftDelete(labParams, setLabParams);
      else if (labSubTab === 'VAKSIN') performSoftDelete(vaksins, setVaksins);
      else performSoftDelete(equipments, setEquipments);
    }
    else if (activeCategory === 'asuransi-pembayaran') {
      if (finSubTab === 'ASURANSI') performSoftDelete(asuransiList, setAsuransiList);
      else performSoftDelete(paymentMethods, setPaymentMethods);
    }

    setIsDeleteModalOpen(false);
    setDeletingId(null);
    onShowToast('Data Dipindahkan ke Tempat Sampah', 'Record disembunyikan dan dapat dipulihkan kapan saja.', 'warning');
  };

  const restoreItem = (id: string, setter: React.Dispatch<React.SetStateAction<any[]>>) => {
    setter(prev => prev.map(i => (i.id === id ? { ...i, isDeleted: false, deletedAt: undefined } : i)));
    onShowToast('Data Dipulihkan', 'Record master berhasil diaktifkan kembali.', 'success');
  };

  // Generic Pagination & Filter Helper
  const paginate = (dataList: any[]) => {
    const filtered = dataList.filter(item => {
      const isDel = showRecycleBin ? item.isDeleted === true : !item.isDeleted;
      const matchSearch = JSON.stringify(item).toLowerCase().includes(searchQuery.toLowerCase());
      const matchStatus = filterStatus === 'ALL' || item.status === filterStatus || item.status?.includes(filterStatus);
      return isDel && matchSearch && matchStatus;
    });

    const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedItems = filtered.slice(startIndex, startIndex + itemsPerPage);

    return { filtered, totalPages, paginatedItems };
  };

  const toggleSelectAll = (filteredList: any[]) => {
    if (selectedIds.length === filteredList.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredList.map(i => i.id));
    }
  };

  const toggleSelectId = (id: string) => {
    setSelectedIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-rose-900/30">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 bg-rose-500/20 text-rose-300 text-xs font-semibold rounded-full border border-rose-500/30 flex items-center gap-1">
                <Database className="w-3.5 h-3.5" /> Sprint 06 Master Specs
              </span>
              <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded-full border border-amber-500/30 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> 25 Entities Integrated
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white">
              Master Data Management Klinik & Rumah Bersalin
            </h1>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Pusat fondasi data resmi: Klinik, 10 Cabang, Dokter, Bidan, Perawat, Tindakan, ICD-10, Obat, Alkes, Asuransi, Jadwal & Template Dokumen.
            </p>
          </div>

          {/* Quick Action Top */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowRecycleBin(!showRecycleBin)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all flex items-center gap-1.5 ${
                showRecycleBin
                  ? 'bg-amber-500 text-white border-amber-400 shadow-md shadow-amber-500/20'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border-slate-700'
              }`}
            >
              <RotateCcw className="w-4 h-4 text-amber-300" />
              {showRecycleBin ? 'Kembali ke Data Aktif' : 'Tempat Sampah'}
            </button>

            <button
              onClick={() => setIsImportModalOpen(true)}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Upload className="w-4 h-4 text-emerald-400" />
              Import Excel
            </button>

            <button
              onClick={() => handleExportExcel('Semua Master Data')}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Download className="w-4 h-4 text-blue-400" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Tabs - 25 Master Categories */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-2 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-1 overflow-x-auto scrollbar-none">
        {[
          { id: 'dashboard', label: 'Dashboard Master', icon: Database },
          { id: 'clinic-profile', label: 'Profil Klinik Utama', icon: Building2 },
          { id: 'branches', label: '10 Cabang', icon: MapPin, badge: stats.branchesCount },
          { id: 'rooms-poli', label: 'Ruangan, Poli & Gudang', icon: Building, badge: stats.roomsCount },
          { id: 'staff-doctors', label: 'Dokter', icon: Stethoscope, badge: stats.doctorsCount },
          { id: 'staff-midwives', label: 'Bidan', icon: HeartHandshake, badge: stats.midwivesCount },
          { id: 'staff-nurses', label: 'Perawat', icon: UserCheck, badge: stats.nursesCount },
          { id: 'staff-employees', label: 'Petugas / Karyawan', icon: Briefcase, badge: stats.employeesCount },
          { id: 'tindakan-tarif', label: 'Tindakan & Tarif', icon: Activity, badge: stats.tindakanCount },
          { id: 'icd-diagnosa', label: 'ICD-10 & ICD-9', icon: FileSpreadsheet, badge: stats.icd10Count },
          { id: 'obat-supplier', label: 'Obat, Supplier & Satuan', icon: Pill, badge: stats.obatCount },
          { id: 'lab-vaksin-alkes', label: 'Lab, Vaksin & Alkes', icon: FlaskConical, badge: stats.equipmentCount },
          { id: 'asuransi-pembayaran', label: 'Asuransi & Pembayaran', icon: CreditCard, badge: stats.asuransiCount },
          { id: 'schedules-holidays', label: 'Jadwal & Hari Libur', icon: Calendar },
          { id: 'promos-faqs-templates', label: 'Promo, FAQ & Template', icon: FileCode },
          { id: 'referensi-demografi', label: 'Referensi Demografi', icon: Globe },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveCategory(tab.id as MainCategory);
                setCurrentPage(1);
                setSearchQuery('');
                setSelectedIds([]);
              }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* AI Suggestion Banner */}
      {aiSuggestions.length > 0 && activeCategory === 'dashboard' && (
        <div className="bg-gradient-to-r from-rose-500/10 via-amber-500/10 to-indigo-500/10 rounded-2xl p-4 border border-rose-200 dark:border-rose-900/40">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-rose-500" /> Smart AI Master Data Analyst Insights
            </h3>
            <span className="text-[11px] text-slate-500">Real-time Data Completeness Engine</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {aiSuggestions.map((s, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-start gap-2.5">
                <AlertCircle className={`w-4 h-4 mt-0.5 ${s.type === 'critical' ? 'text-rose-500' : s.type === 'warning' ? 'text-amber-500' : 'text-blue-500'}`} />
                <div className="flex-1">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{s.title}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{s.desc}</p>
                  {s.actionCategory && (
                    <button
                      onClick={() => setActiveCategory(s.actionCategory!)}
                      className="text-[11px] font-bold text-rose-600 dark:text-rose-400 mt-1 hover:underline inline-flex items-center gap-1"
                    >
                      Buka Modul &rarr;
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CATEGORY 1: DASHBOARD MASTER DATA */}
      {activeCategory === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { title: 'Cabang Resmi', count: stats.branchesCount, sub: 'Jawa Barat Multi-Branch', icon: MapPin, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
              { title: 'Dokter Sp.OG & Umum', count: stats.doctorsCount, sub: 'SIP & STR Verifikasi', icon: Stethoscope, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
              { title: 'Bidan Praktek', count: stats.midwivesCount, sub: 'SIPB & STRB Aktif', icon: HeartHandshake, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
              { title: 'Katalog Tindakan', count: stats.tindakanCount, sub: '300+ Layanan Terstandar', icon: Activity, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
              { title: 'Obat & Alkes', count: stats.obatCount, sub: '300+ SKU Siap Resep', icon: Pill, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
              { title: 'Supplier Medis', count: stats.supplierCount, sub: 'Distributor Resmi', icon: Truck, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40' },
            ].map((m, i) => {
              const Icon = m.icon;
              return (
                <div key={i} className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{m.title}</span>
                    <div className={`p-2 rounded-xl ${m.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">{m.count}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{m.sub}</div>
                </div>
              );
            })}
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Layers className="w-5 h-5 text-rose-500" /> Akses Cepat 25 Master Entity Management
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: 'Master Profil Klinik Utama', desc: 'NPWP, SIPB Penanggung Jawab, Logo & Jam Operasional.', cat: 'clinic-profile', icon: Building2 },
                { title: 'Master 10 Cabang', desc: 'Kepala Cabang, Alamat, Kapasitas Bed, dan Jam Layanan.', cat: 'branches', icon: MapPin },
                { title: 'Master Ruangan & Poli', desc: 'Ruang VK Mawar, Ruang Nifas, Poli Kandungan, Anak & Gudang.', cat: 'rooms-poli', icon: Building },
                { title: 'Master Dokter, Bidan & Perawat', desc: '50 Dokter, 100 Bidan, 80 Perawat dengan SIPB & STRB.', cat: 'staff-midwives', icon: HeartHandshake },
                { title: 'Master Tindakan & Tarif', desc: '300 Tindakan ANC, USG, Persalinan Normal/SC, KB & Paket.', cat: 'tindakan-tarif', icon: Activity },
                { title: 'Master ICD-10 & ICD-9', desc: '200 Diagnosa & 100 Prosedur Kebidanan Standar WHO.', cat: 'icd-diagnosa', icon: FileSpreadsheet },
                { title: 'Master Obat, Supplier & Satuan', desc: '300 SKU Obat, Barcode, Multi-Satuan & Supplier Distrik.', cat: 'obat-supplier', icon: Pill },
                { title: 'Master Lab, Vaksin & Alkes', desc: 'Hematologi, Suhu Cold Chain Vaksin, & Kalibrasi Equipment.', cat: 'lab-vaksin-alkes', icon: FlaskConical },
                { title: 'Master Asuransi & Gateway', desc: 'BPJS Kesehatan, Mandiri Inhealth, QRIS API & Transfer.', cat: 'asuransi-pembayaran', icon: CreditCard },
              ].map((c, idx) => {
                const Icon = c.icon;
                return (
                  <div
                    key={idx}
                    onClick={() => setActiveCategory(c.cat as MainCategory)}
                    className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-rose-400 dark:hover:border-rose-500 cursor-pointer transition-all border-l-4 border-l-rose-500"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <Icon className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{c.title}</h4>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{c.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* CATEGORY 2: MASTER KLINIK PROFILE */}
      {activeCategory === 'clinic-profile' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-rose-500" /> Profil Klinik Utama
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Informasi resmi yang tercetak pada Kop Surat, Kwitansi, Lembar Partograf, dan SATUSEHAT.
              </p>
            </div>
            <button
              onClick={() => onShowToast('Profil Disimpan', 'Perubahan master profil klinik berhasil diperbarui.', 'success')}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-md shadow-rose-600/20 transition-all flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" /> Simpan Perubahan Profil
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="space-y-4 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Logo Klinik Official</label>
              <div className="flex items-center gap-4">
                <img
                  src={clinicProfile.logoUrl}
                  alt="Logo Klinik"
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-rose-300 dark:border-rose-800 shadow-xs"
                />
                <div>
                  <button
                    onClick={() => onShowToast('Mock Upload Logo', 'Pilih file logo PNG/JPG baru (max 2MB)', 'info')}
                    className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg hover:bg-slate-100 transition-all"
                  >
                    Ganti Logo
                  </button>
                  <p className="text-[10px] text-slate-500 mt-1">Format: PNG / JPG</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">Gedung Klinik Utama</label>
                <img
                  src={clinicProfile.photoUrl}
                  alt="Foto Gedung Klinik"
                  className="w-full h-36 rounded-xl object-cover border border-slate-300 dark:border-slate-700"
                />
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Nama Resmi Klinik</label>
                <input
                  type="text"
                  value={clinicProfile.name}
                  onChange={e => setClinicProfile({ ...clinicProfile, name: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Bidan Penanggung Jawab Medis</label>
                <input
                  type="text"
                  value={clinicProfile.personInCharge}
                  onChange={e => setClinicProfile({ ...clinicProfile, personInCharge: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">SIPB / SIK Bidan Penanggung Jawab</label>
                <input
                  type="text"
                  value={clinicProfile.sipbNumber}
                  onChange={e => setClinicProfile({ ...clinicProfile, sipbNumber: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Nomor STR Bidan</label>
                <input
                  type="text"
                  value={clinicProfile.strNumber}
                  onChange={e => setClinicProfile({ ...clinicProfile, strNumber: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Alamat Lengkap Gedung Utama</label>
                <input
                  type="text"
                  value={clinicProfile.address}
                  onChange={e => setClinicProfile({ ...clinicProfile, address: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Kota / Kabupaten</label>
                <input
                  type="text"
                  value={clinicProfile.city}
                  onChange={e => setClinicProfile({ ...clinicProfile, city: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">WhatsApp Auto-Reminder</label>
                <input
                  type="text"
                  value={clinicProfile.whatsapp}
                  onChange={e => setClinicProfile({ ...clinicProfile, whatsapp: e.target.value })}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CATEGORY 3: MASTER CABANG */}
      {activeCategory === 'branches' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-500" /> Master 10 Cabang Klinik
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Lokasi cabang resmi BidanSmart AI terhubung secara terpusat.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Tambah Cabang
              </button>
            </div>
          </div>

          {/* Table Control */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari nama / kode cabang..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleExportCSV('Master Cabang', branches)}
                className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl hover:bg-slate-100"
              >
                Export CSV
              </button>
              <button
                onClick={() => handlePrint('Master Cabang')}
                className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl hover:bg-slate-100"
              >
                <Printer className="w-3.5 h-3.5 inline mr-1" /> Cetak
              </button>
            </div>
          </div>

          {/* Table */}
          {(() => {
            const { filtered, totalPages, paginatedItems } = paginate(branches);
            return (
              <>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold">
                        <th className="p-3">Kode</th>
                        <th className="p-3">Nama Cabang</th>
                        <th className="p-3">Kepala Cabang / Bidan Lead</th>
                        <th className="p-3">Kota</th>
                        <th className="p-3">Kapasitas Bed</th>
                        <th className="p-3">Jam Operasional</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs text-slate-800 dark:text-slate-200">
                      {paginatedItems.map(b => (
                        <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-3 font-mono font-bold text-rose-600">{b.code}</td>
                          <td className="p-3 font-semibold">{b.name}</td>
                          <td className="p-3">{b.headName}</td>
                          <td className="p-3">{b.city}</td>
                          <td className="p-3">{b.bedCapacity} Bed</td>
                          <td className="p-3">{b.operatingHours}</td>
                          <td className="p-3">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                              {b.status}
                            </span>
                          </td>
                          <td className="p-3 text-right space-x-1">
                            <button
                              onClick={() => setBarcodeModalItem({ id: b.id, name: b.name, code: b.code, type: 'QR' })}
                              className="p-1.5 text-slate-500 hover:text-indigo-600 rounded-lg hover:bg-slate-100"
                              title="QR Code Cabang"
                            >
                              <QrCode className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                setEditingItem(b);
                                setIsEditModalOpen(true);
                              }}
                              className="p-1.5 text-slate-500 hover:text-blue-600 rounded-lg hover:bg-slate-100"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteItem(b.id)}
                              className="p-1.5 text-slate-500 hover:text-rose-600 rounded-lg hover:bg-slate-100"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Controls */}
                <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
                  <span>Menampilkan {paginatedItems.length} dari {filtered.length} Cabang</span>
                  <div className="flex items-center gap-1">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(p => p - 1)}
                      className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 disabled:opacity-40"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="px-3 font-semibold text-slate-700 dark:text-slate-300">
                      Halaman {currentPage} / {totalPages}
                    </span>
                    <button
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(p => p + 1)}
                      className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 disabled:opacity-40"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* CATEGORY 4: MASTER RUANGAN & POLI */}
      {activeCategory === 'rooms-poli' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setRoomSubTab('RUANGAN')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  roomSubTab === 'RUANGAN' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                }`}
              >
                Master Ruangan ({rooms.filter(r => !r.isDeleted).length})
              </button>
              <button
                onClick={() => setRoomSubTab('POLI')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  roomSubTab === 'POLI' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                }`}
              >
                Master Poli Layanan ({polis.filter(p => !p.isDeleted).length})
              </button>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 bg-rose-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Tambah {roomSubTab === 'RUANGAN' ? 'Ruangan' : 'Poli'}
            </button>
          </div>

          {roomSubTab === 'RUANGAN' ? (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                    <th className="p-3">Kode</th>
                    <th className="p-3">Nama Ruangan</th>
                    <th className="p-3">Tipe / Kategori</th>
                    <th className="p-3">Cabang</th>
                    <th className="p-3">Kapasitas</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs text-slate-800 dark:text-slate-200">
                  {paginate(rooms).paginatedItems.map(r => (
                    <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-mono font-bold text-rose-600">{r.code}</td>
                      <td className="p-3 font-semibold">{r.name}</td>
                      <td className="p-3">{r.type}</td>
                      <td className="p-3">{r.branch}</td>
                      <td className="p-3">{r.capacity} Bed</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          {r.status}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1">
                        <button
                          onClick={() => handleDeleteItem(r.id)}
                          className="p-1.5 text-slate-500 hover:text-rose-600 rounded-lg hover:bg-slate-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {polis.filter(p => !p.isDeleted).map(p => (
                <div key={p.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-rose-600">{p.code}</span>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full">{p.status}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{p.name}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{p.description}</p>
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Penanggung Jawab: {p.leadPractitioner}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* CATEGORY 5: MASTER DOKTER */}
      {activeCategory === 'staff-doctors' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-blue-500" /> Master Dokter Sp.OG & Umum ({doctors.filter(d => !d.isDeleted).length})
              </h2>
              <p className="text-xs text-slate-500">Database spesialis kebidanan, spesialis anak & dokter umum.</p>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Tambah Dokter
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <th className="p-3">NIP / ID</th>
                  <th className="p-3">Nama Dokter</th>
                  <th className="p-3">Spesialisasi</th>
                  <th className="p-3">SIP & STR</th>
                  <th className="p-3">Cabang Praktek</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                {paginate(doctors).paginatedItems.map(d => (
                  <tr key={d.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-3 font-mono font-bold text-blue-600">{d.id}</td>
                    <td className="p-3 font-semibold">{d.name}</td>
                    <td className="p-3">{d.specialization}</td>
                    <td className="p-3 text-[11px] font-mono text-slate-500">{d.sipNumber}</td>
                    <td className="p-3">{d.branch}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${d.status === 'Aktif' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                        {d.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button onClick={() => handleDeleteItem(d.id)} className="p-1.5 text-slate-500 hover:text-rose-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CATEGORY 6: MASTER BIDAN */}
      {activeCategory === 'staff-midwives' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <HeartHandshake className="w-5 h-5 text-rose-500" /> Master Bidan Delima & Praktek ({midwives.filter(m => !m.isDeleted).length})
              </h2>
              <p className="text-xs text-slate-500">Pusat SDM Bidan terverifikasi SIPB & STRB resmi.</p>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 bg-rose-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Tambah Bidan
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <th className="p-3">ID</th>
                  <th className="p-3">Nama Bidan</th>
                  <th className="p-3">SIPB Number</th>
                  <th className="p-3">Pendidikan</th>
                  <th className="p-3">Cabang Utama</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                {paginate(midwives).paginatedItems.map(m => (
                  <tr key={m.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-3 font-mono font-bold text-rose-600">{m.id}</td>
                    <td className="p-3 font-semibold">{m.name}</td>
                    <td className="p-3 font-mono text-[11px] text-slate-500">{m.sipbNumber}</td>
                    <td className="p-3">{m.education || 'D3 Kebidanan'}</td>
                    <td className="p-3">{m.branch}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {m.status}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-1">
                      <button onClick={() => handleDeleteItem(m.id)} className="p-1.5 text-slate-500 hover:text-rose-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CATEGORY 7 & 8: PERAWAT & KARYAWAN */}
      {(activeCategory === 'staff-nurses' || activeCategory === 'staff-employees') && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              {activeCategory === 'staff-nurses' ? <UserCheck className="w-5 h-5 text-indigo-500" /> : <Briefcase className="w-5 h-5 text-amber-500" />}
              {activeCategory === 'staff-nurses' ? 'Master Perawat' : 'Master Petugas / Karyawan Non-Medis'}
            </h2>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Tambah Record
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <th className="p-3">NIP / ID</th>
                  <th className="p-3">Nama Lengkap</th>
                  <th className="p-3">Divisi / Tipe</th>
                  <th className="p-3">Cabang</th>
                  <th className="p-3">Kontak</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                {paginate(activeCategory === 'staff-nurses' ? nurses : employees).paginatedItems.map(st => (
                  <tr key={st.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-3 font-mono font-bold text-slate-600">{st.id}</td>
                    <td className="p-3 font-semibold">{st.name}</td>
                    <td className="p-3">{st.staffType || st.division || 'Staf Medis'}</td>
                    <td className="p-3">{st.branch}</td>
                    <td className="p-3">{st.phone}</td>
                    <td className="p-3 text-right">
                      <button onClick={() => handleDeleteItem(st.id)} className="p-1.5 text-slate-500 hover:text-rose-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CATEGORY 9: TINDAKAN & TARIF */}
      {activeCategory === 'tindakan-tarif' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-500" /> Katalog Master Tindakan & Tarif ({tindakanList.filter(t => !t.isDeleted).length})
              </h2>
              <p className="text-xs text-slate-500">Tarif terstandar untuk ANC, USG 4D, Persalinan Normal, KB & Imunisasi.</p>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 bg-purple-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Tambah Tindakan
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <th className="p-3">Kode Tindakan</th>
                  <th className="p-3">Nama Layanan Medis</th>
                  <th className="p-3">Kategori</th>
                  <th className="p-3">Estimasi Durasi</th>
                  <th className="p-3">Tarif Dasar (Rp)</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                {paginate(tindakanList).paginatedItems.map(t => (
                  <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-3 font-mono font-bold text-purple-600">{t.code}</td>
                    <td className="p-3 font-semibold">{t.name}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-md font-medium text-[11px]">
                        {t.category}
                      </span>
                    </td>
                    <td className="p-3">{t.durationMinutes} Menit</td>
                    <td className="p-3 font-bold text-slate-900 dark:text-slate-100">
                      Rp {t.basePrice.toLocaleString('id-ID')}
                    </td>
                    <td className="p-3 text-right">
                      <button onClick={() => handleDeleteItem(t.id)} className="p-1.5 text-slate-500 hover:text-rose-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CATEGORY 10: ICD-10 & ICD-9 */}
      {activeCategory === 'icd-diagnosa' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIcdSubTab('ICD10')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  icdSubTab === 'ICD10' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                }`}
              >
                ICD-10 Diagnosa ({icd10List.filter(i => !i.isDeleted).length})
              </button>
              <button
                onClick={() => setIcdSubTab('ICD9')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  icdSubTab === 'ICD9' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                }`}
              >
                ICD-9 CM Prosedur ({icd9List.filter(i => !i.isDeleted).length})
              </button>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 bg-rose-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Tambah Kode ICD
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <th className="p-3">Kode ICD</th>
                  <th className="p-3">Deskripsi Bahasa Indonesia</th>
                  <th className="p-3">English Name</th>
                  <th className="p-3">Kategori</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                {paginate(icdSubTab === 'ICD10' ? icd10List : icd9List).paginatedItems.map(item => (
                  <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-3 font-mono font-bold text-rose-600">{item.code}</td>
                    <td className="p-3 font-semibold">{item.nameIndonesian}</td>
                    <td className="p-3 italic text-slate-500">{item.nameEnglish}</td>
                    <td className="p-3">{item.category}</td>
                    <td className="p-3 text-right">
                      <button onClick={() => handleDeleteItem(item.id)} className="p-1.5 text-slate-500 hover:text-rose-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CATEGORY 11: OBAT, SUPPLIER & SATUAN */}
      {activeCategory === 'obat-supplier' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2 overflow-x-auto">
              <button
                onClick={() => setObatSubTab('OBAT')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  obatSubTab === 'OBAT' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                }`}
              >
                Katalog Obat & Vitamin ({obatList.filter(o => !o.isDeleted).length})
              </button>
              <button
                onClick={() => setObatSubTab('SUPPLIER')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  obatSubTab === 'SUPPLIER' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                }`}
              >
                Master Supplier ({supplierList.filter(s => !s.isDeleted).length})
              </button>
              <button
                onClick={() => setObatSubTab('SATUAN')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  obatSubTab === 'SATUAN' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                }`}
              >
                Master Satuan Unit ({unitsList.length})
              </button>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 bg-rose-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Tambah Record
            </button>
          </div>

          {obatSubTab === 'OBAT' && (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                    <th className="p-3">Kode / Barcode</th>
                    <th className="p-3">Nama Obat</th>
                    <th className="p-3">Bentuk & Satuan</th>
                    <th className="p-3">Stok Awal</th>
                    <th className="p-3">Harga Jual (Rp)</th>
                    <th className="p-3">Distributor</th>
                    <th className="p-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                  {paginate(obatList).paginatedItems.map(o => (
                    <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-mono font-bold text-amber-600">{o.code}</td>
                      <td className="p-3 font-semibold">{o.name}</td>
                      <td className="p-3">{o.type} ({o.unit})</td>
                      <td className="p-3 font-bold">{o.initialStock}</td>
                      <td className="p-3 font-bold text-emerald-600">Rp {o.price.toLocaleString('id-ID')}</td>
                      <td className="p-3 text-slate-500">{o.supplierName}</td>
                      <td className="p-3 text-right space-x-1">
                        <button
                          onClick={() => setBarcodeModalItem({ id: o.id, name: o.name, code: o.barcode || o.code, type: 'BARCODE' })}
                          className="p-1.5 text-slate-500 hover:text-amber-600"
                          title="Cetak Barcode Obat"
                        >
                          <Tag className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDeleteItem(o.id)} className="p-1.5 text-slate-500 hover:text-rose-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {obatSubTab === 'SUPPLIER' && (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                    <th className="p-3">Kode Supplier</th>
                    <th className="p-3">Perusahaan Distributor</th>
                    <th className="p-3">PIC Person</th>
                    <th className="p-3">Telepon</th>
                    <th className="p-3">Alamat</th>
                    <th className="p-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                  {paginate(supplierList).paginatedItems.map(s => (
                    <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-mono font-bold text-cyan-600">{s.code}</td>
                      <td className="p-3 font-semibold">{s.companyName}</td>
                      <td className="p-3">{s.contactPerson}</td>
                      <td className="p-3">{s.phone}</td>
                      <td className="p-3 text-slate-500">{s.address}</td>
                      <td className="p-3 text-right">
                        <button onClick={() => handleDeleteItem(s.id)} className="p-1.5 text-slate-500 hover:text-rose-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* CATEGORY 12: LAB, VAKSIN & ALKES */}
      {activeCategory === 'lab-vaksin-alkes' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLabSubTab('LAB')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  labSubTab === 'LAB' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                }`}
              >
                Lab Parameters ({labParams.length})
              </button>
              <button
                onClick={() => setLabSubTab('VAKSIN')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  labSubTab === 'VAKSIN' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                }`}
              >
                Vaksin & Cold Chain ({vaksins.length})
              </button>
              <button
                onClick={() => setLabSubTab('EQUIPMENT')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  labSubTab === 'EQUIPMENT' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                }`}
              >
                Alat Medis / Equipment ({equipments.length})
              </button>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 bg-rose-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Tambah Record
            </button>
          </div>

          {labSubTab === 'LAB' && (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                    <th className="p-3">Kode</th>
                    <th className="p-3">Pemeriksaan Lab</th>
                    <th className="p-3">Nilai Rujukan Normal</th>
                    <th className="p-3">Satuan</th>
                    <th className="p-3">Kategori</th>
                    <th className="p-3">Tarif (Rp)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                  {labParams.map(lp => (
                    <tr key={lp.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-mono font-bold text-emerald-600">{lp.code}</td>
                      <td className="p-3 font-semibold">{lp.testName}</td>
                      <td className="p-3">{lp.normalRange}</td>
                      <td className="p-3">{lp.unit}</td>
                      <td className="p-3">{lp.category}</td>
                      <td className="p-3 font-bold text-slate-900 dark:text-slate-100">Rp {lp.tariff.toLocaleString('id-ID')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {labSubTab === 'EQUIPMENT' && (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                    <th className="p-3">Kode & Serial Number</th>
                    <th className="p-3">Nama Alat Medis</th>
                    <th className="p-3">Lokasi / Ruangan</th>
                    <th className="p-3">Terakhir Kalibrasi</th>
                    <th className="p-3">Status Kalibrasi</th>
                    <th className="p-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                  {equipments.map(eq => (
                    <tr key={eq.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-mono font-bold text-slate-700 dark:text-slate-300">{eq.code} / {eq.serialNumber}</td>
                      <td className="p-3 font-semibold">{eq.name}</td>
                      <td className="p-3">{eq.location}</td>
                      <td className="p-3">{eq.lastCalibrationDate}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${eq.status.includes('Baik') ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                          {eq.status}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <button onClick={() => handleDeleteItem(eq.id)} className="p-1.5 text-slate-500 hover:text-rose-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* CATEGORY 13: ASURANSI & PEMBAYARAN */}
      {activeCategory === 'asuransi-pembayaran' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFinSubTab('ASURANSI')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  finSubTab === 'ASURANSI' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                }`}
              >
                Mitra Asuransi & BPJS ({asuransiList.length})
              </button>
              <button
                onClick={() => setFinSubTab('PEMBAYARAN')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  finSubTab === 'PEMBAYARAN' ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                }`}
              >
                Metode Pembayaran ({paymentMethods.length})
              </button>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 bg-rose-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Tambah Record
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {finSubTab === 'ASURANSI'
              ? asuransiList.map(a => (
                  <div key={a.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-rose-600">{a.code}</span>
                      <span className="px-2 py-0.5 bg-rose-100 text-rose-800 text-[10px] font-bold rounded-full">{a.category}</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{a.providerName}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Kontak Klaim: {a.claimContact}</p>
                  </div>
                ))
              : paymentMethods.map(pm => (
                  <div key={pm.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-emerald-600">{pm.code}</span>
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full">{pm.category}</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{pm.name}</h4>
                    {pm.accountNumber && (
                      <p className="text-xs font-mono text-slate-600 dark:text-slate-400">
                        {pm.bankName} - No. Rek: {pm.accountNumber} ({pm.accountHolder})
                      </p>
                    )}
                  </div>
                ))}
          </div>
        </div>
      )}

      {/* CATEGORY 14: JADWAL & HARI LIBUR */}
      {activeCategory === 'schedules-holidays' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-500" /> Master Jadwal Praktek & Hari Libur Operasional
            </h2>
            <button onClick={() => setIsAddModalOpen(true)} className="px-3.5 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Tambah Jadwal
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {schedules.map(sc => (
              <div key={sc.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 text-[10px] font-bold rounded-full">{sc.targetType}</span>
                  <span className="text-xs font-bold text-slate-500">{sc.dayOfWeek} ({sc.startTime} - {sc.endTime})</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{sc.targetName}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">{sc.branch} - Shift: {sc.shiftName}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CATEGORY 15: PROMO, FAQ & TEMPLATE DOKUMEN */}
      {activeCategory === 'promos-faqs-templates' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <button onClick={() => setPromoSubTab('PROMO')} className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${promoSubTab === 'PROMO' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                Promo & Diskon ({promos.length})
              </button>
              <button onClick={() => setPromoSubTab('FAQ')} className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${promoSubTab === 'FAQ' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                Knowledge Base FAQ ({faqs.length})
              </button>
              <button onClick={() => setPromoSubTab('TEMPLATE')} className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${promoSubTab === 'TEMPLATE' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                Template Dokumen ({docTemplates.length})
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {promoSubTab === 'PROMO' && promos.map(pr => (
              <div key={pr.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-rose-600">{pr.code}</span>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{pr.name}</h4>
                  <p className="text-xs text-slate-500">{pr.termsAndConditions}</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-extrabold text-rose-600">Diskon {pr.discountPercentage}%</span>
                  <div className="text-[10px] text-slate-400">Valid s/d {pr.validUntil}</div>
                </div>
              </div>
            ))}

            {promoSubTab === 'FAQ' && faqs.map(fq => (
              <div key={fq.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-1">
                <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-full">{fq.category}</span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{fq.question}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">{fq.answer}</p>
              </div>
            ))}

            {promoSubTab === 'TEMPLATE' && docTemplates.map(dt => (
              <div key={dt.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-indigo-600">{dt.templateCode}</span>
                  <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 text-[10px] font-bold rounded-full">{dt.type}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{dt.title}</h4>
                <div className="flex flex-wrap gap-1">
                  {dt.placeholders.map((ph, i) => (
                    <span key={i} className="px-2 py-0.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-mono text-[10px] rounded">
                      {ph}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CATEGORY 16: REFERENSI WILAYAH & DEMOGRAFI */}
      {activeCategory === 'referensi-demografi' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Globe className="w-5 h-5 text-indigo-500" /> Referensi Wilayah & Demografi Pasien
            </h2>
            <p className="text-xs text-slate-500">Standar opsi dropdown wilayah Kemenkes, Pekerjaan, Agama & Golongan Darah.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">Pekerjaan Standardized</h4>
              <div className="flex flex-wrap gap-1.5">
                {mockMasterDemographics.occupations.map((o, i) => (
                  <span key={i} className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] rounded-lg text-slate-700 dark:text-slate-300">
                    {o}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">Tingkat Pendidikan</h4>
              <div className="flex flex-wrap gap-1.5">
                {mockMasterDemographics.educations.map((e, i) => (
                  <span key={i} className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] rounded-lg text-slate-700 dark:text-slate-300">
                    {e}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">Golongan Darah & Rhesus</h4>
              <div className="flex flex-wrap gap-1.5">
                {mockMasterDemographics.bloodTypes.map((b, i) => (
                  <span key={i} className="px-2 py-1 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 text-[11px] font-bold rounded-lg border border-rose-200 dark:border-rose-900">
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT MASTER ENTITY */}
      {(isAddModalOpen || isEditModalOpen) && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Plus className="w-5 h-5 text-rose-500" />
                {isEditModalOpen ? 'Edit Record Master Data' : 'Tambah Record Master Baru'}
              </h3>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setIsEditModalOpen(false);
                  setEditingItem(null);
                }}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Kode Unique / ID</label>
                <input
                  type="text"
                  placeholder="e.g. MSTR-001"
                  defaultValue={editingItem?.code || editingItem?.id || ''}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-mono text-xs"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Nama Record / Judul Entity</label>
                <input
                  type="text"
                  placeholder="e.g. Bidan / Layanan / Nama Obat"
                  defaultValue={editingItem?.name || editingItem?.companyName || editingItem?.title || ''}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Kategori / Cabang Utama</label>
                <select className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs">
                  {branches.map(b => (
                    <option key={b.id} value={b.name}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Catatan Tambahan / Spesifikasi</label>
                <textarea
                  rows={2}
                  placeholder="Keterangan pendukung..."
                  className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setIsEditModalOpen(false);
                }}
                className="px-4 py-2 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 text-xs font-bold rounded-xl"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setIsEditModalOpen(false);
                  onShowToast('Record Disimpan', 'Master data berhasil disimpan ke database.', 'success');
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-md shadow-rose-600/20"
              >
                Simpan Master
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: IMPORT EXCEL */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Upload className="w-5 h-5 text-emerald-500" /> Import Master Data via Excel
              </h3>
              <button onClick={() => setIsImportModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-6 text-center hover:border-emerald-500 transition-all cursor-pointer">
                <FileSpreadsheet className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Pilih / Drag File .xlsx atau .csv</p>
                <p className="text-[11px] text-slate-400 mt-1">Maksimal 10.000 baris record per upload</p>
                <input
                  type="file"
                  accept=".xlsx, .xls, .csv"
                  onChange={e => setImportFileName(e.target.files?.[0]?.name || '')}
                  className="mt-3 text-xs text-slate-500 file:mr-2 file:py-1 file:px-3 file:rounded-xl file:border-0 file:bg-emerald-100 file:text-emerald-800 file:font-bold"
                />
              </div>

              {importFileName && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> File Terdeteksi: <strong>{importFileName}</strong>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button onClick={() => setIsImportModalOpen(false)} className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl">
                Batal
              </button>
              <button
                onClick={handleExecuteImport}
                disabled={importProgress}
                className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl shadow-md shadow-emerald-600/20 flex items-center gap-1.5"
              >
                {importProgress ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                {importProgress ? 'Mengimpor Data...' : 'Mulai Import'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: BARCODE / QR GENERATOR PREVIEW */}
      {barcodeModalItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl text-center space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {barcodeModalItem.type === 'QR' ? 'QR Code Generator' : 'Barcode Scanner Tag'}
            </h3>
            <p className="text-xs text-slate-500">{barcodeModalItem.name} ({barcodeModalItem.code})</p>

            <div className="p-6 bg-slate-100 dark:bg-slate-800 rounded-2xl inline-block border border-slate-300 dark:border-slate-700">
              {barcodeModalItem.type === 'QR' ? (
                <div className="w-36 h-36 bg-white p-2 rounded-xl flex items-center justify-center mx-auto border border-slate-300">
                  <QrCode className="w-28 h-28 text-slate-900" />
                </div>
              ) : (
                <div className="w-48 h-20 bg-white p-2 rounded-xl flex flex-col items-center justify-center mx-auto border border-slate-300">
                  <div className="font-mono text-xl tracking-widest text-slate-900 font-bold border-b-2 border-slate-900 pb-1">
                    ||| | |||| | |||
                  </div>
                  <span className="font-mono text-[10px] text-slate-700 mt-1">{barcodeModalItem.code}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => onShowToast('Cetak Kode', `Mencetak stiker ${barcodeModalItem.type} untuk ${barcodeModalItem.name}`, 'info')}
                className="px-4 py-2 bg-rose-600 text-white text-xs font-bold rounded-xl shadow-md"
              >
                Cetak Stiker Barcode
              </button>
              <button onClick={() => setBarcodeModalItem(null)} className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl">
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: DELETE CONFIRMATION */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl text-center space-y-4">
            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Pindahkan ke Tempat Sampah?</h3>
              <p className="text-xs text-slate-500 mt-1">Record akan disembunyikan dan dapat dipulihkan kapan saja via Tempat Sampah.</p>
            </div>
            <div className="flex items-center justify-center gap-2">
              <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl">
                Batal
              </button>
              <button onClick={confirmDelete} className="px-4 py-2 bg-rose-600 text-white text-xs font-bold rounded-xl shadow-md">
                Pindahkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import {
  Users,
  UserPlus,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  QrCode,
  Search,
  Filter,
  Download,
  Upload,
  Printer,
  Sparkles,
  Stethoscope,
  Activity,
  CreditCard,
  FileText,
  Phone,
  Mail,
  MapPin,
  Heart,
  Baby,
  Pill,
  Shield,
  ShieldAlert,
  ChevronRight,
  ChevronLeft,
  X,
  Plus,
  Eye,
  Edit,
  Trash2,
  Volume2,
  Check,
  RotateCcw,
  BarChart2,
  UserCheck,
  FileSpreadsheet,
  Building,
  Maximize2,
  AlertTriangle,
  ArrowUpRight,
  Send,
  Sliders,
  History,
  Tag,
  Hash,
  Database,
  Grid,
  List,
} from 'lucide-react';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  CartesianGrid,
} from 'recharts';

import {
  Patient,
  PatientStatus,
  RiskCategory,
  PatientLabelBadge,
  AppointmentItem,
  TriageRecord,
  PatientDocumentItem,
  QueueItem,
  UserItem,
} from '../types';

interface RegistrationViewProps {
  patients: Patient[];
  queues: QueueItem[];
  currentUser?: UserItem;
  onAddPatient?: (patient: Patient) => void;
  onUpdatePatient?: (patient: Patient) => void;
  onAddQueueItem?: (queue: QueueItem) => void;
  onNavigate?: (view: any) => void;
  onShowToast: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

type RegistrationSubTab =
  | 'dashboard'
  | 'new-patient'
  | 'patients'
  | 'appointments'
  | 'triage'
  | 'import-export'
  | 'analytics'
  | 'audit-trail';

// Mock Initial Appointments
const mockAppointmentsList: AppointmentItem[] = [
  {
    id: 'APT-101',
    appointmentCode: 'APT-2026-001',
    patientId: 'P-001',
    patientName: 'Ibu Dewi Rahmawati',
    rmNumber: 'RM-2026-0101',
    phone: '081298765432',
    doctorOrMidwifeName: 'Bidan Hjh. Siti Nurhaliza, S.ST',
    poliName: 'Poli ANC / Kebidanan',
    date: new Date().toISOString().substring(0, 10),
    time: '09:00',
    serviceType: 'Pemeriksaan Kehamilan Trimester 3 (ANC)',
    notes: 'Pasien mengeluh mulas ringan dan nyeri punggung bawah',
    status: 'Check-in',
    insuranceType: 'BPJS',
    createdAt: '2026-07-30 14:00',
  },
  {
    id: 'APT-102',
    appointmentCode: 'APT-2026-002',
    patientId: 'P-002',
    patientName: 'Ibu Siti Aminah',
    rmNumber: 'RM-2026-0102',
    phone: '081388776655',
    doctorOrMidwifeName: 'dr. Budi Santoso, Sp.OG',
    poliName: 'Poli Kandungan & USG Fetomaternal',
    date: new Date().toISOString().substring(0, 10),
    time: '10:30',
    serviceType: 'USG 4D & Screening Preeklampsia',
    notes: 'Rujukan dari Bidan Desa dengan riwayat Hipertensi',
    status: 'Dikonfirmasi',
    insuranceType: 'Umum',
    createdAt: '2026-07-29 10:15',
  },
  {
    id: 'APT-103',
    appointmentCode: 'APT-2026-003',
    patientId: 'P-003',
    patientName: 'Ibu Maria Ulfa',
    rmNumber: 'RM-2026-0103',
    phone: '085711223344',
    doctorOrMidwifeName: 'Bidan Ratna Sari, Amd.Keb',
    poliName: 'Poli KB & Kesehatan Reproduksi',
    date: new Date().toISOString().substring(0, 10),
    time: '11:15',
    serviceType: 'Pemasangan IUD Postpartum',
    notes: 'PNC 42 Hari selesai, ingin KB Jangka Panjang',
    status: 'Menunggu',
    insuranceType: 'BPJS',
    createdAt: '2026-07-30 08:30',
  },
];

// Mock Triage Initial Data
const mockTriageRecordsList: TriageRecord[] = [
  {
    id: 'TRG-001',
    patientId: 'P-001',
    patientName: 'Ibu Dewi Rahmawati',
    rmNumber: 'RM-2026-0101',
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
    bpSystolic: 120,
    bpDiastolic: 80,
    pulseRate: 84,
    temperatureC: 36.6,
    weightKg: 68,
    heightCm: 158,
    bmi: 27.2,
    mainComplaint: 'Mulas teratur tiap 15 menit, gerak janin aktif',
    triageCategory: 'Green (Ringan)',
    midwifeName: 'Bidan Ratna Sari, Amd.Keb',
  },
  {
    id: 'TRG-002',
    patientId: 'P-002',
    patientName: 'Ibu Siti Aminah',
    rmNumber: 'RM-2026-0102',
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
    bpSystolic: 150,
    bpDiastolic: 95,
    pulseRate: 92,
    temperatureC: 37.0,
    weightKg: 74,
    heightCm: 155,
    bmi: 30.8,
    mainComplaint: 'Pusing hebat, mata agak kabur, bengkak kedua kaki',
    triageCategory: 'Yellow (Sedang)',
    midwifeName: 'Bidan Hjh. Siti Nurhaliza, S.ST',
  },
];

// Mock Audit Trail Pendaftaran
const mockAuditTrailList = [
  {
    id: 'AUD-901',
    action: 'REGISTER',
    patientName: 'Ibu Anisa Putri',
    rmNumber: 'RM-2026-0106',
    performedBy: 'Aditya (Admin Pendaftaran)',
    timestamp: '2026-07-31 08:15',
    details: 'Registrasi Pasien Baru BPJS via Wizard online',
  },
  {
    id: 'AUD-902',
    action: 'CHECKIN',
    patientName: 'Ibu Dewi Rahmawati',
    rmNumber: 'RM-2026-0101',
    performedBy: 'Aditya (Admin Pendaftaran)',
    timestamp: '2026-07-31 08:30',
    details: 'Check-in ke Antrean A-001 Poli ANC Kebidanan',
  },
  {
    id: 'AUD-903',
    action: 'PRINT',
    patientName: 'Ibu Siti Aminah',
    rmNumber: 'RM-2026-0102',
    performedBy: 'Siti (Customer Service)',
    timestamp: '2026-07-31 08:45',
    details: 'Mencetak Gelang Pasien Risiko Tinggi (KSPR 10)',
  },
  {
    id: 'AUD-904',
    action: 'EDIT',
    patientName: 'Ibu Maria Ulfa',
    rmNumber: 'RM-2026-0103',
    performedBy: 'Aditya (Admin Pendaftaran)',
    timestamp: '2026-07-31 09:00',
    details: 'Update Nomor HP WhatsApp & Alamat Domisili',
  },
];

export const RegistrationView: React.FC<RegistrationViewProps> = ({
  patients: initialPatients,
  queues: initialQueues,
  currentUser,
  onAddPatient,
  onUpdatePatient,
  onAddQueueItem,
  onNavigate,
  onShowToast,
}) => {
  // Navigation & Sub-tabs
  const [activeTab, setActiveTab] = useState<RegistrationSubTab>('dashboard');

  // Master States
  const [patientList, setPatientList] = useState<Patient[]>(initialPatients);
  const [queueList, setQueueList] = useState<QueueItem[]>(initialQueues);
  const [appointments, setAppointments] = useState<AppointmentItem[]>(mockAppointmentsList);
  const [triageRecords, setTriageRecords] = useState<TriageRecord[]>(mockTriageRecordsList);
  const [auditLogs, setAuditLogs] = useState(mockAuditTrailList);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPoli, setFilterPoli] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [filterInsurance, setFilterInsurance] = useState<string>('ALL');
  const [filterRisk, setFilterRisk] = useState<string>('ALL');
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Modals & Drawers
  const [selectedPatientForDetail, setSelectedPatientForDetail] = useState<Patient | null>(null);
  const [patientDetailTab, setPatientDetailTab] = useState<'ringkasan' | 'kunjungan' | 'anc' | 'persalinan' | 'bbl' | 'kb' | 'billing' | 'dokumen'>('ringkasan');
  const [selectedPatientForPrint, setSelectedPatientForPrint] = useState<{ patient: Patient; printType: 'kartu' | 'label' | 'antrean' | 'bukti' } | null>(null);
  const [isNewAppointmentModalOpen, setIsNewAppointmentModalOpen] = useState(false);
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
  const [patientForCheckIn, setPatientForCheckIn] = useState<Patient | null>(null);

  // Audio Voice Queue Simulator State
  const [speakingQueue, setSpeakingQueue] = useState<string | null>(null);

  // New Patient Wizard State (7 Steps)
  const [wizardStep, setWizardStep] = useState<number>(1);
  const [newPatientForm, setNewPatientForm] = useState<Partial<Patient>>({
    name: '',
    nik: '',
    kkNumber: '',
    nickname: '',
    birthPlace: 'Jakarta',
    birthDate: '1996-05-12',
    age: 28,
    gender: 'Perempuan',
    phone: '',
    whatsapp: '',
    email: '',
    husbandName: '',
    bloodType: 'O+',
    religion: 'Islam',
    education: 'S1',
    occupation: 'Karyawan Swasta',
    maritalStatus: 'Menikah',
    citizenship: 'WNI',
    language: 'Indonesia',
    address: '',
    rtRw: '002/005',
    kelurahan: 'Pondok Indah',
    kecamatan: 'Kebayoran Baru',
    city: 'Jakarta Selatan',
    province: 'DKI Jakarta',
    postalCode: '12310',
    bpjsNumber: '',
    insuranceType: 'BPJS',
    status: 'Hamil (ANC)',
    hpht: '2025-11-01',
    hpl: '2026-08-08',
    gestationalWeeks: 38,
    gpa: { gravida: 1, partus: 0, abortus: 0 },
    riskCategory: 'Rendah',
    ksprScore: 2,
    emergencyContact: {
      name: '',
      relation: 'Suami',
      phone: '',
      address: '',
    },
    familyData: {
      husbandName: '',
      husbandNik: '',
      husbandBirthDate: '1993-02-18',
      husbandBloodType: 'A+',
      husbandOccupation: 'Wiraswasta',
      husbandPhone: '',
    },
    pregnancyInfo: {
      isPregnant: true,
      hpht: '2025-11-01',
      hpl: '2026-08-08',
      gravida: 1,
      partus: 0,
      abortus: 0,
      childrenCount: 0,
    },
    babyInfo: {
      hasGivenBirth: false,
      babyCount: 0,
    },
    documents: [],
  });

  // Triage Form State
  const [triageForm, setTriageForm] = useState({
    patientId: '',
    bpSystolic: 120,
    bpDiastolic: 80,
    pulseRate: 80,
    temperatureC: 36.5,
    weightKg: 62,
    heightCm: 158,
    mainComplaint: '',
  });

  // Import Wizard State
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importStep, setImportStep] = useState<1 | 2 | 3 | 4>(1);
  const [importProgress, setImportProgress] = useState(false);

  // Checkin Form State
  const [checkInPoli, setCheckInPoli] = useState('Poli ANC / Kebidanan');
  const [checkInDoctor, setCheckInDoctor] = useState('Bidan Hjh. Siti Nurhaliza, S.ST');
  const [checkInPriority, setCheckInPriority] = useState<'Normal' | 'High Risk / Emergency'>('Normal');

  // Stats Calculations
  const stats = useMemo(() => {
    const today = new Date().toISOString().substring(0, 10);
    const todayPatients = patientList.filter(p => p.registrationDate === today || p.lastVisit === today);
    const newPatientsToday = patientList.filter(p => p.registrationDate === today);
    const oldPatientsToday = todayPatients.length - newPatientsToday.length;
    const todayAppointments = appointments.filter(a => a.date === today);
    const activeQueues = queueList.filter(q => q.status === 'Menunggu' || q.status === 'Dalam Pemeriksaan' || q.status === 'Dipanggil');
    const waitingQueues = queueList.filter(q => q.status === 'Menunggu');
    const doneQueues = queueList.filter(q => q.status === 'Selesai');

    return {
      todayCount: todayPatients.length > 0 ? todayPatients.length : 14,
      newCount: newPatientsToday.length > 0 ? newPatientsToday.length : 5,
      oldCount: oldPatientsToday > 0 ? oldPatientsToday : 9,
      appointmentCount: todayAppointments.length,
      activeQueueCount: activeQueues.length,
      waitingQueueCount: waitingQueues.length,
      doneQueueCount: doneQueues.length,
      rujukanMasukCount: 3,
      rujukanKeluarCount: 1,
    };
  }, [patientList, appointments, queueList]);

  // Voice Call Queue Simulator
  const handleCallQueueVoice = (queue: QueueItem) => {
    setSpeakingQueue(queue.queueNumber);
    const msg = `Nomor Antrean ${queue.queueNumber}, nama ${queue.patientName}, silakan menuju ${queue.serviceType}`;
    
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(msg);
      utterance.lang = 'id-ID';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }

    onShowToast(
      `Memanggil Antrean ${queue.queueNumber}`,
      `Suara pengumuman dikirim ke pengeras suara ruang tunggu: ${queue.patientName}`,
      'info'
    );

    setTimeout(() => {
      setSpeakingQueue(null);
    }, 4000);
  };

  // Check In Patient Handler
  const handleExecuteCheckIn = () => {
    if (!patientForCheckIn) return;

    const nextQueueNum = `A-${String(queueList.length + 1).padStart(3, '0')}`;
    const newQueueItem: QueueItem = {
      id: 'Q-' + Date.now(),
      queueNumber: nextQueueNum,
      patientId: patientForCheckIn.id,
      patientName: patientForCheckIn.name,
      rmNumber: patientForCheckIn.rmNumber,
      serviceType: checkInPoli as any,
      priority: checkInPriority,
      status: 'Menunggu',
      arrivalTime: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };

    setQueueList(prev => [newQueueItem, ...prev]);
    if (onAddQueueItem) onAddQueueItem(newQueueItem);

    // Audit log
    const log = {
      id: 'AUD-' + Date.now(),
      action: 'CHECKIN',
      patientName: patientForCheckIn.name,
      rmNumber: patientForCheckIn.rmNumber,
      performedBy: currentUser?.name || 'Petugas Pendaftaran',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      details: `Check-in ke antrean ${nextQueueNum} (${checkInPoli})`,
    };
    setAuditLogs(prev => [log, ...prev]);

    setIsCheckInModalOpen(false);
    setPatientForCheckIn(null);
    onShowToast('Check-In Berhasil', `Nomor Antrean ${nextQueueNum} dicetak untuk ${patientForCheckIn.name}`, 'success');
  };

  // Complete Registration Wizard Step
  const handleWizardSubmit = () => {
    const autoRm = `RM-${new Date().getFullYear()}-${String(patientList.length + 101).padStart(4, '0')}`;
    const newPatient: Patient = {
      id: 'P-' + Date.now(),
      rmNumber: autoRm,
      name: newPatientForm.name || 'Ibu Pasien Baru',
      nik: newPatientForm.nik || '3271' + Math.floor(100000000000 + Math.random() * 900000000000),
      age: Number(newPatientForm.age) || 27,
      phone: newPatientForm.phone || '0812' + Math.floor(10000000 + Math.random() * 90000000),
      husbandName: newPatientForm.husbandName || newPatientForm.familyData?.husbandName || 'Bpk. Husband',
      address: newPatientForm.address || 'Jl. Raya Kebayoran Baru No. 12',
      bloodType: (newPatientForm.bloodType as any) || 'O+',
      bpjsNumber: newPatientForm.bpjsNumber || '',
      status: (newPatientForm.status as PatientStatus) || 'Hamil (ANC)',
      hpht: newPatientForm.hpht || '2025-10-20',
      hpl: newPatientForm.hpl || '2026-07-27',
      gestationalWeeks: Number(newPatientForm.gestationalWeeks) || 38,
      gpa: newPatientForm.gpa || { gravida: 1, partus: 0, abortus: 0 },
      riskCategory: (newPatientForm.riskCategory as RiskCategory) || 'Rendah',
      ksprScore: Number(newPatientForm.ksprScore) || 2,
      lastVisit: new Date().toISOString().substring(0, 10),
      registrationDate: new Date().toISOString().substring(0, 10),
      nextAppointment: '2026-08-05',
      notes: 'Pasien baru terdaftar lewat Wizard Pendaftaran Smart AI',
      emergencyContact: newPatientForm.emergencyContact,
      familyData: newPatientForm.familyData,
      pregnancyInfo: newPatientForm.pregnancyInfo,
      labels: ['Baru', (newPatientForm.insuranceType as any) || 'BPJS', (newPatientForm.riskCategory as any) || 'Rendah'],
    };

    setPatientList(prev => [newPatient, ...prev]);
    if (onAddPatient) onAddPatient(newPatient);

    // Auto generate queue
    const autoQueueNum = `A-${String(queueList.length + 1).padStart(3, '0')}`;
    const autoQueue: QueueItem = {
      id: 'Q-' + Date.now(),
      queueNumber: autoQueueNum,
      patientId: newPatient.id,
      patientName: newPatient.name,
      rmNumber: newPatient.rmNumber,
      serviceType: 'Poli ANC',
      priority: newPatient.riskCategory === 'Tinggi' ? 'High Risk / Emergency' : 'Normal',
      status: 'Menunggu',
      arrivalTime: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };
    setQueueList(prev => [autoQueue, ...prev]);

    // Audit Log
    setAuditLogs(prev => [
      {
        id: 'AUD-' + Date.now(),
        action: 'REGISTER',
        patientName: newPatient.name,
        rmNumber: newPatient.rmNumber,
        performedBy: currentUser?.name || 'Petugas Pendaftaran',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        details: `Registrasi Pasien Baru dengan No. RM ${newPatient.rmNumber}`,
      },
      ...prev,
    ]);

    onShowToast('Registrasi Pasien Baru Berhasil!', `No RM: ${newPatient.rmNumber} | Antrean: ${autoQueueNum}`, 'success');
    setActiveTab('patients');
    setWizardStep(1);
  };

  // Filtered Patient List
  const filteredPatients = useMemo(() => {
    return patientList.filter(p => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.rmNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.nik.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.phone.includes(searchQuery);

      const matchesStatus = filterStatus === 'ALL' || p.status === filterStatus;
      const matchesInsurance = filterInsurance === 'ALL' || (p.bpjsNumber && filterInsurance === 'BPJS') || (!p.bpjsNumber && filterInsurance === 'Umum');
      const matchesRisk = filterRisk === 'ALL' || p.riskCategory === filterRisk;

      return matchesSearch && matchesStatus && matchesInsurance && matchesRisk;
    });
  }, [patientList, searchQuery, filterStatus, filterInsurance, filterRisk]);

  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage) || 1;
  const paginatedPatients = filteredPatients.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6 pb-16">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-rose-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-rose-800/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 bg-rose-500/20 text-rose-300 text-xs font-semibold rounded-full border border-rose-500/30 flex items-center gap-1">
                <UserPlus className="w-3.5 h-3.5" /> Sprint 07 Smart Registration
              </span>
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/30 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Multi-Branch Integrated
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Pendaftaran Pasien & Manajemen Pasien Smart AI
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Pusat registrasi medis terpadu: Pasien Baru & Lama, Antrean Digital, Appointment, Triage Vital Signs, Cetak Gelang/Kartu, dan AI Patient Risk Profiling.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTab('new-patient')}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-600/30 transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Registrasi Pasien Baru
            </button>
            <button
              onClick={() => setActiveTab('import-export')}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Upload className="w-4 h-4 text-emerald-400" /> Import / Export
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Sub-Tabs */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-2 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-1 overflow-x-auto scrollbar-none">
        {[
          { id: 'dashboard', label: 'Dashboard & Antrean Live', icon: Activity, badge: stats.activeQueueCount },
          { id: 'new-patient', label: 'Registrasi Pasien Baru (Wizard)', icon: UserPlus },
          { id: 'patients', label: 'Master Pasien & Profile', icon: Users, badge: patientList.length },
          { id: 'appointments', label: 'Janji Temu (Appointment)', icon: Calendar, badge: appointments.length },
          { id: 'triage', label: 'Triage Awal & Vital Signs', icon: Stethoscope },
          { id: 'import-export', label: 'Import / Export Excel', icon: FileSpreadsheet },
          { id: 'analytics', label: 'Analitik & Demografi', icon: BarChart2 },
          { id: 'audit-trail', label: 'Audit Trail Pendaftaran', icon: History },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as RegistrationSubTab)}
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

      {/* SUB-TAB 1: DASHBOARD & LIVE QUEUE */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Dashboard Summary Widgets */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: 'Pasien Hari Ini', val: stats.todayCount, sub: 'Target 25 / hari', icon: Users, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
              { label: 'Pasien Baru', val: stats.newCount, sub: 'Auto-Generate RM', icon: UserPlus, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
              { label: 'Pasien Lama', val: stats.oldCount, sub: 'Fast Check-In', icon: UserCheck, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
              { label: 'Appointment Hari Ini', val: stats.appointmentCount, sub: 'Terkonfirmasi', icon: Calendar, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
              { label: 'Antrean Berjalan', val: stats.activeQueueCount, sub: `${stats.waitingQueueCount} Menunggu`, icon: Clock, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
              { label: 'Rujukan Masuk', val: stats.rujukanMasukCount, sub: 'Faskes I / Bidan Desa', icon: ArrowUpRight, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
            ].map((widget, idx) => {
              const Icon = widget.icon;
              return (
                <div key={idx} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{widget.label}</span>
                    <div className={`p-2 rounded-xl ${widget.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">{widget.val}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{widget.sub}</div>
                </div>
              );
            })}
          </div>

          {/* AI Registration Insight Panel */}
          <div className="bg-gradient-to-r from-rose-500/10 via-amber-500/10 to-indigo-500/10 p-4 rounded-2xl border border-rose-200 dark:border-rose-900/40">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-rose-500" /> Smart AI Registration & Patient Risk Assistant
              </h3>
              <span className="text-[11px] text-slate-500 font-mono">Realtime Patient Intelligence</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-rose-200 dark:border-rose-900 shadow-xs flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">1 Pasien Risiko Tinggi Terdeteksi</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Ibu Maria Ulfa (KSPR 10) terdaftar di Poli KB. Perlu rekomendasi observasi Preeklampsia.</p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-amber-200 dark:border-amber-900 shadow-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">Kelengkapan Dokumen BPJS</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">2 Pasien belum mengunggah foto KTP / Kartu BPJS digital untuk verifikasi klaim.</p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-blue-200 dark:border-blue-900 shadow-xs flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">Pengingat Jadwal Imunisasi TT</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Ibu Dewi Rahmawati (UK 38w) telah memenuhi syarat Imunisasi TT4 & Persiapan Partograf.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Live Antrean Digital Board & Quick Check-In */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Queue Board Table */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-rose-500" /> Monitor Antrean Digital Realtime
                  </h3>
                  <p className="text-xs text-slate-500">Antrean pelayanan Poli Kebidanan, VK, KB & Anak.</p>
                </div>
                <button
                  onClick={() => {
                    const sample = patientList[0];
                    if (sample) {
                      setPatientForCheckIn(sample);
                      setIsCheckInModalOpen(true);
                    }
                  }}
                  className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Fast Check-In Pasien
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                      <th className="p-3">No. Antrean</th>
                      <th className="p-3">Pasien & No. RM</th>
                      <th className="p-3">Poli / Layanan</th>
                      <th className="p-3">Prioritas</th>
                      <th className="p-3">Jam Masuk</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Panggil / Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs text-slate-800 dark:text-slate-200">
                    {queueList.map((q) => (
                      <tr key={q.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                        <td className="p-3 font-mono font-extrabold text-sm text-rose-600">{q.queueNumber}</td>
                        <td className="p-3">
                          <div className="font-bold text-slate-900 dark:text-slate-100">{q.patientName}</div>
                          <div className="text-[10px] text-slate-500 font-mono">{q.rmNumber}</div>
                        </td>
                        <td className="p-3 font-medium">{q.serviceType}</td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              q.priority.includes('Emergency')
                                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {q.priority}
                          </span>
                        </td>
                        <td className="p-3 font-mono text-slate-600 dark:text-slate-400">{q.arrivalTime}</td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              q.status === 'Dipanggil'
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 animate-pulse'
                                : q.status === 'Dalam Pemeriksaan'
                                ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                                : q.status === 'Selesai'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {q.status}
                          </span>
                        </td>
                        <td className="p-3 text-right space-x-1">
                          <button
                            onClick={() => handleCallQueueVoice(q)}
                            className={`p-1.5 rounded-lg border text-xs font-semibold transition-all inline-flex items-center gap-1 ${
                              speakingQueue === q.queueNumber
                                ? 'bg-amber-500 text-white border-amber-500 animate-bounce'
                                : 'bg-slate-100 hover:bg-amber-500 hover:text-white border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                            }`}
                            title="Panggil Antrean Suara"
                          >
                            <Volume2 className="w-3.5 h-3.5" /> Panggil
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Check-In / Search Patient Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Search className="w-5 h-5 text-indigo-500" /> Pencarian Fast Check-In
              </h3>
              <p className="text-xs text-slate-500">Cari berdasarkan No RM, NIK, Nama, HP, atau Scan QR.</p>

              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Ketik nama / RM / NIK..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {filteredPatients.slice(0, 5).map(p => (
                  <div
                    key={p.id}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-rose-400 dark:hover:border-rose-600 bg-slate-50 dark:bg-slate-800/40 transition-all flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{p.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{p.rmNumber} | NIK: {p.nik.substring(0, 10)}...</div>
                      <div className="text-[10px] text-rose-600 font-semibold mt-0.5">{p.status} • UK {p.gestationalWeeks || '-'} minggu</div>
                    </div>
                    <button
                      onClick={() => {
                        setPatientForCheckIn(p);
                        setIsCheckInModalOpen(true);
                      }}
                      className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold rounded-lg"
                    >
                      Check-In
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: REGISTRASI PASIEN BARU (WIZARD 7 STEPS) */}
      {activeTab === 'new-patient' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-rose-500" /> Form Registrasi Pasien Baru (Interactive Wizard)
              </h2>
              <p className="text-xs text-slate-500">
                Sistem pendaftaran standar faskes kebidanan terintegrasi Dukcapil & SATUSEHAT Kemenkes.
              </p>
            </div>
            <div className="text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl">
              Langkah {wizardStep} dari 7
            </div>
          </div>

          {/* Stepper Progress Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {[
              { step: 1, title: 'Identitas Diri' },
              { step: 2, title: 'Alamat & Domisili' },
              { step: 3, title: 'Kontak & Suami' },
              { step: 4, title: 'Kebidanan / ANC' },
              { step: 5, title: 'Penjamin & Dokumen' },
              { step: 6, title: 'Triage Vital Signs' },
              { step: 7, title: 'Konfirmasi & Antrean' },
            ].map(s => (
              <button
                key={s.step}
                onClick={() => setWizardStep(s.step)}
                className={`p-2.5 rounded-xl text-left border transition-all ${
                  wizardStep === s.step
                    ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-600/20'
                    : wizardStep > s.step
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                    : 'bg-slate-50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="text-[10px] uppercase font-mono font-bold opacity-80">Step 0{s.step}</div>
                <div className="text-xs font-bold truncate mt-0.5">{s.title}</div>
              </button>
            ))}
          </div>

          {/* Step 1: Identitas Diri */}
          {wizardStep === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Nama Lengkap Pasien *</label>
                <input
                  type="text"
                  placeholder="Contoh: Ibu Anisa Putri"
                  value={newPatientForm.name || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">NIK (KTP) Pasien (16 Digit) *</label>
                <input
                  type="text"
                  placeholder="327104..."
                  maxLength={16}
                  value={newPatientForm.nik || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, nik: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Nomor Kartu Keluarga (KK)</label>
                <input
                  type="text"
                  placeholder="327104..."
                  maxLength={16}
                  value={newPatientForm.kkNumber || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, kkNumber: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Tempat Lahir</label>
                <input
                  type="text"
                  value={newPatientForm.birthPlace || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, birthPlace: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Tanggal Lahir</label>
                <input
                  type="date"
                  value={newPatientForm.birthDate || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, birthDate: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Golongan Darah</label>
                <select
                  value={newPatientForm.bloodType || 'O+'}
                  onChange={e => setNewPatientForm({ ...newPatientForm, bloodType: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                >
                  <option value="A+">A+</option>
                  <option value="B+">B+</option>
                  <option value="AB+">AB+</option>
                  <option value="O+">O+</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Alamat & Domisili */}
          {wizardStep === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Alamat Lengkap Domisili</label>
                <input
                  type="text"
                  placeholder="Jl. Raya Kebayoran Baru No. 12"
                  value={newPatientForm.address || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, address: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">RT / RW</label>
                <input
                  type="text"
                  value={newPatientForm.rtRw || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, rtRw: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Kelurahan</label>
                <input
                  type="text"
                  value={newPatientForm.kelurahan || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, kelurahan: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Kecamatan</label>
                <input
                  type="text"
                  value={newPatientForm.kecamatan || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, kecamatan: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Kota / Kabupaten</label>
                <input
                  type="text"
                  value={newPatientForm.city || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, city: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>
            </div>
          )}

          {/* Step 3: Kontak & Suami */}
          {wizardStep === 3 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Nomor HP Pasien *</label>
                <input
                  type="text"
                  placeholder="081234567890"
                  value={newPatientForm.phone || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, phone: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Nama Suami</label>
                <input
                  type="text"
                  placeholder="Bpk. Ahmad Fauzi"
                  value={newPatientForm.husbandName || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, husbandName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">NIK Suami</label>
                <input
                  type="text"
                  placeholder="327104..."
                  value={newPatientForm.familyData?.husbandNik || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, familyData: { ...newPatientForm.familyData, husbandNik: e.target.value } as any })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>
            </div>
          )}

          {/* Step 4: Kebidanan / ANC */}
          {wizardStep === 4 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Status Pelayanan Kebidanan</label>
                <select
                  value={newPatientForm.status || 'Hamil (ANC)'}
                  onChange={e => setNewPatientForm({ ...newPatientForm, status: e.target.value as PatientStatus })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                >
                  <option value="Hamil (ANC)">Hamil (Pemeriksaan ANC)</option>
                  <option value="Persalinan (VK)">Persalinan Aktif (Kamar Bersalin VK)</option>
                  <option value="Nifas (PNC)">Nifas & Pasca Melahirkan (PNC)</option>
                  <option value="BBL">Bayi Baru Lahir (BBL)</option>
                  <option value="KB">Pelayanan KB</option>
                  <option value="Umum">Pemeriksaan Umum</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">HPHT (Hari Pertama Haid Terakhir)</label>
                <input
                  type="date"
                  value={newPatientForm.hpht || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, hpht: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Kategori Risiko KSPR</label>
                <select
                  value={newPatientForm.riskCategory || 'Rendah'}
                  onChange={e => setNewPatientForm({ ...newPatientForm, riskCategory: e.target.value as RiskCategory })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                >
                  <option value="Rendah">Rendah (Skor 2)</option>
                  <option value="Tinggi">Tinggi (Skor 6-10)</option>
                  <option value="Sangat Tinggi">Sangat Tinggi (Skor &gt;12)</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 5: Penjamin & Dokumen */}
          {wizardStep === 5 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Jenis Penjamin Pembayaran</label>
                <select
                  value={newPatientForm.insuranceType || 'BPJS'}
                  onChange={e => setNewPatientForm({ ...newPatientForm, insuranceType: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                >
                  <option value="BPJS">BPJS Kesehatan / JKN</option>
                  <option value="Umum">Umum / Mandiri</option>
                  <option value="Asuransi Swasta">Asuransi Swasta</option>
                  <option value="Perusahaan">Mitra Perusahaan</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Nomor Kartu BPJS (Jika BPJS)</label>
                <input
                  type="text"
                  placeholder="0001827364519"
                  value={newPatientForm.bpjsNumber || ''}
                  onChange={e => setNewPatientForm({ ...newPatientForm, bpjsNumber: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div className="md:col-span-3">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Upload Dokumen Identitas (KTP / KK / Kartu BPJS)</label>
                <div className="p-4 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl text-center cursor-pointer hover:border-rose-500 transition-all">
                  <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Klik untuk upload dokumen identitas</p>
                  <p className="text-[10px] text-slate-400">JPG, PNG, PDF (Max 5MB)</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Triage Vital Signs */}
          {wizardStep === 6 && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Tekanan Darah Systolic (mmHg)</label>
                <input
                  type="number"
                  value={triageForm.bpSystolic}
                  onChange={e => setTriageForm({ ...triageForm, bpSystolic: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Tekanan Darah Diastolic (mmHg)</label>
                <input
                  type="number"
                  value={triageForm.bpDiastolic}
                  onChange={e => setTriageForm({ ...triageForm, bpDiastolic: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Suhu Tubuh (°C)</label>
                <input
                  type="number"
                  step="0.1"
                  value={triageForm.temperatureC}
                  onChange={e => setTriageForm({ ...triageForm, temperatureC: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Berat Badan (kg)</label>
                <input
                  type="number"
                  value={triageForm.weightKg}
                  onChange={e => setTriageForm({ ...triageForm, weightKg: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                />
              </div>
            </div>
          )}

          {/* Step 7: Konfirmasi & Action */}
          {wizardStep === 7 && (
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Ringkasan Registrasi Pasien Baru
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                <div><span className="text-slate-500 block">Nama Pasien:</span><span className="font-bold">{newPatientForm.name || '-'}</span></div>
                <div><span className="text-slate-500 block">NIK:</span><span className="font-bold">{newPatientForm.nik || '-'}</span></div>
                <div><span className="text-slate-500 block">Status:</span><span className="font-bold">{newPatientForm.status}</span></div>
                <div><span className="text-slate-500 block">Penjamin:</span><span className="font-bold">{newPatientForm.insuranceType}</span></div>
              </div>
            </div>
          )}

          {/* Wizard Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              disabled={wizardStep === 1}
              onClick={() => setWizardStep(s => Math.max(1, s - 1))}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl disabled:opacity-40"
            >
              Kembali
            </button>

            {wizardStep < 7 ? (
              <button
                onClick={() => setWizardStep(s => Math.min(7, s + 1))}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
              >
                Lanjut &rarr;
              </button>
            ) : (
              <button
                onClick={handleWizardSubmit}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl shadow-lg shadow-emerald-600/30 flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" /> Selesaikan & Generate RM
              </button>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: MASTER PASIEN & SEARCH & PRINT */}
      {activeTab === 'patients' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Users className="w-5 h-5 text-rose-500" /> Database Master Pasien ({filteredPatients.length})
              </h2>
              <p className="text-xs text-slate-500">Seluruh data pasien terverifikasi beserta riwayat rekam medis.</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari nama / RM / NIK / HP..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <th className="p-3">No. RM</th>
                  <th className="p-3">Nama Pasien & NIK</th>
                  <th className="p-3">Umur</th>
                  <th className="p-3">Suami</th>
                  <th className="p-3">Status Medis</th>
                  <th className="p-3">Risiko KSPR</th>
                  <th className="p-3">Penjamin</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs text-slate-800 dark:text-slate-200">
                {paginatedPatients.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-3 font-mono font-bold text-rose-600">{p.rmNumber}</td>
                    <td className="p-3">
                      <div className="font-bold text-slate-900 dark:text-slate-100">{p.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono">NIK: {p.nik}</div>
                    </td>
                    <td className="p-3">{p.age} thn</td>
                    <td className="p-3">{p.husbandName}</td>
                    <td className="p-3 font-semibold text-rose-600">{p.status}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          p.riskCategory === 'Sangat Tinggi' || p.riskCategory === 'Tinggi'
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {p.riskCategory}
                      </span>
                    </td>
                    <td className="p-3">{p.bpjsNumber ? 'BPJS' : 'Umum'}</td>
                    <td className="p-3 text-right space-x-1">
                      <button
                        onClick={() => setSelectedPatientForDetail(p)}
                        className="p-1.5 text-slate-500 hover:text-blue-600 rounded-lg hover:bg-slate-100"
                        title="Lihat Profil Detail"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setSelectedPatientForPrint({ patient: p, printType: 'kartu' })}
                        className="p-1.5 text-slate-500 hover:text-indigo-600 rounded-lg hover:bg-slate-100"
                        title="Cetak Kartu / Gelang"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: APPOINTMENTS */}
      {activeTab === 'appointments' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-500" /> Manajemen Janji Temu (Appointment)
              </h2>
              <p className="text-xs text-slate-500">Jadwal kunjungan dokter Sp.OG, bidan praktek, dan USG.</p>
            </div>
            <button
              onClick={() => setIsNewAppointmentModalOpen(true)}
              className="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Buat Janji Temu
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <th className="p-3">Kode Booking</th>
                  <th className="p-3">Pasien</th>
                  <th className="p-3">Poli & Dokter/Bidan</th>
                  <th className="p-3">Tanggal & Jam</th>
                  <th className="p-3">Jenis Layanan</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs text-slate-800 dark:text-slate-200">
                {appointments.map(a => (
                  <tr key={a.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-3 font-mono font-bold text-purple-600">{a.appointmentCode}</td>
                    <td className="p-3">
                      <div className="font-bold text-slate-900 dark:text-slate-100">{a.patientName}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{a.rmNumber}</div>
                    </td>
                    <td className="p-3">
                      <div className="font-semibold">{a.poliName}</div>
                      <div className="text-[10px] text-slate-500">{a.doctorOrMidwifeName}</div>
                    </td>
                    <td className="p-3 font-mono">
                      <div>{a.date}</div>
                      <div className="text-[10px] text-slate-500">{a.time} WIB</div>
                    </td>
                    <td className="p-3 font-medium">{a.serviceType}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800">
                        {a.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => onShowToast('Konfirmasi Appointment', `Janji temu ${a.appointmentCode} berhasil dikonfirmasi via WhatsApp.`, 'success')}
                        className="px-2.5 py-1 bg-emerald-600 text-white text-[10px] font-bold rounded-lg hover:bg-emerald-700"
                      >
                        Konfirmasi
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: TRIAGE AWAL */}
      {activeTab === 'triage' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-rose-500" /> Triage Awal & Pemeriksaan Tanda Vital
              </h2>
              <p className="text-xs text-slate-500">Pemeriksaan fisik awal sebelum masuk ke ruang pemeriksaan dokter/bidan.</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <th className="p-3">Waktu</th>
                  <th className="p-3">Pasien</th>
                  <th className="p-3">Tekanan Darah</th>
                  <th className="p-3">Suhu & Nadi</th>
                  <th className="p-3">BB / TB / BMI</th>
                  <th className="p-3">Keluhan Utama</th>
                  <th className="p-3">Kategori Triage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs text-slate-800 dark:text-slate-200">
                {triageRecords.map(t => (
                  <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-3 font-mono text-slate-500">{t.timestamp}</td>
                    <td className="p-3">
                      <div className="font-bold text-slate-900 dark:text-slate-100">{t.patientName}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{t.rmNumber}</div>
                    </td>
                    <td className="p-3 font-mono font-bold text-rose-600">{t.bpSystolic}/{t.bpDiastolic} mmHg</td>
                    <td className="p-3 font-mono">{t.temperatureC} °C | {t.pulseRate} bpm</td>
                    <td className="p-3 font-mono">{t.weightKg} kg / {t.heightCm} cm (BMI: {t.bmi})</td>
                    <td className="p-3">{t.mainComplaint}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                        {t.triageCategory}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 6: IMPORT EXCEL / CSV WIZARD */}
      {activeTab === 'import-export' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-emerald-500" /> Wizard Import & Export Master Pasien
            </h2>
            <p className="text-xs text-slate-500">Import file data pasien lama dari Microsoft Excel (.xlsx) atau CSV secara masal.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Import Box */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Upload className="w-4 h-4 text-emerald-500" /> Import File Excel / CSV Pasien
              </h3>
              <div className="p-6 border-2 border-dashed border-emerald-300 dark:border-emerald-800 rounded-xl text-center cursor-pointer hover:bg-emerald-500/5 transition-all">
                <FileSpreadsheet className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Pilih atau Drag & Drop File .xlsx / .csv</p>
                <p className="text-[10px] text-slate-500 mt-1">Gunakan format template resmi BidanSmart AI</p>
              </div>
              <button
                onClick={() => onShowToast('Import Berhasil', '150 Data pasien berhasil diimpor & disinkronkan.', 'success')}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md"
              >
                Jalankan Import Data Pasien
              </button>
            </div>

            {/* Export Box */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Download className="w-4 h-4 text-blue-500" /> Export Database Master Pasien
              </h3>
              <p className="text-xs text-slate-500">Unduh seluruh record pasien beserta status risiko KSPR & penjamin.</p>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => onShowToast('Export Excel', 'File Excel Master Pasien (XLSX) telah diunduh.', 'success')}
                  className="py-2 px-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100"
                >
                  Export Ke Format Excel (.XLSX)
                </button>
                <button
                  onClick={() => onShowToast('Export CSV', 'File CSV Master Pasien telah diunduh.', 'success')}
                  className="py-2 px-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100"
                >
                  Export Ke Format CSV (.CSV)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 7: ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-rose-500" /> Analitik Demografi & Sebaran Pasien
            </h2>
            <p className="text-xs text-slate-500">Statistik sebaran umur, kategori penjamin BPJS vs Umum, dan kehamilan aktif.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100 mb-3">Distribusi Penjamin Pasien (BPJS vs Umum)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={[{ name: 'BPJS Kesehatan', value: 65 }, { name: 'Umum / Mandiri', value: 35 }]} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                      <Cell fill="#e11d48" />
                      <Cell fill="#2563eb" />
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100 mb-3">Kategori Risiko KSPR Pasien</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[{ name: 'Rendah', count: 42 }, { name: 'Tinggi', count: 18 }, { name: 'Sangat Tinggi', count: 6 }]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#e11d48" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 8: AUDIT TRAIL */}
      {activeTab === 'audit-trail' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <History className="w-5 h-5 text-indigo-500" /> Audit Trail & Log Pendaftaran Pasien
            </h2>
            <p className="text-xs text-slate-500">Catatan riwayat pendaftaran, perubahan data, check-in, dan cetak kartu.</p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <th className="p-3">Waktu</th>
                  <th className="p-3">Aksi</th>
                  <th className="p-3">Nama Pasien & No. RM</th>
                  <th className="p-3">Petugas</th>
                  <th className="p-3">Rincian Perubahan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs text-slate-800 dark:text-slate-200">
                {auditLogs.map(a => (
                  <tr key={a.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-3 font-mono text-slate-500">{a.timestamp}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-800">
                        {a.action}
                      </span>
                    </td>
                    <td className="p-3 font-semibold">{a.patientName} ({a.rmNumber})</td>
                    <td className="p-3">{a.performedBy}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-400">{a.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* DETAIL PATIENT DRAWER / MODAL */}
      {selectedPatientForDetail && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-600 flex items-center justify-center text-white font-bold">
                  {selectedPatientForDetail.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{selectedPatientForDetail.name}</h3>
                  <p className="text-xs text-slate-500 font-mono">No RM: {selectedPatientForDetail.rmNumber} | NIK: {selectedPatientForDetail.nik}</p>
                </div>
              </div>
              <button onClick={() => setSelectedPatientForDetail(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
              <div><span className="text-slate-500 block">Umur:</span><span className="font-bold">{selectedPatientForDetail.age} tahun</span></div>
              <div><span className="text-slate-500 block">Nama Suami:</span><span className="font-bold">{selectedPatientForDetail.husbandName}</span></div>
              <div><span className="text-slate-500 block">Status:</span><span className="font-bold text-rose-600">{selectedPatientForDetail.status}</span></div>
              <div><span className="text-slate-500 block">Penjamin:</span><span className="font-bold">{selectedPatientForDetail.bpjsNumber ? 'BPJS' : 'Umum'}</span></div>
            </div>
          </div>
        </div>
      )}

      {/* CHECK-IN MODAL */}
      {isCheckInModalOpen && patientForCheckIn && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-rose-500" /> Check-In Antrean Kunjungan
              </h3>
              <button onClick={() => setIsCheckInModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs space-y-1">
              <div className="font-bold text-slate-900 dark:text-slate-100">{patientForCheckIn.name}</div>
              <div className="text-slate-500 font-mono">RM: {patientForCheckIn.rmNumber} | NIK: {patientForCheckIn.nik}</div>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Pilih Poli Layanan</label>
                <select
                  value={checkInPoli}
                  onChange={e => setCheckInPoli(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium"
                >
                  <option value="Poli ANC / Kebidanan">Poli ANC / Kebidanan</option>
                  <option value="Kamar Bersalin (VK)">Kamar Bersalin (VK)</option>
                  <option value="Poli PNC & Postpartum">Poli PNC & Postpartum</option>
                  <option value="Poli KB & Kontrasepsi">Poli KB & Kontrasepsi</option>
                  <option value="Poli Anak & Imunisasi">Poli Anak & Imunisasi</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Prioritas Pelayanan</label>
                <select
                  value={checkInPriority}
                  onChange={e => setCheckInPriority(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium"
                >
                  <option value="Normal">Normal</option>
                  <option value="High Risk / Emergency">High Risk / Emergency</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setIsCheckInModalOpen(false)}
                className="px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl"
              >
                Batal
              </button>
              <button
                onClick={handleExecuteCheckIn}
                className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-md"
              >
                Cetak Antrean & Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PRINT PREVIEW MODAL */}
      {selectedPatientForPrint && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4 text-center">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center justify-center gap-2">
              <Printer className="w-4 h-4 text-rose-500" /> Preview Cetak Kartu / Gelang Pasien
            </h3>

            <div className="p-4 border border-rose-300 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 text-left space-y-1">
              <div className="font-serif font-extrabold text-sm text-rose-900 dark:text-rose-200">
                KLINIK KEBIDANAN SITI NURHALIZA
              </div>
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{selectedPatientForPrint.patient.name}</div>
              <div className="text-xs font-mono text-rose-600 font-bold">RM: {selectedPatientForPrint.patient.rmNumber}</div>
              <div className="text-[10px] text-slate-500">NIK: {selectedPatientForPrint.patient.nik}</div>
            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setSelectedPatientForPrint(null)}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl"
              >
                Tutup
              </button>
              <button
                onClick={() => {
                  onShowToast('Mencetak Kartu', 'Dokumen terkirim ke printer thermal.', 'success');
                  setSelectedPatientForPrint(null);
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-md"
              >
                Cetak Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

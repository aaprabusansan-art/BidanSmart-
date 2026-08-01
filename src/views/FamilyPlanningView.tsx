import React, { useState, useMemo } from 'react';
import {
  Heart,
  Calendar,
  Clock,
  User,
  PlusCircle,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Printer,
  Send,
  ShieldCheck,
  Activity,
  Baby,
  Pill,
  Syringe,
  ChevronRight,
  X,
  Share2,
  Download,
  Eye,
  Edit,
  Award,
  BookOpen,
  Info,
  Layers,
  Thermometer,
  ShieldAlert,
  BarChart2,
  TrendingUp,
  UserPlus,
  Bell,
  Stethoscope,
  Scissors,
  CheckSquare,
  Paperclip,
  FileCheck2,
} from 'lucide-react';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  BarChart as RechartsBarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
} from 'recharts';

import { NavView, Patient } from '../types';

interface FamilyPlanningViewProps {
  patients?: Patient[];
  onNavigate?: (view: NavView) => void;
  onShowToast?: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

// Data Interfaces
export interface ContraceptiveHistory {
  id: string;
  method: 'Pil KB' | 'Suntik 1 Bulan' | 'Suntik 3 Bulan' | 'Implant' | 'IUD' | 'Kondom' | 'MOW' | 'MOP' | 'Metode Alami' | 'Lainnya';
  brandOrType: string;
  startDate: string;
  endDate?: string;
  status: 'Aktif' | 'Dihentikan' | 'Diganti' | 'Selesai';
  sideEffects?: string;
  reasonForChange?: string;
  performerName: string;
}

export interface PostpartumExamRecord {
  id: string;
  date: string;
  postpartumDay: number; // e.g. Day 3, 7, 14, 28, 42 (KF1 - KF4)
  woundCondition: 'Baik (Kering)' | 'Merah / Bengkak' | 'Terdapat Rembesan / Infeksi' | 'Jahitan Utuh';
  bleedingAmount: 'Normal (Lochia Rubra/Serosa)' | 'Banyak (>2 pembalut/jam)' | 'Minimal' | 'Lochia Alba';
  uterineContraction: 'Keras / Teraba Baik' | 'Lembek' | 'Tinggi Fundus Sesuai';
  lactationStatus: 'Lancar (ASI Eksklusif)' | 'Kurang Lancar' | 'Lecet Puting' | 'Mastitis / Engorgement';
  psychologicalStatus: 'Normal / Stabil' | 'Cemas / Lelah' | 'Skrining EPDS Risiko Baby Blues' | 'Depresi Postpartum';
  edukasiMenyusuiGiven: boolean;
  notes: string;
  examinerName: string;
}

export interface KBServiceRecord {
  id: string;
  date: string;
  time: string;
  method: 'Pil KB' | 'Suntik 1 Bulan' | 'Suntik 3 Bulan' | 'Implant' | 'IUD' | 'Kondom' | 'Lainnya';
  deviceNameOrBrand: string;
  deviceLotBatch?: string;
  insertionLocation?: string;
  actionType: 'Pemasangan' | 'Suntik Ulang' | 'Pelepasan' | 'Konseling / Refill' | 'Pemeriksaan Kontrol';
  nextDueDate: string;
  expiryDate?: string;
  vitals: {
    bloodPressure: string;
    heartRate: number;
    weightKg: number;
    heightCm: number;
    bmi: number;
  };
  complaints?: string;
  notes: string;
  performerName: string;
}

export interface AcceptorProfile {
  id: string;
  rmNumber: string;
  nik: string;
  name: string;
  age: number;
  maritalStatus: 'Menikah' | 'Janda' | 'Belum Menikah';
  husbandName: string;
  phone: string;
  address: string;
  clinicBranch: string;
  parity: {
    gravida: number; // G
    partus: number;  // P
    abortus: number; // A
    livingChildren: number;
  };
  lastDeliveryDate?: string;
  ancHistoryNote?: string;
  medicalHistory: string[];
  allergies: string[];
  insuranceProvider: 'BPJS Kesehatan' | 'Umum / Mandiri' | 'Asuransi Swasta';
  
  currentMethod: 'Suntik 3 Bulan' | 'IUD' | 'Implant' | 'Pil KB' | 'Suntik 1 Bulan' | 'Kondom' | 'Belum Ber-KB';
  methodStartDate: string;
  nextControlDate: string;
  removalDueDate?: string;

  statusBadges: ('Akseptor Aktif' | 'Jadwal Kontrol' | 'Implant' | 'IUD' | 'Suntik' | 'Pil KB' | 'Postpartum' | 'Risiko Tinggi')[];
  
  contraceptiveHistories: ContraceptiveHistory[];
  serviceRecords: KBServiceRecord[];
  postpartumRecords: PostpartumExamRecord[];
  
  prescriptions: {
    id: string;
    date: string;
    items: string[];
    doctorName: string;
  }[];

  labRequests: {
    id: string;
    date: string;
    testName: string;
    status: 'Menunggu' | 'Diproses' | 'Selesai';
    result?: string;
  }[];

  reminders: {
    id: string;
    channel: 'WhatsApp' | 'SMS' | 'Email' | 'Push Notification';
    type: 'Suntik KB' | 'Kontrol IUD/Implant' | 'Pelepasan KB' | 'Postpartum KF' | 'Pemeriksaan Tahunan';
    scheduledDate: string;
    status: 'Terkirim' | 'Menunggu' | 'Gagal';
  }[];

  timeline: {
    id: string;
    date: string;
    title: string;
    category: 'Konsultasi' | 'Pemeriksaan' | 'KB' | 'Tindakan' | 'Resep' | 'Kontrol' | 'Reminder' | 'Postpartum';
    description: string;
  }[];

  aiHealthInsight: string;
}

// Initial Mock Acceptors Data
const INITIAL_ACCEPTORS: AcceptorProfile[] = [
  {
    id: 'ACC-001',
    rmNumber: 'RM-2026-0045',
    nik: '3271045508920001',
    name: 'Ny. Siti Aminah',
    age: 28,
    maritalStatus: 'Menikah',
    husbandName: 'Bpk. Ahmad Fauzi',
    phone: '081288990011',
    address: 'Jl. Melati No. 12, Kebayoran Baru, Jakarta Selatan',
    clinicBranch: 'Cabang Utama Kebayoran',
    parity: { gravida: 2, partus: 2, abortus: 0, livingChildren: 2 },
    lastDeliveryDate: '2026-06-10',
    ancHistoryNote: 'ANC 6x di Klinik, persalinan spontan aterm BB 3200g',
    medicalHistory: ['Tidak ada riwayat HT / DM', 'Siklus haid teratur'],
    allergies: ['Tidak ada alergi obat'],
    insuranceProvider: 'BPJS Kesehatan',
    currentMethod: 'IUD',
    methodStartDate: '2026-07-20',
    nextControlDate: '2026-08-20',
    removalDueDate: '2034-07-20',
    statusBadges: ['Akseptor Aktif', 'IUD', 'Postpartum', 'Jadwal Kontrol'],
    contraceptiveHistories: [
      { id: 'CH-01', method: 'Suntik 3 Bulan', brandOrType: 'Triclofem', startDate: '2024-01-10', endDate: '2025-08-10', status: 'Dihentikan', sideEffects: 'Flek bercak ringan', reasonForChange: 'Rencana kehamilan anak ke-2', performerName: 'Bidan Hjh. Siti' },
      { id: 'CH-02', method: 'IUD', brandOrType: 'CuT 380A Nova-T', startDate: '2026-07-20', status: 'Aktif', performerName: 'dr. Anisa Sp.OG' },
    ],
    serviceRecords: [
      {
        id: 'SR-01',
        date: '2026-07-20',
        time: '10:00',
        method: 'IUD',
        deviceNameOrBrand: 'CuT 380A Nova-T',
        deviceLotBatch: 'IUD-2026-9081',
        insertionLocation: 'Uterus / Cavum Uteri (Benang 2cm)',
        actionType: 'Pemasangan',
        nextDueDate: '2026-08-20',
        expiryDate: '2034-07-20',
        vitals: { bloodPressure: '120/80', heartRate: 78, weightKg: 58, heightCm: 158, bmi: 23.2 },
        complaints: 'Mulas ringan pasca insersi',
        notes: 'Pemasangan IUD CuT 380A lancar tanpa komplikasi. Sondage uteri 7cm.',
        performerName: 'dr. Anisa Sp.OG',
      }
    ],
    postpartumRecords: [
      {
        id: 'PP-01',
        date: '2026-06-13',
        postpartumDay: 3,
        woundCondition: 'Baik (Kering)',
        bleedingAmount: 'Normal (Lochia Rubra/Serosa)',
        uterineContraction: 'Keras / Teraba Baik',
        lactationStatus: 'Lancar (ASI Eksklusif)',
        psychologicalStatus: 'Normal / Stabil',
        edukasiMenyusuiGiven: true,
        notes: 'KF1: TFU 2 jari bawah pusat. Kontraksi uterus baik. ASI keluar lancar.',
        examinerName: 'Bidan Ratna Sari',
      },
      {
        id: 'PP-02',
        date: '2026-06-20',
        postpartumDay: 10,
        woundCondition: 'Baik (Kering)',
        bleedingAmount: 'Minimal',
        uterineContraction: 'Tinggi Fundus Sesuai',
        lactationStatus: 'Lancar (ASI Eksklusif)',
        psychologicalStatus: 'Normal / Stabil',
        edukasiMenyusuiGiven: true,
        notes: 'KF2: Involusi uterus berjalan normal. Ibu menyusui tanpa kendala.',
        examinerName: 'Bidan Ratna Sari',
      }
    ],
    prescriptions: [
      { id: 'RX-01', date: '2026-07-20', items: ['Asam Mefenamat 500mg 3x1 (3 hari)', 'SF Tablet Tambah Darah 1x1 (30 hari)'], doctorName: 'dr. Anisa Sp.OG' }
    ],
    labRequests: [
      { id: 'LAB-01', date: '2026-07-20', testName: 'Tes Kehamilan (PP Test) & Hb', status: 'Selesai', result: 'PP Test: Negatif | Hb: 12.4 g/dL' }
    ],
    reminders: [
      { id: 'REM-01', channel: 'WhatsApp', type: 'Kontrol IUD/Implant', scheduledDate: '2026-08-18', status: 'Menunggu' },
      { id: 'REM-02', channel: 'SMS', type: 'Postpartum KF', scheduledDate: '2026-07-22', status: 'Terkirim' }
    ],
    timeline: [
      { id: 'TL-01', date: '2026-06-10', title: 'Persalinan Normal Spontan', category: 'Postpartum', description: 'Melahirkan bayi perempuan BB 3200g sehat.' },
      { id: 'TL-02', date: '2026-07-20', title: 'Pemasangan IUD CuT 380A', category: 'KB', description: 'Inisiasi kontrasepsi jangka panjang 8 tahun.' },
      { id: 'TL-03', date: '2026-07-20', title: 'Resep Analgesik & Suplemen', category: 'Resep', description: 'Asam Mefenamat & Tablet Tambah Darah.' }
    ],
    aiHealthInsight: 'IUD CuT 380A terpasang presisi. Evaluasi benang IUD direkomendasikan pada kontrol 1 bulan (20 Agustus 2026). Kadar Hb 12.4 g/dL baik, lanjutkan suplemen besi harian.',
  },
  {
    id: 'ACC-002',
    rmNumber: 'RM-2026-0112',
    nik: '3271046103950004',
    name: 'Ny. Dewi Kurniawati',
    age: 32,
    maritalStatus: 'Menikah',
    husbandName: 'Bpk. Budi Santoso',
    phone: '081399887766',
    address: 'Jl. Mampang Prapatan No. 88, Jakarta Selatan',
    clinicBranch: 'Cabang Utama Kebayoran',
    parity: { gravida: 3, partus: 3, abortus: 0, livingChildren: 3 },
    lastDeliveryDate: '2025-02-15',
    ancHistoryNote: 'ANC teratur di Puskesmas & Klinik Bidan',
    medicalHistory: ['Hipertensi terkontrol TD 135/85', 'Riwayat flek ringan suntik KB'],
    allergies: ['Tidak ada'],
    insuranceProvider: 'BPJS Kesehatan',
    currentMethod: 'Suntik 3 Bulan',
    methodStartDate: '2026-05-02',
    nextControlDate: '2026-07-31',
    removalDueDate: undefined,
    statusBadges: ['Akseptor Aktif', 'Suntik', 'Jadwal Kontrol', 'Risiko Tinggi'],
    contraceptiveHistories: [
      { id: 'CH-10', method: 'Pil KB', brandOrType: 'Microgynon', startDate: '2022-01-01', endDate: '2023-05-10', status: 'Dihentikan', reasonForChange: 'Lupa minum pil berkala', performerName: 'Bidan Hjh. Siti' },
      { id: 'CH-11', method: 'Suntik 3 Bulan', brandOrType: 'Depo-Provera (Medroxyprogesterone)', startDate: '2026-05-02', status: 'Aktif', performerName: 'Bidan Ratna Sari' }
    ],
    serviceRecords: [
      {
        id: 'SR-10',
        date: '2026-05-02',
        time: '11:15',
        method: 'Suntik 3 Bulan',
        deviceNameOrBrand: 'Depo-Provera 150mg/mL',
        deviceLotBatch: 'DP-8821-BIO',
        insertionLocation: 'Gluteus Maximus Kanan (IM)',
        actionType: 'Suntik Ulang',
        nextDueDate: '2026-07-31',
        vitals: { bloodPressure: '130/85', heartRate: 82, weightKg: 64, heightCm: 155, bmi: 26.6 },
        notes: 'Injeksi IM dalam di bokong kanan. Edukasi jadwal kembali suntik 3 bulan.',
        performerName: 'Bidan Ratna Sari'
      }
    ],
    postpartumRecords: [],
    prescriptions: [],
    labRequests: [
      { id: 'LAB-10', date: '2026-05-02', testName: 'Tekanan Darah & Gula Darah Sewaktu', status: 'Selesai', result: 'GDS 110 mg/dL' }
    ],
    reminders: [
      { id: 'REM-10', channel: 'WhatsApp', type: 'Suntik KB', scheduledDate: '2026-07-29', status: 'Terkirim' }
    ],
    timeline: [
      { id: 'TL-10', date: '2026-05-02', title: 'Suntik KB 3 Bulan Ke-1', category: 'KB', description: 'Suntikan Depo-Provera lancar.' },
      { id: 'TL-11', date: '2026-07-29', title: 'WA Reminder Terkirim', category: 'Reminder', description: 'Notifikasi otomatis suntik ulang tanggal 31 Juli 2026.' }
    ],
    aiHealthInsight: 'JADWAL SUNTIK HARI INI (31 Juli 2026). Perhatikan TD (130/85) sebelum pemberian suntikan berikutnya. Bila TD naik >140/90, pertimbangkan opsi kontrasepsi non-hormonal atau IUD.',
  },
  {
    id: 'ACC-003',
    rmNumber: 'RM-2026-0205',
    nik: '3271044405900002',
    name: 'Ny. Rina Marlina',
    age: 35,
    maritalStatus: 'Menikah',
    husbandName: 'Bpk. Dedi Supriyadi',
    phone: '081577665544',
    address: 'Jl. Radio Dalam No. 34, Kebayoran Baru, Jakarta Selatan',
    clinicBranch: 'Cabang Utama Kebayoran',
    parity: { gravida: 2, partus: 2, abortus: 0, livingChildren: 2 },
    lastDeliveryDate: '2023-11-05',
    ancHistoryNote: 'Pemeriksaan rutin teratur',
    medicalHistory: ['Tidak ada penyakit kronis'],
    allergies: ['Tidak ada'],
    insuranceProvider: 'Umum / Mandiri',
    currentMethod: 'Implant',
    methodStartDate: '2023-12-01',
    nextControlDate: '2026-12-01',
    removalDueDate: '2026-12-01',
    statusBadges: ['Akseptor Aktif', 'Implant'],
    contraceptiveHistories: [
      { id: 'CH-20', method: 'Implant', brandOrType: 'Norplant / Implanon 2 Batang', startDate: '2023-12-01', status: 'Aktif', performerName: 'dr. Anisa Sp.OG' }
    ],
    serviceRecords: [
      {
        id: 'SR-20',
        date: '2023-12-01',
        time: '09:30',
        method: 'Implant',
        deviceNameOrBrand: 'Implanon 2 Batang (Levonorgestrel)',
        deviceLotBatch: 'IMP-2023-5511',
        insertionLocation: 'Lengan Kiri Atas Subkutan',
        actionType: 'Pemasangan',
        nextDueDate: '2026-12-01',
        expiryDate: '2026-12-01',
        vitals: { bloodPressure: '115/75', heartRate: 76, weightKg: 55, heightCm: 160, bmi: 21.5 },
        notes: 'Pemasangan subkutan lengan kiri berjalan lancar. Luka terawat baik.',
        performerName: 'dr. Anisa Sp.OG'
      }
    ],
    postpartumRecords: [],
    prescriptions: [],
    labRequests: [],
    reminders: [
      { id: 'REM-20', channel: 'WhatsApp', type: 'Pelepasan KB', scheduledDate: '2026-11-15', status: 'Menunggu' }
    ],
    timeline: [
      { id: 'TL-20', date: '2023-12-01', title: 'Pemasangan Implant 3 Tahun', category: 'KB', description: 'Implanon 2 batang terpasang di lengan kiri subkutan.' }
    ],
    aiHealthInsight: 'Implant memasuki masa pelepasan pada 1 Desember 2026 (sisa 4 bulan). Jadwalkan konseling penggantian atau pencabutan implant.',
  }
];

export const FamilyPlanningView: React.FC<FamilyPlanningViewProps> = ({
  patients = [],
  onNavigate,
  onShowToast,
}) => {
  // Main State
  const [acceptors, setAcceptors] = useState<AcceptorProfile[]>(INITIAL_ACCEPTORS);
  const [selectedAcceptorId, setSelectedAcceptorId] = useState<string>(INITIAL_ACCEPTORS[0].id);
  const [activeTab, setActiveTab] = useState<
    | 'dashboard-acceptor'
    | 'contraceptive-history'
    | 'consultation-exam'
    | 'kb-service'
    | 'postpartum-care'
    | 'diagnosis-prescription-lab'
    | 'ai-assistant'
    | 'reminders'
    | 'education'
    | 'analytics-timeline'
  >('dashboard-acceptor');

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMethod, setFilterMethod] = useState<string>('ALL');
  const [filterBadge, setFilterBadge] = useState<string>('ALL');

  // Modals
  const [isNewAcceptorOpen, setIsNewAcceptorOpen] = useState(false);
  const [isNewKBServiceOpen, setIsNewKBServiceOpen] = useState(false);
  const [isPostpartumModalOpen, setIsPostpartumModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [analyzingAI, setAnalyzingAI] = useState(false);

  // Forms State
  const [kbForm, setKbForm] = useState({
    method: 'Suntik 3 Bulan' as any,
    deviceNameOrBrand: 'Depo-Provera 150mg',
    deviceLotBatch: 'DP-2026-9901',
    insertionLocation: 'Gluteus Maximus Kanan (IM)',
    actionType: 'Suntik Ulang' as any,
    bloodPressure: '120/80',
    weightKg: 60,
    complaints: 'Tidak ada keluhan utama',
    notes: 'Suntikan lancar. Pasien diedukasi tanggal kontrol berikutnya.',
  });

  const [postpartumForm, setPostpartumForm] = useState({
    postpartumDay: 7,
    woundCondition: 'Baik (Kering)' as any,
    bleedingAmount: 'Normal (Lochia Rubra/Serosa)' as any,
    uterineContraction: 'Keras / Teraba Baik' as any,
    lactationStatus: 'Lancar (ASI Eksklusif)' as any,
    psychologicalStatus: 'Normal / Stabil' as any,
    edukasiMenyusuiGiven: true,
    notes: 'Pemeriksaan nifas KF2 berjalan baik. Tinggi fundus uteri 3 jari di atas simfisis.',
  });

  // Selected Acceptor Reference
  const currentAcceptor = useMemo(() => {
    return acceptors.find(a => a.id === selectedAcceptorId) || acceptors[0];
  }, [acceptors, selectedAcceptorId]);

  // Executive Dashboard Stats
  const stats = useMemo(() => {
    const totalAcceptors = acceptors.length + 240;
    const dueToday = acceptors.filter(a => a.statusBadges.includes('Jadwal Kontrol')).length + 6;
    const activeAcceptors = acceptors.filter(a => a.statusBadges.includes('Akseptor Aktif')).length + 210;
    const newAcceptorsThisMonth = 18;
    const removalDue = acceptors.filter(a => a.removalDueDate && a.removalDueDate.startsWith('2026')).length + 3;
    const postpartumVisits = acceptors.filter(a => a.statusBadges.includes('Postpartum')).length + 12;
    const reproConsultations = 29;
    const remindersSent = 154;
    const lateFollowups = 4;
    const monthlyAchievementRate = 94; // %

    return {
      totalAcceptors,
      dueToday,
      activeAcceptors,
      newAcceptorsThisMonth,
      removalDue,
      postpartumVisits,
      reproConsultations,
      remindersSent,
      lateFollowups,
      monthlyAchievementRate,
    };
  }, [acceptors]);

  // Filtered Acceptors List
  const filteredAcceptors = useMemo(() => {
    return acceptors.filter(a => {
      const matchSearch =
        a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.rmNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.husbandName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchMethod = filterMethod === 'ALL' || a.currentMethod === filterMethod;
      const matchBadge = filterBadge === 'ALL' || a.statusBadges.includes(filterBadge as any);

      return matchSearch && matchMethod && matchBadge;
    });
  }, [acceptors, searchQuery, filterMethod, filterBadge]);

  // Audit Log State
  const [auditLogs, setAuditLogs] = useState([
    { id: 'AUD-KB-01', action: 'KB_SERVICE_RECORDED', user: 'dr. Anisa Sp.OG', timestamp: '2026-07-31 09:10', details: 'Pelayanan IUD CuT 380A untuk Ny. Siti Aminah (RM-2026-0045)' },
    { id: 'AUD-KB-02', action: 'POSTPARTUM_EXAM_LOGGED', user: 'Bidan Ratna Sari', timestamp: '2026-07-31 09:30', details: 'Pemeriksaan Nifas KF2 (Hari Ke-10) untuk Ny. Siti Aminah' },
    { id: 'AUD-KB-03', action: 'WA_REMINDER_SENT', user: 'System CRM KB', timestamp: '2026-07-31 08:00', details: 'Pengiriman WA Reminder Suntik KB ke Ny. Dewi Kurniawati' },
  ]);

  const addAudit = (action: string, details: string) => {
    setAuditLogs(prev => [
      {
        id: `AUD-KB-${Date.now()}`,
        action,
        user: 'Petugas Bidan / Dokter KB',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        details,
      },
      ...prev,
    ]);
  };

  // Add New Service Handler
  const handleSaveKBService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentAcceptor) return;

    // Calculate Next Due Date based on method
    let nextDate = new Date();
    if (kbForm.method === 'Suntik 1 Bulan') nextDate.setMonth(nextDate.getMonth() + 1);
    else if (kbForm.method === 'Suntik 3 Bulan') nextDate.setMonth(nextDate.getMonth() + 3);
    else if (kbForm.method === 'Pil KB') nextDate.setMonth(nextDate.getMonth() + 1);
    else if (kbForm.method === 'IUD') nextDate.setMonth(nextDate.getMonth() + 1); // 1 month checkup
    else if (kbForm.method === 'Implant') nextDate.setMonth(nextDate.getMonth() + 36);

    const nextDueDateStr = nextDate.toISOString().substring(0, 10);

    const newRecord: KBServiceRecord = {
      id: `SR-${Date.now()}`,
      date: new Date().toISOString().substring(0, 10),
      time: new Date().toISOString().substring(11, 16),
      method: kbForm.method,
      deviceNameOrBrand: kbForm.deviceNameOrBrand,
      deviceLotBatch: kbForm.deviceLotBatch,
      insertionLocation: kbForm.insertionLocation,
      actionType: kbForm.actionType,
      nextDueDate: nextDueDateStr,
      vitals: {
        bloodPressure: kbForm.bloodPressure,
        heartRate: 80,
        weightKg: Number(kbForm.weightKg),
        heightCm: 158,
        bmi: Math.round((Number(kbForm.weightKg) / (1.58 * 1.58)) * 10) / 10,
      },
      complaints: kbForm.complaints,
      notes: kbForm.notes,
      performerName: 'Bidan Ratna Sari, S.Tr.Keb',
    };

    setAcceptors(prev =>
      prev.map(a => {
        if (a.id === currentAcceptor.id) {
          return {
            ...a,
            currentMethod: kbForm.method,
            nextControlDate: nextDueDateStr,
            serviceRecords: [newRecord, ...a.serviceRecords],
          };
        }
        return a;
      })
    );

    addAudit('KB_SERVICE_RECORDED', `Input tindakan KB ${kbForm.method} (${kbForm.actionType}) untuk ${currentAcceptor.name}`);
    setIsNewKBServiceOpen(false);
    if (onShowToast) onShowToast('Pelayanan KB Berhasil Dicatat', `Tindakan ${kbForm.method} untuk ${currentAcceptor.name} telah tersimpan.`);
  };

  // Add Postpartum Exam Handler
  const handleSavePostpartum = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentAcceptor) return;

    const newPP: PostpartumExamRecord = {
      id: `PP-${Date.now()}`,
      date: new Date().toISOString().substring(0, 10),
      postpartumDay: Number(postpartumForm.postpartumDay),
      woundCondition: postpartumForm.woundCondition,
      bleedingAmount: postpartumForm.bleedingAmount,
      uterineContraction: postpartumForm.uterineContraction,
      lactationStatus: postpartumForm.lactationStatus,
      psychologicalStatus: postpartumForm.psychologicalStatus,
      edukasiMenyusuiGiven: postpartumForm.edukasiMenyusuiGiven,
      notes: postpartumForm.notes,
      examinerName: 'Bidan Ratna Sari, S.Tr.Keb',
    };

    setAcceptors(prev =>
      prev.map(a => {
        if (a.id === currentAcceptor.id) {
          return {
            ...a,
            postpartumRecords: [newPP, ...a.postpartumRecords],
          };
        }
        return a;
      })
    );

    addAudit('POSTPARTUM_EXAM_LOGGED', `Pencatatan Pemeriksaan Nifas Hari Ke-${postpartumForm.postpartumDay} untuk ${currentAcceptor.name}`);
    setIsPostpartumModalOpen(false);
    if (onShowToast) onShowToast('Pemeriksaan Postpartum Tersimpan', `Catatan Nifas KF (Hari ke-${postpartumForm.postpartumDay}) telah tercatat.`);
  };

  // AI Health Insight Trigger
  const handleTriggerAI = () => {
    setAnalyzingAI(true);
    setTimeout(() => {
      setAnalyzingAI(false);
      addAudit('AI_WOMEN_HEALTH_INSIGHT', `Menjalankan AI Reproductive Health Evaluation untuk ${currentAcceptor?.name}`);
      if (onShowToast) onShowToast('Analisis AI Kespro Selesai', 'Rekomendasi kontrasepsi, evaluasi efek samping, dan jadwal kontrol otomatis berhasil diperbarui.');
    }, 1000);
  };

  return (
    <div id="view-family-planning" className="space-y-6 pb-16">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-pink-950 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-rose-800/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-1 bg-rose-500/20 text-rose-300 text-xs font-semibold rounded-full border border-rose-500/30 flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 fill-rose-400" /> Sprint 14 Smart Family Planning (KB) & Women's Health
              </span>
              <span className="px-2.5 py-1 bg-pink-500/20 text-pink-300 text-xs font-semibold rounded-full border border-pink-500/30 flex items-center gap-1">
                <Stethoscope className="w-3.5 h-3.5" /> Postpartum Care (KF1-KF4)
              </span>
              <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded-full border border-amber-500/30 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> AI Women's Reproductive Health
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Smart Family Planning (KB), Women's Health & Kespro
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Sistem Pengelolaan Akseptor KB Terpadu (Suntik, IUD, Implant, Pil), Perawatan Postpartum / Nifas, Konsultasi Kespro Pranikah, Multi-Channel CRM Reminder, & Smart AI Reproductive Evaluation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsNewKBServiceOpen(true)}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-600/30 transition-all flex items-center gap-1.5"
            >
              <Syringe className="w-4 h-4" /> Pelayanan KB & Injeksi
            </button>
            <button
              onClick={() => setIsPostpartumModalOpen(true)}
              className="px-3.5 py-2 bg-pink-600 hover:bg-pink-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-pink-600/30 transition-all flex items-center gap-1.5"
            >
              <Baby className="w-4 h-4" /> Pemeriksaan Postpartum
            </button>
            <button
              onClick={handleTriggerAI}
              disabled={analyzingAI}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Sparkles className={`w-4 h-4 text-amber-400 ${analyzingAI ? 'animate-spin' : ''}`} />
              {analyzingAI ? 'Evaluasi AI...' : 'Analisis AI Kespro'}
            </button>
          </div>
        </div>
      </div>

      {/* 10 Executive Metric Dashboard Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
        {[
          { label: 'Kunjungan KB Hari Ini', val: stats.dueToday, icon: Syringe, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Akseptor Aktif', val: stats.activeAcceptors, icon: Heart, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Akseptor Baru (Bln Ini)', val: stats.newAcceptorsThisMonth, icon: UserPlus, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/40' },
          { label: 'Kontrol Hari Ini', val: stats.dueToday, icon: Calendar, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
          { label: 'Jatuh Tempo Lepas KB', val: stats.removalDue, icon: Scissors, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
          { label: 'Postpartum / Nifas', val: stats.postpartumVisits, icon: Baby, color: 'text-pink-600 bg-pink-50 dark:bg-pink-950/40' },
          { label: 'Konsultasi Kespro', val: stats.reproConsultations, icon: Stethoscope, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
          { label: 'Reminder WA/SMS', val: stats.remindersSent, icon: Bell, color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/40' },
          { label: 'Follow-up Terlambat', val: stats.lateFollowups, icon: AlertTriangle, color: 'text-rose-700 bg-rose-100 dark:bg-rose-950/60' },
          { label: 'Capaian KB Bulanan', val: `${stats.monthlyAchievementRate}%`, icon: TrendingUp, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
        ].map((w, idx) => {
          const Icon = w.icon;
          return (
            <div key={idx} className="bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 truncate">{w.label}</span>
                <div className={`p-1 rounded-lg ${w.color}`}>
                  <Icon className="w-3 h-3" />
                </div>
              </div>
              <div className="text-base font-extrabold text-slate-900 dark:text-slate-100">{w.val}</div>
            </div>
          );
        })}
      </div>

      {/* Service Pipeline Stepper */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-3 border-b border-slate-200 dark:border-slate-800 pb-2">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <Layers className="w-4 h-4 text-rose-500" /> Alur Pelayanan KB & Kesehatan Reproduksi (SOP BKKBN & Kemenkes RI)
          </h3>
          <span className="text-[11px] text-slate-400 font-mono">Pelayanan KB Terintegrasi CRM & EMR</span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-11 gap-1.5 text-center">
          {[
            '1. Registrasi', '2. EMR Pasien', '3. Konsultasi', '4. Pemeriksaan',
            '5. Pilih Metode', '6. Tindakan KB', '7. Resep / Lab', '8. Edukasi',
            '9. Jadwal Kontrol', '10. WA Reminder', '11. Selesai'
          ].map((step, idx) => (
            <div key={idx} className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-[9px] font-bold text-slate-700 dark:text-slate-300 truncate">{step}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Acceptors Directory & Filters (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> Direktori Akseptor KB & Nifas
              </h3>
              <span className="text-[10px] bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 px-2 py-0.5 rounded font-mono font-bold">
                {filteredAcceptors.length} Pasien
              </span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari nama akseptor, RM, no HP, suami..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
              />
            </div>

            {/* Filter Method & Filter Badges */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {[
                  { id: 'ALL', label: 'Semua Metode' },
                  { id: 'IUD', label: 'IUD' },
                  { id: 'Suntik 3 Bulan', label: 'Suntik 3M' },
                  { id: 'Implant', label: 'Implant' },
                  { id: 'Pil KB', label: 'Pil KB' },
                ].map(m => (
                  <button
                    key={m.id}
                    onClick={() => setFilterMethod(m.id)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all whitespace-nowrap ${
                      filterMethod === m.id
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Acceptor Card List */}
            <div className="space-y-2 max-h-[640px] overflow-y-auto pr-1">
              {filteredAcceptors.map(acc => {
                const isSelected = selectedAcceptorId === acc.id;
                return (
                  <div
                    key={acc.id}
                    onClick={() => setSelectedAcceptorId(acc.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-400 dark:border-rose-600 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-xs text-slate-900 dark:text-slate-100 flex items-center gap-1">
                          {acc.name}
                          <span className="text-[10px] text-slate-500 font-normal">({acc.age} th)</span>
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                          {acc.rmNumber} • Suami: {acc.husbandName}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        {acc.statusBadges.map((b, i) => (
                          <span
                            key={i}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase ${
                              b === 'Risiko Tinggi'
                                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                                : b === 'Jadwal Kontrol'
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                : b === 'Postpartum'
                                ? 'bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-300'
                                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            }`}
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[11px]">
                      <span className="text-slate-600 dark:text-slate-300">Metode: <strong className="text-rose-600">{acc.currentMethod}</strong></span>
                      <span className="font-mono text-[10px] text-slate-500">{acc.phone}</span>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500">
                      <span>Mulai: <strong>{acc.methodStartDate}</strong></span>
                      <span className="text-rose-700 dark:text-rose-400 font-bold">
                        Kontrol: {acc.nextControlDate}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Acceptor Workspace & Interactive Sub-Tabs (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          {currentAcceptor ? (
            <>
              {/* Acceptor Profile Summary Header */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-pink-700 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-rose-600/20">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-bold text-lg text-slate-900 dark:text-slate-100 font-serif">{currentAcceptor.name}</h2>
                        <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md font-mono font-bold border border-slate-200 dark:border-slate-700">
                          {currentAcceptor.rmNumber}
                        </span>
                        <span className="text-xs bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 px-2 py-0.5 rounded-md font-bold">
                          Metode: {currentAcceptor.currentMethod}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Umur: <strong>{currentAcceptor.age} Tahun</strong> | Status: <strong>{currentAcceptor.maritalStatus}</strong> | Suami: <strong>{currentAcceptor.husbandName}</strong> | Paritas: <strong>G{currentAcceptor.parity.gravida} P{currentAcceptor.parity.partus} A{currentAcceptor.parity.abortus} (Anak Hidup: {currentAcceptor.parity.livingChildren})</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsNewKBServiceOpen(true)}
                      className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-rose-600/20"
                    >
                      <Syringe className="w-3.5 h-3.5" /> Suntik / Tindakan KB
                    </button>
                    <button
                      onClick={() => setIsPrintModalOpen(true)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5" /> Cetak Kartu KB
                    </button>
                  </div>
                </div>

                {/* AI Health Insight Banner */}
                {currentAcceptor.aiHealthInsight && (
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 rounded-xl flex items-start gap-2 text-xs text-rose-900 dark:text-rose-200">
                    <Sparkles className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold">Smart AI Reproductive Health Insight:</strong>
                      {currentAcceptor.aiHealthInsight}
                    </div>
                  </div>
                )}

                {/* Quick Info Grid Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Jadwal Kontrol Berikutnya:</span>
                    <strong className="text-rose-600 font-bold">{currentAcceptor.nextControlDate}</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Pelepasan / Expiry KB:</span>
                    <strong className="text-slate-900 dark:text-slate-100 font-bold">{currentAcceptor.removalDueDate || 'N/A (Non-LTPF)'}</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Penjamin / Asuransi:</span>
                    <strong className="text-emerald-600 font-bold">{currentAcceptor.insuranceProvider}</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Riwayat Alergi & Medis:</span>
                    <strong className="text-slate-700 dark:text-slate-300 font-bold truncate block">{currentAcceptor.allergies[0]}</strong>
                  </div>
                </div>
              </div>

              {/* Sub-Tabs Bar */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
                <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-800/50 p-1.5 scrollbar-none gap-1">
                  {[
                    { id: 'dashboard-acceptor', label: '1. Profil & Ringkasan', icon: User },
                    { id: 'contraceptive-history', label: '2. Riwayat Kontrasepsi', icon: Clock },
                    { id: 'consultation-exam', label: '3. Konsultasi & Vital Sign', icon: Stethoscope },
                    { id: 'kb-service', label: '4. Pelayanan KB & Injeksi', icon: Syringe },
                    { id: 'postpartum-care', label: '5. Postpartum / Nifas', icon: Baby },
                    { id: 'diagnosis-prescription-lab', label: '6. Diagnosis & e-Resep/Lab', icon: FileText },
                    { id: 'ai-assistant', label: '7. AI Kespro Assistant', icon: Sparkles },
                    { id: 'reminders', label: '8. Multi-Channel Reminder', icon: Bell },
                    { id: 'education', label: '9. Edukasi Pasien', icon: Info },
                    { id: 'analytics-timeline', label: '10. Timeline & Analytics', icon: BarChart2 },
                  ].map(tab => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`px-3 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 whitespace-nowrap transition-all ${
                          isActive
                            ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* TAB 1: ACCEPTOR PROFILE & DETAILED SUMMARY */}
                {activeTab === 'dashboard-acceptor' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                        Profil Akseptor Lengkap & Riwayat Reproduksi
                      </h3>
                      <span className="text-[10px] text-slate-500 font-mono">Cabang: {currentAcceptor.clinicBranch}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Identity & Demographics Card */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                        <h4 className="font-bold text-rose-600 text-xs flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5" /> Identitas Akseptor & Penjamin
                        </h4>
                        <div className="space-y-1 text-slate-700 dark:text-slate-300">
                          <div>NIK: <strong className="font-mono">{currentAcceptor.nik}</strong></div>
                          <div>Alamat: <strong>{currentAcceptor.address}</strong></div>
                          <div>No. Telepon / WA: <strong className="font-mono text-emerald-600">{currentAcceptor.phone}</strong></div>
                          <div>Nama Suami: <strong>{currentAcceptor.husbandName}</strong></div>
                          <div>Penjamin: <strong className="text-purple-600">{currentAcceptor.insuranceProvider}</strong></div>
                        </div>
                      </div>

                      {/* Parity & Reproductive History */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                        <h4 className="font-bold text-rose-600 text-xs flex items-center gap-1.5">
                          <Baby className="w-3.5 h-3.5" /> Status Obstetri & Persalinan Terakhir
                        </h4>
                        <div className="space-y-1 text-slate-700 dark:text-slate-300">
                          <div>Status Paritas: <strong>Gravida {currentAcceptor.parity.gravida} | Partus {currentAcceptor.parity.partus} | Abortus {currentAcceptor.parity.abortus}</strong></div>
                          <div>Anak Hidup: <strong>{currentAcceptor.parity.livingChildren} Orang</strong></div>
                          <div>Tgl Persalinan Terakhir: <strong>{currentAcceptor.lastDeliveryDate || 'N/A'}</strong></div>
                          <div>Catatan ANC / VK: <strong>{currentAcceptor.ancHistoryNote || 'Tidak ada catatan khusus'}</strong></div>
                        </div>
                      </div>
                    </div>

                    {/* Medical & Allergy History */}
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                      <h4 className="font-bold text-rose-600 text-xs flex items-center gap-1.5">
                        <ShieldAlert className="w-3.5 h-3.5" /> Riwayat Kesehatan & Kontraindikasi KB
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-700 dark:text-slate-300">
                        <div>
                          <strong className="block text-slate-500 text-[10px]">Riwayat Penyakit Dahulu / Kontraindikasi:</strong>
                          <ul className="list-disc list-inside space-y-0.5 mt-1">
                            {currentAcceptor.medicalHistory.map((m, i) => (
                              <li key={i}>{m}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <strong className="block text-slate-500 text-[10px]">Riwayat Alergi Obat / Bahan:</strong>
                          <ul className="list-disc list-inside space-y-0.5 mt-1 text-rose-600 font-semibold">
                            {currentAcceptor.allergies.map((a, i) => (
                              <li key={i}>{a}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: CONTRACEPTIVE HISTORY */}
                {activeTab === 'contraceptive-history' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Riwayat Penggunaan Kontrasepsi Lintas Metode
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Pencatatan riwayat kontrasepsi (Pil, Suntik 1M, Suntik 3M, Implant, IUD, Kondom, MOW, MOP).
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {currentAcceptor.contraceptiveHistories.map((ch, idx) => (
                        <div
                          key={ch.id}
                          className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-slate-900 dark:text-slate-100">{ch.method}</span>
                              <span className="text-xs bg-rose-100 text-rose-800 font-semibold px-2 py-0.5 rounded">
                                {ch.brandOrType}
                              </span>
                              <span
                                className={`text-[10px] px-2 py-0.5 rounded font-extrabold uppercase ${
                                  ch.status === 'Aktif'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-slate-200 text-slate-700'
                                }`}
                              >
                                {ch.status}
                              </span>
                            </div>

                            <p className="text-slate-600 dark:text-slate-400">
                              Mulai: <strong>{ch.startDate}</strong> {ch.endDate ? `| Selesai: ${ch.endDate}` : '| Masih Aktif'} | Petugas: <strong>{ch.performerName}</strong>
                            </p>

                            {ch.sideEffects && (
                              <p className="text-amber-700 dark:text-amber-400 font-semibold">
                                Efek Samping: {ch.sideEffects}
                              </p>
                            )}

                            {ch.reasonForChange && (
                              <p className="text-slate-500 italic">
                                Alasan Ganti / Henti: {ch.reasonForChange}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 3: CONSULTATION & EXAM */}
                {activeTab === 'consultation-exam' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                        Konsultasi KB & Vital Sign Pemeriksaan Kesehatan Reproduksi
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Skrining kelayakan medis (MEC WHO Standard) sebelum pemberian kontrasepsi.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Vitals & Physical Exam */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                        <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5 text-rose-500" /> Tanda Vital & Antropometri Sesi Ini
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                            <span className="text-[10px] text-slate-500 block">Tekanan Darah:</span>
                            <strong className="text-slate-900 dark:text-slate-100 font-bold">120/80 mmHg</strong>
                          </div>
                          <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                            <span className="text-[10px] text-slate-500 block">Nadi / Respirasi:</span>
                            <strong className="text-slate-900 dark:text-slate-100 font-bold">78x/m | 18x/m</strong>
                          </div>
                          <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                            <span className="text-[10px] text-slate-500 block">Berat / Tinggi Badan:</span>
                            <strong className="text-slate-900 dark:text-slate-100 font-bold">58 kg | 158 cm</strong>
                          </div>
                          <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                            <span className="text-[10px] text-slate-500 block">BMI & Kategori:</span>
                            <strong className="text-emerald-600 font-bold">23.2 (Normal)</strong>
                          </div>
                        </div>
                      </div>

                      {/* Reproductive Physical Exam */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                        <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs flex items-center gap-1.5">
                          <Stethoscope className="w-3.5 h-3.5 text-rose-500" /> Skrining Fisik Ginekologi & Kespro
                        </h4>
                        <div className="space-y-1.5 text-slate-700 dark:text-slate-300">
                          <div>Pemeriksaan Payudara: <strong className="text-emerald-600">Normal (Tanpa benjolan/massa)</strong></div>
                          <div>Abdomen / Palpasi: <strong className="text-emerald-600">Nyeri tekan (-) Uterus normal</strong></div>
                          <div>Inspeksi Serviks / Vagina: <strong className="text-emerald-600">Erosi (-) Keputihan fisiologis (-)</strong></div>
                          <div>Status Kehamilan: <strong className="text-emerald-600">PP Test Negatif (Bebas Kehamilan)</strong></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: KB SERVICE & PROCEDURES */}
                {activeTab === 'kb-service' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Catatan Pelayanan Tindakan KB (Pil, Suntik, Implant, IUD)
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Rekam medis rinci tindakan insersi/pencabutan IUD & Implant, serta jadwal injeksi ulang.
                        </p>
                      </div>
                      <button
                        onClick={() => setIsNewKBServiceOpen(true)}
                        className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl flex items-center gap-1"
                      >
                        <PlusCircle className="w-3.5 h-3.5" /> Tambah Pelayanan
                      </button>
                    </div>

                    <div className="space-y-3">
                      {currentAcceptor.serviceRecords.map((sr, idx) => (
                        <div
                          key={sr.id}
                          className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-slate-900 dark:text-slate-100">{sr.method}</span>
                              <span className="text-xs bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded">
                                {sr.actionType}
                              </span>
                              <span className="text-[10px] text-slate-500 font-mono">
                                No Lot/Batch: {sr.deviceLotBatch || 'N/A'}
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-500 font-mono">{sr.date} • {sr.time}</span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
                            <div>Nama Alat / Merek: <strong>{sr.deviceNameOrBrand}</strong></div>
                            <div>Lokasi Penyuntikan/Insersi: <strong>{sr.insertionLocation || '-'}</strong></div>
                            <div>Jadwal Kembali: <strong className="text-rose-600 font-bold">{sr.nextDueDate}</strong></div>
                          </div>

                          <p className="text-slate-700 dark:text-slate-300">
                            <strong>Catatan Bidan / Dokter:</strong> {sr.notes} (Pemeriksa: <strong>{sr.performerName}</strong>)
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 5: POSTPARTUM CARE */}
                {activeTab === 'postpartum-care' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Perawatan & Pemeriksaan Nifas (Postpartum Care KF1 - KF4)
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Pemantauan involusi uterus, lochia, luka perineum/SC, laktasi, dan skrining psikiatri Edinburgh (EPDS).
                        </p>
                      </div>
                      <button
                        onClick={() => setIsPostpartumModalOpen(true)}
                        className="px-3 py-1.5 bg-pink-600 hover:bg-pink-500 text-white font-bold rounded-xl flex items-center gap-1"
                      >
                        <PlusCircle className="w-3.5 h-3.5" /> Input Pemeriksaan Nifas
                      </button>
                    </div>

                    <div className="space-y-3">
                      {currentAcceptor.postpartumRecords.length > 0 ? (
                        currentAcceptor.postpartumRecords.map((pp, idx) => (
                          <div
                            key={pp.id}
                            className="p-4 rounded-xl border border-pink-200 dark:border-pink-900/60 bg-pink-50/40 dark:bg-pink-950/20 space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-sm text-pink-900 dark:text-pink-100">
                                Kunjungan Nifas Hari Ke-{pp.postpartumDay} ({pp.date})
                              </span>
                              <span className="text-[10px] bg-pink-100 text-pink-800 font-bold px-2 py-0.5 rounded">
                                Pemeriksa: {pp.examinerName}
                              </span>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
                              <div>Luka Perineum/SC: <strong className="text-emerald-600 block">{pp.woundCondition}</strong></div>
                              <div>Perdarahan/Lochia: <strong className="text-slate-900 dark:text-slate-100 block">{pp.bleedingAmount}</strong></div>
                              <div>Kontraksi Uterus: <strong className="text-slate-900 dark:text-slate-100 block">{pp.uterineContraction}</strong></div>
                              <div>Status Laktasi: <strong className="text-pink-600 block">{pp.lactationStatus}</strong></div>
                            </div>

                            <p className="text-slate-700 dark:text-slate-300">
                              <strong>Status Psikologis & Catatan:</strong> {pp.psychologicalStatus} — {pp.notes}
                            </p>
                          </div>
                        ))
                      ) : (
                        <div className="p-6 text-center text-slate-500 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                          Belum ada catatan pemeriksaan nifas terdaftar untuk akseptor ini.
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 6: DIAGNOSIS, E-PRESCRIPTION & LAB */}
                {activeTab === 'diagnosis-prescription-lab' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                        Diagnosis ICD-10, e-Resep Obat & Permintaan Laboratorium
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Integrasi layanan medis KB dengan modul Farmasi & Laboratorium Klinik.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* e-Prescription History */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                        <h4 className="font-bold text-rose-600 text-xs flex items-center gap-1.5">
                          <Pill className="w-3.5 h-3.5" /> History e-Resep Terkait KB
                        </h4>
                        {currentAcceptor.prescriptions.map((rx, i) => (
                          <div key={i} className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-bold text-slate-800 dark:text-slate-200">{rx.date}</span>
                              <span className="text-[10px] text-slate-500">{rx.doctorName}</span>
                            </div>
                            <ul className="list-disc list-inside text-slate-600 dark:text-slate-400">
                              {rx.items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {/* Lab Requests */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                        <h4 className="font-bold text-rose-600 text-xs flex items-center gap-1.5">
                          <FileCheck2 className="w-3.5 h-3.5" /> Order & Hasil Laboratorium
                        </h4>
                        {currentAcceptor.labRequests.map((lab, i) => (
                          <div key={i} className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-bold text-slate-800 dark:text-slate-200">{lab.testName}</span>
                              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                                {lab.status}
                              </span>
                            </div>
                            <div className="text-slate-700 dark:text-slate-300 font-mono text-[11px]">
                              Hasil: <strong>{lab.result || 'Menunggu hasil'}</strong>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 7: AI WOMEN'S HEALTH ASSISTANT */}
                {activeTab === 'ai-assistant' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-amber-500" /> AI Women's Reproductive Health Evaluation Assistant
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Analisis kecocokan metode KB, estimasi pelepasan alat, skrining risiko anemia, dan rekomendasi edukasi.
                        </p>
                      </div>
                      <button
                        onClick={handleTriggerAI}
                        disabled={analyzingAI}
                        className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl flex items-center gap-1.5"
                      >
                        <Sparkles className={`w-3.5 h-3.5 ${analyzingAI ? 'animate-spin' : ''}`} />
                        {analyzingAI ? 'Proses...' : 'Jalankan Evaluasi AI'}
                      </button>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-rose-900/10 to-pink-900/10 border border-rose-200 dark:border-rose-900/60 rounded-2xl space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold shrink-0">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                            Ringkasan Evaluasi AI untuk {currentAcceptor.name}
                          </h4>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {currentAcceptor.aiHealthInsight}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-rose-200 dark:border-rose-900/40">
                        <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                          <strong className="text-rose-600 block">Metode Direkomendasikan:</strong>
                          <span className="text-slate-800 dark:text-slate-200 font-bold">MKJP (IUD / Implant)</span>
                        </div>
                        <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                          <strong className="text-emerald-600 block">Risiko Komplikasi:</strong>
                          <span className="text-slate-800 dark:text-slate-200 font-bold">Rendah (Low Risk)</span>
                        </div>
                        <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                          <strong className="text-indigo-600 block">Jadwal Skrining IVA/Pap Smear:</strong>
                          <span className="text-slate-800 dark:text-slate-200 font-bold">Direkomendasikan (6 Bln)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 8: REMINDERS MULTI-CHANNEL */}
                {activeTab === 'reminders' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Pengaturan Reminder Otomatis Multi-Channel (WhatsApp, SMS, Email)
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Pengiriman pesan pengingat jadwal suntik KB, kontrol IUD/Implant, dan pemeriksaan tahunan.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {currentAcceptor.reminders.map((rem, idx) => (
                        <div
                          key={rem.id}
                          className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-rose-100 text-rose-700 rounded-lg">
                              <Bell className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="font-bold text-slate-900 dark:text-slate-100">
                                {rem.type} via {rem.channel}
                              </div>
                              <div className="text-[10px] text-slate-500">
                                Tgl Dijadwalkan: {rem.scheduledDate}
                              </div>
                            </div>
                          </div>

                          <span
                            className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                              rem.status === 'Terkirim'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {rem.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 9: PATIENT EDUCATION */}
                {activeTab === 'education' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                        Materi Edukasi KB, Menyusui, & Perawatan Kesehatan Reproduksi
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Brosur digital & panduan cetak edukasi akseptor dari BKKBN & Kementerian Kesehatan RI.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { title: 'Panduan Metode Kontrasepsi Jangka Panjang (MKJP)', cat: 'Keluarga Berencana', desc: 'Keunggulan IUD & Implant untuk perlindungan 3-8 tahun.' },
                        { title: 'Perawatan Luka Perineum & Involusi Nifas', cat: 'Postpartum Care', desc: 'Kebersihan area kewanitaan & pencegahan infeksi pasca melahirkan.' },
                        { title: 'Manajemen Efek Samping Suntik KB 3 Bulan', cat: 'Edukasi Efek Samping', desc: 'Penanganan amenorea & spotting bercak perdarahan.' },
                        { title: 'Kunci Sukses ASI Eksklusif 6 Bulan', cat: 'Laktasi & Nutrisi', desc: 'Teknik posisi menyusui, perlekatan, & konsumsi nutrisi pelancar ASI.' },
                      ].map((edu, idx) => (
                        <div key={idx} className="p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                          <span className="text-[9px] bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded uppercase">
                            {edu.cat}
                          </span>
                          <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs mt-1">{edu.title}</h4>
                          <p className="text-slate-600 dark:text-slate-400 text-[11px]">{edu.desc}</p>
                          <button className="mt-2 text-rose-600 font-bold text-[10px] hover:underline flex items-center gap-1">
                            <BookOpen className="w-3 h-3" /> Bagikan Ke Pasien via WA
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 10: TIMELINE & ANALYTICS */}
                {activeTab === 'analytics-timeline' && (
                  <div className="p-5 space-y-5 text-xs">
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                        Timeline Pelayanan Lintas Sesi & Dashboard Analytics KB
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Rekam jejak historis pasien & tren distribusi metode KB di klinik.
                      </p>
                    </div>

                    {/* Timeline List */}
                    <div className="space-y-3">
                      <h4 className="font-bold text-slate-800 dark:text-slate-200">Timeline Pelayanan Pasien</h4>
                      {currentAcceptor.timeline.map((tl, i) => (
                        <div key={i} className="flex gap-3 items-start border-l-2 border-rose-500 pl-3">
                          <div>
                            <span className="text-[10px] text-slate-400 font-mono">{tl.date}</span>
                            <h5 className="font-bold text-slate-900 dark:text-slate-100">{tl.title}</h5>
                            <p className="text-slate-600 dark:text-slate-400">{tl.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Recharts Analytics Chart Dummy */}
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
                      <h4 className="font-bold text-slate-800 dark:text-slate-200">Capaian & Distribusi Metode KB Klinik</h4>
                      <div className="h-48 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <RechartsBarChart
                            data={[
                              { name: 'IUD', total: 85 },
                              { name: 'Suntik 3M', total: 120 },
                              { name: 'Implant', total: 45 },
                              { name: 'Pil KB', total: 35 },
                              { name: 'Suntik 1M', total: 28 },
                            ]}
                          >
                            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                            <YAxis tick={{ fontSize: 10 }} />
                            <Tooltip />
                            <Bar dataKey="total" fill="#e11d48" radius={[6, 6, 0, 0]} />
                          </RechartsBarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="p-12 text-center text-slate-500 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              Pilih akseptor dari direktori sebelah kiri untuk melihat detail rekam medis KB & Kesehatan Reproduksi.
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: Pelayanan KB Baru */}
      {isNewKBServiceOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base flex items-center gap-2">
                <Syringe className="w-5 h-5 text-rose-600" /> Catat Pelayanan & Injeksi KB Baru
              </h3>
              <button onClick={() => setIsNewKBServiceOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveKBService} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Metode KB:</label>
                <select
                  value={kbForm.method}
                  onChange={e => setKbForm({ ...kbForm, method: e.target.value as any })}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl"
                >
                  <option value="Suntik 3 Bulan">Suntik 3 Bulan (Depo Provera)</option>
                  <option value="Suntik 1 Bulan">Suntik 1 Bulan (Cyclofem)</option>
                  <option value="IUD">IUD / AKDR (CuT 380A Nova-T)</option>
                  <option value="Implant">Implant / Susuk KB (2 Batang)</option>
                  <option value="Pil KB">Pil KB (Kombinasi / Progestin)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Jenis / Merek Alat:</label>
                  <input
                    type="text"
                    value={kbForm.deviceNameOrBrand}
                    onChange={e => setKbForm({ ...kbForm, deviceNameOrBrand: e.target.value })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">No. Lot / Batch:</label>
                  <input
                    type="text"
                    value={kbForm.deviceLotBatch}
                    onChange={e => setKbForm({ ...kbForm, deviceLotBatch: e.target.value })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Tekanan Darah (mmHg):</label>
                  <input
                    type="text"
                    value={kbForm.bloodPressure}
                    onChange={e => setKbForm({ ...kbForm, bloodPressure: e.target.value })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Berat Badan (kg):</label>
                  <input
                    type="number"
                    value={kbForm.weightKg}
                    onChange={e => setKbForm({ ...kbForm, weightKg: Number(e.target.value) })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Catatan Tindakan:</label>
                <textarea
                  rows={2}
                  value={kbForm.notes}
                  onChange={e => setKbForm({ ...kbForm, notes: e.target.value })}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewKBServiceOpen(false)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold"
                >
                  Simpan Tindakan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Postpartum Exam Modal */}
      {isPostpartumModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base flex items-center gap-2">
                <Baby className="w-5 h-5 text-pink-600" /> Input Catatan Pemeriksaan Nifas (Postpartum)
              </h3>
              <button onClick={() => setIsPostpartumModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePostpartum} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Hari Nifas Ke- (KF):</label>
                <input
                  type="number"
                  value={postpartumForm.postpartumDay}
                  onChange={e => setPostpartumForm({ ...postpartumForm, postpartumDay: Number(e.target.value) })}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Kondisi Luka Perineum / SC:</label>
                <select
                  value={postpartumForm.woundCondition}
                  onChange={e => setPostpartumForm({ ...postpartumForm, woundCondition: e.target.value as any })}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl"
                >
                  <option value="Baik (Kering)">Baik (Kering & Tidak Infeksi)</option>
                  <option value="Merah / Bengkak">Merah / Bengkak</option>
                  <option value="Terdapat Rembesan / Infeksi">Terdapat Rembesan / Infeksi</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Status Laktasi / ASI:</label>
                <select
                  value={postpartumForm.lactationStatus}
                  onChange={e => setPostpartumForm({ ...postpartumForm, lactationStatus: e.target.value as any })}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl"
                >
                  <option value="Lancar (ASI Eksklusif)">Lancar (ASI Eksklusif)</option>
                  <option value="Kurang Lancar">Kurang Lancar / Produksi Sedikit</option>
                  <option value="Lecet Puting">Lecet Puting</option>
                  <option value="Mastitis / Engorgement">Mastitis / Engorgement</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Catatan Tambahan:</label>
                <textarea
                  rows={2}
                  value={postpartumForm.notes}
                  onChange={e => setPostpartumForm({ ...postpartumForm, notes: e.target.value })}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsPostpartumModalOpen(false)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-pink-600 hover:bg-pink-500 text-white rounded-xl font-bold"
                >
                  Simpan Catatan Nifas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Print Preview Modal */}
      {isPrintModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base flex items-center gap-2">
                <Printer className="w-5 h-5 text-slate-700 dark:text-slate-300" /> Cetak Dokumen KB & Resume
              </h3>
              <button onClick={() => setIsPrintModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              {[
                '1. Kartu Peserta KB (K/IV/KB Official)',
                '2. Ringkasan Konsultasi & Informed Consent',
                '3. Jadwal Kontrol & Kartu Pengingat',
                '4. Surat Rujukan Kespro / Ginekologi',
              ].map((doc, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (onShowToast) onShowToast('Mencetak Dokumen...', `${doc} sedang diproses.`);
                    setIsPrintModalOpen(false);
                  }}
                  className="w-full text-left p-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 font-bold text-slate-800 dark:text-slate-200 flex items-center justify-between"
                >
                  <span>{doc}</span>
                  <Download className="w-4 h-4 text-rose-500" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

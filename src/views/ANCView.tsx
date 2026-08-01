import React, { useState, useMemo } from 'react';
import {
  Baby,
  HeartPulse,
  Calculator,
  AlertTriangle,
  Calendar,
  Sparkles,
  Search,
  PlusCircle,
  FileText,
  Printer,
  History,
  TrendingUp,
  BarChart2,
  CheckCircle2,
  Activity,
  User,
  Shield,
  Send,
  Pill,
  FlaskConical,
  Upload,
  Download,
  Filter,
  Eye,
  Edit,
  Trash2,
  BookOpen,
  HelpCircle,
  Clock,
  Layers,
  ChevronRight,
  ChevronDown,
  X,
  Check,
  Building,
  UserCheck,
  ShieldAlert,
  AlertCircle,
  Syringe,
  ChevronLeft,
  FileSpreadsheet,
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
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

import {
  Patient,
  ANCRecord,
  PNCRecord,
  NewbornRecord,
  KBRecord,
  NavView,
  QueueItem,
} from '../types';

interface ANCViewProps {
  patients: Patient[];
  ancRecords: ANCRecord[];
  pncRecords?: PNCRecord[];
  newbornRecords?: NewbornRecord[];
  kbRecords?: KBRecord[];
  queues?: QueueItem[];
  onNavigate: (view: NavView) => void;
  onOpenNewPatientModal: () => void;
  onAddANCRecord: (record: ANCRecord) => void;
  onShowToast?: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

// Master Drug Catalog for ANC
const ANC_DRUGS = [
  { id: 'D-01', name: 'Tablet Tambah Darah (Ferrous Sulfate 60mg + Asam Folat 0.4mg)', category: 'Suplemen Fe', unit: 'Tablet' },
  { id: 'D-02', name: 'Kalsium Laktat 500mg', category: 'Kalsium', unit: 'Tablet' },
  { id: 'D-03', name: 'Asam Folat 1mg (Folavit)', category: 'Vitamin', unit: 'Tablet' },
  { id: 'D-04', name: 'Vitamin C 50mg', category: 'Suplemen', unit: 'Tablet' },
  { id: 'D-05', name: 'Methyldopa 250mg (Dopamet)', category: 'Antihipertensi Hamil', unit: 'Tablet' },
  { id: 'D-06', name: 'Nifedipine 10mg', category: 'Antihipertensi Hamil', unit: 'Tablet' },
];

// Expanded ANC Record Interface for rich local state
export interface ExtendedANCRecord extends ANCRecord {
  id: string;
  patientId: string;
  patientName: string;
  rmNumber: string;
  nik?: string;
  age?: number;
  phone?: string;
  husbandName?: string;
  hpht: string;
  hpl: string;
  gestationalWeeks: number;
  gestationalDays?: number;
  trimester: 1 | 2 | 3;
  gpa: { gravida: number; partus: number; abortus: number };
  
  // Vitals & Physical
  weightKg: number;
  prePregnancyWeightKg?: number;
  heightCm: number;
  bmi: number;
  lilaCm: number;
  bpSystolic: number;
  bpDiastolic: number;
  pulseRate?: number;
  respirationRate?: number;
  temperatureC?: number;
  spo2Percent?: number;

  // Obstetric
  tfuCm: number;
  presentation: 'Kepala' | 'Bokong' | 'Lintang';
  fetalPosition?: 'Puka' | 'Puki' | 'Anterior' | 'Posterior';
  djjBpm: number;
  fetalMovement?: string;
  contractions?: string;
  edema?: 'Negatif' | '+1' | '+2' | '+3';
  urineProtein: 'Negatif' | '+1' | '+2' | '+3' | '+4';
  urineGlucose?: 'Negatif' | '+1' | '+2';
  hemoglobinGdl: number;
  bloodType?: string;

  soap: {
    subjektif: string;
    objektif: string;
    asesmen: string;
    penatalaksanaan: string;
  };

  // Clinical & Risk
  complaints: string;
  riskCategory: 'Rendah' | 'Tinggi' | 'Sangat Tinggi';
  ksprScore: number;
  riskFactors: string[];
  diagnosisCode?: string;
  diagnosisName?: string;

  // Prescriptions
  prescriptions: { drugName: string; dosage: string; frequency: string; quantity: number; notes: string }[];

  // Lab Requests
  labRequests: { testName: string; category: string; result?: string; status: 'Menunggu' | 'Diproses' | 'Selesai' }[];

  // Delivery Plan (P4K)
  deliveryPlan?: {
    place: string;
    helper: string;
    transportation: string;
    bloodDonor: string;
    funding: string;
  };

  // Education Checklist
  educationChecklist: { [key: string]: boolean };

  visitDate: string;
  nextAppointmentDate: string;
  midwifeName: string;
  clinicBranch: string;
}

const INITIAL_ANC_RECORDS: ExtendedANCRecord[] = [
  {
    id: 'ANC-2026-001',
    patientId: 'P-002',
    patientName: 'Ibu Anisa Lestari',
    rmNumber: 'RM-2026-0102',
    nik: '3271045503950002',
    age: 31,
    phone: '081234567890',
    husbandName: 'Bpk. Hendra Wijaya',
    hpht: '2025-11-10',
    hpl: '2026-08-17',
    gestationalWeeks: 37,
    gestationalDays: 2,
    trimester: 3,
    gpa: { gravida: 3, partus: 1, abortus: 1 },
    weightKg: 68,
    prePregnancyWeightKg: 56,
    heightCm: 156,
    bmi: 27.9,
    lilaCm: 26.5,
    bpSystolic: 135,
    bpDiastolic: 85,
    pulseRate: 84,
    respirationRate: 20,
    temperatureC: 36.6,
    spo2Percent: 99,
    tfuCm: 32,
    presentation: 'Kepala',
    fetalPosition: 'Puka',
    djjBpm: 144,
    fetalMovement: 'Aktif (>10x per 12 jam)',
    contractions: 'Jaros / Belum teratur',
    edema: '+1',
    urineProtein: 'Negatif',
    urineGlucose: 'Negatif',
    hemoglobinGdl: 11.2,
    bloodType: 'O+',
    complaints: 'Pegal pada pinggang bagian belakang, sering BAK di malam hari.',
    soap: {
      subjektif: 'Ibu mengeluh sering BAK & pegal pinggang. Tidak ada mual muntah, pusing, atau pandangan kabur.',
      objektif: 'KU: Baik. TD: 135/85 mmHg, N: 84x/m. TFU 32 cm, DJJ 144x/m. Preskep u/u, puka. LiLA 26.5 cm, Hb 11.2 g/dL.',
      asesmen: 'G3P1A1 UK 37 minggu, janin tunggal hidup, preskep. KSPR 6 (Risiko Tinggi).',
      penatalaksanaan: 'Berikan TTD 1x1 & Kalsium 1x1. Konseling tanda bahaya & P4K. Kontrol 1 minggu.',
    },
    riskCategory: 'Tinggi',
    ksprScore: 6,
    riskFactors: ['Riwayat Abortus Sebelumnya', 'Hipertensi Gestasional Ringan'],
    diagnosisCode: 'Z34.8',
    diagnosisName: 'Pengawasan Kehamilan Normal Trimester 3 / KSPR 6',
    prescriptions: [
      { drugName: 'Tablet Tambah Darah (Fe 60mg + Folat 0.4mg)', dosage: '1 Tablet', frequency: '1x1 Hari', quantity: 30, notes: 'Minum malam sebelum tidur' },
      { drugName: 'Kalsium Laktat 500mg', dosage: '1 Tablet', frequency: '1x1 Hari', quantity: 30, notes: 'Sesudah makan pagi' },
    ],
    labRequests: [
      { testName: 'Hemoglobin (Hb Rapid)', category: 'Hematologi', result: '11.2 g/dL', status: 'Selesai' },
      { testName: 'Protein Urine (Preeklampsia Test)', category: 'Urinalisa', result: 'Negatif', status: 'Selesai' },
      { testName: 'Triple Eliminasi (HIV/HBsAg/Sifilis)', category: 'Serologi', result: 'Non Reaktif', status: 'Selesai' },
    ],
    deliveryPlan: {
      place: 'Klinik Utama Kebidanan Siti Nurhaliza',
      helper: 'Bidan Hjh. Siti Nurhaliza, S.ST & dr. Budi Santoso, Sp.OG',
      transportation: 'Mobil Pribadi / Ambulans Klinik',
      bloodDonor: 'Bpk. Hendra Wijaya (Gol. O+)',
      funding: 'BPJS Kesehatan Mandiri',
    },
    educationChecklist: {
      'Nutrisi & Gizi Seimbang Ibu Hamil': true,
      'Tanda Bahaya Kehamilan Trimester 3': true,
      'Persiapan Persalinan P4K': true,
      'ASI Eksklusif & IMD': true,
      'Perawatan Bayi Baru Lahir': false,
      'KB Pasca Persalinan': false,
    },
    visitDate: '2026-07-28',
    nextAppointmentDate: '2026-08-04',
    midwifeName: 'Bidan Hjh. Siti Nurhaliza, S.ST',
    clinicBranch: 'Cabang Utama Kebayoran',
  },
  {
    id: 'ANC-2026-002',
    patientId: 'P-005',
    patientName: 'Ibu Maria Ulfa',
    rmNumber: 'RM-2026-0105',
    nik: '3271041112920004',
    age: 39,
    phone: '081909090808',
    husbandName: 'Bpk. Lukman Hakim',
    hpht: '2026-02-01',
    hpl: '2026-11-08',
    gestationalWeeks: 25,
    gestationalDays: 4,
    trimester: 2,
    gpa: { gravida: 4, partus: 3, abortus: 0 },
    weightKg: 72,
    prePregnancyWeightKg: 62,
    heightCm: 152,
    bmi: 31.2,
    lilaCm: 28.0,
    bpSystolic: 145,
    bpDiastolic: 92,
    pulseRate: 88,
    respirationRate: 22,
    temperatureC: 36.8,
    spo2Percent: 98,
    tfuCm: 24,
    presentation: 'Kepala',
    fetalPosition: 'Puki',
    djjBpm: 148,
    fetalMovement: 'Aktif',
    contractions: 'Tidak ada',
    edema: '+2',
    urineProtein: '+1',
    urineGlucose: 'Negatif',
    hemoglobinGdl: 10.1,
    bloodType: 'A+',
    complaints: 'Sakit kepala bagian depan, Kaki bengkak sejak 3 hari lalu.',
    soap: {
      subjektif: 'Sakit kepala bagian depan, Kaki bengkak sejak 3 hari lalu.',
      objektif: 'TD 145/92 mmHg, Protein Urine +1, Edema +2, Hb 10.1 g/dL.',
      asesmen: 'G4P3A0 UK 25 minggu, Hipertensi Gestasional KSPR 10 (Sangat Tinggi).',
      penatalaksanaan: 'Methyldopa 2x250mg, TTD 2x1. Edukasi tanda bahaya Preeklampsia, siapkan Rujukan PONEK jika memburuk.',
    },
    riskCategory: 'Sangat Tinggi',
    ksprScore: 10,
    riskFactors: ['Usia Ibu Hamil >35 Tahun', 'Grandemultipara (Hamil Ke-4)', 'Hipertensi Dalam Kehamilan (TD 145/92)', 'Anemia Ringan (Hb 10.1 g/dL)'],
    diagnosisCode: 'O13.0',
    diagnosisName: 'Hipertensi Gestasional KSPR 10 (Sangat Tinggi)',
    prescriptions: [
      { drugName: 'Methyldopa 250mg (Dopamet)', dosage: '250mg', frequency: '2x1 Hari', quantity: 20, notes: 'Antihipertensi aman untuk kehamilan' },
      { drugName: 'Tablet Tambah Darah (Fe 60mg)', dosage: '1 Tablet', frequency: '2x1 Hari', quantity: 30, notes: 'Untuk perbaikan Anemia' },
    ],
    labRequests: [
      { testName: 'Protein Urine (Preeklampsia Test)', category: 'Urinalisa', result: '+1 (Positif Satu)', status: 'Selesai' },
      { testName: 'Hemoglobin (Hb Rapid)', category: 'Hematologi', result: '10.1 g/dL', status: 'Selesai' },
    ],
    deliveryPlan: {
      place: 'RSUD PONEK Kebayoran (Rujukan)',
      helper: 'Dokter Spesialis Sp.OG',
      transportation: 'Ambulans Rujukan Klinik',
      bloodDonor: 'Bpk. Lukman Hakim (Gol. A+)',
      funding: 'BPJS PBI',
    },
    educationChecklist: {
      'Nutrisi & Gizi Seimbang Ibu Hamil': true,
      'Tanda Bahaya Kehamilan Trimester 2': true,
      'Persiapan Persalinan P4K': true,
      'ASI Eksklusif & IMD': false,
      'Perawatan Bayi Baru Lahir': false,
      'KB Pasca Persalinan': true,
    },
    visitDate: '2026-07-20',
    nextAppointmentDate: '2026-08-03',
    midwifeName: 'dr. Budi Santoso, Sp.OG',
    clinicBranch: 'Cabang Utama Kebayoran',
  },
];

export const ANCView: React.FC<ANCViewProps> = ({
  patients,
  ancRecords,
  onNavigate,
  onOpenNewPatientModal,
  onAddANCRecord,
  onShowToast,
}) => {
  // Main Records State
  const [records, setRecords] = useState<ExtendedANCRecord[]>(INITIAL_ANC_RECORDS);
  const [selectedRecordId, setSelectedRecordId] = useState<string>(INITIAL_ANC_RECORDS[0].id);
  const [profileTab, setProfileTab] = useState<'examination' | 'calculator' | 'risk' | 'charts' | 'prescriptions' | 'lab' | 'p4k' | 'education' | 'timeline' | 'ai-assistant'>('examination');

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTrimester, setFilterTrimester] = useState<string>('ALL');
  const [filterRisk, setFilterRisk] = useState<string>('ALL');
  const [filterBranch, setFilterBranch] = useState<string>('ALL');

  // Modals
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [printDocType, setPrintDocType] = useState<'kartu' | 'resume' | 'grafik' | 'p4k' | 'rujukan'>('kartu');
  const [isNewVisitModalOpen, setIsNewVisitModalOpen] = useState(false);
  const [isAuditTrailOpen, setIsAuditTrailOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);

  // Pregnancy Calculator Internal Form State
  const [calcHpht, setCalcHpht] = useState('2025-11-10');
  const [calcPreWeight, setCalcPreWeight] = useState(55);
  const [calcHeight, setCalcHeight] = useState(158);

  // Currently Selected Record
  const currentRecord = useMemo(() => {
    return records.find(r => r.id === selectedRecordId) || records[0];
  }, [records, selectedRecordId]);

  // Real-time Pregnancy Calculator Function (Naegele Rule)
  const calculatedPregnancy = useMemo(() => {
    if (!calcHpht) return null;
    const hphtDate = new Date(calcHpht);
    if (isNaN(hphtDate.getTime())) return null;

    // HPL: +7 days, -3 months, +1 year
    const hplDate = new Date(hphtDate);
    hplDate.setDate(hplDate.getDate() + 280); // 40 weeks = 280 days

    const today = new Date();
    const diffMs = today.getTime() - hphtDate.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    const weeks = Math.floor(diffDays / 7);
    const days = diffDays % 7;

    let trimester: 1 | 2 | 3 = 1;
    if (weeks >= 28) trimester = 3;
    else if (weeks >= 13) trimester = 2;

    // BMI
    const heightM = calcHeight / 100;
    const bmi = calcPreWeight && heightM > 0 ? Number((calcPreWeight / (heightM * heightM)).toFixed(1)) : 0;

    let targetWeightGain = '11.5 - 16.0 kg';
    if (bmi < 18.5) targetWeightGain = '12.5 - 18.0 kg (Underweight)';
    else if (bmi >= 25.0 && bmi < 29.9) targetWeightGain = '7.0 - 11.5 kg (Overweight)';
    else if (bmi >= 30.0) targetWeightGain = '5.0 - 9.0 kg (Obesitas)';

    return {
      hphtFormatted: hphtDate.toISOString().substring(0, 10),
      hplFormatted: hplDate.toISOString().substring(0, 10),
      weeks,
      days,
      totalDays: diffDays,
      trimester,
      bmi,
      targetWeightGain,
    };
  }, [calcHpht, calcPreWeight, calcHeight]);

  // Statistics Widgets
  const stats = useMemo(() => {
    const activePregnant = records.length;
    const ancToday = records.filter(r => r.visitDate === new Date().toISOString().substring(0, 10)).length;
    const scheduledControl = records.filter(r => r.nextAppointmentDate >= new Date().toISOString().substring(0, 10)).length;
    const highRisk = records.filter(r => r.riskCategory === 'Tinggi' || r.riskCategory === 'Sangat Tinggi').length;
    const hplThisMonth = records.filter(r => r.hpl.substring(0, 7) === new Date().toISOString().substring(0, 7)).length;
    const t1Count = records.filter(r => r.trimester === 1).length;
    const t2Count = records.filter(r => r.trimester === 2).length;
    const t3Count = records.filter(r => r.trimester === 3).length;
    const referrals = records.filter(r => r.riskCategory === 'Sangat Tinggi').length;

    return {
      activePregnant,
      ancToday,
      scheduledControl,
      highRisk,
      hplThisMonth,
      t1Count,
      t2Count,
      t3Count,
      referrals,
    };
  }, [records]);

  // Filtered List
  const filteredRecords = useMemo(() => {
    return records.filter(r => {
      const matchSearch =
        r.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.rmNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (r.nik && r.nik.includes(searchQuery)) ||
        r.midwifeName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchTrimester = filterTrimester === 'ALL' || String(r.trimester) === filterTrimester;
      const matchRisk = filterRisk === 'ALL' || r.riskCategory === filterRisk;
      const matchBranch = filterBranch === 'ALL' || r.clinicBranch === filterBranch;

      return matchSearch && matchTrimester && matchRisk && matchBranch;
    });
  }, [records, searchQuery, filterTrimester, filterRisk, filterBranch]);

  // Recharts Growth Chart Mock Data
  const growthChartData = [
    { week: 'UK 12', weightKg: 56, bpSystolic: 115, tfuCm: 10, djjBpm: 0 },
    { week: 'UK 16', weightKg: 58, bpSystolic: 118, tfuCm: 15, djjBpm: 148 },
    { week: 'UK 24', weightKg: 62, bpSystolic: 120, tfuCm: 22, djjBpm: 146 },
    { week: 'UK 28', weightKg: 64, bpSystolic: 125, tfuCm: 26, djjBpm: 145 },
    { week: 'UK 32', weightKg: 66, bpSystolic: 130, tfuCm: 29, djjBpm: 142 },
    { week: 'UK 37', weightKg: currentRecord.weightKg, bpSystolic: currentRecord.bpSystolic, tfuCm: currentRecord.tfuCm, djjBpm: currentRecord.djjBpm },
  ];

  // Audit Log State
  const [auditLogs, setAuditLogs] = useState([
    { id: 'AUD-ANC-01', action: 'ANC_EXAM_UPDATE', user: 'Bidan Hjh. Siti Nurhaliza', timestamp: '2026-07-31 09:15', details: 'Update Pemeriksaan Obstetri Trimester 3 Ibu Anisa' },
    { id: 'AUD-ANC-02', action: 'RISK_SCORE_COMPUTE', user: 'System KSPR Engine', timestamp: '2026-07-31 09:20', details: 'Hitung Skor KSPR 6 (Risiko Tinggi) an. Ibu Anisa' },
    { id: 'AUD-ANC-03', action: 'P4K_PLAN_SAVED', user: 'Bidan Hjh. Siti Nurhaliza', timestamp: '2026-07-31 09:30', details: 'Simpan Rencana Persalinan P4K & Donor Darah' },
  ]);

  const addAudit = (action: string, details: string) => {
    setAuditLogs(prev => [
      {
        id: `AUD-ANC-${Date.now()}`,
        action,
        user: 'Bidan Penanggung Jawab ANC',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        details,
      },
      ...prev,
    ]);
  };

  // Toggle Education Item
  const handleToggleEducation = (key: string) => {
    if (!currentRecord) return;
    setRecords(prev =>
      prev.map(r =>
        r.id === currentRecord.id
          ? {
              ...r,
              educationChecklist: {
                ...r.educationChecklist,
                [key]: !r.educationChecklist[key],
              },
            }
          : r
      )
    );
    addAudit('EDUCATION_TOGGLE', `Toggle Edukasi KIA: ${key}`);
  };

  return (
    <div id="view-anc" className="space-y-6 pb-16">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-rose-900 via-slate-900 to-rose-950 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-rose-800/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-1 bg-rose-500/20 text-rose-300 text-xs font-semibold rounded-full border border-rose-500/30 flex items-center gap-1">
                <Baby className="w-3.5 h-3.5" /> Sprint 09 Smart Antenatal Care (ANC)
              </span>
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/30 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Standar Buku KIA Kemenkes RI
              </span>
              <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded-full border border-amber-500/30 flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" /> Skor Poedji Rochjati (KSPR)
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Smart Antenatal Care (ANC) & Kesehatan Ibu Hamil
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Sistem Pengawasan Kehamilan Digital: Kalkulator Otomatis HPL & UK, Penilaian Risiko KSPR, P4K Rencana Persalinan, e-Resep Fe, Skrining Lab PPIA, dan Smart AI Assistant.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsCalculatorOpen(true)}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-600/30 transition-all flex items-center gap-1.5"
            >
              <Calculator className="w-4 h-4" /> Kalkulator HPL & UK
            </button>
            <button
              onClick={() => setIsAnalyticsOpen(true)}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <BarChart2 className="w-4 h-4 text-rose-400" /> Analitik ANC
            </button>
            <button
              onClick={() => setIsPrintModalOpen(true)}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4 text-slate-300" /> Cetak Buku KIA
            </button>
          </div>
        </div>
      </div>

      {/* Dashboard ANC 10 Metric Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
        {[
          { label: 'Ibu Hamil Aktif', val: stats.activePregnant, icon: Baby, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'ANC Hari Ini', val: stats.ancToday, icon: HeartPulse, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
          { label: 'Kontrol Terjadwal', val: stats.scheduledControl, icon: Calendar, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Risiko Tinggi', val: stats.highRisk, icon: AlertTriangle, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
          { label: 'HPL Bulan Ini', val: stats.hplThisMonth, icon: Clock, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
          { label: 'Trimester 1', val: stats.t1Count, icon: Layers, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
          { label: 'Trimester 2', val: stats.t2Count, icon: Layers, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/40' },
          { label: 'Trimester 3', val: stats.t3Count, icon: Layers, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Rujukan ANC', val: stats.referrals, icon: Send, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'ANC Selesai', val: stats.activePregnant, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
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

      {/* Visual Service Alur Pelayanan ANC */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-3 border-b border-slate-200 dark:border-slate-800 pb-2">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <Layers className="w-4 h-4 text-rose-500" /> Alur Pelayanan Antenatal Care Terpadu (Kemenkes K1-K6)
          </h3>
          <span className="text-[11px] text-slate-400 font-mono">Standar Pelayanan 10T</span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-9 gap-1.5 text-center">
          {[
            { step: '1. Registrasi', active: true },
            { step: '2. Rawat Jalan', active: true },
            { step: '3. Kunjungan ANC', active: true },
            { step: '4. Pemeriksaan 10T', active: true },
            { step: '5. Lab PPIA', active: true },
            { step: '6. Edukasi KIA', active: true },
            { step: '7. e-Resep Fe', active: true },
            { step: '8. Kontrol P4K', active: true },
            { step: '9. Selesai', active: true },
          ].map((s, idx) => (
            <div key={idx} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-[10px] font-bold text-slate-700 dark:text-slate-300 truncate">{s.step}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: ANC Patient List & Filters (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Baby className="w-4 h-4 text-rose-500" /> Daftar Ibu Hamil (ANC)
              </h3>
              <button
                onClick={onOpenNewPatientModal}
                className="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold rounded-lg flex items-center gap-1 shadow-xs"
              >
                <PlusCircle className="w-3 h-3" /> Pasien Baru
              </button>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari nama ibu, RM, bidan, HPL..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
              />
            </div>

            {/* Filter Badges */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => setFilterTrimester('ALL')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all ${
                  filterTrimester === 'ALL'
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                }`}
              >
                Semua Trimester
              </button>
              {['1', '2', '3'].map(t => (
                <button
                  key={t}
                  onClick={() => setFilterTrimester(t)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all ${
                    filterTrimester === t
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  TM {t}
                </button>
              ))}
            </div>

            {/* Patient Cards List */}
            <div className="space-y-2 max-h-[640px] overflow-y-auto pr-1">
              {filteredRecords.map(r => {
                const isSelected = selectedRecordId === r.id;
                return (
                  <div
                    key={r.id}
                    onClick={() => setSelectedRecordId(r.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-400 dark:border-rose-600 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-xs text-slate-900 dark:text-slate-100">{r.patientName}</div>
                        <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                          {r.rmNumber} • G{r.gpa.gravida}P{r.gpa.partus}A{r.gpa.abortus} • Usia {r.age} Thn
                        </div>
                      </div>

                      <span
                        className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                          r.riskCategory === 'Sangat Tinggi'
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            : r.riskCategory === 'Tinggi'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        KSPR {r.ksprScore}
                      </span>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-rose-700 dark:text-rose-400 bg-rose-100/60 dark:bg-rose-950/60 px-2 py-0.5 rounded">
                        UK: {r.gestationalWeeks} Mgg ({r.trimester === 1 ? 'TM 1' : r.trimester === 2 ? 'TM 2' : 'TM 3'})
                      </span>
                      <span className="text-slate-500 font-mono text-[10px]">HPL: {r.hpl}</span>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500">
                      <span>Bidan: <strong className="text-slate-700 dark:text-slate-300">{r.midwifeName}</strong></span>
                      <span className="text-slate-400">Kontrol: {r.nextAppointmentDate}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ANC Patient Profile Workspace (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          {currentRecord ? (
            <>
              {/* Selected Patient Overview Card */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-rose-600 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-rose-500/20">
                      <Baby className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-bold text-lg text-slate-900 dark:text-slate-100 font-serif">{currentRecord.patientName}</h2>
                        <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md font-mono font-bold border border-slate-200 dark:border-slate-700">
                          {currentRecord.rmNumber}
                        </span>
                        <span className="text-xs bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 px-2 py-0.5 rounded-md font-bold">
                          G{currentRecord.gpa.gravida}P{currentRecord.gpa.partus}A{currentRecord.gpa.abortus}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Suami: <strong>{currentRecord.husbandName}</strong> | Usia: {currentRecord.age} Thn | Bidan Penanggung Jawab: <strong>{currentRecord.midwifeName}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsReminderModalOpen(true)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-600/20"
                    >
                      <Send className="w-3.5 h-3.5" /> WA Reminder Kontrol
                    </button>
                    <button
                      onClick={() => setIsPrintModalOpen(true)}
                      className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl flex items-center gap-1.5 border border-slate-300 dark:border-slate-700"
                    >
                      <Printer className="w-3.5 h-3.5" /> Cetak Ringkasan ANC
                    </button>
                  </div>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                  <div className="p-3 bg-rose-50/60 dark:bg-rose-950/20 rounded-xl border border-rose-200 dark:border-rose-900/40">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">Usia Kehamilan & Trimester</span>
                    <span className="font-extrabold text-rose-600 dark:text-rose-400 text-sm">
                      {currentRecord.gestationalWeeks} Minggu {currentRecord.gestationalDays || 0} Hari (TM {currentRecord.trimester})
                    </span>
                  </div>
                  <div className="p-3 bg-rose-50/60 dark:bg-rose-950/20 rounded-xl border border-rose-200 dark:border-rose-900/40">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">HPHT & HPL (Naegele)</span>
                    <span className="font-extrabold text-slate-900 dark:text-slate-100 text-xs font-mono">
                      HPL: {currentRecord.hpl}
                    </span>
                  </div>
                  <div className="p-3 bg-rose-50/60 dark:bg-rose-950/20 rounded-xl border border-rose-200 dark:border-rose-900/40">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">Skor Poedji Rochjati (KSPR)</span>
                    <span className="font-extrabold text-amber-600 dark:text-amber-400 text-sm">
                      Skor {currentRecord.ksprScore} ({currentRecord.riskCategory})
                    </span>
                  </div>
                  <div className="p-3 bg-rose-50/60 dark:bg-rose-950/20 rounded-xl border border-rose-200 dark:border-rose-900/40">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">LiLA & Hemoglobin</span>
                    <span className="font-extrabold text-slate-900 dark:text-slate-100 text-xs">
                      LiLA {currentRecord.lilaCm} cm | Hb {currentRecord.hemoglobinGdl} g/dL
                    </span>
                  </div>
                </div>
              </div>

              {/* Sub-Tabs Navigation */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
                <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-800/50 p-1.5 scrollbar-none gap-1">
                  {[
                    { id: 'examination', label: '1. Pemeriksaan 10T', icon: HeartPulse },
                    { id: 'calculator', label: '2. Kalkulator HPL', icon: Calculator },
                    { id: 'risk', label: '3. Penilaian KSPR', icon: AlertTriangle },
                    { id: 'charts', label: '4. Grafik Perkembangan', icon: TrendingUp },
                    { id: 'prescriptions', label: '5. e-Resep Fe & Vit', icon: Pill, badge: currentRecord.prescriptions.length },
                    { id: 'lab', label: '6. Lab PPIA', icon: FlaskConical, badge: currentRecord.labRequests.length },
                    { id: 'p4k', label: '7. Rencana P4K', icon: Building },
                    { id: 'education', label: '8. Edukasi Buku KIA', icon: BookOpen },
                    { id: 'timeline', label: '9. Timeline K1-K6', icon: History },
                    { id: 'ai-assistant', label: '10. Smart AI Insight', icon: Sparkles },
                  ].map(tab => {
                    const Icon = tab.icon;
                    const isActive = profileTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setProfileTab(tab.id as any)}
                        className={`px-3 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 whitespace-nowrap transition-all ${
                          isActive
                            ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                        {tab.badge !== undefined && tab.badge > 0 && (
                          <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-white text-[10px]">
                            {tab.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* TAB 1: PEMERIKSAAN ANC 10T */}
                {profileTab === 'examination' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Pemeriksaan Fisik & Obstetri Terpadu Standard 10T Kemenkes RI
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Vitals & Antropometri */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2.5">
                        <div className="font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1 flex items-center gap-1.5">
                          <Activity className="w-4 h-4" /> Vital Signs & Antropometri
                        </div>
                        <div>
                          <span className="text-slate-500 block">Tekanan Darah:</span>
                          <strong className="text-slate-900 dark:text-slate-100 text-sm">{currentRecord.bpSystolic}/{currentRecord.bpDiastolic} mmHg</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Berat Badan / TB:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentRecord.weightKg} kg / {currentRecord.heightCm} cm (BMI {currentRecord.bmi})</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Lingkar Lengan Atas (LiLA):</span>
                          <strong className={`text-slate-900 dark:text-slate-100 ${currentRecord.lilaCm < 23.5 ? 'text-rose-600 font-bold' : ''}`}>
                            {currentRecord.lilaCm} cm {currentRecord.lilaCm < 23.5 ? '(Risiko KEK)' : '(Normal)'}
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Nadi & Respirasi:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentRecord.pulseRate || 84} bpm | {currentRecord.respirationRate || 20} x/mnt</strong>
                        </div>
                      </div>

                      {/* Obstetric Exam */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2.5">
                        <div className="font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1 flex items-center gap-1.5">
                          <Baby className="w-4 h-4" /> Pemeriksaan Janin & Obstetri
                        </div>
                        <div>
                          <span className="text-slate-500 block">Tinggi Fundus Uteri (TFU):</span>
                          <strong className="text-slate-900 dark:text-slate-100 text-sm">{currentRecord.tfuCm} cm (Sesuai usia kehamilan)</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Presentasi & Posisi Janin:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentRecord.presentation} ({currentRecord.fetalPosition || 'Puka'})</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Denyut Jantung Janin (DJJ):</span>
                          <strong className="text-emerald-600 dark:text-emerald-400 text-sm">{currentRecord.djjBpm} bpm (Normal teratur)</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Gerakan Janin:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentRecord.fetalMovement || 'Aktif'}</strong>
                        </div>
                      </div>

                      {/* Screenings & Complaints */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2.5">
                        <div className="font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1 flex items-center gap-1.5">
                          <FlaskConical className="w-4 h-4" /> Skrining & Keluhan Utama
                        </div>
                        <div>
                          <span className="text-slate-500 block">Protein Urine / Gula:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentRecord.urineProtein} / {currentRecord.urineGlucose || 'Negatif'}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Kadar Hemoglobin (Hb):</span>
                          <strong className={`text-slate-900 dark:text-slate-100 ${currentRecord.hemoglobinGdl < 11 ? 'text-rose-600 font-bold' : ''}`}>
                            {currentRecord.hemoglobinGdl} g/dL {currentRecord.hemoglobinGdl < 11 ? '(Anemia)' : '(Normal)'}
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Keluhan Utama Ibu:</span>
                          <p className="text-slate-800 dark:text-slate-200 italic mt-0.5">"{currentRecord.complaints}"</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: PREGNANCY CALCULATOR */}
                {profileTab === 'calculator' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-2">
                      <Calculator className="w-4 h-4 text-rose-500" /> Kalkulator Usia Kehamilan & HPL (Rumus Naegele)
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-slate-900 dark:text-slate-100">Input Data Kehamilan Real-time</h4>
                        <div>
                          <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">HPHT (Hari Pertama Haid Terakhir):</label>
                          <input
                            type="date"
                            value={calcHpht}
                            onChange={e => setCalcHpht(e.target.value)}
                            className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">BB Pra-Hamil (kg):</label>
                            <input
                              type="number"
                              value={calcPreWeight}
                              onChange={e => setCalcPreWeight(Number(e.target.value))}
                              className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium"
                            />
                          </div>
                          <div>
                            <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Tinggi Badan (cm):</label>
                            <input
                              type="number"
                              value={calcHeight}
                              onChange={e => setCalcHeight(Number(e.target.value))}
                              className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium"
                            />
                          </div>
                        </div>
                      </div>

                      {calculatedPregnancy && (
                        <div className="p-4 bg-rose-50/80 dark:bg-rose-950/40 rounded-xl border border-rose-200 dark:border-rose-900/50 space-y-3">
                          <h4 className="font-bold text-rose-800 dark:text-rose-300 border-b border-rose-200 dark:border-rose-900 pb-1">Hasil Perhitungan Otomatis</h4>
                          <div className="space-y-1.5">
                            <div className="flex justify-between">
                              <span className="text-slate-600 dark:text-slate-400">Usia Kehamilan:</span>
                              <strong className="text-rose-700 dark:text-rose-300 text-sm font-extrabold">{calculatedPregnancy.weeks} Minggu {calculatedPregnancy.days} Hari</strong>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600 dark:text-slate-400">Hari Ke- :</span>
                              <strong className="text-slate-900 dark:text-slate-100 font-mono">{calculatedPregnancy.totalDays} Hari sejak HPHT</strong>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600 dark:text-slate-400">Kategori Trimester:</span>
                              <strong className="text-slate-900 dark:text-slate-100">Trimester {calculatedPregnancy.trimester}</strong>
                            </div>
                            <div className="flex justify-between border-t border-rose-200 dark:border-rose-900 pt-1.5">
                              <span className="text-slate-600 dark:text-slate-400 font-bold">HPL Perkiraan Lahir:</span>
                              <strong className="text-rose-800 dark:text-rose-200 text-sm font-extrabold font-mono">{calculatedPregnancy.hplFormatted}</strong>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600 dark:text-slate-400">IMT Pra-Hamil (BMI):</span>
                              <strong className="text-slate-900 dark:text-slate-100">{calculatedPregnancy.bmi} kg/m²</strong>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600 dark:text-slate-400">Rekomendasi Kenaikan BB:</span>
                              <strong className="text-emerald-700 dark:text-emerald-400">{calculatedPregnancy.targetWeightGain}</strong>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 3: PENILAIAN RISIKO KEHAMILAN KSPR */}
                {profileTab === 'risk' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                        Skor Kartu Pudji Rochjati (KSPR) & Faktor Risiko Kehamilan
                      </h3>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        Total Skor KSPR: {currentRecord.ksprScore} ({currentRecord.riskCategory})
                      </span>
                    </div>

                    <div className="space-y-2">
                      <p className="text-slate-600 dark:text-slate-400">Faktor Risiko Terdeteksi pada Pasien Ini:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {currentRecord.riskFactors.map((factor, idx) => (
                          <div key={idx} className="p-2.5 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-900/50 flex items-center gap-2 text-amber-900 dark:text-amber-200 font-medium">
                            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>{factor}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: GRAFIK PERKEMBANGAN KEHAMILAN */}
                {profileTab === 'charts' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Grafik Perkembangan Berat Badan, TFU & Tekanan Darah Ibu Hamil
                    </h3>

                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={growthChartData}>
                          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                          <XAxis dataKey="week" />
                          <YAxis yAxisId="left" />
                          <YAxis yAxisId="right" orientation="right" />
                          <Tooltip />
                          <Legend />
                          <Line yAxisId="left" type="monotone" dataKey="weightKg" name="Berat Badan (kg)" stroke="#e11d48" strokeWidth={2.5} />
                          <Line yAxisId="left" type="monotone" dataKey="tfuCm" name="Tinggi Fundus / TFU (cm)" stroke="#0284c7" strokeWidth={2} />
                          <Line yAxisId="right" type="monotone" dataKey="bpSystolic" name="TD Sistolik (mmHg)" stroke="#d97706" strokeWidth={2} strokeDasharray="5 5" />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {/* TAB 5: E-RESEP */}
                {profileTab === 'prescriptions' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      e-Resep Suplemen Kehamilan & Penanganan Medis
                    </h3>

                    <div className="space-y-2">
                      {currentRecord.prescriptions.map((p, idx) => (
                        <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                          <div>
                            <div className="font-bold text-slate-900 dark:text-slate-100">{p.drugName}</div>
                            <div className="text-[11px] text-slate-500">
                              Dosis: <strong>{p.dosage}</strong> | Aturan: <strong>{p.frequency}</strong> | Jumlah: <strong>{p.quantity}</strong>
                            </div>
                            <div className="text-[10px] text-rose-600 dark:text-rose-400 mt-0.5">Catatan: {p.notes}</div>
                          </div>
                          <span className="px-2 py-0.5 bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 rounded text-[10px] font-bold">
                            e-Resep Terbit
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 6: LABORATORIUM PPIA */}
                {profileTab === 'lab' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Hasil Skrining Laboratorium PPIA (Triple Eliminasi & Urine)
                    </h3>

                    <div className="space-y-2">
                      {currentRecord.labRequests.map((lab, idx) => (
                        <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                          <div>
                            <div className="font-bold text-slate-900 dark:text-slate-100">{lab.testName}</div>
                            <div className="text-[11px] text-slate-500">Kategori: {lab.category}</div>
                          </div>
                          <div className="text-right">
                            <span className="font-extrabold text-slate-900 dark:text-slate-100 block">{lab.result || 'Belum Ada Result'}</span>
                            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded text-[9px] font-bold">
                              {lab.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 7: RENCANA PERSALINAN P4K */}
                {profileTab === 'p4k' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-2">
                      <Building className="w-4 h-4 text-rose-500" /> Program Perencanaan Persalinan & Pencegahan Komplikasi (P4K)
                    </h3>

                    {currentRecord.deliveryPlan ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-rose-50/50 dark:bg-rose-950/20 p-4 rounded-xl border border-rose-200 dark:border-rose-900/40">
                        <div>
                          <span className="text-slate-500 block">Tempat Persalinan:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentRecord.deliveryPlan.place}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Pendamping Persalinan:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentRecord.deliveryPlan.helper}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Transportasi Persalinan:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentRecord.deliveryPlan.transportation}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Calon Donor Darah:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentRecord.deliveryPlan.bloodDonor}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Jaminan / Pembiayaan:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentRecord.deliveryPlan.funding}</strong>
                        </div>
                      </div>
                    ) : (
                      <p className="text-slate-500">Rencana P4K belum diisi.</p>
                    )}
                  </div>
                )}

                {/* TAB 8: EDUKASI BUKU KIA */}
                {profileTab === 'education' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Checklist Edukasi Kesehatan Ibu & Anak (Buku KIA Digital)
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {Object.entries(currentRecord.educationChecklist).map(([topic, completed]) => (
                        <div
                          key={topic}
                          onClick={() => handleToggleEducation(topic)}
                          className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                            completed
                              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 text-emerald-900 dark:text-emerald-200'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <span className="font-medium">{topic}</span>
                          {completed ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border border-slate-300 dark:border-slate-600" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 9: TIMELINE KUNJUNGAN K1-K6 */}
                {profileTab === 'timeline' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Timeline Riwayat Kunjungan Kehamilan (K1 - K6)
                    </h3>

                    <div className="relative border-l-2 border-rose-300 dark:border-rose-800 ml-4 space-y-6">
                      {[
                        { title: 'Kunjungan K1 (Trimester 1)', date: '2025-12-05', note: 'Pemeriksaan awal, Skrining USG awal & PPIA.' },
                        { title: 'Kunjungan K2 (Trimester 2)', date: '2026-03-12', note: 'Pemantauan TFU & Suplemen Tablet Fe.' },
                        { title: 'Kunjungan K3 (Trimester 2)', date: '2026-05-18', note: 'Pemeriksaan rutin, TD normal, DJJ teratur.' },
                        { title: 'Kunjungan K4 (Trimester 3 - Saat Ini)', date: currentRecord.visitDate, note: currentRecord.complaints },
                        { title: 'Kunjungan K5 (Terjadwal Next)', date: currentRecord.nextAppointmentDate, note: 'Rencana persiapan persalinan P4K.' },
                        { title: 'Kunjungan K6 (Mendekati HPL)', date: currentRecord.hpl, note: 'Evaluasi akhir sebelum persalinan.' },
                      ].map((t, idx) => (
                        <div key={idx} className="relative pl-6">
                          <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center text-[9px] font-bold">
                            {idx + 1}
                          </div>
                          <div className="font-bold text-slate-900 dark:text-slate-100">{t.title}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{t.date}</div>
                          <p className="text-slate-600 dark:text-slate-300 mt-0.5">{t.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 10: SMART AI INSIGHT */}
                {profileTab === 'ai-assistant' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-rose-500" /> Analisis Klinik AI Kehamilan (Smart Decision Support)
                      </h3>
                      <span className="px-2.5 py-0.5 bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 rounded-full font-bold">
                        BidanSmart AI v4.2
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-900/50">
                        <div className="font-bold text-amber-900 dark:text-amber-200 mb-1 flex items-center gap-1.5">
                          <AlertTriangle className="w-4 h-4 text-amber-600" /> Deteksi Dini Risiko Preeklampsia
                        </div>
                        <p className="text-amber-800 dark:text-amber-300">
                          Tekanan darah pasien {currentRecord.bpSystolic}/{currentRecord.bpDiastolic} mmHg. Disarankan pemeriksaan ulang Protein Urine pada kunjungan berikutnya dan pengawasan ketat tanda bahaya nyeri ulu hati atau pandangan kabur.
                        </p>
                      </div>

                      <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-xl border border-blue-200 dark:border-blue-900/50">
                        <div className="font-bold text-blue-900 dark:text-blue-200 mb-1 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-blue-600" /> Rekomendasi Suplemen & Edukasi
                        </div>
                        <p className="text-blue-800 dark:text-blue-300">
                          Ibu memasuki usia kehamilan {currentRecord.gestationalWeeks} minggu. Kepatuhan konsumsi Tablet Tambah Darah (Fe) baik. Rekomendasikan stimulasi edukasi ASI Eksklusif dan Inisiasi Menyusu Dini (IMD).
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="p-8 text-center text-slate-500">Pilih pasien untuk melihat detail rekam medis ANC.</div>
          )}
        </div>
      </div>

      {/* Calculator Modal */}
      {isCalculatorOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-rose-500" /> Kalkulator HPL & Usia Kehamilan
              </h3>
              <button onClick={() => setIsCalculatorOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Pilih HPHT (Hari Pertama Haid Terakhir):</label>
                <input
                  type="date"
                  value={calcHpht}
                  onChange={e => setCalcHpht(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium"
                />
              </div>

              {calculatedPregnancy && (
                <div className="p-4 bg-rose-50 dark:bg-rose-950/40 rounded-xl border border-rose-200 dark:border-rose-900 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Usia Kehamilan:</span>
                    <strong className="text-rose-600 text-sm">{calculatedPregnancy.weeks} Mgg {calculatedPregnancy.days} Hari</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Hari Perkiraan Lahir (HPL):</span>
                    <strong className="text-slate-900 dark:text-slate-100 font-mono">{calculatedPregnancy.hplFormatted}</strong>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setIsCalculatorOpen(false)}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reminder WhatsApp Simulation Modal */}
      {isReminderModalOpen && currentRecord && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Send className="w-4 h-4 text-emerald-600" /> Kirim WhatsApp Reminder Kontrol ANC
              </h3>
              <button onClick={() => setIsReminderModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-900 text-xs text-slate-800 dark:text-slate-200 space-y-2">
              <div className="font-bold text-emerald-800 dark:text-emerald-300">Draft Pesan WhatsApp Otomatis:</div>
              <p className="italic font-mono text-[11px] leading-relaxed">
                "Halo {currentRecord.patientName}, mengingatkan jadwal kontrol pemeriksaan kehamilan ANC berikutnya pada tanggal *{currentRecord.nextAppointmentDate}* di {currentRecord.clinicBranch} bersama {currentRecord.midwifeName}. Mohon membawa Buku KIA. Terima kasih!"
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsReminderModalOpen(false)}
                className="px-3 py-1.5 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  setIsReminderModalOpen(false);
                  if (onShowToast) onShowToast('Pesan WhatsApp Terkirim', `Reminder kontrol ANC dikirim ke HP ${currentRecord.patientName}`, 'success');
                }}
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md shadow-emerald-600/20"
              >
                Kirim Sekarang
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Print Document Modal */}
      {isPrintModalOpen && currentRecord && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-xl w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Printer className="w-5 h-5 text-rose-500" /> Cetak Dokumen Rekam Medis ANC
              </h3>
              <button onClick={() => setIsPrintModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <label className="block font-bold text-slate-700 dark:text-slate-300">Pilih Format Dokumen:</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'kartu', label: 'Kartu ANC / Buku KIA' },
                  { id: 'resume', label: 'Resume Medis Hamil' },
                  { id: 'grafik', label: 'Grafik Kehamilan' },
                  { id: 'p4k', label: 'Stiker P4K Persalinan' },
                ].map(d => (
                  <button
                    key={d.id}
                    onClick={() => setPrintDocType(d.id as any)}
                    className={`p-3 rounded-xl border font-bold text-left transition-all ${
                      printDocType === d.id
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>

              {/* Preview Box */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 space-y-1">
                <div className="font-bold border-b border-slate-200 dark:border-slate-700 pb-1">
                  Preview Header: KLINIK PRATAMA KEBIDANAN SITI NURHALIZA
                </div>
                <div>Pasien: <strong>{currentRecord.patientName}</strong> ({currentRecord.rmNumber})</div>
                <div>Usia Kehamilan: <strong>{currentRecord.gestationalWeeks} Minggu</strong> | HPL: <strong>{currentRecord.hpl}</strong></div>
                <div>Skor KSPR: <strong>{currentRecord.ksprScore} ({currentRecord.riskCategory})</strong></div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setIsPrintModalOpen(false)}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  window.print();
                  setIsPrintModalOpen(false);
                }}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-600/30"
              >
                Cetak Dokumen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

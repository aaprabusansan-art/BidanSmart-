import React, { useState, useMemo } from 'react';
import {
  Hospital,
  Sparkles,
  PlusCircle,
  Clock,
  Heart,
  Droplets,
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  TrendingUp,
  Baby,
  FileText,
  Printer,
  Send,
  Pill,
  Building,
  Search,
  Filter,
  User,
  ShieldAlert,
  Eye,
  Edit,
  BarChart2,
  Layers,
  Syringe,
  Download,
  AlertCircle,
  RefreshCw,
  Award,
  Stethoscope,
  UserCheck,
  UserPlus,
  Calendar,
  Bed,
  CheckSquare,
  Activity,
  ArrowRight,
  ClipboardList,
  ChevronRight,
  X,
  Share2,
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

import { NavView, Patient, QueueItem } from '../types';

interface MaternityInpatientViewProps {
  patients?: Patient[];
  queues?: QueueItem[];
  onNavigate?: (view: NavView) => void;
  onShowToast?: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

export interface InpatientBed {
  id: string;
  roomName: string;
  roomClass: 'VVIP' | 'VIP' | 'Kelas 1' | 'Kelas 2' | 'Kelas 3' | 'Isolasi Nifas';
  bedNumber: string;
  status: 'Terisi' | 'Kosong' | 'Dibersihkan' | 'Maintenance' | 'Dipesan';
  currentPatientName?: string;
  currentRmNumber?: string;
  admissionDate?: string;
  dailyRateRp: number;
}

export interface DailyObservationRecord {
  id: string;
  date: string;
  time: string;
  performerName: string;
  performerRole: 'Dokter' | 'Bidan' | 'Perawat';
  vitals: {
    bpSystolic: number;
    bpDiastolic: number;
    pulseRate: number;
    temperatureC: number;
    respirationRate: number;
    spo2Percent: number;
  };
  maternalStatus: {
    consciousness: 'Compos Mentis' | 'Apatis' | 'Somnolen';
    painScale: number; // 0 - 10
    lochiaType: 'Lokia Rubra (Merah)' | 'Lokia Serosa (Kuning)' | 'Lokia Alba (Putih)' | 'Lokia Purulenta (Berbau/Infeksi)';
    bleedingEstimateMl: number;
    uterineContraction: 'Keras / Baik' | 'Lembek / Atonia';
    tfuLevel: 'Setinggi Pusat' | '1 Jari Bawah Pusat' | '2 Jari Bawah Pusat' | '3 Jari Bawah Pusat' | 'Tidak Teraba';
    woundCondition: 'Luka Perineum Baik' | 'Luka SC Kering/Bersih' | 'Kemerahan/REEDA High' | 'Bengkak/Nyeri';
    urinationStatus: 'BAK Spontan Lancar' | 'Terpasang Kateter Urine' | 'Retensi Urine';
    defecationStatus: 'Sudah BAB' | 'Belum BAB (Konstipasi)';
    lactationStatus: 'ASI Keluar Lancar (Colostrum)' | 'ASI Sedikit / Menetas' | 'Pembengkakan Payudara (Engorgement)';
    breastCondition: 'Puting Normal, Tidak Lecet' | 'Puting Lecet / Perih' | 'Payudara Kencang';
    edemaStatus: 'Negatif' | 'Edema Tungkai +1' | 'Edema Tungkai +2';
    mobilizationStatus: 'Tirah Baring / Bedrest' | 'Duduk di Tempat Tidur' | 'Jalan Sendiri ke Kamar Mandi';
    notes: string;
  };
}

export interface InpatientSoap {
  id: string;
  timestamp: string;
  authorName: string;
  authorRole: 'Dokter Sp.OG' | 'Bidan Penanggung Jawab' | 'Bidan Jaga';
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
}

export interface InpatientSession {
  id: string;
  patientId: string;
  patientName: string;
  rmNumber: string;
  nik: string;
  age: number;
  phone: string;
  husbandName: string;
  gpa: string;
  gestationalWeeks?: number;
  postpartumDay: number; // Hari Ke-1, Hari Ke-2, dst
  deliveryType: 'Postpartum APN Normal' | 'Postpartum SC' | 'Antepartum Observasi Preeklampsia' | 'Postpartum Perdarahan / Tindakan';
  admissionDate: string;
  admissionTime: string;
  admissionSource: 'VK Persalinan' | 'Poliklinik ANC' | 'IGD Kebidanan' | 'Rujukan Luar';
  roomClass: 'VVIP' | 'VIP' | 'Kelas 1' | 'Kelas 2' | 'Kelas 3' | 'Isolasi Nifas';
  roomName: string;
  bedName: string;
  dpjpDoctor: string;
  primaryMidwife: string;
  guarantor: 'BPJS Kesehatan' | 'Mandiri / Tunai' | 'Asuransi Swasta';
  status: 'Dirawat' | 'Observasi Khusus' | 'Risiko Tinggi' | 'Siap Pulang' | 'Pulang' | 'Dirujuk PONEK';
  riskCategory: 'Rendah' | 'Tinggi' | 'Sangat Tinggi';
  riskFactors: string[];
  initialDiagnosis: string;
  finalDiagnosisIcd10?: { code: string; name: string }[];
  
  // Daily Observations & SOAP
  observations: DailyObservationRecord[];
  soapNotes: InpatientSoap[];

  // Procedures & Billing
  procedures: { id: string; date: string; name: string; performer: string; feeRp: number }[];
  
  // Prescriptions & Labs
  prescriptions: { id: string; drugName: string; dosage: string; frequency: string; status: 'Disiapkan' | 'Diserahkan' | 'Selesai' }[];
  labRequests: { id: string; testName: string; result?: string; status: 'Menunggu' | 'Diproses' | 'Selesai' }[];

  // Internal Consultations
  consultations: { specialist: string; reason: string; answer?: string; status: 'Diminta' | 'Selesai' }[];

  // Education Checklist
  educationChecklist: {
    lactationTechnique: boolean;
    maternalNutrition: boolean;
    woundCarePerineumSC: boolean;
    gradualMobilization: boolean;
    postpartumWarningSigns: boolean;
    postpartumContraception: boolean;
    followUpControlSchedule: boolean;
  };

  // Discharge Planning
  dischargeInfo?: {
    dischargeDate?: string;
    dischargeTime?: string;
    dischargeCondition: 'Sembuh / Membaik' | 'Rujukan PONEK' | 'Atas Permintaan Sendiri (APS)';
    summaryOfCare: string;
    dischargeMedications: string;
    followUpControlDate: string;
    doctorApproval: boolean;
  };

  aiAlert?: string;
  clinicBranch: string;
}

const INITIAL_INPATIENT_BEDS: InpatientBed[] = [
  { id: 'BED-VIP-01', roomName: 'Kamar Mawar 101', roomClass: 'VIP', bedNumber: 'Bed A', status: 'Terisi', currentPatientName: 'Ibu Dewi Rahmawati', currentRmNumber: 'RM-2026-0101', admissionDate: '2026-07-31', dailyRateRp: 750000 },
  { id: 'BED-VIP-02', roomName: 'Kamar Mawar 102', roomClass: 'VIP', bedNumber: 'Bed A', status: 'Kosong', dailyRateRp: 750000 },
  { id: 'BED-K1-01', roomName: 'Kamar Melati 201', roomClass: 'Kelas 1', bedNumber: 'Bed A', status: 'Terisi', currentPatientName: 'Ibu Ratna Juwita', currentRmNumber: 'RM-2026-0108', admissionDate: '2026-07-30', dailyRateRp: 450000 },
  { id: 'BED-K1-02', roomName: 'Kamar Melati 201', roomClass: 'Kelas 1', bedNumber: 'Bed B', status: 'Terisi', currentPatientName: 'Ibu Siti Aminah', currentRmNumber: 'RM-2026-0112', admissionDate: '2026-07-31', dailyRateRp: 450000 },
  { id: 'BED-K2-01', roomName: 'Kamar Anggrek 301', roomClass: 'Kelas 2', bedNumber: 'Bed A', status: 'Kosong', dailyRateRp: 300000 },
  { id: 'BED-K2-02', roomName: 'Kamar Anggrek 301', roomClass: 'Kelas 2', bedNumber: 'Bed B', status: 'Dibersihkan', dailyRateRp: 300000 },
  { id: 'BED-ISO-01', roomName: 'Kamar Flamboyan Isolasi', roomClass: 'Isolasi Nifas', bedNumber: 'Bed A', status: 'Terisi', currentPatientName: 'Ibu Maria Ulfa', currentRmNumber: 'RM-2026-0105', admissionDate: '2026-07-31', dailyRateRp: 600000 },
];

const INITIAL_INPATIENT_SESSIONS: InpatientSession[] = [
  {
    id: 'RANAP-2026-001',
    patientId: 'P-001',
    patientName: 'Ibu Dewi Rahmawati',
    rmNumber: 'RM-2026-0101',
    nik: '3271044408960001',
    age: 28,
    phone: '081298765432',
    husbandName: 'Bpk. Rizky Pratama',
    gpa: 'P1A0 Postpartum APN',
    postpartumDay: 1,
    deliveryType: 'Postpartum APN Normal',
    admissionDate: '2026-07-31',
    admissionTime: '10:30',
    admissionSource: 'VK Persalinan',
    roomClass: 'VIP',
    roomName: 'Kamar Mawar 101',
    bedName: 'Bed A',
    dpjpDoctor: 'dr. Budi Santoso, Sp.OG',
    primaryMidwife: 'Bidan Hjh. Siti Nurhaliza, S.ST',
    guarantor: 'BPJS Kesehatan',
    status: 'Dirawat',
    riskCategory: 'Rendah',
    riskFactors: ['Postpartum H-1', 'Laserasi Perineum Derajat I'],
    initialDiagnosis: 'P1A0 Post Partum Spontan APN Hari Ke-1',
    finalDiagnosisIcd10: [
      { code: 'O80.0', name: 'Spontaneous Delivery Single Live Born' },
      { code: 'Z39.0', name: 'Postpartum Care and Examination Immediately After Delivery' },
    ],
    observations: [
      {
        id: 'OBS-01',
        date: '2026-07-31',
        time: '14:00',
        performerName: 'Bidan Hjh. Siti Nurhaliza',
        performerRole: 'Bidan',
        vitals: { bpSystolic: 120, bpDiastolic: 80, pulseRate: 82, temperatureC: 36.7, respirationRate: 18, spo2Percent: 99 },
        maternalStatus: {
          consciousness: 'Compos Mentis',
          painScale: 3,
          lochiaType: 'Lokia Rubra (Merah)',
          bleedingEstimateMl: 50,
          uterineContraction: 'Keras / Baik',
          tfuLevel: '2 Jari Bawah Pusat',
          woundCondition: 'Luka Perineum Baik',
          urinationStatus: 'BAK Spontan Lancar',
          defecationStatus: 'Belum BAB (Konstipasi)',
          lactationStatus: 'ASI Keluar Lancar (Colostrum)',
          breastCondition: 'Puting Normal, Tidak Lecet',
          edemaStatus: 'Negatif',
          mobilizationStatus: 'Jalan Sendiri ke Kamar Mandi',
          notes: 'Pasien tampak segar, sudah bisa jalan ke toilet. Colostrum keluar lancar, bayi menyusu aktif.',
        },
      },
    ],
    soapNotes: [
      {
        id: 'SOAP-01',
        timestamp: '2026-07-31 15:00',
        authorName: 'dr. Budi Santoso, Sp.OG',
        authorRole: 'Dokter Sp.OG',
        subjective: 'Ibu mengeluh sedikit mulas saat menyusui (afterpains), luka jahitan terasa agak perih saat duduk.',
        objective: 'KU Baik, CM. TD 120/80 mmHg, N 82 x/m, S 36.7C, RR 18 x/m. TFU 2 jari bawah pusat, kontraksi keras. Lokia rubra +50 ml. Perineum luka terawat, tidak ada hematoma.',
        assessment: 'P1A0 Postpartum Spontan APN Hari Ke-1 dalam kondisi stabil.',
        plan: 'Terapi dilanjutkan: Amoxicillin 3x500mg, Asam Mefenamat 3x500mg, Vit A 200.000 IU. Edukasi mobilisasi & laktasi. Rencana pulang besok.',
      },
    ],
    procedures: [
      { id: 'PROC-01', date: '2026-07-31', name: 'Visit Dokter Spesialis Kebidanan (Sp.OG)', performer: 'dr. Budi Santoso, Sp.OG', feeRp: 175000 },
      { id: 'PROC-02', date: '2026-07-31', name: 'Asuhan Kebidanan Rawat Inap Nifas 24 Jam', performer: 'Bidan Hjh. Siti Nurhaliza', feeRp: 120000 },
      { id: 'PROC-03', date: '2026-07-31', name: 'Edukasi Bimbingan Laktasi & IMD Terpadu', performer: 'Bidan Hjh. Siti Nurhaliza', feeRp: 50000 },
    ],
    prescriptions: [
      { id: 'RX-01', drugName: 'Amoxicillin 500mg', dosage: '500 mg', frequency: '3x1 Hari', status: 'Diserahkan' },
      { id: 'RX-02', drugName: 'Asam Mefenamat 500mg', dosage: '500 mg', frequency: '3x1 Hari', status: 'Diserahkan' },
      { id: 'RX-03', drugName: 'Vitamin A 200.000 IU', dosage: '1 Kapsul', frequency: '1x1 (Dosis 2)', status: 'Diserahkan' },
    ],
    labRequests: [
      { id: 'LAB-01', testName: 'Hemoglobin Postpartum Rapid', result: '11.8 g/dL', status: 'Selesai' },
    ],
    consultations: [
      { specialist: 'Ahli Gizi Klinik', reason: 'Konseling nutrisi pelancar ASI & tinggi protein pasca melahirkan', answer: 'Menu tinggi protein (telur, ikan, tahu) dan asupan cairan min 3 liter/hari direkomendasikan.', status: 'Selesai' },
    ],
    educationChecklist: {
      lactationTechnique: true,
      maternalNutrition: true,
      woundCarePerineumSC: true,
      gradualMobilization: true,
      postpartumWarningSigns: true,
      postpartumContraception: false,
      followUpControlSchedule: true,
    },
    dischargeInfo: {
      dischargeDate: '2026-08-01',
      dischargeTime: '10:00',
      dischargeCondition: 'Sembuh / Membaik',
      summaryOfCare: 'Pasien rawat inap 24 jam post melahirkan spontan APN. Involusi uterus baik, luka perineum bersih, laktasi lancar.',
      dischargeMedications: 'Amoxicillin 3x500mg (5 hari), Asam Mefenamat 3x500mg (jika nyeri), Tablet Tambah Darah 1x1.',
      followUpControlDate: '2026-08-07',
      doctorApproval: true,
    },
    aiAlert: 'Kondisi postpartum stabil. Kontraksi uterus keras, involusi sesuai target. Siap untuk discharge planning besok pagi.',
    clinicBranch: 'Cabang Utama Kebayoran',
  },
  {
    id: 'RANAP-2026-002',
    patientId: 'P-008',
    patientName: 'Ibu Ratna Juwita',
    rmNumber: 'RM-2026-0108',
    nik: '3271042203940002',
    age: 32,
    phone: '081311223344',
    husbandName: 'Bpk. Hendra Wijaya',
    gpa: 'P2A0 Postpartum SC',
    postpartumDay: 2,
    deliveryType: 'Postpartum SC',
    admissionDate: '2026-07-30',
    admissionTime: '09:00',
    admissionSource: 'VK Persalinan',
    roomClass: 'Kelas 1',
    roomName: 'Kamar Melati 201',
    bedName: 'Bed A',
    dpjpDoctor: 'dr. Budi Santoso, Sp.OG',
    primaryMidwife: 'Bidan Ratna Sari, Amd.Keb',
    guarantor: 'Mandiri / Tunai',
    status: 'Observasi Khusus',
    riskCategory: 'Tinggi',
    riskFactors: ['Post SC Hari Ke-2', 'Riwayat Preeklampsia Ringan'],
    initialDiagnosis: 'P2A0 Post Sectio Caesarea Hari Ke-2 ec Induksi Gagal',
    finalDiagnosisIcd10: [
      { code: 'O82.0', name: 'Delivery by Elective Caesarean Section' },
      { code: 'Z39.0', name: 'Postpartum Care' },
    ],
    observations: [
      {
        id: 'OBS-02',
        date: '2026-07-31',
        time: '08:00',
        performerName: 'Bidan Ratna Sari',
        performerRole: 'Bidan',
        vitals: { bpSystolic: 135, bpDiastolic: 85, pulseRate: 84, temperatureC: 36.8, respirationRate: 20, spo2Percent: 98 },
        maternalStatus: {
          consciousness: 'Compos Mentis',
          painScale: 4,
          lochiaType: 'Lokia Rubra (Merah)',
          bleedingEstimateMl: 30,
          uterineContraction: 'Keras / Baik',
          tfuLevel: '2 Jari Bawah Pusat',
          woundCondition: 'Luka SC Kering/Bersih',
          urinationStatus: 'BAK Spontan Lancar',
          defecationStatus: 'Sudah BAB',
          lactationStatus: 'ASI Keluar Lancar (Colostrum)',
          breastCondition: 'Puting Normal, Tidak Lecet',
          edemaStatus: 'Negatif',
          mobilizationStatus: 'Jalan Sendiri ke Kamar Mandi',
          notes: 'Aff kateter urine jam 06:00, sudah BAK spontan. Balutan luka SC kering, tidak ada rembesan darah.',
        },
      },
    ],
    soapNotes: [
      {
        id: 'SOAP-02',
        timestamp: '2026-07-31 09:00',
        authorName: 'dr. Budi Santoso, Sp.OG',
        authorRole: 'Dokter Sp.OG',
        subjective: 'Nyeri luka operasi berkurang, sudah bisa jalan pelan ke kamar mandi.',
        objective: 'TD 135/85 mmHg, N 84, S 36.8C. Perut supel, TFU 2 jari bawah pusat. Luka SC kering, kassa bersih.',
        assessment: 'P2A0 Post SC H-2 kondisi membaik.',
        plan: 'Ganti perban kassa dengan kassa steril waterproof. Boleh mobilisasi aktif. Boleh pulang besok jika TD tetap <140/90.',
      },
    ],
    procedures: [
      { id: 'PROC-10', date: '2026-07-31', name: 'Ganti Balutan / Rawat Luka SC Steril Waterproof', performer: 'Bidan Ratna Sari', feeRp: 95000 },
      { id: 'PROC-11', date: '2026-07-31', name: 'Aff Kateter Urine (Pelepasan Dower Catheter)', performer: 'Bidan Ratna Sari', feeRp: 40000 },
    ],
    prescriptions: [
      { id: 'RX-10', drugName: 'Cefadroxil 500mg', dosage: '500 mg', frequency: '2x1 Hari', status: 'Diserahkan' },
      { id: 'RX-11', drugName: 'Ketoprofen Suppositoria 100mg', dosage: '100 mg', frequency: 'PRN Nyeri', status: 'Diserahkan' },
    ],
    labRequests: [
      { id: 'LAB-10', testName: 'Darah Lengkap & Leukosit Post SC', result: 'Hb 11.2 g/dL, Leukosit 9.800 /uL', status: 'Selesai' },
    ],
    consultations: [],
    educationChecklist: {
      lactationTechnique: true,
      maternalNutrition: true,
      woundCarePerineumSC: true,
      gradualMobilization: true,
      postpartumWarningSigns: true,
      postpartumContraception: true,
      followUpControlSchedule: true,
    },
    aiAlert: 'Luka SC kering dan bersih, mobilisasi aktif. Monitoring TD per 8 jam karena riwayat preeklampsia ringan.',
    clinicBranch: 'Cabang Utama Kebayoran',
  },
];

export const MaternityInpatientView: React.FC<MaternityInpatientViewProps> = ({
  patients = [],
  queues = [],
  onNavigate,
  onShowToast,
}) => {
  // State
  const [beds, setBeds] = useState<InpatientBed[]>(INITIAL_INPATIENT_BEDS);
  const [sessions, setSessions] = useState<InpatientSession[]>(INITIAL_INPATIENT_SESSIONS);
  const [selectedSessionId, setSelectedSessionId] = useState<string>(INITIAL_INPATIENT_SESSIONS[0].id);
  const [activeTab, setActiveTab] = useState<'board' | 'admission' | 'observations' | 'soap' | 'procedures' | 'prescriptions' | 'consults' | 'discharge' | 'ai-analytics'>('board');

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [filterClass, setFilterClass] = useState<string>('ALL');

  // Modals
  const [isNewAdmissionOpen, setIsNewAdmissionOpen] = useState(false);
  const [isNewObsOpen, setIsNewObsOpen] = useState(false);
  const [isBedTransferOpen, setIsBedTransferOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [printDocType, setPrintDocType] = useState<'discharge' | 'resume' | 'surat-kontrol' | 'surat-rujukan'>('discharge');
  const [isAuditTrailOpen, setIsAuditTrailOpen] = useState(false);
  const [analyzingAI, setAnalyzingAI] = useState(false);

  // New Observation Form State
  const [obsForm, setObsForm] = useState({
    time: new Date().toISOString().substring(11, 16),
    bpSystolic: 120,
    bpDiastolic: 80,
    pulseRate: 80,
    temperatureC: 36.6,
    respirationRate: 18,
    spo2Percent: 99,
    consciousness: 'Compos Mentis' as any,
    painScale: 2,
    lochiaType: 'Lokia Rubra (Merah)' as any,
    bleedingEstimateMl: 30,
    uterineContraction: 'Keras / Baik' as any,
    tfuLevel: '2 Jari Bawah Pusat' as any,
    woundCondition: 'Luka Perineum Baik' as any,
    urinationStatus: 'BAK Spontan Lancar' as any,
    defecationStatus: 'Belum BAB (Konstipasi)' as any,
    lactationStatus: 'ASI Keluar Lancar (Colostrum)' as any,
    breastCondition: 'Puting Normal, Tidak Lecet' as any,
    edemaStatus: 'Negatif' as any,
    mobilizationStatus: 'Jalan Sendiri ke Kamar Mandi' as any,
    notes: 'Kondisi umum stabil.',
  });

  // Current Active Session
  const currentSession = useMemo(() => {
    return sessions.find(s => s.id === selectedSessionId) || sessions[0];
  }, [sessions, selectedSessionId]);

  // Executive Dashboard Stats
  const stats = useMemo(() => {
    const todayStr = new Date().toISOString().substring(0, 10);
    const activePatients = sessions.filter(s => s.status !== 'Pulang' && s.status !== 'Dirujuk PONEK').length;
    const admittedToday = sessions.filter(s => s.admissionDate === todayStr).length;
    const dischargedToday = sessions.filter(s => s.dischargeInfo?.dischargeDate === todayStr).length;
    const occupiedBeds = beds.filter(b => b.status === 'Terisi').length;
    const availableBeds = beds.filter(b => b.status === 'Kosong').length;
    const borPercent = Math.round((occupiedBeds / beds.length) * 100);
    const avgLos = 2.1; // Days
    const highRiskCount = sessions.filter(s => s.riskCategory === 'Tinggi' || s.riskCategory === 'Sangat Tinggi').length;
    const readyDischarge = sessions.filter(s => s.status === 'Siap Pulang').length;
    const referrals = sessions.filter(s => s.status === 'Dirujuk PONEK').length;

    return {
      activePatients,
      admittedToday,
      dischargedToday,
      occupiedBeds,
      availableBeds,
      borPercent,
      avgLos,
      highRiskCount,
      readyDischarge,
      referrals,
    };
  }, [sessions, beds]);

  // Filtered Sessions
  const filteredSessions = useMemo(() => {
    return sessions.filter(s => {
      const matchSearch =
        s.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.rmNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.roomName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.dpjpDoctor.toLowerCase().includes(searchQuery.toLowerCase());

      const matchStatus = filterStatus === 'ALL' || s.status === filterStatus;
      const matchClass = filterClass === 'ALL' || s.roomClass === filterClass;

      return matchSearch && matchStatus && matchClass;
    });
  }, [sessions, searchQuery, filterStatus, filterClass]);

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState([
    { id: 'AUD-RANAP-01', action: 'ADMISSION_INPATIENT', user: 'Bidan Hjh. Siti Nurhaliza', timestamp: '2026-07-31 10:30', details: 'Admission Inpatient Ny. Dewi Rahmawati ke Kamar Mawar 101 VIP Bed A' },
    { id: 'AUD-RANAP-02', action: 'DAILY_OBSERVATION_ADD', user: 'Bidan Hjh. Siti Nurhaliza', timestamp: '2026-07-31 14:00', details: 'Input Observasi Harian Postpartum Jam 14:00' },
    { id: 'AUD-RANAP-03', action: 'SOAP_DOCTOR_SAVE', user: 'dr. Budi Santoso, Sp.OG', timestamp: '2026-07-31 15:00', details: 'Input Progress Note SOAP Dokter DPJP' },
  ]);

  const addAudit = (action: string, details: string) => {
    setAuditLogs(prev => [
      {
        id: `AUD-RANAP-${Date.now()}`,
        action,
        user: 'User Penanggung Jawab Ranap',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        details,
      },
      ...prev,
    ]);
  };

  // Add Daily Observation Handler
  const handleSaveObservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentSession) return;

    const newObs: DailyObservationRecord = {
      id: `OBS-${Date.now()}`,
      date: new Date().toISOString().substring(0, 10),
      time: obsForm.time,
      performerName: 'Bidan Jaga VK & Ranap',
      performerRole: 'Bidan',
      vitals: {
        bpSystolic: Number(obsForm.bpSystolic),
        bpDiastolic: Number(obsForm.bpDiastolic),
        pulseRate: Number(obsForm.pulseRate),
        temperatureC: Number(obsForm.temperatureC),
        respirationRate: Number(obsForm.respirationRate),
        spo2Percent: Number(obsForm.spo2Percent),
      },
      maternalStatus: {
        consciousness: obsForm.consciousness,
        painScale: Number(obsForm.painScale),
        lochiaType: obsForm.lochiaType,
        bleedingEstimateMl: Number(obsForm.bleedingEstimateMl),
        uterineContraction: obsForm.uterineContraction,
        tfuLevel: obsForm.tfuLevel,
        woundCondition: obsForm.woundCondition,
        urinationStatus: obsForm.urinationStatus,
        defecationStatus: obsForm.defecationStatus,
        lactationStatus: obsForm.lactationStatus,
        breastCondition: obsForm.breastCondition,
        edemaStatus: obsForm.edemaStatus,
        mobilizationStatus: obsForm.mobilizationStatus,
        notes: obsForm.notes,
      },
    };

    setSessions(prev =>
      prev.map(s => (s.id === currentSession.id ? { ...s, observations: [newObs, ...s.observations] } : s))
    );

    addAudit('DAILY_OBSERVATION_ADD', `Catat observasi harian jam ${obsForm.time} untuk ${currentSession.patientName}`);
    setIsNewObsOpen(false);
    if (onShowToast) onShowToast('Observasi Disimpan', `Pencatatan observasi postpartum jam ${obsForm.time} berhasil ditambahkan.`);
  };

  // Trigger AI Analysis
  const handleTriggerAI = async () => {
    setAnalyzingAI(true);
    setTimeout(() => {
      setAnalyzingAI(false);
      addAudit('AI_INPATIENT_ANALYZE', `Menjalankan AI Clinical Insight Rawat Inap untuk ${currentSession?.patientName}`);
      if (onShowToast) onShowToast('Analisis AI Inpatient Selesai', 'Rekomendasi pemantauan involusi uterus, risiko infeksi & kesiapan discharge berhasil diproses.');
    }, 1000);
  };

  return (
    <div id="view-maternity-inpatient" className="space-y-6 pb-16">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-emerald-800/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/30 flex items-center gap-1">
                <Hospital className="w-3.5 h-3.5" /> Sprint 11 Smart Maternity Inpatient Management
              </span>
              <span className="px-2.5 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/30 flex items-center gap-1">
                <Bed className="w-3.5 h-3.5" /> Room & Bed Management
              </span>
              <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded-full border border-amber-500/30 flex items-center gap-1">
                <FileCheck2 className="w-3.5 h-3.5" /> Discharge Planning
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Smart Rawat Inap Ibu (Maternity Inpatient)
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Sistem Ruang Rawat Inap Kebidanan Terpadu: Board Kamar & Bed, Observasi Harian Postpartum/Antepartum, SOAP Harian, e-Resep, Lab, Consultation, Patient Education Checklist, dan Discharge Planning.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsNewAdmissionOpen(true)}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" /> Admission Inpatient Baru
            </button>
            <button
              onClick={handleTriggerAI}
              disabled={analyzingAI}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Sparkles className={`w-4 h-4 text-amber-400 ${analyzingAI ? 'animate-spin' : ''}`} />
              {analyzingAI ? 'Menganalisis...' : 'Analisis AI Ranap'}
            </button>
            <button
              onClick={() => setIsPrintModalOpen(true)}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4 text-slate-300" /> Cetak Summary
            </button>
          </div>
        </div>
      </div>

      {/* 10 Dashboard Metric Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
        {[
          { label: 'Pasien Inpatient Aktif', val: stats.activePatients, icon: Hospital, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Masuk Hari Ini', val: stats.admittedToday, icon: UserPlus, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
          { label: 'Pulang Hari Ini', val: stats.dischargedToday, icon: CheckCircle2, color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/40' },
          { label: 'Bed Terisi', val: stats.occupiedBeds, icon: Bed, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Bed Tersedia', val: stats.availableBeds, icon: CheckSquare, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Occupancy (BOR)', val: `${stats.borPercent}%`, icon: Building, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/40' },
          { label: 'Avg LOS (Lama Rawat)', val: `${stats.avgLos} Hari`, icon: Clock, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
          { label: 'Risiko Tinggi', val: stats.highRiskCount, icon: AlertTriangle, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
          { label: 'Siap Pulang', val: stats.readyDischarge, icon: FileCheck2, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Rujukan PONEK', val: stats.referrals, icon: Send, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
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

      {/* Visual Service Alur Inpatient Pipeline */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-3 border-b border-slate-200 dark:border-slate-800 pb-2">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-500" /> Alur Pelayanan Rawat Inap Kebidanan & Postpartum
          </h3>
          <span className="text-[11px] text-slate-400 font-mono">Standar Akreditasi Kemenkes RI</span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-12 gap-1.5 text-center">
          {[
            '1. Registrasi', '2. EMR', '3. ANC / VK', '4. Admission Inpatient',
            '5. Penempatan Bed', '6. Observasi Harian', '7. Tindakan & Visit',
            '8. Farmasi', '9. Laboratorium', '10. Edukasi Pasien', '11. Discharge Planning', '12. Kasir & Pulang'
          ].map((step, idx) => (
            <div key={idx} className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-[9px] font-bold text-slate-700 dark:text-slate-300 truncate">{step}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Inpatient Patient List & Directory (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Hospital className="w-4 h-4 text-emerald-500" /> Pasien Rawat Inap Active
              </h3>
              <button
                onClick={() => setIsNewAdmissionOpen(true)}
                className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold rounded-lg flex items-center gap-1 shadow-xs"
              >
                <PlusCircle className="w-3 h-3" /> Admission Baru
              </button>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari ibu, RM, kamar, DPJP..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Status Filter Badges */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {['ALL', 'Dirawat', 'Observasi Khusus', 'Siap Pulang', 'Pulang'].map(st => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all whitespace-nowrap ${
                    filterStatus === st
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {st === 'ALL' ? 'Semua Status' : st}
                </button>
              ))}
            </div>

            {/* Patient Cards List */}
            <div className="space-y-2 max-h-[640px] overflow-y-auto pr-1">
              {filteredSessions.map(s => {
                const isSelected = selectedSessionId === s.id;
                return (
                  <div
                    key={s.id}
                    onClick={() => setSelectedSessionId(s.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-600 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-xs text-slate-900 dark:text-slate-100">{s.patientName}</div>
                        <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                          {s.rmNumber} • {s.gpa}
                        </div>
                      </div>

                      <span
                        className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                          s.riskCategory === 'Sangat Tinggi'
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            : s.riskCategory === 'Tinggi'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {s.riskCategory}
                      </span>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-100/60 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                        {s.roomName} ({s.bedName})
                      </span>
                      <span className="text-slate-600 dark:text-slate-300 font-medium text-[10px]">
                        Hari Ke-{s.postpartumDay}
                      </span>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500">
                      <span>DPJP: <strong className="text-slate-700 dark:text-slate-300">{s.dpjpDoctor}</strong></span>
                      <span className="text-slate-400">{s.guarantor}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Selected Inpatient Workspace & Sub-Tabs (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          {currentSession ? (
            <>
              {/* Selected Patient Header Summary Card */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-700 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-emerald-600/20">
                      <Hospital className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-bold text-lg text-slate-900 dark:text-slate-100 font-serif">{currentSession.patientName}</h2>
                        <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md font-mono font-bold border border-slate-200 dark:border-slate-700">
                          {currentSession.rmNumber}
                        </span>
                        <span className="text-xs bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-md font-bold">
                          {currentSession.roomClass} - {currentSession.roomName} ({currentSession.bedName})
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Suami: <strong>{currentSession.husbandName}</strong> | DPJP: <strong>{currentSession.dpjpDoctor}</strong> | Bidan: <strong>{currentSession.primaryMidwife}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsNewObsOpen(true)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-600/20"
                    >
                      <PlusCircle className="w-3.5 h-3.5" /> Input Observasi
                    </button>
                    <button
                      onClick={() => setIsBedTransferOpen(true)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center gap-1.5"
                    >
                      <Bed className="w-3.5 h-3.5" /> Pindah Bed
                    </button>
                  </div>
                </div>

                {/* AI Alert Banner */}
                {currentSession.aiAlert && (
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-xl flex items-start gap-2 text-xs text-emerald-900 dark:text-emerald-200">
                    <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold">AI Clinical Insight Inpatient:</strong>
                      {currentSession.aiAlert}
                    </div>
                  </div>
                )}

                {/* Quick Info Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Status Perawatan:</span>
                    <strong className="text-emerald-600 dark:text-emerald-400 font-bold">{currentSession.status}</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Jenis Persalinan:</span>
                    <strong className="text-slate-900 dark:text-slate-100 font-bold">{currentSession.deliveryType}</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Lama Rawat:</span>
                    <strong className="text-slate-900 dark:text-slate-100 font-bold">Hari Ke-{currentSession.postpartumDay}</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Penjamin / Hak Kelas:</span>
                    <strong className="text-teal-600 dark:text-teal-400 font-bold">{currentSession.guarantor}</strong>
                  </div>
                </div>
              </div>

              {/* Navigation Sub-Tabs */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
                <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-800/50 p-1.5 scrollbar-none gap-1">
                  {[
                    { id: 'board', label: '1. Management Board Bed', icon: Bed },
                    { id: 'admission', label: '2. Detail Admission', icon: Heart },
                    { id: 'observations', label: '3. Observasi Harian', icon: Activity, badge: currentSession.observations.length },
                    { id: 'soap', label: '4. SOAP Progress Note', icon: FileText, badge: currentSession.soapNotes.length },
                    { id: 'procedures', label: '5. Tindakan Inpatient', icon: Stethoscope },
                    { id: 'prescriptions', label: '6. e-Resep & Lab', icon: Pill },
                    { id: 'consults', label: '7. Edukasi & Konsul', icon: CheckSquare },
                    { id: 'discharge', label: '8. Discharge Planning', icon: FileCheck2 },
                    { id: 'ai-analytics', label: '9. AI & Analitik Ranap', icon: Sparkles },
                  ].map(tab => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`px-3 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 whitespace-nowrap transition-all ${
                          isActive
                            ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                        {tab.badge !== undefined && (
                          <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-white text-[10px]">
                            {tab.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* TAB 1: BED & ROOM MANAGEMENT BOARD */}
                {activeTab === 'board' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Board Manajemen Kamar & Tempat Tidur Inpatient
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Monitoring status ketersediaan bed, kelas perawatan, dan penempatan pasien.
                        </p>
                      </div>
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 text-[10px] font-bold rounded-lg border border-emerald-300">
                        Total {beds.length} Bed | Terisi {beds.filter(b => b.status === 'Terisi').length}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {beds.map(b => (
                        <div
                          key={b.id}
                          className={`p-3.5 rounded-xl border transition-all space-y-2 ${
                            b.status === 'Terisi'
                              ? 'bg-rose-50/60 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800'
                              : b.status === 'Kosong'
                              ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                              : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] font-bold text-slate-500">{b.id}</span>
                            <span
                              className={`px-2 py-0.5 rounded text-[9px] font-extrabold ${
                                b.status === 'Terisi'
                                  ? 'bg-rose-200 text-rose-800 dark:bg-rose-900 dark:text-rose-200'
                                  : b.status === 'Kosong'
                                  ? 'bg-emerald-200 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200'
                                  : 'bg-amber-200 text-amber-800'
                              }`}
                            >
                              {b.status}
                            </span>
                          </div>

                          <div>
                            <strong className="block text-xs font-bold text-slate-900 dark:text-slate-100">{b.roomName}</strong>
                            <span className="text-[10px] text-slate-500 font-medium">{b.roomClass} • {b.bedNumber}</span>
                          </div>

                          {b.currentPatientName ? (
                            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px]">
                              <strong className="text-slate-800 dark:text-slate-200 block">{b.currentPatientName}</strong>
                              <span className="text-[10px] text-slate-500">{b.currentRmNumber}</span>
                            </div>
                          ) : (
                            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-400 italic">
                              Bed Siap Digunakan (Rp {b.dailyRateRp.toLocaleString('id-ID')}/hari)
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 2: DETAIL ADMISSION */}
                {activeTab === 'admission' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Informasi Admission & Rekam Medis Inpatient
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-emerald-700 dark:text-emerald-400 border-b border-slate-200 dark:border-slate-700 pb-1">
                          Pendaftaran Rawat Inap
                        </h4>
                        <div className="grid grid-cols-2 gap-2 text-[11px]">
                          <div><span className="text-slate-500">Tanggal Masuk:</span> <strong>{currentSession.admissionDate}</strong></div>
                          <div><span className="text-slate-500">Jam Masuk:</span> <strong>{currentSession.admissionTime}</strong></div>
                          <div><span className="text-slate-500">Asal Pasien:</span> <strong>{currentSession.admissionSource}</strong></div>
                          <div><span className="text-slate-500">Kamar/Bed:</span> <strong>{currentSession.roomName} ({currentSession.bedName})</strong></div>
                          <div><span className="text-slate-500">DPJP Dokter:</span> <strong>{currentSession.dpjpDoctor}</strong></div>
                          <div><span className="text-slate-500">Bidan Utama:</span> <strong>{currentSession.primaryMidwife}</strong></div>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-emerald-700 dark:text-emerald-400 border-b border-slate-200 dark:border-slate-700 pb-1">
                          Diagnosa Awal & Risiko
                        </h4>
                        <p className="font-medium text-slate-800 dark:text-slate-200">{currentSession.initialDiagnosis}</p>
                        <div className="mt-2">
                          <span className="text-slate-500 block mb-1">Faktor Risiko:</span>
                          <div className="flex flex-wrap gap-1">
                            {currentSession.riskFactors.map((rf, i) => (
                              <span key={i} className="px-2 py-0.5 bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 rounded text-[10px] font-semibold">
                                {rf}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: OBSERVASI HARIAN POSTPARTUM */}
                {activeTab === 'observations' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Catatan Observasi Harian Kebidanan (Postpartum / Antepartum)
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Monitoring Vital Sign, Involusi Uterus (TFU), Perdarahan, Luka, BAK/BAB, Laktasi, dan Mobilisasi.
                        </p>
                      </div>
                      <button
                        onClick={() => setIsNewObsOpen(true)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1 shadow-xs"
                      >
                        <PlusCircle className="w-3.5 h-3.5" /> + Observasi Baru
                      </button>
                    </div>

                    <div className="space-y-3">
                      {currentSession.observations.map((obs, idx) => (
                        <div key={obs.id || idx} className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                            <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                              <Clock className="w-3.5 h-3.5 text-emerald-500" />
                              {obs.date} Jam {obs.time} WIB — <span className="text-emerald-700 dark:text-emerald-400">{obs.performerName} ({obs.performerRole})</span>
                            </span>
                            <span className="font-mono text-[10px] text-slate-400">{obs.id}</span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-[11px]">
                            <div><span className="text-slate-400 block text-[9px]">TD:</span> <strong>{obs.vitals.bpSystolic}/{obs.vitals.bpDiastolic} mmHg</strong></div>
                            <div><span className="text-slate-400 block text-[9px]">Nadi:</span> <strong>{obs.vitals.pulseRate} x/m</strong></div>
                            <div><span className="text-slate-400 block text-[9px]">Suhu:</span> <strong>{obs.vitals.temperatureC} °C</strong></div>
                            <div><span className="text-slate-400 block text-[9px]">RR:</span> <strong>{obs.vitals.respirationRate} x/m</strong></div>
                            <div><span className="text-slate-400 block text-[9px]">SpO2:</span> <strong>{obs.vitals.spo2Percent}%</strong></div>
                            <div><span className="text-slate-400 block text-[9px]">Kesadaran:</span> <strong>{obs.maternalStatus.consciousness}</strong></div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                            <div className="space-y-1">
                              <span className="font-bold text-slate-700 dark:text-slate-300 block">Involusi & Perdarahan:</span>
                              <div className="text-slate-600 dark:text-slate-400">TFU: <strong>{obs.maternalStatus.tfuLevel}</strong></div>
                              <div className="text-slate-600 dark:text-slate-400">Kontraksi: <strong>{obs.maternalStatus.uterineContraction}</strong></div>
                              <div className="text-slate-600 dark:text-slate-400">Perdarahan: <strong>{obs.maternalStatus.lochiaType} ({obs.maternalStatus.bleedingEstimateMl} ml)</strong></div>
                            </div>

                            <div className="space-y-1">
                              <span className="font-bold text-slate-700 dark:text-slate-300 block">Luka & Eliminasi:</span>
                              <div className="text-slate-600 dark:text-slate-400">Luka: <strong>{obs.maternalStatus.woundCondition}</strong></div>
                              <div className="text-slate-600 dark:text-slate-400">BAK: <strong>{obs.maternalStatus.urinationStatus}</strong></div>
                              <div className="text-slate-600 dark:text-slate-400">BAB: <strong>{obs.maternalStatus.defecationStatus}</strong></div>
                            </div>

                            <div className="space-y-1">
                              <span className="font-bold text-slate-700 dark:text-slate-300 block">Laktasi & Mobilisasi:</span>
                              <div className="text-slate-600 dark:text-slate-400">Laktasi: <strong>{obs.maternalStatus.lactationStatus}</strong></div>
                              <div className="text-slate-600 dark:text-slate-400">Mobilisasi: <strong>{obs.maternalStatus.mobilizationStatus}</strong></div>
                              <div className="text-slate-600 dark:text-slate-400">Nyeri: <strong>Skala {obs.maternalStatus.painScale}/10</strong></div>
                            </div>
                          </div>

                          <div className="p-2 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-lg text-slate-700 dark:text-slate-300 italic text-[11px]">
                            "{obs.maternalStatus.notes}"
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 4: SOAP PROGRESS NOTES */}
                {activeTab === 'soap' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Catatan Perkembangan Pasien Terintegrasi (SOAP Inpatient)
                    </h3>

                    <div className="space-y-3">
                      {currentSession.soapNotes.map((soap, idx) => (
                        <div key={soap.id || idx} className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-1">
                            <strong className="text-slate-900 dark:text-slate-100">{soap.authorName} ({soap.authorRole})</strong>
                            <span className="text-[10px] text-slate-400 font-mono">{soap.timestamp}</span>
                          </div>
                          <div className="grid grid-cols-1 gap-1.5 text-[11px] mt-2">
                            <div><strong className="text-emerald-700 dark:text-emerald-400">S (Subjective):</strong> {soap.subjective}</div>
                            <div><strong className="text-emerald-700 dark:text-emerald-400">O (Objective):</strong> {soap.objective}</div>
                            <div><strong className="text-emerald-700 dark:text-emerald-400">A (Assessment):</strong> {soap.assessment}</div>
                            <div><strong className="text-emerald-700 dark:text-emerald-400">P (Plan):</strong> {soap.plan}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 5: TINDAKAN INPATIENT */}
                {activeTab === 'procedures' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Daftar Tindakan & Asuhan Kebidanan Rawat Inap
                    </h3>

                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-700">
                          <th className="p-2">Tanggal</th>
                          <th className="p-2">Nama Tindakan</th>
                          <th className="p-2">Pelaksana</th>
                          <th className="p-2">Tarif (Rp)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentSession.procedures.map((p, idx) => (
                          <tr key={p.id || idx} className="border-b border-slate-200 dark:border-slate-800">
                            <td className="p-2 font-mono">{p.date}</td>
                            <td className="p-2 font-bold text-slate-900 dark:text-slate-100">{p.name}</td>
                            <td className="p-2">{p.performer}</td>
                            <td className="p-2 font-mono text-emerald-600 dark:text-emerald-400 font-bold">Rp {p.feeRp.toLocaleString('id-ID')}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* TAB 6: E-RESEP & LAB */}
                {activeTab === 'prescriptions' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      e-Resep Farmasi & Permintaan Laboratorium Inpatient
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-emerald-700 dark:text-emerald-400 border-b border-slate-200 dark:border-slate-700 pb-1">
                          e-Resep Obat Rawat Inap
                        </h4>
                        <div className="space-y-1.5">
                          {currentSession.prescriptions.map((rx, idx) => (
                            <div key={rx.id || idx} className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                              <div>
                                <strong className="text-slate-900 dark:text-slate-100 block">{rx.drugName}</strong>
                                <span className="text-[10px] text-slate-500">{rx.dosage} • {rx.frequency}</span>
                              </div>
                              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 text-[10px] font-bold rounded">
                                {rx.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-emerald-700 dark:text-emerald-400 border-b border-slate-200 dark:border-slate-700 pb-1">
                          Pemeriksaan Laboratorium
                        </h4>
                        <div className="space-y-1.5">
                          {currentSession.labRequests.map((lab, idx) => (
                            <div key={lab.id || idx} className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                              <div>
                                <strong className="text-slate-900 dark:text-slate-100 block">{lab.testName}</strong>
                                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">{lab.result || 'Menunggu Hasil'}</span>
                              </div>
                              <span className="px-2 py-0.5 bg-teal-100 text-teal-800 dark:bg-teal-950 text-[10px] font-bold rounded">
                                {lab.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 7: EDUKASI & KONSUL */}
                {activeTab === 'consults' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Checklist Edukasi Pasien & Konsultasi Spesialis
                    </h3>

                    <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                      <h4 className="font-bold text-emerald-700 dark:text-emerald-400 border-b border-slate-200 dark:border-slate-700 pb-1">
                        Checklist Edukasi Pemulihan Nifas & Laktasi
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                        {[
                          { key: 'lactationTechnique', label: 'Teknik Menyusui & Latch-On' },
                          { key: 'maternalNutrition', label: 'Nutrisi & Asupan Cairan Ibu Menyusui' },
                          { key: 'woundCarePerineumSC', label: 'Perawatan Kebersihan Luka Perineum / SC' },
                          { key: 'gradualMobilization', label: 'Mobilisasi Bertahap Pasca Melahirkan' },
                          { key: 'postpartumWarningSigns', label: 'Pengenalan Tanda Bahaya Masa Nifas' },
                          { key: 'postpartumContraception', label: 'Konseling KB Pasca Persalinan' },
                          { key: 'followUpControlSchedule', label: 'Jadwal & Pentingnya Kontrol Ulang 1 Minggu' },
                        ].map(item => {
                          const checked = (currentSession.educationChecklist as any)[item.key];
                          return (
                            <div key={item.key} className="flex items-center gap-2 p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                              <CheckSquare className={`w-4 h-4 ${checked ? 'text-emerald-600' : 'text-slate-300'}`} />
                              <span className="font-medium text-slate-800 dark:text-slate-200">{item.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 8: DISCHARGE PLANNING */}
                {activeTab === 'discharge' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Discharge Planning & Resume Medis Pemulangan
                    </h3>

                    {currentSession.dischargeInfo ? (
                      <div className="p-4 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-xl border border-emerald-300 dark:border-emerald-800 space-y-3">
                        <div className="flex items-center justify-between border-b border-emerald-200 dark:border-emerald-800 pb-2">
                          <strong className="text-emerald-900 dark:text-emerald-200 text-sm">
                            Status Pemulangan: {currentSession.dischargeInfo.dischargeCondition}
                          </strong>
                          <span className="text-[11px] text-emerald-700 dark:text-emerald-300 font-bold">
                            Tgl Pulang: {currentSession.dischargeInfo.dischargeDate} Jam {currentSession.dischargeInfo.dischargeTime}
                          </span>
                        </div>

                        <div>
                          <span className="text-slate-500 font-bold block">Ringkasan Perawatan:</span>
                          <p className="text-slate-800 dark:text-slate-200">{currentSession.dischargeInfo.summaryOfCare}</p>
                        </div>

                        <div>
                          <span className="text-slate-500 font-bold block">Obat Pulang:</span>
                          <p className="text-slate-800 dark:text-slate-200 font-mono">{currentSession.dischargeInfo.dischargeMedications}</p>
                        </div>

                        <div>
                          <span className="text-slate-500 font-bold block">Jadwal Kontrol Ulang:</span>
                          <p className="text-emerald-700 dark:text-emerald-300 font-bold">{currentSession.dischargeInfo.followUpControlDate}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-slate-500 italic">Discharge planning belum diisi.</p>
                    )}
                  </div>
                )}

                {/* TAB 9: AI & ANALITIK RANAP */}
                {activeTab === 'ai-analytics' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Analitik & Performance Indicator Rawat Inap
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 h-[220px]">
                        <span className="font-bold text-slate-800 dark:text-slate-200 block mb-2">Trend Bed Occupancy Rate (BOR %)</span>
                        <ResponsiveContainer width="100%" height="80%">
                          <LineChart data={[
                            { day: 'Sen', bor: 60 }, { day: 'Sel', bor: 75 }, { day: 'Rab', bor: 80 }, { day: 'Kam', bor: 70 }, { day: 'Jum', bor: 85 }
                          ]}>
                            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                            <XAxis dataKey="day" stroke="#888888" fontSize={10} />
                            <YAxis domain={[0, 100]} stroke="#888888" fontSize={10} />
                            <Tooltip />
                            <Line type="monotone" dataKey="bor" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>

                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 h-[220px]">
                        <span className="font-bold text-slate-800 dark:text-slate-200 block mb-2">Distribusi Kelas Perawatan</span>
                        <ResponsiveContainer width="100%" height="80%">
                          <RechartsBarChart data={[
                            { class: 'VIP', count: 2 }, { class: 'Kelas 1', count: 3 }, { class: 'Kelas 2', count: 1 }, { class: 'Isolasi', count: 1 }
                          ]}>
                            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                            <XAxis dataKey="class" stroke="#888888" fontSize={10} />
                            <YAxis stroke="#888888" fontSize={10} />
                            <Tooltip />
                            <Bar dataKey="count" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                          </RechartsBarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="p-12 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              Pilih pasien rawat inap dari daftar sebelah kiri.
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: NEW INPATIENT ADMISSION */}
      {isNewAdmissionOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-emerald-600" /> Admission Rawat Inap Kebidanan Baru
              </h3>
              <button onClick={() => setIsNewAdmissionOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={e => {
              e.preventDefault();
              setIsNewAdmissionOpen(false);
              if (onShowToast) onShowToast('Admission Berhasil', 'Pasien baru berhasil didaftarkan ke Rawat Inap Ibu.');
            }} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-500 font-semibold mb-1">Pilih Pasien Ibu:</label>
                <select className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-medium">
                  <option>Ny. Dewi Rahmawati (RM-2026-0101) - Postpartum APN</option>
                  <option>Ny. Ratna Juwita (RM-2026-0108) - Postpartum SC</option>
                  <option>Ny. Siti Aminah (RM-2026-0112) - Antepartum Observasi</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-500 font-semibold mb-1">Asal Pasien:</label>
                  <select className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-medium">
                    <option>VK Persalinan</option>
                    <option>Poliklinik ANC</option>
                    <option>IGD Kebidanan</option>
                    <option>Rujukan Luar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-500 font-semibold mb-1">Kelas Perawatan:</label>
                  <select className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-medium">
                    <option>VIP</option>
                    <option>Kelas 1</option>
                    <option>Kelas 2</option>
                    <option>Kelas 3</option>
                    <option>Isolasi Nifas</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-500 font-semibold mb-1">Diagnosa Masuk Inpatient:</label>
                <input type="text" defaultValue="P1A0 Postpartum Spontan APN Hari Ke-1" className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-medium" />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setIsNewAdmissionOpen(false)} className="px-4 py-2 border rounded-xl text-slate-600 font-semibold">Batal</button>
                <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold">Simpan Admission</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: INPUT OBSERVASI HARIAN */}
      {isNewObsOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-600" /> Input Observasi Harian Kebidanan
              </h3>
              <button onClick={() => setIsNewObsOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveObservation} className="space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-slate-500 font-semibold mb-1">TD Sistolik:</label>
                  <input type="number" value={obsForm.bpSystolic} onChange={e => setObsForm({ ...obsForm, bpSystolic: Number(e.target.value) })} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-bold" />
                </div>
                <div>
                  <label className="block text-slate-500 font-semibold mb-1">TD Diastolik:</label>
                  <input type="number" value={obsForm.bpDiastolic} onChange={e => setObsForm({ ...obsForm, bpDiastolic: Number(e.target.value) })} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-bold" />
                </div>
                <div>
                  <label className="block text-slate-500 font-semibold mb-1">Nadi (x/m):</label>
                  <input type="number" value={obsForm.pulseRate} onChange={e => setObsForm({ ...obsForm, pulseRate: Number(e.target.value) })} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-bold" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-500 font-semibold mb-1">Involusi TFU:</label>
                  <select value={obsForm.tfuLevel} onChange={e => setObsForm({ ...obsForm, tfuLevel: e.target.value as any })} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-medium">
                    <option>Setinggi Pusat</option>
                    <option>1 Jari Bawah Pusat</option>
                    <option>2 Jari Bawah Pusat</option>
                    <option>3 Jari Bawah Pusat</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-500 font-semibold mb-1">Kontraksi Uterus:</label>
                  <select value={obsForm.uterineContraction} onChange={e => setObsForm({ ...obsForm, uterineContraction: e.target.value as any })} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-medium">
                    <option>Keras / Baik</option>
                    <option>Lembek / Atonia</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-500 font-semibold mb-1">Catatan Tambahan Bidan:</label>
                <textarea rows={2} value={obsForm.notes} onChange={e => setObsForm({ ...obsForm, notes: e.target.value })} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-medium" />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setIsNewObsOpen(false)} className="px-4 py-2 border rounded-xl text-slate-600 font-semibold">Batal</button>
                <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold">Simpan Observasi</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: PRINT SUMMARY */}
      {isPrintModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
                <Printer className="w-4 h-4 text-emerald-600" /> Cetak Dokumen Rawat Inap
              </h3>
              <button onClick={() => setIsPrintModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { id: 'discharge', label: 'Ringkasan / Discharge Summary Rawat Inap' },
                { id: 'resume', label: 'Resume Medis Postpartum Kemenkes' },
                { id: 'surat-kontrol', label: 'Surat Kontrol Ulang 1 Minggu' },
                { id: 'surat-rujukan', label: 'Surat Rujukan PONEK SISRUTE' },
              ].map(doc => (
                <button
                  key={doc.id}
                  onClick={() => setPrintDocType(doc.id as any)}
                  className={`w-full p-3 rounded-xl border text-left font-bold transition-all flex items-center justify-between ${
                    printDocType === doc.id
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-500 dark:bg-emerald-950 dark:text-emerald-200'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <span>{doc.label}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button onClick={() => setIsPrintModalOpen(false)} className="px-4 py-2 border rounded-xl text-slate-600 font-semibold">Tutup</button>
              <button
                onClick={() => {
                  setIsPrintModalOpen(false);
                  if (onShowToast) onShowToast('Mencetak Dokumen', `Dokumen ${printDocType.toUpperCase()} berhasil dikirim ke antrean printer.`);
                }}
                className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> Cetak Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaternityInpatientView;

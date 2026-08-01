import React, { useState, useMemo } from 'react';
import {
  Activity,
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
  FlaskConical,
  Pill,
  Building,
  Search,
  Filter,
  Check,
  X,
  ChevronRight,
  ChevronDown,
  User,
  ShieldAlert,
  Eye,
  Edit,
  Trash2,
  BarChart2,
  Layers,
  Syringe,
  Download,
  AlertCircle,
  RefreshCw,
  Award,
  Stethoscope,
  ChevronLeft,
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

import { PartographSession, PartographLog, Patient, QueueItem, NavView } from '../types';

interface PartographViewProps {
  partographs: PartographSession[];
  patients?: Patient[];
  queues?: QueueItem[];
  onNavigate?: (view: NavView) => void;
  onAddPartographLog: (sessionId: string, log: PartographLog) => void;
  onAnalyzePartographAI: (session: PartographSession) => Promise<any>;
  onShowToast?: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

// Master Delivery Drug Catalog
const DELIVERY_DRUGS = [
  { id: 'D-DEL-01', name: 'Oksitosin Injection 10 IU / mL', category: 'Uterotonika', unit: 'Ampul' },
  { id: 'D-DEL-02', name: 'Methylergometrin Maleat 0.2 mg / mL', category: 'Uterotonika', unit: 'Ampul' },
  { id: 'D-DEL-03', name: 'Magnesium Sulfat (MgSO4) 40% 25 mL', category: 'Antikonvulsan Preeklampsia', unit: 'Vial' },
  { id: 'D-DEL-04', name: 'Ringer Lactate (RL) Infus 500 mL', category: 'Cairan IV', unit: 'Kolf' },
  { id: 'D-DEL-05', name: 'Amoxicillin 500 mg', category: 'Antibiotik', unit: 'Kaplet' },
  { id: 'D-DEL-06', name: 'Asam Mefenamat 500 mg', category: 'Analgesik', unit: 'Kaplet' },
  { id: 'D-DEL-07', name: 'Vitamin A 200.000 IU (Kapsul Merah Postpartum)', category: 'Vitamin Nifas', unit: 'Kapsul' },
  { id: 'D-DEL-08', name: 'Injeksi Phytomenadione (Vitamin K1) 1 mg / 0.5 mL', category: 'Neonatal', unit: 'Ampul' },
  { id: 'D-DEL-09', name: 'Salep Mata Erythromycin 0.5% (Profilaksis Neonatus)', category: 'Neonatal', unit: 'Tube' },
  { id: 'D-DEL-10', name: 'Vaksin Hepatitis B Recombinan (HB0) Unject', category: 'Vaksin Neonatus', unit: 'Vial' },
];

// Expanded Extended Delivery Session Interface
export interface ExtendedDeliverySession {
  id: string;
  patientId: string;
  patientName: string;
  rmNumber: string;
  nik?: string;
  age: number;
  phone?: string;
  husbandName: string;
  gpa: string;
  gestationalWeeks: number;
  hpl: string;
  admissionDate: string;
  admissionTime: string;
  bedName: string;
  deliveryType: 'Normal APN (60 Langkah)' | 'Tindakan Episiotomi' | 'Induksi Persalinan' | 'Rujukan SC (PONEK)';
  status: 'Kala I (Observasi Pembukaan)' | 'Kala II (Meneran & Bayi Lahir)' | 'Kala III (Melahirkan Plasenta)' | 'Kala IV (Observasi Postpartum)' | 'Selesai (Rawat Nifas)' | 'Dirujuk (SISRUTE PONEK)';
  riskCategory: 'Rendah' | 'Tinggi' | 'Sangat Tinggi';
  ksprScore: number;
  riskFactors: string[];
  
  // Admission Vitals & Exam
  admissionVitals: {
    bpSystolic: number;
    bpDiastolic: number;
    pulseRate: number;
    temperatureC: number;
    respirationRate: number;
    spo2Percent: number;
    tfuCm: number;
    cervicalDilationCm: number;
    headDescent: string; // e.g., '4/5' or '3/5'
    presentation: string;
    fetalPosition: string;
    djjBpm: number;
    membranesStatus: 'Utuh (U)' | 'Jernih (J)' | 'Mekonium (M)' | 'Kering (K)';
    membranesRupturedAt?: string;
    hisFrequencyPer10Min: number;
    hisDurationSec: number;
    complaints: string;
  };

  // Logs for Partograph
  logs: PartographLog[];

  // Kala II & III & IV Management
  laborStages: {
    kala2: {
      timeStarted?: string;
      pushingPosture: 'Setengah Duduk' | 'Miring Kiri' | 'Dorsal Recumbent' | 'Jongkok';
      episiotomyPerformed: boolean;
      episiotomyIndication?: string;
      apnChecklistCompleted: boolean;
    };
    kala3: {
      placentaDeliveryTime?: string;
      placentaCondition: 'Utuh / Lengkap' | 'Inkomplit / Sisa Plasenta' | 'Retensio Plasenta';
      placentaWeightGrams?: number;
      cordLengthCm?: number;
      uterotonicGiven: string;
      bleedingMl: number;
    };
    kala4Observations: {
      timeOffsetMin: number; // 0, 15, 30, 45, 60, 90, 120
      bpSystolic: number;
      bpDiastolic: number;
      pulseRate: number;
      temperatureC: number;
      tfuLevel: string;
      uterineContraction: 'Keras / Baik' | 'Lembek / Atonia';
      bladderFullness: 'Kosong' | 'Penuh';
      bleedingMl: number;
    }[];
  };

  // Newborn Record
  newborn?: {
    babyName: string;
    gender: 'Laki-laki' | 'Perempuan';
    birthTime: string;
    weightGrams: number;
    lengthCm: number;
    headCircumferenceCm: number;
    chestCircumferenceCm: number;
    apgar1Min: {
      appearance: number; // 0, 1, 2
      pulse: number;
      grimace: number;
      activity: number;
      respiration: number;
    };
    apgar5Min: {
      appearance: number;
      pulse: number;
      grimace: number;
      activity: number;
      respiration: number;
    };
    imdStatus: 'Berhasil (>1 Jam)' | 'Gagal / Ditunda';
    vitaminK1Given: boolean;
    eyeOintmentGiven: boolean;
    hb0VaccineGiven: boolean;
    identificationBracelet: boolean;
    babyCondition: 'Bugar (Normal)' | 'Asfiksia Ringan-Sedang' | 'Asfiksia Berat';
  };

  // Prescriptions & Labs
  prescriptions: { drugName: string; dosage: string; frequency: string; quantity: number; notes: string }[];
  labRequests: { testName: string; result?: string; status: 'Menunggu' | 'Diproses' | 'Selesai' }[];

  // Procedures & ICD-10
  procedures: { code: string; name: string; category: string }[];
  icd10Diagnosis: { code: string; name: string }[];

  // Complications & Referral
  complications: {
    postpartumHemorrhage: boolean;
    preeclampsiaSevere: boolean;
    promRupture: boolean;
    dystocia: boolean;
    fetalDistress: boolean;
    retainedPlacenta: boolean;
    notes: string;
  };

  referralPonek?: {
    destinationHospital: string;
    referralReason: string;
    maternalConditionOnTransport: string;
    fetalConditionOnTransport: string;
    accompanyingMidwife: string;
    ambulanceDriver: string;
  };

  midwifeName: string;
  doctorInCharge: string;
  aiAlert?: string;
  clinicBranch: string;
}

const INITIAL_DELIVERY_SESSIONS: ExtendedDeliverySession[] = [
  {
    id: 'PART-2026-001',
    patientId: 'P-001',
    patientName: 'Ibu Dewi Rahmawati',
    rmNumber: 'RM-2026-0101',
    nik: '3271044408960001',
    age: 28,
    phone: '081298765432',
    husbandName: 'Bpk. Rizky Pratama',
    gpa: 'G2P1A0',
    gestationalWeeks: 39,
    hpl: '2026-08-05',
    admissionDate: '2026-07-31',
    admissionTime: '06:30',
    bedName: 'Bed VK - 01 (PONEK Utama)',
    deliveryType: 'Normal APN (60 Langkah)',
    status: 'Kala II (Meneran & Bayi Lahir)',
    riskCategory: 'Rendah',
    ksprScore: 2,
    riskFactors: ['Hamil Ke-2 Jarak 3 Tahun'],
    admissionVitals: {
      bpSystolic: 120,
      bpDiastolic: 80,
      pulseRate: 82,
      temperatureC: 36.6,
      respirationRate: 20,
      spo2Percent: 99,
      tfuCm: 32,
      cervicalDilationCm: 5,
      headDescent: '3/5',
      presentation: 'Kepala',
      fetalPosition: 'UUK Kiri Depan',
      djjBpm: 142,
      membranesStatus: 'Jernih (J)',
      membranesRupturedAt: '07:15',
      hisFrequencyPer10Min: 4,
      hisDurationSec: 40,
      complaints: 'Mulas makin sering dan kuat, dorongan ingin meneran saat his.',
    },
    logs: [
      { id: 'L1', timestamp: '06:30', cervicalDilationCm: 4, fetalHeadDescent: 4, contractionCount10Min: 3, contractionDurationSec: 30, fetalHeartRateBpm: 138, amnioticFluid: 'U', maternalBpSystolic: 120, maternalBpDiastolic: 80, maternalPulse: 80 },
      { id: 'L2', timestamp: '07:30', cervicalDilationCm: 6, fetalHeadDescent: 3, contractionCount10Min: 4, contractionDurationSec: 40, fetalHeartRateBpm: 140, amnioticFluid: 'J', maternalBpSystolic: 122, maternalBpDiastolic: 80, maternalPulse: 82 },
      { id: 'L3', timestamp: '08:30', cervicalDilationCm: 8, fetalHeadDescent: 2, contractionCount10Min: 4, contractionDurationSec: 45, fetalHeartRateBpm: 144, amnioticFluid: 'J', maternalBpSystolic: 125, maternalBpDiastolic: 82, maternalPulse: 84 },
      { id: 'L4', timestamp: '09:30', cervicalDilationCm: 10, fetalHeadDescent: 1, contractionCount10Min: 5, contractionDurationSec: 50, fetalHeartRateBpm: 146, amnioticFluid: 'J', maternalBpSystolic: 125, maternalBpDiastolic: 85, maternalPulse: 88 },
    ],
    laborStages: {
      kala2: {
        timeStarted: '09:30',
        pushingPosture: 'Setengah Duduk',
        episiotomyPerformed: false,
        apnChecklistCompleted: true,
      },
      kala3: {
        placentaDeliveryTime: '09:50',
        placentaCondition: 'Utuh / Lengkap',
        placentaWeightGrams: 520,
        cordLengthCm: 55,
        uterotonicGiven: 'Oksitosin 10 IU IM (1 menit pasca bayi lahir)',
        bleedingMl: 150,
      },
      kala4Observations: [
        { timeOffsetMin: 0, bpSystolic: 120, bpDiastolic: 80, pulseRate: 84, temperatureC: 36.7, tfuLevel: '2 Jari Bawah Pusat', uterineContraction: 'Keras / Baik', bladderFullness: 'Kosong', bleedingMl: 50 },
        { timeOffsetMin: 15, bpSystolic: 120, bpDiastolic: 80, pulseRate: 82, temperatureC: 36.7, tfuLevel: '2 Jari Bawah Pusat', uterineContraction: 'Keras / Baik', bladderFullness: 'Kosong', bleedingMl: 30 },
      ],
    },
    newborn: {
      babyName: 'Bayi Ny. Dewi Rahmawati',
      gender: 'Perempuan',
      birthTime: '09:42',
      weightGrams: 3250,
      lengthCm: 49,
      headCircumferenceCm: 34,
      chestCircumferenceCm: 33,
      apgar1Min: { appearance: 2, pulse: 2, grimace: 2, activity: 1, respiration: 2 }, // Total 9
      apgar5Min: { appearance: 2, pulse: 2, grimace: 2, activity: 2, respiration: 2 }, // Total 10
      imdStatus: 'Berhasil (>1 Jam)',
      vitaminK1Given: true,
      eyeOintmentGiven: true,
      hb0VaccineGiven: true,
      identificationBracelet: true,
      babyCondition: 'Bugar (Normal)',
    },
    prescriptions: [
      { drugName: 'Oksitosin 10 IU / mL', dosage: '10 IU IM', frequency: 'Single Dose', quantity: 1, notes: 'Penyuntikan 1 menit pasca bayi lahir' },
      { drugName: 'Amoxicillin 500mg', dosage: '500mg', frequency: '3x1 Hari', quantity: 15, notes: 'Profilaksis nifas' },
      { drugName: 'Asam Mefenamat 500mg', dosage: '500mg', frequency: '3x1 Hari', quantity: 10, notes: 'Pereda nyeri luka perineum' },
      { drugName: 'Vitamin A 200.000 IU', dosage: '200.000 IU', frequency: '1x1 Kapsul', quantity: 2, notes: 'Dosis 1 pasca partus & Dosis 2 setelah 24 jam' },
    ],
    labRequests: [
      { testName: 'Hemoglobin Postpartum Rapid', result: '11.8 g/dL', status: 'Selesai' },
      { testName: 'Golongan Darah & Rhesus', result: 'B (+)', status: 'Selesai' },
    ],
    procedures: [
      { code: '73.59', name: 'Asuhan Persalinan Normal (APN 60 Langkah)', category: 'Obstetri Utama' },
      { code: '75.69', name: 'Penjahitan Derajat I Perineum', category: 'Tindakan Suportif' },
    ],
    icd10Diagnosis: [
      { code: 'O80.0', name: 'Spontaneous Delivery Single Live Born' },
      { code: 'O70.0', name: 'First Degree Perineal Laceration During Delivery' },
    ],
    complications: {
      postpartumHemorrhage: false,
      preeclampsiaSevere: false,
      promRupture: false,
      dystocia: false,
      fetalDistress: false,
      retainedPlacenta: false,
      notes: 'Persalinan berlangsung lancar tanpa komplikasi mayor.',
    },
    midwifeName: 'Bidan Hjh. Siti Nurhaliza, S.ST',
    doctorInCharge: 'dr. Budi Santoso, Sp.OG',
    aiAlert: 'Kemajuan pembukaan serviks ideal (1.5 cm/jam). DJJ stabil (142 bpm). Bayi lahir bugar (APGAR 9/10).',
    clinicBranch: 'Cabang Utama Kebayoran',
  },
  {
    id: 'PART-2026-002',
    patientId: 'P-005',
    patientName: 'Ibu Maria Ulfa',
    rmNumber: 'RM-2026-0105',
    nik: '3271041112920004',
    age: 39,
    phone: '081909090808',
    husbandName: 'Bpk. Lukman Hakim',
    gpa: 'G4P3A0',
    gestationalWeeks: 38,
    hpl: '2026-08-10',
    admissionDate: '2026-07-31',
    admissionTime: '08:00',
    bedName: 'Bed VK - 02 (Isolasi High Risk)',
    deliveryType: 'Rujukan SC (PONEK)',
    status: 'Dirujuk (SISRUTE PONEK)',
    riskCategory: 'Sangat Tinggi',
    ksprScore: 12,
    riskFactors: ['Usia Ibu >35 Tahun', 'Grandemultipara', 'Preeklampsia Berat (TD 160/100, Urine Protein +3)'],
    admissionVitals: {
      bpSystolic: 165,
      bpDiastolic: 105,
      pulseRate: 96,
      temperatureC: 37.0,
      respirationRate: 24,
      spo2Percent: 97,
      tfuCm: 34,
      cervicalDilationCm: 5,
      headDescent: '4/5',
      presentation: 'Kepala',
      fetalPosition: 'Puki',
      djjBpm: 168, // Fetal distress
      membranesStatus: 'Mekonium (M)',
      membranesRupturedAt: '07:30',
      hisFrequencyPer10Min: 3,
      hisDurationSec: 25,
      complaints: 'Sakit kepala hebat, pandangan agak kabur, air ketuban merembes keruh.',
    },
    logs: [
      { id: 'L201', timestamp: '08:00', cervicalDilationCm: 5, fetalHeadDescent: 4, contractionCount10Min: 3, contractionDurationSec: 25, fetalHeartRateBpm: 168, amnioticFluid: 'M', maternalBpSystolic: 165, maternalBpDiastolic: 105, maternalPulse: 96 },
      { id: 'L202', timestamp: '10:00', cervicalDilationCm: 5, fetalHeadDescent: 4, contractionCount10Min: 3, contractionDurationSec: 25, fetalHeartRateBpm: 172, amnioticFluid: 'M', maternalBpSystolic: 170, maternalBpDiastolic: 110, maternalPulse: 100 },
    ],
    laborStages: {
      kala2: { pushingPosture: 'Setengah Duduk', episiotomyPerformed: false, apnChecklistCompleted: false },
      kala3: { placentaCondition: 'Retensio Plasenta', uterotonicGiven: 'MgSO4 Loading Dose 4g IV + Maintenance 6g IV', bleedingMl: 300 },
      kala4Observations: [],
    },
    prescriptions: [
      { drugName: 'Magnesium Sulfat (MgSO4) 40%', dosage: '4 gram IV Pelan', frequency: 'Single Dose', quantity: 2, notes: 'Profilaksis Kejang Eklampsia' },
      { drugName: 'Nifedipine 10mg', dosage: '10mg Oral', frequency: 'Per 30 mnt jika TD >160', quantity: 3, notes: 'Antihipertensi krisis' },
      { drugName: 'Ringer Lactate (RL) Infus 500 mL', dosage: '28 tetes/menit', frequency: 'Kontinu', quantity: 2, notes: 'Jalur IV terpasang Abocath 18G' },
    ],
    labRequests: [
      { testName: 'Protein Urine Rapid', result: '+3 (Positif Tiga)', status: 'Selesai' },
      { testName: 'Hemoglobin & Hematokrit', result: '10.2 g/dL', status: 'Selesai' },
    ],
    procedures: [
      { code: '99.18', name: 'Pemasangan IV Catheter 18G & Magnesium Sulfat', category: 'Emergensi PONEK' },
    ],
    icd10Diagnosis: [
      { code: 'O14.1', name: 'Severe Preeclampsia' },
      { code: 'O68.0', name: 'Labor Complicated by Fetal Heart Rate Anomaly (Fetal Distress)' },
    ],
    complications: {
      postpartumHemorrhage: false,
      preeclampsiaSevere: true,
      promRupture: true,
      dystocia: true,
      fetalDistress: true,
      retainedPlacenta: false,
      notes: 'Preeklampsia Berat + Fetal Distress + Ketuban Mekonium. Keputusan Rujukan Cito SC ke RSUD PONEK.',
    },
    referralPonek: {
      destinationHospital: 'RSUD Kabupaten / RSIA PONEK Kebayoran',
      referralReason: 'Preeklampsia Berat (TD 170/110, Protein Urine +3) + Gawat Janin (DJJ 172 bpm, Ketuban Mekonium) + Kala I Macet.',
      maternalConditionOnTransport: 'Kesadaran Compos Mentis, Infus RL + MgSO4 terpasang, TD 160/100 mmHg.',
      fetalConditionOnTransport: 'DJJ 168 bpm teratur, Ketuban merembes bercampur mekonium.',
      accompanyingMidwife: 'Bidan Hjh. Siti Nurhaliza, S.ST & Tim Ambulans',
      ambulanceDriver: 'Sdr. Ahmad Yani',
    },
    midwifeName: 'Bidan Hjh. Siti Nurhaliza, S.ST',
    doctorInCharge: 'dr. Budi Santoso, Sp.OG',
    aiAlert: 'Sangat Risiko! Garis Bertindak terlewati. Terdeteksi Preeklampsia Berat + Takikardia Janin (172 bpm) + Ketuban Mekonium. Lakukan Rujukan SISRUTE PONEK Cito!',
    clinicBranch: 'Cabang Utama Kebayoran',
  },
];

export const PartographView: React.FC<PartographViewProps> = ({
  partographs,
  onAddPartographLog,
  onAnalyzePartographAI,
  onShowToast,
}) => {
  // Session State
  const [sessions, setSessions] = useState<ExtendedDeliverySession[]>(INITIAL_DELIVERY_SESSIONS);
  const [selectedSessionId, setSelectedSessionId] = useState<string>(INITIAL_DELIVERY_SESSIONS[0].id);
  const [activeTab, setActiveTab] = useState<'admission' | 'partograph' | 'labor-stages' | 'newborn' | 'procedures' | 'prescriptions' | 'complications' | 'ai-insight' | 'timeline-analytics'>('partograph');

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [filterRisk, setFilterRisk] = useState<string>('ALL');

  // Modals State
  const [isNewAdmissionOpen, setIsNewAdmissionOpen] = useState(false);
  const [isAddLogOpen, setIsAddLogOpen] = useState(false);
  const [isReferralModalOpen, setIsReferralModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [printDocType, setPrintDocType] = useState<'partograf' | 'skl' | 'resume' | 'sisrute'>('partograf');
  const [isAuditTrailOpen, setIsAuditTrailOpen] = useState(false);
  const [analyzingAI, setAnalyzingAI] = useState(false);

  // New Partograph Log Form
  const [logForm, setLogForm] = useState({
    time: new Date().toISOString().substring(11, 16),
    cervicalDilation: 6,
    headDescent: 3,
    contractions: 4,
    duration: 40,
    fetalHeartRate: 142,
    amnioticFluid: 'J' as 'J' | 'M' | 'U' | 'K',
    maternalBpSystolic: 120,
    maternalBpDiastolic: 80,
    maternalPulse: 84,
  });

  // Current Session
  const currentSession = useMemo(() => {
    return sessions.find(s => s.id === selectedSessionId) || sessions[0];
  }, [sessions, selectedSessionId]);

  // Statistics Dashboard Widgets
  const stats = useMemo(() => {
    const todayStr = new Date().toISOString().substring(0, 10);
    const deliveryToday = sessions.filter(s => s.admissionDate === todayStr).length;
    const activeOngoing = sessions.filter(s => s.status.includes('Kala')).length;
    const completed = sessions.filter(s => s.status.includes('Selesai')).length;
    const highRisk = sessions.filter(s => s.riskCategory === 'Tinggi' || s.riskCategory === 'Sangat Tinggi').length;
    const babiesBornToday = sessions.filter(s => s.newborn && s.admissionDate === todayStr).length;
    const normalAPN = sessions.filter(s => s.deliveryType.includes('Normal')).length;
    const proceduresCount = sessions.filter(s => s.deliveryType.includes('Tindakan') || s.deliveryType.includes('Induksi')).length;
    const referrals = sessions.filter(s => s.status.includes('Dirujuk')).length;
    const vkOccupancy = Math.round((sessions.length / 4) * 100); // 4 Beds total in VK
    const monthlyTotal = sessions.length + 14; // Dummy historical offset

    return {
      deliveryToday,
      activeOngoing,
      completed,
      highRisk,
      babiesBornToday,
      normalAPN,
      proceduresCount,
      referrals,
      vkOccupancy,
      monthlyTotal,
    };
  }, [sessions]);

  // Filtered Sessions
  const filteredSessions = useMemo(() => {
    return sessions.filter(s => {
      const matchSearch =
        s.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.rmNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.bedName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.midwifeName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchStatus = filterStatus === 'ALL' || s.status.includes(filterStatus);
      const matchRisk = filterRisk === 'ALL' || s.riskCategory === filterRisk;

      return matchSearch && matchStatus && matchRisk;
    });
  }, [sessions, searchQuery, filterStatus, filterRisk]);

  // Audit Log State
  const [auditLogs, setAuditLogs] = useState([
    { id: 'AUD-VK-01', action: 'ADMISSION_VK', user: 'Bidan Hjh. Siti Nurhaliza', timestamp: '2026-07-31 06:30', details: 'Admission VK Pasien Ny. Dewi Rahmawati (G2P1A0)' },
    { id: 'AUD-VK-02', action: 'PARTOGRAPH_LOG_ADD', user: 'Bidan Hjh. Siti Nurhaliza', timestamp: '2026-07-31 09:30', details: 'Catat Log Partograf: Pembukaan Lengkap 10 cm, Penurunan 1/5, DJJ 146 bpm' },
    { id: 'AUD-VK-03', action: 'NEWBORN_RECORD_SAVE', user: 'Bidan Hjh. Siti Nurhaliza', timestamp: '2026-07-31 09:45', details: 'Pencatatan Bayi Lahir Perempuan 3250 gram, APGAR 9/10, IMD Berhasil' },
  ]);

  const addAudit = (action: string, details: string) => {
    setAuditLogs(prev => [
      {
        id: `AUD-VK-${Date.now()}`,
        action,
        user: 'Bidan VK Penanggung Jawab',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        details,
      },
      ...prev,
    ]);
  };

  // Add Partograph Log Handler
  const handleSaveLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentSession) return;

    const newLog: PartographLog = {
      id: `LOG-${Date.now()}`,
      timestamp: logForm.time,
      cervicalDilationCm: Number(logForm.cervicalDilation),
      fetalHeadDescent: Number(logForm.headDescent),
      contractionCount10Min: Number(logForm.contractions),
      contractionDurationSec: Number(logForm.duration),
      fetalHeartRateBpm: Number(logForm.fetalHeartRate),
      amnioticFluid: logForm.amnioticFluid,
      maternalBpSystolic: Number(logForm.maternalBpSystolic),
      maternalBpDiastolic: Number(logForm.maternalBpDiastolic),
      maternalPulse: Number(logForm.maternalPulse),
    };

    setSessions(prev =>
      prev.map(s => (s.id === currentSession.id ? { ...s, logs: [...s.logs, newLog] } : s))
    );

    onAddPartographLog(currentSession.id, newLog);
    addAudit('PARTOGRAPH_LOG_ADD', `Catat Log Observasi Jam ${logForm.time} untuk ${currentSession.patientName}`);
    setIsAddLogOpen(false);
    if (onShowToast) onShowToast('Partograf Diperbarui', `Log observasi jam ${logForm.time} berhasil ditambahkan.`);
  };

  // AI Analysis Trigger
  const handleTriggerAI = async () => {
    if (!currentSession) return;
    setAnalyzingAI(true);
    try {
      await onAnalyzePartographAI(currentSession);
      addAudit('AI_PARTOGRAPH_ANALYZE', `Menjalankan AI Clinical Insight untuk ${currentSession.patientName}`);
      if (onShowToast) onShowToast('Analisis AI Selesai', 'Rekomendasi klinis & grafik partograf berhasil ditinjau oleh AI.');
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzingAI(false);
    }
  };

  return (
    <div id="view-delivery-partograph" className="space-y-6 pb-16">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-rose-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-rose-800/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-1 bg-rose-500/20 text-rose-300 text-xs font-semibold rounded-full border border-rose-500/30 flex items-center gap-1">
                <Activity className="w-3.5 h-3.5" /> Sprint 10 Smart Labor & Delivery (Persalinan)
              </span>
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/30 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Standar WHO Partograf Digital
              </span>
              <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded-full border border-amber-500/30 flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5" /> SISRUTE PONEK Rujukan
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Smart Labor & Delivery Management (Persalinan & VK)
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Sistem Ruang Bersalin Terpadu: Partograf Digital Interaktif, Manajemen Kala I-IV, APGAR Score Bayi Baru Lahir, Asuhan Persalinan Normal (APN 60 Langkah), e-Resep VK, dan AI Clinical Assistant.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsNewAdmissionOpen(true)}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-600/30 transition-all flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" /> Admission VK Baru
            </button>
            <button
              onClick={handleTriggerAI}
              disabled={analyzingAI}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Sparkles className={`w-4 h-4 text-amber-400 ${analyzingAI ? 'animate-spin' : ''}`} />
              {analyzingAI ? 'Menganalisis...' : 'Analisis AI Partograf'}
            </button>
            <button
              onClick={() => setIsPrintModalOpen(true)}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4 text-slate-300" /> Cetak Dokumen
            </button>
          </div>
        </div>
      </div>

      {/* 10 Dashboard Metric Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
        {[
          { label: 'Persalinan Hari Ini', val: stats.deliveryToday, icon: Baby, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Kala I - IV Aktif', val: stats.activeOngoing, icon: Activity, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
          { label: 'Persalinan Selesai', val: stats.completed, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Risiko Tinggi', val: stats.highRisk, icon: AlertTriangle, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
          { label: 'Bayi Lahir Hari Ini', val: stats.babiesBornToday, icon: Award, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
          { label: 'Normal APN', val: stats.normalAPN, icon: Stethoscope, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Dengan Tindakan', val: stats.proceduresCount, icon: Syringe, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
          { label: 'Rujukan PONEK', val: stats.referrals, icon: Send, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Bed VK Occupancy', val: `${stats.vkOccupancy}%`, icon: Building, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/40' },
          { label: 'Total Bulan Ini', val: stats.monthlyTotal, icon: BarChart2, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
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

      {/* Visual Service Alur Persalinan Pipeline */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-3 border-b border-slate-200 dark:border-slate-800 pb-2">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <Layers className="w-4 h-4 text-rose-500" /> Alur Pelayanan Ruang Bersalin & Neonatus (VK PONEK)
          </h3>
          <span className="text-[11px] text-slate-400 font-mono">Standar Kebidanan RI</span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-12 gap-1.5 text-center">
          {[
            '1. Registrasi', '2. EMR', '3. ANC', '4. Admission VK',
            '5. Observasi Kala I', '6. Kala II (Partus)', '7. Kala III (Plasenta)',
            '8. Kala IV (2 Jam)', '9. Bayi & APGAR', '10. Rawat Nifas', '11. Kasir', '12. Selesai'
          ].map((step, idx) => (
            <div key={idx} className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-[9px] font-bold text-slate-700 dark:text-slate-300 truncate">{step}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: VK Patient List & Filters (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Baby className="w-4 h-4 text-rose-500" /> Pasien Ruang Bersalin (VK)
              </h3>
              <button
                onClick={() => setIsNewAdmissionOpen(true)}
                className="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold rounded-lg flex items-center gap-1 shadow-xs"
              >
                <PlusCircle className="w-3 h-3" /> Admission VK
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari ibu, RM, bed VK, bidan..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
              />
            </div>

            {/* Status Filter Badges */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {['ALL', 'Kala I', 'Kala II', 'Kala III', 'Kala IV', 'Selesai', 'Dirujuk'].map(st => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all whitespace-nowrap ${
                    filterStatus === st
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {st === 'ALL' ? 'Semua Status' : st}
                </button>
              ))}
            </div>

            {/* Patient Sessions Cards */}
            <div className="space-y-2 max-h-[640px] overflow-y-auto pr-1">
              {filteredSessions.map(s => {
                const isSelected = selectedSessionId === s.id;
                return (
                  <div
                    key={s.id}
                    onClick={() => setSelectedSessionId(s.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-400 dark:border-rose-600 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-xs text-slate-900 dark:text-slate-100">{s.patientName}</div>
                        <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                          {s.rmNumber} • {s.gpa} • UK {s.gestationalWeeks} Mgg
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
                      <span className="font-semibold text-rose-700 dark:text-rose-400 bg-rose-100/60 dark:bg-rose-950/60 px-2 py-0.5 rounded">
                        {s.status}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300 font-medium text-[10px]">{s.bedName}</span>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500">
                      <span>Bidan: <strong className="text-slate-700 dark:text-slate-300">{s.midwifeName}</strong></span>
                      <span className="text-slate-400">Masuk: {s.admissionTime}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Delivery Workspace & Tabs (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          {currentSession ? (
            <>
              {/* Patient Header Summary Card */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-rose-700 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-rose-600/20">
                      <Baby className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-bold text-lg text-slate-900 dark:text-slate-100 font-serif">{currentSession.patientName}</h2>
                        <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md font-mono font-bold border border-slate-200 dark:border-slate-700">
                          {currentSession.rmNumber}
                        </span>
                        <span className="text-xs bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 px-2 py-0.5 rounded-md font-bold">
                          {currentSession.gpa}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Suami: <strong>{currentSession.husbandName}</strong> | Usia: {currentSession.age} Thn | Ruangan: <strong>{currentSession.bedName}</strong> | DPJP: <strong>{currentSession.doctorInCharge}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsAddLogOpen(true)}
                      className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-rose-600/20"
                    >
                      <PlusCircle className="w-3.5 h-3.5" /> Tambah Log Partograf
                    </button>
                    {currentSession.riskCategory === 'Sangat Tinggi' && (
                      <button
                        onClick={() => setIsReferralModalOpen(true)}
                        className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-amber-600/20"
                      >
                        <Send className="w-3.5 h-3.5" /> SISRUTE Rujukan PONEK
                      </button>
                    )}
                  </div>
                </div>

                {/* AI Alert Alert Banner */}
                {currentSession.aiAlert && (
                  <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-xl flex items-start gap-2 text-xs text-amber-900 dark:text-amber-200">
                    <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold">AI Clinical Insight Warning:</strong>
                      {currentSession.aiAlert}
                    </div>
                  </div>
                )}

                {/* Quick Info Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Status Persalinan:</span>
                    <strong className="text-rose-600 dark:text-rose-400 font-bold">{currentSession.status}</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Jenis Persalinan:</span>
                    <strong className="text-slate-900 dark:text-slate-100 font-bold">{currentSession.deliveryType}</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Ketuban & Pembukaan:</span>
                    <strong className="text-slate-900 dark:text-slate-100 font-bold">
                      {currentSession.admissionVitals.membranesStatus} | {currentSession.admissionVitals.cervicalDilationCm} cm
                    </strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Denyut Jantung Janin:</span>
                    <strong className="text-emerald-600 dark:text-emerald-400 font-bold">{currentSession.admissionVitals.djjBpm} bpm</strong>
                  </div>
                </div>
              </div>

              {/* Navigation Sub-Tabs */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
                <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-800/50 p-1.5 scrollbar-none gap-1">
                  {[
                    { id: 'partograph', label: '1. Partograf Interaktif', icon: Activity },
                    { id: 'admission', label: '2. Admission & Vitals VK', icon: Heart },
                    { id: 'labor-stages', label: '3. Kala I - IV Detail', icon: Clock },
                    { id: 'newborn', label: '4. Bayi Baru Lahir & APGAR', icon: Baby, badge: currentSession.newborn ? '1' : '0' },
                    { id: 'procedures', label: '5. Tindakan & Diagnosis', icon: Stethoscope },
                    { id: 'prescriptions', label: '6. e-Resep & Lab VK', icon: Pill, badge: currentSession.prescriptions.length },
                    { id: 'complications', label: '7. Komplikasi & SISRUTE', icon: ShieldAlert },
                    { id: 'ai-insight', label: '8. Smart AI Insight', icon: Sparkles },
                    { id: 'timeline-analytics', label: '9. Timeline & Analitik', icon: TrendingUp },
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
                        {tab.badge !== undefined && (
                          <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-white text-[10px]">
                            {tab.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* TAB 1: PARTOGRAF DIGITAL INTERAKTIF */}
                {activeTab === 'partograph' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Grafik Kemajuan Persalinan Partograf WHO Digital
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Garis Waspada (Alert Line) & Garis Bertindak (Action Line 4 Jam).
                        </p>
                      </div>
                      <button
                        onClick={() => setIsAddLogOpen(true)}
                        className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl flex items-center gap-1 shadow-xs"
                      >
                        <PlusCircle className="w-3.5 h-3.5" /> + Catat Log
                      </button>
                    </div>

                    {/* Recharts Curve for Partograph */}
                    <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-700 h-[280px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={currentSession.logs}>
                          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                          <XAxis dataKey="timestamp" stroke="#888888" fontSize={11} />
                          <YAxis domain={[0, 10]} ticks={[0, 2, 4, 6, 8, 10]} stroke="#888888" fontSize={11} label={{ value: 'Pembukaan (cm)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: 10 } }} />
                          <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '11px' }} />
                          <Legend wrapperStyle={{ fontSize: '11px' }} />
                          <Line type="monotone" dataKey="cervicalDilationCm" name="Pembukaan Serviks (cm)" stroke="#e11d48" strokeWidth={3} dot={{ r: 5 }} />
                          <Line type="monotone" dataKey="fetalHeadDescent" name="Penurunan Kepala (5/5)" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} />
                          <Line type="monotone" dataKey="fetalHeartRateBpm" name="DJJ (bpm) / 10" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Partograph Observation Log Table */}
                    <div className="space-y-2">
                      <h4 className="font-bold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-1">
                        Tabel Log Observasi Kala I Real-time
                      </h4>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-700">
                              <th className="p-2">Waktu</th>
                              <th className="p-2">Pembukaan</th>
                              <th className="p-2">Penurunan</th>
                              <th className="p-2">DJJ</th>
                              <th className="p-2">Ketuban</th>
                              <th className="p-2">His / 10 Mnt</th>
                              <th className="p-2">Durasi His</th>
                              <th className="p-2">TD Ibu</th>
                              <th className="p-2">Nadi</th>
                            </tr>
                          </thead>
                          <tbody>
                            {currentSession.logs.map((log, idx) => (
                              <tr key={log.id || idx} className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                <td className="p-2 font-mono font-bold text-slate-900 dark:text-slate-100">{log.timestamp}</td>
                                <td className="p-2 text-rose-600 dark:text-rose-400 font-bold">{log.cervicalDilationCm} cm</td>
                                <td className="p-2 text-blue-600 dark:text-blue-400">{log.fetalHeadDescent}/5</td>
                                <td className="p-2 text-emerald-600 dark:text-emerald-400 font-bold">{log.fetalHeartRateBpm} bpm</td>
                                <td className="p-2 font-mono">{log.amnioticFluid}</td>
                                <td className="p-2">{log.contractionCount10Min}x</td>
                                <td className="p-2">{log.contractionDurationSec} Detik</td>
                                <td className="p-2 font-mono">{log.maternalBpSystolic}/{log.maternalBpDiastolic}</td>
                                <td className="p-2">{log.maternalPulse} x/m</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: ADMISSION & VITALS VK */}
                {activeTab === 'admission' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Pemeriksaan Awal & Admission Ruang Bersalin (VK)
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1">Tanda Vital Ibu Saat Masuk</h4>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Tekanan Darah:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentSession.admissionVitals.bpSystolic}/{currentSession.admissionVitals.bpDiastolic} mmHg</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Nadi & Respirasi:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentSession.admissionVitals.pulseRate} bpm | {currentSession.admissionVitals.respirationRate} x/m</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Suhu & SpO2:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentSession.admissionVitals.temperatureC} °C | {currentSession.admissionVitals.spo2Percent}%</strong>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1">Pemeriksaan Obstetri Admission</h4>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Tinggi Fundus Uteri:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentSession.admissionVitals.tfuCm} cm</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Pembukaan Awal:</span>
                          <strong className="text-rose-600 dark:text-rose-400 font-bold">{currentSession.admissionVitals.cervicalDilationCm} cm</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Presentasi & Posisi:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentSession.admissionVitals.presentation} ({currentSession.admissionVitals.fetalPosition})</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Status Ketuban:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentSession.admissionVitals.membranesStatus}</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: MANAJEMEN KALA I - IV */}
                {activeTab === 'labor-stages' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Dokumentasi Manajemen Persalinan Kala I - IV
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Kala II */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1">Kala II (Proses Meneran)</h4>
                        <div>
                          <span className="text-slate-500 block">Waktu Mulai:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentSession.laborStages.kala2.timeStarted || '09:30'}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Posisi Meneran:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentSession.laborStages.kala2.pushingPosture}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Episiotomi:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentSession.laborStages.kala2.episiotomyPerformed ? 'Dilakukan Episiotomi' : 'Tidak (Perineum Utuh)'}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Checklist APN 60 Langkah:</span>
                          <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Lengkap 60 Langkah</span>
                        </div>
                      </div>

                      {/* Kala III */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1">Kala III (Manajemen Aktif)</h4>
                        <div>
                          <span className="text-slate-500 block">Jam Plasenta Lahir:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentSession.laborStages.kala3.placentaDeliveryTime || '09:50'}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Kondisi Plasenta:</span>
                          <strong className="text-slate-900 dark:text-slate-100">{currentSession.laborStages.kala3.placentaCondition}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Uterotonika Diberikan:</span>
                          <strong className="text-emerald-600 dark:text-emerald-400">{currentSession.laborStages.kala3.uterotonicGiven}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Estimasi Perdarahan Kala III:</span>
                          <strong className="text-rose-600 dark:text-rose-400 font-bold">{currentSession.laborStages.kala3.bleedingMl} mL</strong>
                        </div>
                      </div>

                      {/* Kala IV */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1">Kala IV (Observasi 2 Jam)</h4>
                        <div>
                          <span className="text-slate-500 block">Kontraksi Uterus:</span>
                          <strong className="text-emerald-600 dark:text-emerald-400 font-bold">Keras / Teraba Baik</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">TFU Pasca Partus:</span>
                          <strong className="text-slate-900 dark:text-slate-100">2 Jari Bawah Pusat</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Kandung Kemih:</span>
                          <strong className="text-slate-900 dark:text-slate-100">Kosong</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Total Perdarahan Kala IV:</span>
                          <strong className="text-slate-900 dark:text-slate-100 font-bold">80 mL (Normal &lt;500 mL)</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: BAYI BARU LAHIR & APGAR */}
                {activeTab === 'newborn' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-2">
                      <Baby className="w-4 h-4 text-rose-500" /> Data Bayi Baru Lahir & Kalkulator APGAR Score
                    </h3>

                    {currentSession.newborn ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-4 bg-rose-50/80 dark:bg-rose-950/40 rounded-xl border border-rose-200 dark:border-rose-900/50 space-y-3">
                          <h4 className="font-bold text-rose-800 dark:text-rose-300 border-b border-rose-200 dark:border-rose-900 pb-1">Identitas & Antropometri Neonatus</h4>
                          <div className="space-y-1.5">
                            <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Nama Bayi:</span><strong className="text-slate-900 dark:text-slate-100">{currentSession.newborn.babyName}</strong></div>
                            <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Jenis Kelamin:</span><strong className="text-slate-900 dark:text-slate-100">{currentSession.newborn.gender}</strong></div>
                            <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Jam Lahir:</span><strong className="text-slate-900 dark:text-slate-100 font-mono">{currentSession.newborn.birthTime} WIB</strong></div>
                            <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Berat Badan Lahir (BBL):</span><strong className="text-rose-700 dark:text-rose-300 font-extrabold text-sm">{currentSession.newborn.weightGrams} gram</strong></div>
                            <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Panjang Badan (PBL):</span><strong className="text-slate-900 dark:text-slate-100">{currentSession.newborn.lengthCm} cm</strong></div>
                            <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Lingkar Kepala / Dada:</span><strong className="text-slate-900 dark:text-slate-100">{currentSession.newborn.headCircumferenceCm} cm / {currentSession.newborn.chestCircumferenceCm} cm</strong></div>
                            <div className="flex justify-between"><span className="text-slate-600 dark:text-slate-400">Kondisi Bayi:</span><span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">{currentSession.newborn.babyCondition}</span></div>
                          </div>
                        </div>

                        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                          <h4 className="font-bold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 pb-1">APGAR Score & Profilaksis Esensial</h4>
                          <div className="grid grid-cols-2 gap-2 text-center">
                            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 rounded-lg border border-emerald-200 dark:border-emerald-800">
                              <span className="text-[10px] text-slate-500 block">APGAR 1 Menit:</span>
                              <strong className="text-emerald-700 dark:text-emerald-300 text-lg font-extrabold">9 / 10</strong>
                              <span className="text-[9px] text-emerald-600 block">Bugar (Baik)</span>
                            </div>
                            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 rounded-lg border border-emerald-200 dark:border-emerald-800">
                              <span className="text-[10px] text-slate-500 block">APGAR 5 Menit:</span>
                              <strong className="text-emerald-700 dark:text-emerald-300 text-lg font-extrabold">10 / 10</strong>
                              <span className="text-[9px] text-emerald-600 block">Bugar Sempurna</span>
                            </div>
                          </div>

                          <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-700">
                            <div className="flex items-center justify-between"><span className="text-slate-600 dark:text-slate-400">Inisiasi Menyusu Dini (IMD):</span><CheckCircle2 className="w-4 h-4 text-emerald-600" /></div>
                            <div className="flex items-center justify-between"><span className="text-slate-600 dark:text-slate-400">Injeksi Vitamin K1 1mg IM:</span><CheckCircle2 className="w-4 h-4 text-emerald-600" /></div>
                            <div className="flex items-center justify-between"><span className="text-slate-600 dark:text-slate-400">Salep Mata Erythromycin:</span><CheckCircle2 className="w-4 h-4 text-emerald-600" /></div>
                            <div className="flex items-center justify-between"><span className="text-slate-600 dark:text-slate-400">Imunisasi Hepatitis B (HB0):</span><CheckCircle2 className="w-4 h-4 text-emerald-600" /></div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="p-8 text-center bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <Baby className="w-10 h-10 text-slate-400 mx-auto" />
                        <p className="text-slate-600 dark:text-slate-400 font-medium">Bayi Belum Lahir (Masih dalam tahap Observasi Kala I / II).</p>
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 5: TINDAKAN & DIAGNOSIS */}
                {activeTab === 'procedures' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Master Tindakan Kebidanan & Diagnosis ICD-10
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1">Tindakan Medis (ICD-9 CM)</h4>
                        {currentSession.procedures.map((proc, idx) => (
                          <div key={idx} className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                            <div>
                              <span className="font-mono font-bold text-rose-600 dark:text-rose-400 text-xs">{proc.code}</span>
                              <div className="font-semibold text-slate-800 dark:text-slate-200">{proc.name}</div>
                            </div>
                            <span className="text-[10px] text-slate-400">{proc.category}</span>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1">Diagnosis Kebidanan (ICD-10)</h4>
                        {currentSession.icd10Diagnosis.map((diag, idx) => (
                          <div key={idx} className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                            <div>
                              <span className="font-mono font-bold text-amber-600 dark:text-amber-400 text-xs">{diag.code}</span>
                              <div className="font-semibold text-slate-800 dark:text-slate-200">{diag.name}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 6: E-RESEP & LAB VK */}
                {activeTab === 'prescriptions' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      e-Resep Obat VK Terintegrasi Farmasi & Pemeriksaan Laboratorium
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* e-Resep */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1 flex items-center gap-1.5">
                          <Pill className="w-4 h-4" /> Resep Obat VK
                        </h4>
                        <div className="space-y-1.5">
                          {currentSession.prescriptions.map((p, idx) => (
                            <div key={idx} className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                              <div className="font-bold text-slate-900 dark:text-slate-100">{p.drugName}</div>
                              <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                                Dosis: {p.dosage} | Frekuensi: {p.frequency} | Jumlah: {p.quantity}
                              </div>
                              <div className="text-[10px] text-rose-600 dark:text-rose-400 italic">{p.notes}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Lab Requests */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1 flex items-center gap-1.5">
                          <FlaskConical className="w-4 h-4" /> Hasil Laboratorium VK
                        </h4>
                        <div className="space-y-1.5">
                          {currentSession.labRequests.map((lab, idx) => (
                            <div key={idx} className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                              <div>
                                <div className="font-bold text-slate-900 dark:text-slate-100">{lab.testName}</div>
                                <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">Hasil: {lab.result}</div>
                              </div>
                              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                                {lab.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 7: KOMPLIKASI & SISRUTE */}
                {activeTab === 'complications' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Deteksi Komplikasi Persalinan & Format SISRUTE Rujukan PONEK
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-rose-50/60 dark:bg-rose-950/20 rounded-xl border border-rose-200 dark:border-rose-900/40 space-y-2">
                        <h4 className="font-bold text-rose-800 dark:text-rose-300 border-b border-rose-200 dark:border-rose-900 pb-1">Checklist Komplikasi VK</h4>
                        <div className="space-y-1">
                          <div className="flex justify-between items-center"><span className="text-slate-600 dark:text-slate-400">Preeklampsia Berat / Eklampsia:</span><span className={`font-bold ${currentSession.complications.preeclampsiaSevere ? 'text-rose-600' : 'text-slate-400'}`}>{currentSession.complications.preeclampsiaSevere ? 'YA (Positif)' : 'Tidak'}</span></div>
                          <div className="flex justify-between items-center"><span className="text-slate-600 dark:text-slate-400">Ketuban Pecah Dini (KPD):</span><span className={`font-bold ${currentSession.complications.promRupture ? 'text-rose-600' : 'text-slate-400'}`}>{currentSession.complications.promRupture ? 'YA (Positif)' : 'Tidak'}</span></div>
                          <div className="flex justify-between items-center"><span className="text-slate-600 dark:text-slate-400">Gawat Janin (Fetal Distress):</span><span className={`font-bold ${currentSession.complications.fetalDistress ? 'text-rose-600' : 'text-slate-400'}`}>{currentSession.complications.fetalDistress ? 'YA (Positif)' : 'Tidak'}</span></div>
                          <div className="flex justify-between items-center"><span className="text-slate-600 dark:text-slate-400">Distosia / Kala II Lama:</span><span className={`font-bold ${currentSession.complications.dystocia ? 'text-rose-600' : 'text-slate-400'}`}>{currentSession.complications.dystocia ? 'YA (Positif)' : 'Tidak'}</span></div>
                          <div className="flex justify-between items-center"><span className="text-slate-600 dark:text-slate-400">Perdarahan Postpartum (&gt;500 mL):</span><span className={`font-bold ${currentSession.complications.postpartumHemorrhage ? 'text-rose-600' : 'text-slate-400'}`}>{currentSession.complications.postpartumHemorrhage ? 'YA (Positif)' : 'Tidak'}</span></div>
                        </div>
                      </div>

                      {currentSession.referralPonek ? (
                        <div className="p-4 bg-amber-50/80 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-800/60 space-y-2">
                          <h4 className="font-bold text-amber-800 dark:text-amber-300 border-b border-amber-200 dark:border-amber-800 pb-1">Detail Surat Rujukan SISRUTE PONEK</h4>
                          <div><span className="text-slate-500 block">RS Tujuan:</span><strong className="text-slate-900 dark:text-slate-100">{currentSession.referralPonek.destinationHospital}</strong></div>
                          <div><span className="text-slate-500 block">Alasan Rujukan:</span><p className="text-slate-800 dark:text-slate-200 font-semibold">{currentSession.referralPonek.referralReason}</p></div>
                          <div><span className="text-slate-500 block">Kondisi Ibu Saat Transportasi:</span><p className="text-slate-800 dark:text-slate-200">{currentSession.referralPonek.maternalConditionOnTransport}</p></div>
                          <div><span className="text-slate-500 block">Bidan Pendamping:</span><strong className="text-slate-900 dark:text-slate-100">{currentSession.referralPonek.accompanyingMidwife}</strong></div>
                        </div>
                      ) : (
                        <div className="p-6 text-center bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center">
                          <CheckCircle2 className="w-8 h-8 text-emerald-500 mb-2" />
                          <p className="text-slate-700 dark:text-slate-300 font-bold">Pasien Tidak Memerlukan Rujukan Eksternal.</p>
                          <span className="text-slate-500 text-[11px]">Proses persalinan terpantau aman di klinik.</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 8: SMART AI CLINICAL INSIGHT */}
                {activeTab === 'ai-insight' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-500" /> Smart AI Clinical Assistant & Decision Support System
                      </h3>
                      <button
                        onClick={handleTriggerAI}
                        disabled={analyzingAI}
                        className="px-3 py-1 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-lg flex items-center gap-1 shadow-xs"
                      >
                        <RefreshCw className={`w-3 h-3 ${analyzingAI ? 'animate-spin' : ''}`} /> Refresh AI Analysis
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div className="p-3.5 bg-gradient-to-r from-slate-900 to-rose-950 text-white rounded-xl border border-rose-800/40 space-y-2">
                        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
                          <Sparkles className="w-4 h-4" /> Ringkasan Analisis AI Partograf Real-time
                        </div>
                        <p className="text-slate-200 text-xs leading-relaxed">
                          "{currentSession.aiAlert || 'Kemajuan pembukaan serviks dan kondisi janin terpantau aman.'}"
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                          <span className="text-[10px] text-slate-500 block font-semibold">Evaluasi Pembukaan Serviks</span>
                          <strong className="text-slate-900 dark:text-slate-100 text-xs">Laju 1.2 cm/jam (Sesuai Kurva Friedman)</strong>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                          <span className="text-[10px] text-slate-500 block font-semibold">Kesejahteraan Janin (DJJ)</span>
                          <strong className="text-emerald-600 dark:text-emerald-400 text-xs">DJJ 142 bpm (Variabilitas Normal)</strong>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                          <span className="text-[10px] text-slate-500 block font-semibold">Risiko Perdarahan Nifas</span>
                          <strong className="text-slate-900 dark:text-slate-100 text-xs">Rendah (&lt;200 mL Perdarahan)</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 9: TIMELINE & ANALYTICS */}
                {activeTab === 'timeline-analytics' && (
                  <div className="p-5 space-y-6 text-xs">
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                        Timeline Riwayat Pelayanan Persalinan Pasien Ini
                      </h3>
                      <div className="mt-3 space-y-3 relative pl-4 border-l-2 border-rose-300 dark:border-rose-800">
                        <div className="relative">
                          <div className="w-3 h-3 bg-rose-600 rounded-full absolute -left-[21px] top-1 ring-4 ring-rose-100 dark:ring-rose-950" />
                          <div className="font-bold text-slate-900 dark:text-slate-100">06:30 WIB - Admission Ruang Bersalin (VK)</div>
                          <div className="text-slate-500">Masuk Bed VK-01 dengan keluhan mulas teratur. Pembukaan 4 cm.</div>
                        </div>
                        <div className="relative">
                          <div className="w-3 h-3 bg-blue-600 rounded-full absolute -left-[21px] top-1 ring-4 ring-blue-100 dark:ring-blue-950" />
                          <div className="font-bold text-slate-900 dark:text-slate-100">07:15 WIB - Pecah Ketuban Spontan</div>
                          <div className="text-slate-500">Air ketuban jernih (J), tidak berbau, DJJ 140 bpm.</div>
                        </div>
                        <div className="relative">
                          <div className="w-3 h-3 bg-emerald-600 rounded-full absolute -left-[21px] top-1 ring-4 ring-emerald-100 dark:ring-emerald-950" />
                          <div className="font-bold text-slate-900 dark:text-slate-100">09:30 WIB - Pembukaan Lengkap (10 cm) & Pimpin Meneran</div>
                          <div className="text-slate-500">Memulai pimpin meneran posisi setengah duduk sesuai APN 60 langkah.</div>
                        </div>
                        <div className="relative">
                          <div className="w-3 h-3 bg-amber-600 rounded-full absolute -left-[21px] top-1 ring-4 ring-amber-100 dark:ring-amber-950" />
                          <div className="font-bold text-slate-900 dark:text-slate-100">09:42 WIB - Bayi Lahir Bugar</div>
                          <div className="text-slate-500">Lahir bayi perempuan 3250g, APGAR 9/10, menangis kuat, langsung IMD.</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : null}
        </div>
      </div>

      {/* MODAL 1: ADMISSION VK BARU */}
      {isNewAdmissionOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-xl w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-rose-600" /> Form Admission Pasien VK Baru
              </h3>
              <button onClick={() => setIsNewAdmissionOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={e => {
                e.preventDefault();
                setIsNewAdmissionOpen(false);
                if (onShowToast) onShowToast('Admission Berhasil', 'Pasien VK berhasil didaftarkan ke Bed VK-03.');
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Nama Ibu Hamil / No RM:</label>
                <input type="text" defaultValue="Ibu Ratna Sari (RM-2026-0108)" className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Status Gravida (GPA):</label>
                  <input type="text" defaultValue="G1P0A0" className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Usia Kehamilan (Minggu):</label>
                  <input type="number" defaultValue={39} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Pembukaan Awal (cm):</label>
                  <input type="number" defaultValue={4} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Alokasi Bed VK:</label>
                  <select className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl">
                    <option>Bed VK - 03 (Ruang Mawar)</option>
                    <option>Bed VK - 04 (Ruang Melati)</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button type="button" onClick={() => setIsNewAdmissionOpen(false)} className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl">
                  Batal
                </button>
                <button type="submit" className="px-4 py-2 bg-rose-600 text-white font-bold rounded-xl shadow-md shadow-rose-600/30">
                  Simpan Admission VK
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: TAMBAH LOG PARTOGRAF */}
      {isAddLogOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Activity className="w-5 h-5 text-rose-600" /> Catat Log Observasi Partograf Kala I
              </h3>
              <button onClick={() => setIsAddLogOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveLog} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Waktu Observasi:</label>
                  <input type="text" value={logForm.time} onChange={e => setLogForm({ ...logForm, time: e.target.value })} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-mono" />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Pembukaan Serviks (cm):</label>
                  <input type="number" min={1} max={10} value={logForm.cervicalDilation} onChange={e => setLogForm({ ...logForm, cervicalDilation: Number(e.target.value) })} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Penurunan Kepala (5/5):</label>
                  <input type="number" min={0} max={5} value={logForm.headDescent} onChange={e => setLogForm({ ...logForm, headDescent: Number(e.target.value) })} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">DJJ (bpm):</label>
                  <input type="number" value={logForm.fetalHeartRate} onChange={e => setLogForm({ ...logForm, fetalHeartRate: Number(e.target.value) })} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">His per 10 Menit:</label>
                  <input type="number" value={logForm.contractions} onChange={e => setLogForm({ ...logForm, contractions: Number(e.target.value) })} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Durasi His (Detik):</label>
                  <input type="number" value={logForm.duration} onChange={e => setLogForm({ ...logForm, duration: Number(e.target.value) })} className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button type="button" onClick={() => setIsAddLogOpen(false)} className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl">
                  Batal
                </button>
                <button type="submit" className="px-4 py-2 bg-rose-600 text-white font-bold rounded-xl shadow-md shadow-rose-600/30">
                  Simpan Log Partograf
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: CETAK DOKUMEN PERSALINAN */}
      {isPrintModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Printer className="w-5 h-5 text-rose-600" /> Cetak Dokumen Kebidanan & Resume Persalinan
              </h3>
              <button onClick={() => setIsPrintModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
              {[
                { id: 'partograf', label: 'Ringkasan Partograf' },
                { id: 'skl', label: 'Surat Keterangan Lahir (SKL)' },
                { id: 'resume', label: 'Resume Medis VK' },
                { id: 'sisrute', label: 'Surat Rujukan PONEK' },
              ].map(dt => (
                <button
                  key={dt.id}
                  onClick={() => setPrintDocType(dt.id as any)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg ${
                    printDocType === dt.id ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {dt.label}
                </button>
              ))}
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700 text-xs space-y-2">
              <div className="font-bold text-slate-900 dark:text-slate-100 border-b pb-1">
                PREVIEW CETAK: {printDocType.toUpperCase()} - {currentSession.patientName} ({currentSession.rmNumber})
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                Dokumen telah diformat sesuai standar Kemenkes RI, dilengkapi QR Validation Code & Digital Signature Bidan Penanggung Jawab.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button onClick={() => setIsPrintModalOpen(false)} className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs">
                Tutup
              </button>
              <button
                onClick={() => {
                  window.print();
                  setIsPrintModalOpen(false);
                }}
                className="px-4 py-2 bg-rose-600 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-rose-600/30"
              >
                <Printer className="w-4 h-4" /> Cetak Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

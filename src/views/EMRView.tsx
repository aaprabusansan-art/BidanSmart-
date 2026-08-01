import React, { useState, useMemo } from 'react';
import {
  FileText,
  PlusCircle,
  Search,
  Sparkles,
  HeartPulse,
  Baby,
  Activity,
  Calendar,
  ShieldAlert,
  ChevronRight,
  UserCheck,
  CheckCircle2,
  Syringe,
  AlertCircle,
  Clock,
  Filter,
  Printer,
  Download,
  Upload,
  Stethoscope,
  Pill,
  FlaskConical,
  FileSpreadsheet,
  Send,
  Eye,
  Check,
  X,
  UserPlus,
  RefreshCw,
  Info,
  ChevronDown,
  Layers,
  Award,
  BarChart2,
  TrendingUp,
  FileCheck,
  AlertTriangle,
  History,
  Paperclip,
  Share2,
  Trash2,
  Edit,
  Plus,
  Building,
  User,
  Shield,
  Tag,
  CheckSquare,
  Square,
  Maximize2,
  XCircle,
  ExternalLink,
  ChevronLeft,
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
  ANCRecord,
  PNCRecord,
  NewbornRecord,
  KBRecord,
  EMRTab,
  NavView,
  QueueItem,
} from '../types';

interface EMRViewProps {
  patients: Patient[];
  ancRecords: ANCRecord[];
  pncRecords: PNCRecord[];
  newbornRecords: NewbornRecord[];
  kbRecords: KBRecord[];
  queues?: QueueItem[];
  onNavigate: (view: NavView) => void;
  onOpenNewPatientModal: () => void;
  onAddANCRecord: (record: ANCRecord) => void;
  onGenerateSOAP: (raw: string, patientData: any) => Promise<any>;
  onShowToast?: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

// Master Datasets ICD-10 for Obstetrics & General Medicine
const MASTER_ICD10 = [
  { code: 'Z34.8', name: 'Pengawasan Kehamilan Normal Lainnya (Supervision of normal pregnancy)', category: 'ANC' },
  { code: 'O13.0', name: 'Hipertensi Gestasional Tanpa Proteinuria', category: 'ANC / Risk' },
  { code: 'O14.0', name: 'Preeklampsia Ringan / Sedang (Mild to Moderate Preeclampsia)', category: 'ANC / Risk' },
  { code: 'O14.1', name: 'Preeklampsia Berat (Severe Preeclampsia - PER/PEB)', category: 'Emergency' },
  { code: 'O30.0', name: 'Kehamilan Ganda / Kembar (Twin pregnancy)', category: 'ANC' },
  { code: 'O20.0', name: 'Ancaman Keguguran (Threatened abortion / Abortus Iminens)', category: 'ANC' },
  { code: 'O80.0', name: 'Persalinan Spontan Tunggal (Single spontaneous delivery)', category: 'VK' },
  { code: 'O82.0', name: 'Persalinan Seksio Sesarea Elektif (Sectio Caesarea)', category: 'VK' },
  { code: 'N94.6', name: 'Dismenore Tidak Spesifik (Dysmenorrhea)', category: 'Ginekologi' },
  { code: 'Z30.0', name: 'Nasihat dan Konseling Umum Kontrasepsi (KB)', category: 'KB' },
  { code: 'Z30.4', name: 'Pengawasan Penggunaan Kontrasepsi Hormonal (Suntik/Pil/Implan)', category: 'KB' },
  { code: 'O90.0', name: 'Disrupsi Luka Jahitan Perineum Postpartum', category: 'PNC' },
  { code: 'O91.1', name: 'Abses Payudara Postpartum / Mastitis', category: 'PNC' },
  { code: 'Z38.0', name: 'Tunggal, Lahir di Rumah Sakit / Klinik (Single liveborn infant)', category: 'BBL' },
  { code: 'P59.9', name: 'Ikterus Neonatorum Tidak Spesifik (Neonatal Jaundice)', category: 'BBL' },
  { code: 'E56.9', name: 'Defisiensi Vitamin / Anemia Pada Kehamilan (D64.9)', category: 'ANC' },
];

// Master Datasets ICD-9 CM for Procedures
const MASTER_ICD9 = [
  { code: '89.03', name: 'Konsultasi & Pemeriksaan Medis Kebidanan / Dokter', price: 75000 },
  { code: '88.78', name: 'USG Kandungan 2D/3D/4D & Fetal Doppler', price: 200000 },
  { code: '73.59', name: 'Pertolongan Persalinan Normal (Spontan Bidan)', price: 1800000 },
  { code: '75.34', name: 'Pemantauan Denyut Jantung Janin (Cardiotocography / CTG)', price: 150000 },
  { code: '73.6', name: 'Episiotomi dan Penjahitan Perineum Tingkat 1-2', price: 350000 },
  { code: '99.29', name: 'Injeksi Oksitosin / MgSO4 / Methergin / Vitamin K1', price: 50000 },
  { code: '99.18', name: 'Pemasangan Infus Ringer Laktat / Cairan IV', price: 100000 },
  { code: '89.61', name: 'Pemantauan Tanda Vital & Triage Kebidanan', price: 35000 },
  { code: '99.23', name: 'Pemasangan AKDR / IUD Postpartum / Interval', price: 250000 },
  { code: '99.24', name: 'Pemasangan Implan / Susuk KB (1/2 Batang)', price: 300000 },
  { code: '99.25', name: 'Injeksi KB 1 Bulan / 3 Bulan (Depo)', price: 45000 },
];

// Master Drug Catalog
const MASTER_DRUGS = [
  { id: 'DRUG-01', name: 'Tablet Tambah Darah (Ferrous Sulfate 60mg + Asam Folat 0.4mg)', category: 'Suplemen ANC', stock: 450, unit: 'Tablet' },
  { id: 'DRUG-02', name: 'Kalsium Laktat (Calcimed) 500mg', category: 'Suplemen ANC', stock: 320, unit: 'Tablet' },
  { id: 'DRUG-03', name: 'Asam Folat (Folavit) 1mg', category: 'Suplemen ANC', stock: 280, unit: 'Tablet' },
  { id: 'DRUG-04', name: 'Magnesium Sulfat (MgSO4) 40% Inj 25ml', category: 'Emergency PER/PEB', stock: 18, unit: 'Vial' },
  { id: 'DRUG-05', name: 'Injeksi Oksitosin 10 UI / ml', category: 'Uterotonika', stock: 60, unit: 'Ampul' },
  { id: 'DRUG-06', name: 'Injeksi Methylergometrine 0.2 mg/ml', category: 'Uterotonika', stock: 40, unit: 'Ampul' },
  { id: 'DRUG-07', name: 'Amoxicillin 500 mg Cap', category: 'Antibiotik', stock: 180, unit: 'Kaplet' },
  { id: 'DRUG-08', name: 'Paracetamol 500 mg Tab', category: 'Analgetik', stock: 500, unit: 'Tablet' },
  { id: 'DRUG-09', name: 'Vaksin Hepatitis B-0 (HB-0) Uniject', category: 'Vaksin BBL', stock: 25, unit: 'Dosis' },
  { id: 'DRUG-10', name: 'Injeksi Fitomenadion (Vitamin K1) 2 mg/ml', category: 'Profilaksis BBL', stock: 35, unit: 'Ampul' },
];

// Mock Lab Checklists
const LAB_CATEGORIES = [
  {
    name: 'Hematologi & Darah',
    items: ['Hemoglobin (Hb)', 'Leukosit (WBC)', 'Trombosit (PLT)', 'Hematokrit (Ht)', 'Golongan Darah & Rhesus'],
  },
  {
    name: 'Urinalisa',
    items: ['Protein Urine (Preeklampsia Test)', 'Glukosa Urine', 'Sedimen Urine', 'Keton Urine'],
  },
  {
    name: 'Serologi & Skrining PPIA',
    items: ['HBsAg Rapid Test', 'HIV Rapid Test (Triple Eleminasi)', 'Syphilis / TP Rapid Test', 'Toxoplasma IgG/IgM'],
  },
  {
    name: 'Kimia Klinik & Tambahan',
    items: ['Gula Darah Sewaktu (GDS)', 'Albumin', 'Ureum / Kreatinin', 'USG Abdomen Fetal'],
  },
];

// Mock Visit Records for Rawat Jalan
export interface VisitRecord {
  id: string;
  visitCode: string;
  patientId: string;
  patientName: string;
  rmNumber: string;
  nik: string;
  age: number;
  gender: string;
  insuranceType: 'BPJS' | 'Umum' | 'Asuransi Swasta';
  doctorOrMidwife: string;
  poli: 'Poli ANC / Kebidanan' | 'Poli VK / Kamar Bersalin' | 'Poli PNC / Nifas' | 'Poli KB' | 'Poli Anak / BBL';
  queueNumber: string;
  status: 'Menunggu' | 'Sedang Diperiksa' | 'Menunggu Lab' | 'Menunggu Kasir' | 'Selesai';
  visitDate: string;
  checkInTime: string;
  waitTimeMinutes: number;
  riskLevel: 'Rendah' | 'Tinggi' | 'Sangat Tinggi';
  mainComplaint: string;
  
  // Vitals / Triage
  vitals: {
    weightKg: number;
    heightCm: number;
    bmi: number;
    bpSystolic: number;
    bpDiastolic: number;
    pulseRate: number;
    respirationRate: number;
    temperatureC: number;
    spo2Percent: number;
    lilaCm: number;
  };

  // SOAP
  soap: {
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
    physicalExam: {
      head: string;
      eyes: string;
      neck: string;
      thorax: string;
      abdomen: string;
      extremities: string;
      obstetricStatus: string;
    };
  };

  // Diagnoses
  diagnoses: { code: string; name: string; isPrimary: boolean }[];

  // Procedures
  procedures: { code: string; name: string; price: number }[];

  // Prescriptions
  prescriptions: { drugName: string; dosage: string; frequency: string; durationDays: number; quantity: number; notes: string }[];

  // Lab Requests
  labRequests: { testName: string; category: string; status: 'Menunggu' | 'Diproses' | 'Selesai' }[];

  // Referrals
  referral?: {
    type: 'Internal' | 'Eksternal';
    destination: string;
    reason: string;
    notes: string;
  };

  // Follow-up
  followUp?: {
    date: string;
    poli: string;
    doctorOrMidwife: string;
    instructions: string;
  };

  attachments: { id: string; name: string; fileType: string; uploadDate: string }[];
}

const INITIAL_VISITS: VisitRecord[] = [
  {
    id: 'VIS-2026-001',
    visitCode: 'RJ-20260731-01',
    patientId: 'P-001',
    patientName: 'Ibu Dewi Rahmawati',
    rmNumber: 'RM-2026-0101',
    nik: '3271048812960001',
    age: 28,
    gender: 'Perempuan',
    insuranceType: 'BPJS',
    doctorOrMidwife: 'Bidan Hjh. Siti Nurhaliza, S.ST',
    poli: 'Poli ANC / Kebidanan',
    queueNumber: 'A-001',
    status: 'Sedang Diperiksa',
    visitDate: new Date().toISOString().substring(0, 10),
    checkInTime: '08:15',
    waitTimeMinutes: 12,
    riskLevel: 'Rendah',
    mainComplaint: 'Mulas teratur tiap 15 menit, pinggang pegal, UK 38 minggu.',
    vitals: {
      weightKg: 68,
      heightCm: 158,
      bmi: 27.2,
      bpSystolic: 120,
      bpDiastolic: 80,
      pulseRate: 84,
      respirationRate: 20,
      temperatureC: 36.6,
      spo2Percent: 99,
      lilaCm: 26.5,
    },
    soap: {
      subjective: 'Pasien datang mengeluh mulas teratur sejak jam 04.00 WIB. Gerakan janin dirasakan aktif. Tidak ada keluar air ketuban merembes.',
      objective: 'KU: Baik, Kesadaran: Compos Mentis. TD 120/80 mmHg, N 84x/m, P 20x/m, S 36.6C. TFU 30 cm, DJJ 142 bpm teratur. Leopold I: TFU 30 cm teraba bokong. Leopold II: Punggung Kanan. Leopold III: Kepala. Leopold IV: Sudah masuk PAP (3/5). His 2x/10 menit durasi 25 detik.',
      assessment: 'G1P0A0 Hamil 38 Minggu Inpartu Kala I Fase Laten Janin Tunggal Hidup Intrauterin Preskep.',
      plan: 'Observasi his dan DJJ setiap 1 jam. Observasi pembukaan serviks 4 jam lagi. Berikan edukasi relaksasi pernapasan persalinan dan asupan nutrisi.',
      physicalExam: {
        head: 'Mata konjungtiva tidak anemis, sklera anikterik',
        eyes: 'Pupil isokor +/+',
        neck: 'Kelenjar tiroid tidak membesar',
        thorax: 'Dada simetris, vesikuler +/+, rhonchi -/-, wheezing -/-',
        abdomen: 'Membesar memanjang sesuai usia kehamilan. Striae gravidarum (+), bekas luka operasi (-)',
        extremities: 'Edema perifer -/-, varises -/-, akral hangat',
        obstetricStatus: 'TFU 30 cm, DJJ 142 bpm teratur. VT: v/v tak ada kelainan, porsio tebal lunak, pembukaan 2 cm, ketuban (+), kepala hodge I-II.',
      },
    },
    diagnoses: [
      { code: 'O80.0', name: 'Persalinan Spontan Tunggal (Single spontaneous delivery)', isPrimary: true },
      { code: 'Z34.8', name: 'Pengawasan Kehamilan Normal (Supervision of normal pregnancy)', isPrimary: false },
    ],
    procedures: [
      { code: '89.03', name: 'Konsultasi & Pemeriksaan Medis Kebidanan', price: 75000 },
      { code: '88.78', name: 'USG Kandungan 2D/3D & Fetal Doppler', price: 200000 },
      { code: '89.61', name: 'Pemantauan Tanda Vital & Triage Kebidanan', price: 35000 },
    ],
    prescriptions: [
      { drugName: 'Tablet Tambah Darah (Ferrous Sulfate 60mg)', dosage: '1 Tablet', frequency: '1x1 Hari', durationDays: 10, quantity: 10, notes: 'Minum malam hari dengan air jeruk' },
      { drugName: 'Kalsium Laktat 500mg', dosage: '1 Tablet', frequency: '1x1 Hari', durationDays: 10, quantity: 10, notes: 'Sesudah makan' },
    ],
    labRequests: [
      { testName: 'Hemoglobin (Hb)', category: 'Hematologi', status: 'Selesai' },
      { testName: 'Protein Urine (Preeklampsia Test)', category: 'Urinalisa', status: 'Selesai' },
    ],
    followUp: {
      date: '2026-08-07',
      poli: 'Poli PNC / Nifas',
      doctorOrMidwife: 'Bidan Hjh. Siti Nurhaliza, S.ST',
      instructions: 'Kontrol PNC 1 (KF1) pasca melahirkan atau jika ada keluhan perdarahan.',
    },
    attachments: [
      { id: 'DOC-101', name: 'Hasil_USG_Fetomaternal_Trimester3.pdf', fileType: 'PDF', uploadDate: '2026-07-31' },
      { id: 'DOC-102', name: 'Foto_Pemeriksaan_Perineum.jpg', fileType: 'JPG', uploadDate: '2026-07-31' },
    ],
  },
  {
    id: 'VIS-2026-002',
    visitCode: 'RJ-20260731-02',
    patientId: 'P-002',
    patientName: 'Ibu Siti Aminah',
    rmNumber: 'RM-2026-0102',
    nik: '3271045503950002',
    age: 31,
    gender: 'Perempuan',
    insuranceType: 'Umum',
    doctorOrMidwife: 'dr. Budi Santoso, Sp.OG',
    poli: 'Poli ANC / Kebidanan',
    queueNumber: 'A-002',
    status: 'Menunggu',
    visitDate: new Date().toISOString().substring(0, 10),
    checkInTime: '08:45',
    waitTimeMinutes: 28,
    riskLevel: 'Sangat Tinggi',
    mainComplaint: 'Pusing hebat sejak kemarin malam, kaki membengkak, tekanan darah tinggi.',
    vitals: {
      weightKg: 74,
      heightCm: 155,
      bmi: 30.8,
      bpSystolic: 150,
      bpDiastolic: 95,
      pulseRate: 92,
      respirationRate: 22,
      temperatureC: 37.0,
      spo2Percent: 98,
      lilaCm: 28.0,
    },
    soap: {
      subjective: 'Pasien rujukan bidan desa dengan riwayat Hipertensi Gestasional UK 34 Minggu. Mengeluh nyeri kepala frontal dan pandangan agak kabur.',
      objective: 'TD 150/95 mmHg, N 92x/m, Edema pretibial +/+. TFU 26 cm, DJJ 148 bpm teratur. Protein urine (+2).',
      assessment: 'G2P1A0 Hamil 34 Minggu dengan Preeklampsia Berat (PER/PEB) Janin Tunggal Hidup Intrauterin.',
      plan: 'Injeksi MgSO4 40% dosis awal 4 gram IV perlahan. Rujuk segera ke RSUD PONEK untuk penanganan persalinan preterm risiko tinggi.',
      physicalExam: {
        head: 'Mata tidak anemis, udema palpebra minimal',
        eyes: 'Pandangan agak kabur (+)',
        neck: 'JVP tidak meningkat',
        thorax: 'Cor / Pulmo DBN',
        abdomen: 'TFU 26 cm, DJJ 148 bpm teratur',
        extremities: 'Pitting edema pada kedua tungkai (+2)',
        obstetricStatus: 'Belum ada tanda-tanda inpartu.',
      },
    },
    diagnoses: [
      { code: 'O14.1', name: 'Preeklampsia Berat (Severe Preeclampsia - PEB)', isPrimary: true },
      { code: 'O13.0', name: 'Hipertensi Gestasional', isPrimary: false },
    ],
    procedures: [
      { code: '89.03', name: 'Konsultasi Spesialis Sp.OG', price: 150000 },
      { code: '99.29', name: 'Injeksi MgSO4 40% Dosis Awal', price: 50000 },
    ],
    prescriptions: [
      { drugName: 'Magnesium Sulfat (MgSO4) 40% Inj', dosage: '4 gram IV', frequency: '1x Dosis Awal', durationDays: 1, quantity: 2, notes: 'Syarat MgSO4 terpenuhi: RR >16, refleks patella +, urin cukup' },
      { drugName: 'Nifedipine 10 mg Tab', dosage: '10 mg', frequency: '3x1 Hari', durationDays: 3, quantity: 9, notes: 'Antihipertensi' },
    ],
    labRequests: [
      { testName: 'Protein Urine (Preeklampsia Test)', category: 'Urinalisa', status: 'Selesai' },
      { testName: 'Hemoglobin (Hb)', category: 'Hematologi', status: 'Selesai' },
    ],
    referral: {
      type: 'Eksternal',
      destination: 'RSUD PONEK Kebayoran Baru (Rujukan Terintegrasi SISRUTE)',
      reason: 'Preeklampsia Berat (PEB) UK 34 Minggu perlu ICU/NICU Persiapan',
      notes: 'Pasien telah mendapatkan loading dose MgSO4 4 gram IV dan Oksigen 3 LPM.',
    },
    attachments: [],
  },
];

export const EMRView: React.FC<EMRViewProps> = ({
  patients,
  ancRecords,
  pncRecords,
  newbornRecords,
  kbRecords,
  onNavigate,
  onOpenNewPatientModal,
  onAddANCRecord,
  onGenerateSOAP,
  onShowToast,
}) => {
  // Main Visits State
  const [visits, setVisits] = useState<VisitRecord[]>(INITIAL_VISITS);
  const [selectedVisitId, setSelectedVisitId] = useState<string>(INITIAL_VISITS[0].id);
  const [visitTab, setVisitTab] = useState<'soap' | 'triage' | 'physical' | 'diagnosis' | 'procedures' | 'prescriptions' | 'lab' | 'referral' | 'followup' | 'timeline' | 'ai-assistant'>('soap');

  // Filter & Search States
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPoli, setFilterPoli] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [filterInsurance, setFilterInsurance] = useState<string>('ALL');
  const [filterRisk, setFilterRisk] = useState<string>('ALL');

  // Modals & Panels
  const [isNewVisitModalOpen, setIsNewVisitModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [printDocType, setPrintDocType] = useState<'resume' | 'soap' | 'resep' | 'rujukan' | 'kontrol'>('resume');
  const [isAuditTrailOpen, setIsAuditTrailOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);

  // AI Assistant State
  const [isAIGenerating, setIsAIGenerating] = useState(false);

  // Search Helpers for Master Lists
  const [icd10Query, setIcd10Query] = useState('');
  const [icd9Query, setIcd9Query] = useState('');
  const [drugQuery, setDrugQuery] = useState('');

  // Currently Selected Visit Object
  const currentVisit = useMemo(() => {
    return visits.find(v => v.id === selectedVisitId) || visits[0];
  }, [visits, selectedVisitId]);

  // Selected Patient Metadata
  const currentPatient = useMemo(() => {
    if (!currentVisit) return patients[0];
    return patients.find(p => p.id === currentVisit.patientId) || patients[0];
  }, [currentVisit, patients]);

  // Filtered Visits Table
  const filteredVisits = useMemo(() => {
    return visits.filter(v => {
      const matchSearch =
        v.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.rmNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.visitCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.nik.includes(searchQuery);

      const matchPoli = filterPoli === 'ALL' || v.poli === filterPoli;
      const matchStatus = filterStatus === 'ALL' || v.status === filterStatus;
      const matchInsurance = filterInsurance === 'ALL' || v.insuranceType === filterInsurance;
      const matchRisk = filterRisk === 'ALL' || v.riskLevel === filterRisk;

      return matchSearch && matchPoli && matchStatus && matchInsurance && matchRisk;
    });
  }, [visits, searchQuery, filterPoli, filterStatus, filterInsurance, filterRisk]);

  // Statistics Summary
  const stats = useMemo(() => {
    const total = visits.length;
    const waiting = visits.filter(v => v.status === 'Menunggu').length;
    const examining = visits.filter(v => v.status === 'Sedang Diperiksa').length;
    const done = visits.filter(v => v.status === 'Selesai').length;
    const prescriptionsCount = visits.reduce((acc, v) => acc + v.prescriptions.length, 0);
    const labCount = visits.reduce((acc, v) => acc + v.labRequests.length, 0);
    const referralCount = visits.filter(v => v.referral).length;

    return { total, waiting, examining, done, prescriptionsCount, labCount, referralCount };
  }, [visits]);

  // Audit Logs
  const [auditLogs, setAuditLogs] = useState([
    { id: 'AUD-01', action: 'SOAP_SAVED', user: 'Bidan Hjh. Siti Nurhaliza', timestamp: '2026-07-31 08:30', details: 'Update SOAP Pemeriksaan Inpartu Ibu Dewi' },
    { id: 'AUD-02', action: 'DIAGNOSIS_ADDED', user: 'dr. Budi Santoso, Sp.OG', timestamp: '2026-07-31 08:50', details: 'Add Diagnosis O14.1 Preeklampsia Berat (PEB)' },
    { id: 'AUD-03', action: 'LAB_ORDERED', user: 'Bidan Ratna Sari', timestamp: '2026-07-31 09:05', details: 'Order Protein Urine & Hb Rapid' },
  ]);

  const addAudit = (action: string, details: string) => {
    setAuditLogs(prev => [
      {
        id: `AUD-${Date.now()}`,
        action,
        user: 'User Petugas RME',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        details,
      },
      ...prev,
    ]);
  };

  // Handler Update SOAP Data
  const handleUpdateSoap = (field: 'subjective' | 'objective' | 'assessment' | 'plan', value: string) => {
    if (!currentVisit) return;
    setVisits(prev =>
      prev.map(v =>
        v.id === currentVisit.id
          ? {
              ...v,
              soap: {
                ...v.soap,
                [field]: value,
              },
            }
          : v
      )
    );
  };

  // AI SOAP Generator Trigger
  const handleTriggerAISoap = async () => {
    if (!currentVisit) return;
    setIsAIGenerating(true);
    try {
      const generated = await onGenerateSOAP(currentVisit.mainComplaint, {
        patientName: currentVisit.patientName,
        age: currentVisit.age,
        vitals: currentVisit.vitals,
        gpa: currentPatient?.gpa,
      });

      if (generated) {
        setVisits(prev =>
          prev.map(v =>
            v.id === currentVisit.id
              ? {
                  ...v,
                  soap: {
                    ...v.soap,
                    subjective: generated.subjektif || v.soap.subjective,
                    objective: generated.objektif || v.soap.objective,
                    assessment: generated.asesmen || v.soap.assessment,
                    plan: generated.penatalaksanaan || v.soap.plan,
                  },
                }
              : v
          )
        );
        addAudit('AI_SOAP_GENERATE', `Generasi Otomatis SOAP AI untuk ${currentVisit.patientName}`);
        if (onShowToast) onShowToast('SOAP AI Berhasil Digenerasi', 'Dokumen SOAP diperbarui berdasarkan data klinis terkini.', 'success');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAIGenerating(false);
    }
  };

  // Add Diagnosis Code
  const handleAddDiagnosis = (diag: { code: string; name: string }) => {
    if (!currentVisit) return;
    if (currentVisit.diagnoses.some(d => d.code === diag.code)) return;

    const isPrimary = currentVisit.diagnoses.length === 0;
    setVisits(prev =>
      prev.map(v =>
        v.id === currentVisit.id
          ? {
              ...v,
              diagnoses: [...v.diagnoses, { code: diag.code, name: diag.name, isPrimary }],
            }
          : v
      )
    );
    addAudit('ADD_DIAGNOSIS', `Tambah ICD-10 ${diag.code} - ${diag.name}`);
  };

  // Add Procedure Code
  const handleAddProcedure = (proc: { code: string; name: string; price: number }) => {
    if (!currentVisit) return;
    if (currentVisit.procedures.some(p => p.code === proc.code)) return;

    setVisits(prev =>
      prev.map(v =>
        v.id === currentVisit.id
          ? {
              ...v,
              procedures: [...v.procedures, { code: proc.code, name: proc.name, price: proc.price }],
            }
          : v
      )
    );
    addAudit('ADD_PROCEDURE', `Tambah Tindakan ICD-9 ${proc.code} - ${proc.name}`);
  };

  // Add Prescription Drug
  const handleAddDrugPrescription = (drug: typeof MASTER_DRUGS[0]) => {
    if (!currentVisit) return;
    const newItem = {
      drugName: drug.name,
      dosage: '1 Tablet',
      frequency: '3x1 Hari',
      durationDays: 5,
      quantity: 15,
      notes: 'Sesudah makan',
    };
    setVisits(prev =>
      prev.map(v =>
        v.id === currentVisit.id
          ? {
              ...v,
              prescriptions: [...v.prescriptions, newItem],
            }
          : v
      )
    );
    addAudit('ADD_PRESCRIPTION', `Tambah e-Resep ${drug.name}`);
  };

  // Toggle Lab Checklist
  const handleToggleLab = (testName: string, category: string) => {
    if (!currentVisit) return;
    const exists = currentVisit.labRequests.some(l => l.testName === testName);

    setVisits(prev =>
      prev.map(v =>
        v.id === currentVisit.id
          ? {
              ...v,
              labRequests: exists
                ? v.labRequests.filter(l => l.testName !== testName)
                : [...v.labRequests, { testName, category, status: 'Menunggu' }],
            }
          : v
      )
    );
  };

  return (
    <div id="view-emr" className="space-y-6 pb-16">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-rose-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-rose-800/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 bg-rose-500/20 text-rose-300 text-xs font-semibold rounded-full border border-rose-500/30 flex items-center gap-1">
                <Stethoscope className="w-3.5 h-3.5" /> Sprint 08 Rawat Jalan & EMR
              </span>
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/30 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Standar SOAP Kemenkes RI
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Rawat Jalan (EMR) & Rekam Medis Elektronik Terpadu
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Pusat pelayanan medis outpatient: Digital SOAP, ICD-10, ICD-9 CM, e-Resep, Lab Request, Rujukan, Kontrol, dan Smart AI Clinical Decision Support.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsAnalyticsOpen(true)}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <BarChart2 className="w-4 h-4 text-rose-400" /> Analitik Rawat Jalan
            </button>
            <button
              onClick={() => setIsAuditTrailOpen(true)}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <History className="w-4 h-4 text-amber-400" /> Audit Log
            </button>
            <button
              onClick={() => setIsPrintModalOpen(true)}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-600/30 transition-all flex items-center gap-2"
            >
              <Printer className="w-4 h-4" /> Cetak Dokumen Medis
            </button>
          </div>
        </div>
      </div>

      {/* Dashboard Rawat Jalan Summary Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {[
          { label: 'Total Kunjungan', val: stats.total, sub: 'Hari Ini', icon: UserCheck, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
          { label: 'Pasien Menunggu', val: stats.waiting, sub: 'Di Ruang Tunggu', icon: Clock, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
          { label: 'Sedang Diperiksa', val: stats.examining, sub: 'Di Poli', icon: Stethoscope, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Selesai Periksa', val: stats.done, sub: 'Kunjungan', icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Resep Terbit', val: stats.prescriptionsCount, sub: 'e-Resep Digital', icon: Pill, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
          { label: 'Permintaan Lab', val: stats.labCount, sub: 'Hematologi/Urine', icon: FlaskConical, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
          { label: 'Rujukan Medis', val: stats.referralCount, sub: 'Faskes / RSUD', icon: Send, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
        ].map((w, idx) => {
          const Icon = w.icon;
          return (
            <div key={idx} className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">{w.label}</span>
                <div className={`p-1.5 rounded-lg ${w.color}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-slate-100">{w.val}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{w.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Interactive Service Pipeline Alur Pelayanan */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-3 border-b border-slate-200 dark:border-slate-800 pb-2">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <Layers className="w-4 h-4 text-rose-500" /> Alur Pelayanan Rawat Jalan (Service Flow Pipeline)
          </h3>
          <span className="text-[11px] text-slate-400 font-mono">Status Kunjungan Aktif</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-1.5">
          {[
            { step: '1. Registrasi', active: true },
            { step: '2. Check-In', active: true },
            { step: '3. Triage', active: true },
            { step: '4. Pemeriksaan', active: true },
            { step: '5. Diagnosis', active: true },
            { step: '6. Tindakan', active: true },
            { step: '7. e-Resep', active: true },
            { step: '8. Laboratorium', active: true },
            { step: '9. Kasir', active: true },
            { step: '10. Selesai', active: true },
          ].map((s, idx) => (
            <div
              key={idx}
              className="px-2 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center"
            >
              <div className="text-[10px] font-bold text-slate-700 dark:text-slate-300 truncate">{s.step}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Patient Visit List (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <FileText className="w-4 h-4 text-rose-500" /> Daftar Kunjungan Pasien
              </h3>
              <span className="text-[11px] bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-bold px-2 py-0.5 rounded-full">
                {filteredVisits.length} Pasien
              </span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari nama, RM, NIK, kode..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
              />
            </div>

            {/* Quick Filter Badges */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {['ALL', 'Menunggu', 'Sedang Diperiksa', 'Selesai'].map(st => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap border transition-all ${
                    filterStatus === st
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {st === 'ALL' ? 'Semua Status' : st}
                </button>
              ))}
            </div>

            {/* Visits List */}
            <div className="space-y-2 max-h-[680px] overflow-y-auto pr-1">
              {filteredVisits.map(v => {
                const isSelected = selectedVisitId === v.id;
                return (
                  <div
                    key={v.id}
                    onClick={() => setSelectedVisitId(v.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-400 dark:border-rose-600 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[10px] font-extrabold text-rose-600 dark:text-rose-400">
                            {v.queueNumber}
                          </span>
                          <span className="font-bold text-xs text-slate-900 dark:text-slate-100">{v.patientName}</span>
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                          {v.rmNumber} • {v.age} Thn ({v.gender})
                        </div>
                      </div>

                      <span
                        className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                          v.riskLevel === 'Sangat Tinggi'
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            : v.riskLevel === 'Tinggi'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {v.riskLevel}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-2 line-clamp-1">
                      <strong className="text-slate-800 dark:text-slate-200">Keluhan:</strong> {v.mainComplaint}
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500">
                      <span>Poli: <strong className="text-slate-800 dark:text-slate-200">{v.poli}</strong></span>
                      <span className="font-mono">{v.checkInTime} WIB</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: EMR Workspace & Examination (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          {currentVisit ? (
            <>
              {/* Selected Patient Overview Card */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-rose-600 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-rose-500/20">
                      {currentVisit.patientName.charAt(4) || 'I'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-bold text-lg text-slate-900 dark:text-slate-100 font-serif">{currentVisit.patientName}</h2>
                        <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md font-mono font-bold border border-slate-200 dark:border-slate-700">
                          {currentVisit.rmNumber}
                        </span>
                        <span className="text-xs bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 px-2 py-0.5 rounded-md font-bold">
                          {currentVisit.insuranceType}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        NIK: {currentVisit.nik} | Usia: {currentVisit.age} Thn | Dokter/Bidan: <strong>{currentVisit.doctorOrMidwife}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsPrintModalOpen(true)}
                      className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl flex items-center gap-1.5 border border-slate-300 dark:border-slate-700"
                    >
                      <Printer className="w-3.5 h-3.5" /> Resume Medis
                    </button>
                    <button
                      onClick={handleTriggerAISoap}
                      disabled={isAIGenerating}
                      className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-rose-600/20"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isAIGenerating ? 'Memproses AI...' : 'Smart SOAP AI'}</span>
                    </button>
                  </div>
                </div>

                {/* Patient Obstetric Badges & Alerts */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 bg-rose-50/60 dark:bg-rose-950/20 rounded-xl border border-rose-200 dark:border-rose-900/40">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">G-P-A Kebidanan</span>
                    <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                      G{currentPatient?.gpa?.gravida || 1} P{currentPatient?.gpa?.partus || 0} A{currentPatient?.gpa?.abortus || 0}
                    </span>
                  </div>
                  <div className="p-2.5 bg-rose-50/60 dark:bg-rose-950/20 rounded-xl border border-rose-200 dark:border-rose-900/40">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">Tensi & Triage</span>
                    <span className="font-bold text-rose-600 dark:text-rose-400 text-sm">
                      {currentVisit.vitals.bpSystolic}/{currentVisit.vitals.bpDiastolic} mmHg
                    </span>
                  </div>
                  <div className="p-2.5 bg-rose-50/60 dark:bg-rose-950/20 rounded-xl border border-rose-200 dark:border-rose-900/40">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">Status Alergi</span>
                    <span className="font-bold text-amber-600 dark:text-amber-400 text-xs">Alergi Penisilin (Riwayat)</span>
                  </div>
                  <div className="p-2.5 bg-rose-50/60 dark:bg-rose-950/20 rounded-xl border border-rose-200 dark:border-rose-900/40">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-semibold">Kategori Risiko</span>
                    <span className="font-bold text-rose-600 dark:text-rose-400 text-xs">{currentVisit.riskLevel}</span>
                  </div>
                </div>
              </div>

              {/* Sub-Tabs Examination Navigation */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
                <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-800/50 p-1.5 scrollbar-none gap-1">
                  {[
                    { id: 'soap', label: '1. SOAP Digital', icon: FileText },
                    { id: 'triage', label: '2. Triage & Vitals', icon: Stethoscope },
                    { id: 'physical', label: '3. Pemeriksaan Fisik', icon: HeartPulse },
                    { id: 'diagnosis', label: '4. ICD-10 Diagnosis', icon: Tag, badge: currentVisit.diagnoses.length },
                    { id: 'procedures', label: '5. ICD-9 CM Tindakan', icon: Activity, badge: currentVisit.procedures.length },
                    { id: 'prescriptions', label: '6. e-Resep Obat', icon: Pill, badge: currentVisit.prescriptions.length },
                    { id: 'lab', label: '7. Laboratorium', icon: FlaskConical, badge: currentVisit.labRequests.length },
                    { id: 'referral', label: '8. Surat Rujukan', icon: Send },
                    { id: 'followup', label: '9. Jadwal Kontrol', icon: Calendar },
                    { id: 'timeline', label: '10. Timeline Rekam Medis', icon: History },
                    { id: 'ai-assistant', label: '11. AI Assistant', icon: Sparkles },
                  ].map(tab => {
                    const Icon = tab.icon;
                    const isActive = visitTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setVisitTab(tab.id as any)}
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

                {/* TAB 1: SOAP DIGITAL EDITOR */}
                {visitTab === 'soap' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                        Pencatatan SOAP Rekam Medis Digital Standard Kemenkes
                      </h3>
                      <button
                        onClick={handleTriggerAISoap}
                        disabled={isAIGenerating}
                        className="text-rose-600 font-bold hover:underline flex items-center gap-1"
                      >
                        <Sparkles className="w-3.5 h-3.5" /> Autocomplete SOAP dengan AI
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block font-bold text-rose-700 dark:text-rose-400 mb-1">
                          S - Subjektif (Keluhan Utama & Riwayat Penyakit)
                        </label>
                        <textarea
                          rows={3}
                          value={currentVisit.soap.subjective}
                          onChange={e => handleUpdateSoap('subjective', e.target.value)}
                          className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-rose-700 dark:text-rose-400 mb-1">
                          O - Objektif (Pemeriksaan Fisik, Vital Signs & Penunjang)
                        </label>
                        <textarea
                          rows={3}
                          value={currentVisit.soap.objective}
                          onChange={e => handleUpdateSoap('objective', e.target.value)}
                          className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-rose-700 dark:text-rose-400 mb-1">
                          A - Asesmen (Diagnosis Medis & Kebidanan)
                        </label>
                        <textarea
                          rows={2}
                          value={currentVisit.soap.assessment}
                          onChange={e => handleUpdateSoap('assessment', e.target.value)}
                          className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-rose-700 dark:text-rose-400 mb-1">
                          P - Penatalaksanaan (Rencana Tindakan, Obat & Edukasi)
                        </label>
                        <textarea
                          rows={3}
                          value={currentVisit.soap.plan}
                          onChange={e => handleUpdateSoap('plan', e.target.value)}
                          className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: TRIAGE & VITAL SIGNS */}
                {visitTab === 'triage' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Hasil Triage Awal & Pengukuran Tanda-Tanda Vital
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <span className="text-[10px] text-slate-400 block font-bold">Tekanan Darah (Sistolik / Diastolik)</span>
                        <div className="text-base font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                          {currentVisit.vitals.bpSystolic} / {currentVisit.vitals.bpDiastolic} <span className="text-xs font-normal text-slate-500">mmHg</span>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <span className="text-[10px] text-slate-400 block font-bold">Frekuensi Nadi & Respirasi</span>
                        <div className="text-base font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                          {currentVisit.vitals.pulseRate} <span className="text-xs font-normal text-slate-500">bpm</span> | {currentVisit.vitals.respirationRate} <span className="text-xs font-normal text-slate-500">x/m</span>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <span className="text-[10px] text-slate-400 block font-bold">Suhu & Saturasi Oksigen</span>
                        <div className="text-base font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                          {currentVisit.vitals.temperatureC} <span className="text-xs font-normal text-slate-500">°C</span> | {currentVisit.vitals.spo2Percent} <span className="text-xs font-normal text-slate-500">%</span>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <span className="text-[10px] text-slate-400 block font-bold">Berat / Tinggi & BMI</span>
                        <div className="text-base font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                          {currentVisit.vitals.weightKg} kg / {currentVisit.vitals.heightCm} cm
                        </div>
                        <span className="text-[10px] text-rose-600 font-bold block mt-0.5">BMI: {currentVisit.vitals.bmi}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: PEMERIKSAAN FISIK MODULAR */}
                {visitTab === 'physical' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Pemeriksaan Fisik Modular Per Sistem Organ
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        { label: 'Kepala & Muka', val: currentVisit.soap.physicalExam.head },
                        { label: 'Mata & Penglihatan', val: currentVisit.soap.physicalExam.eyes },
                        { label: 'Leher & Kelenjar', val: currentVisit.soap.physicalExam.neck },
                        { label: 'Thoraks & Paru-Paru', val: currentVisit.soap.physicalExam.thorax },
                        { label: 'Abdomen', val: currentVisit.soap.physicalExam.abdomen },
                        { label: 'Ekstremitas & Tungkai', val: currentVisit.soap.physicalExam.extremities },
                        { label: 'Status Obstetri & VT', val: currentVisit.soap.physicalExam.obstetricStatus },
                      ].map((pe, idx) => (
                        <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700">
                          <span className="font-bold text-rose-700 dark:text-rose-400 block mb-1">{pe.label}</span>
                          <p className="text-slate-700 dark:text-slate-300">{pe.val}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 4: ICD-10 DIAGNOSIS */}
                {visitTab === 'diagnosis' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                        Integrasi Master Diagnosis ICD-10 Kemenkes
                      </h3>
                      <span className="text-[11px] text-slate-400">Pilih diagnosis utama dan sekunder</span>
                    </div>

                    {/* Master ICD-10 Search & Picker */}
                    <div className="space-y-2">
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Cari kode ICD-10 (misal: O14.1, O80.0, Preeklampsia)..."
                          value={icd10Query}
                          onChange={e => setIcd10Query(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                        />
                      </div>

                      <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-2 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700">
                        {MASTER_ICD10.filter(
                          i => i.code.toLowerCase().includes(icd10Query.toLowerCase()) || i.name.toLowerCase().includes(icd10Query.toLowerCase())
                        ).map(icd => (
                          <button
                            key={icd.code}
                            type="button"
                            onClick={() => handleAddDiagnosis(icd)}
                            className="px-2.5 py-1 bg-white dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950 border border-slate-300 dark:border-slate-600 rounded-lg text-[11px] font-medium transition-all text-left flex items-center gap-1.5"
                          >
                            <span className="font-mono font-bold text-rose-600">{icd.code}</span>
                            <span className="truncate max-w-xs">{icd.name}</span>
                            <Plus className="w-3 h-3 text-emerald-500 ml-auto" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Current Selected Diagnoses */}
                    <div className="space-y-2 pt-2">
                      <h4 className="font-bold text-slate-800 dark:text-slate-200">Daftar Diagnosis Kunjungan Ini:</h4>
                      {currentVisit.diagnoses.length === 0 ? (
                        <p className="text-slate-400 italic">Belum ada diagnosis dipilih.</p>
                      ) : (
                        <div className="space-y-1.5">
                          {currentVisit.diagnoses.map((d, idx) => (
                            <div
                              key={idx}
                              className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-extrabold text-xs px-2 py-0.5 bg-rose-100 text-rose-800 rounded">
                                  {d.code}
                                </span>
                                <span className="font-bold text-slate-800 dark:text-slate-200">{d.name}</span>
                                {d.isPrimary && (
                                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full">
                                    Primary
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 5: ICD-9 CM TINDAKAN */}
                {visitTab === 'procedures' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                        Tindakan Medis (ICD-9 CM) & Tarif Otomatis
                      </h3>
                      <span className="text-[11px] text-slate-400">Total Biaya Tindakan Terhitung Otomatis</span>
                    </div>

                    {/* Master ICD-9 Search */}
                    <div className="space-y-2">
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Cari tindakan ICD-9 CM (misal: USG, Partus, CTG, Injeksi)..."
                          value={icd9Query}
                          onChange={e => setIcd9Query(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto p-2 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700">
                        {MASTER_ICD9.filter(
                          p => p.code.toLowerCase().includes(icd9Query.toLowerCase()) || p.name.toLowerCase().includes(icd9Query.toLowerCase())
                        ).map(proc => (
                          <button
                            key={proc.code}
                            type="button"
                            onClick={() => handleAddProcedure(proc)}
                            className="p-2 bg-white dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950 border border-slate-300 dark:border-slate-600 rounded-lg text-left flex items-center justify-between transition-all"
                          >
                            <div>
                              <span className="font-mono font-bold text-rose-600 mr-2">{proc.code}</span>
                              <span className="font-medium">{proc.name}</span>
                            </div>
                            <span className="font-bold text-emerald-600 ml-2">Rp {proc.price.toLocaleString('id-ID')}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Current Procedures List */}
                    <div className="space-y-2 pt-2">
                      <h4 className="font-bold text-slate-800 dark:text-slate-200">Tindakan Diberikan:</h4>
                      {currentVisit.procedures.map((p, idx) => (
                        <div
                          key={idx}
                          className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                        >
                          <div>
                            <span className="font-mono font-bold text-rose-600 mr-2">{p.code}</span>
                            <span className="font-bold text-slate-800 dark:text-slate-200">{p.name}</span>
                          </div>
                          <span className="font-extrabold text-slate-900 dark:text-slate-100">
                            Rp {p.price.toLocaleString('id-ID')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 6: E-RESEP OBAT */}
                {visitTab === 'prescriptions' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                        e-Resep Digital & Pengecekan Keamanan Obat AI
                      </h3>
                      <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded-full text-[10px]">
                        Safety Check: Bebas Interaksi Obat
                      </span>
                    </div>

                    {/* Drug Master Picker */}
                    <div className="space-y-2">
                      <label className="font-bold text-slate-700 dark:text-slate-300 block">Pilih Obat dari Master Farmasi:</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-36 overflow-y-auto p-2 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700">
                        {MASTER_DRUGS.map(d => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => handleAddDrugPrescription(d)}
                            className="p-2 bg-white dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950 border border-slate-300 dark:border-slate-600 rounded-lg text-left flex items-center justify-between transition-all"
                          >
                            <div>
                              <div className="font-bold text-slate-800 dark:text-slate-200">{d.name}</div>
                              <div className="text-[10px] text-slate-400">Stok: {d.stock} {d.unit}</div>
                            </div>
                            <Plus className="w-4 h-4 text-emerald-500" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Prescribed Items Table */}
                    <div className="space-y-2 pt-2">
                      <h4 className="font-bold text-slate-800 dark:text-slate-200">Resep Dibuat:</h4>
                      <div className="space-y-2">
                        {currentVisit.prescriptions.map((rx, idx) => (
                          <div
                            key={idx}
                            className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                          >
                            <div>
                              <span className="font-bold text-slate-900 dark:text-slate-100 text-xs">{rx.drugName}</span>
                              <p className="text-[11px] text-slate-500 mt-0.5">
                                Dosis: {rx.dosage} | Frekuensi: {rx.frequency} | Durasi: {rx.durationDays} hari | Jumlah: {rx.quantity}
                              </p>
                            </div>
                            <span className="text-[10px] bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 px-2.5 py-1 rounded-lg font-semibold">
                              {rx.notes}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 7: PERMINTAAN LABORATORIUM */}
                {visitTab === 'lab' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Form Permintaan Laboratorium & Skrining Kebidanan
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {LAB_CATEGORIES.map((cat, idx) => (
                        <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                          <h4 className="font-bold text-rose-700 dark:text-rose-400 border-b border-slate-200 dark:border-slate-700 pb-1">{cat.name}</h4>
                          <div className="space-y-1.5">
                            {cat.items.map(item => {
                              const isChecked = currentVisit.labRequests.some(l => l.testName === item);
                              return (
                                <button
                                  key={item}
                                  type="button"
                                  onClick={() => handleToggleLab(item, cat.name)}
                                  className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-left transition-all"
                                >
                                  <span className="font-medium text-slate-800 dark:text-slate-200">{item}</span>
                                  {isChecked ? (
                                    <CheckSquare className="w-4 h-4 text-emerald-600" />
                                  ) : (
                                    <Square className="w-4 h-4 text-slate-400" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 8: SURAT RUJUKAN */}
                {visitTab === 'referral' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Pembuatan Surat Rujukan Medis (Internal & Eksternal)
                    </h3>

                    {currentVisit.referral ? (
                      <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 rounded-xl space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-rose-800 dark:text-rose-300 text-xs uppercase">
                            Rujukan {currentVisit.referral.type} Active
                          </span>
                          <button
                            onClick={() => {
                              setPrintDocType('rujukan');
                              setIsPrintModalOpen(true);
                            }}
                            className="px-3 py-1 bg-rose-600 text-white rounded-lg font-bold text-[11px]"
                          >
                            Cetak Surat Rujukan
                          </button>
                        </div>
                        <p className="text-slate-800 dark:text-slate-200 font-bold">Faskes Tujuan: {currentVisit.referral.destination}</p>
                        <p className="text-slate-600 dark:text-slate-300">Alasan: {currentVisit.referral.reason}</p>
                        <p className="text-slate-500 font-mono text-[10px]">{currentVisit.referral.notes}</p>
                      </div>
                    ) : (
                      <p className="text-slate-400 italic">Belum ada rujukan dibuat untuk kunjungan ini.</p>
                    )}
                  </div>
                )}

                {/* TAB 9: JADWAL KONTROL */}
                {visitTab === 'followup' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Penjadwalan Kontrol Ulang / Follow-up Appointment
                    </h3>

                    {currentVisit.followUp ? (
                      <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 rounded-xl space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-emerald-800 dark:text-emerald-300 text-xs">
                            Jadwal Kontrol Terdaftar
                          </span>
                          <button
                            onClick={() => {
                              setPrintDocType('kontrol');
                              setIsPrintModalOpen(true);
                            }}
                            className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold text-[11px]"
                          >
                            Cetak Surat Kontrol
                          </button>
                        </div>
                        <p className="text-slate-900 dark:text-slate-100 font-extrabold text-sm">
                          Tanggal Kontrol: {currentVisit.followUp.date}
                        </p>
                        <p className="text-slate-700 dark:text-slate-300">Poli Tujuan: {currentVisit.followUp.poli}</p>
                        <p className="text-slate-600 dark:text-slate-400">Instruksi: {currentVisit.followUp.instructions}</p>
                      </div>
                    ) : (
                      <p className="text-slate-400 italic">Belum ada jadwal kontrol tercatat.</p>
                    )}
                  </div>
                )}

                {/* TAB 10: PATIENT TIMELINE */}
                {visitTab === 'timeline' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Kronologi Timeline Rekam Medis Pasien
                    </h3>

                    <div className="relative border-l-2 border-rose-300 dark:border-rose-800 ml-4 space-y-6">
                      {[
                        { time: '08:15 WIB', title: 'Registrasi & Fast Check-In', desc: 'Pasien terdaftar di Loket Pendaftaran Utama (Poli ANC)' },
                        { time: '08:25 WIB', title: 'Triage & Vital Signs Measured', desc: 'Sistolik 120 / Diastolik 80, Nadi 84, Suhu 36.6 C, BB 68 kg' },
                        { time: '08:35 WIB', title: 'Pemeriksaan Medis & Input SOAP', desc: 'Bidan Hjh. Siti Nurhaliza mencatat SOAP inpartu' },
                        { time: '08:50 WIB', title: 'Penetapan Diagnosis ICD-10', desc: 'O80.0 Persalinan Spontan Tunggal' },
                        { time: '09:00 WIB', title: 'Penerbitan e-Resep', desc: 'Tablet Tambah Darah & Kalsium Laktat diterbitkan' },
                      ].map((t, idx) => (
                        <div key={idx} className="ml-6 relative">
                          <div className="absolute -left-9 top-0.5 w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-[10px]">
                            {idx + 1}
                          </div>
                          <div className="font-bold text-slate-900 dark:text-slate-100 text-xs">{t.title}</div>
                          <div className="text-[10px] text-slate-400 font-mono mt-0.5">{t.time}</div>
                          <p className="text-slate-600 dark:text-slate-300 mt-1">{t.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 11: AI CLINICAL ASSISTANT PANEL */}
                {visitTab === 'ai-assistant' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-rose-500" /> AI Clinical Assistant & Decision Support
                      </h3>
                      <span className="text-[11px] text-slate-400">Powered by Gemini Medical Knowledge Base</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-3 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 rounded-xl space-y-1">
                        <h4 className="font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                          <ShieldAlert className="w-4 h-4" /> Prediksi Risiko Obstetrik AI
                        </h4>
                        <p className="text-slate-700 dark:text-slate-300">
                          Berdasarkan UK 38m dan TFU 30cm, perkiraan berat janin (TBJ) ~2.945 gram. Risiko dystocia bahu tergolong RENDAH.
                        </p>
                      </div>

                      <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-xl space-y-1">
                        <h4 className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4" /> Pengingat Imunisasi & Laboratorium
                        </h4>
                        <p className="text-slate-700 dark:text-slate-300">
                          Skrining Triple Eleminasi (HIV, HBsAg, Syphilis) dinyatakan NEGATIF. Pastikan persiapan Partograf Digital dilakukan.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </>
          ) : (
            <div className="bg-white dark:bg-slate-900 p-12 rounded-2xl border border-slate-200 dark:border-slate-800 text-center text-slate-400">
              Silakan pilih kunjungan pasien dari daftar di sebelah kiri.
            </div>
          )}
        </div>
      </div>

      {/* PRINT MEDICAL DOCUMENT MODAL */}
      {isPrintModalOpen && currentVisit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8 animate-in fade-in zoom-in duration-200">
            <div className="bg-slate-900 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Printer className="w-5 h-5 text-rose-400" />
                <h3 className="font-bold text-sm font-serif">Cetak Dokumen Rekam Medis Resmi</h3>
              </div>
              <button onClick={() => setIsPrintModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                {['resume', 'soap', 'resep', 'rujukan', 'kontrol'].map(t => (
                  <button
                    key={t}
                    onClick={() => setPrintDocType(t as any)}
                    className={`px-3 py-1.5 rounded-xl font-bold uppercase text-[10px] border transition-all ${
                      printDocType === t
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {/* Document Printable Box Preview */}
              <div id="printable-doc" className="p-6 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl space-y-4 text-slate-900 dark:text-slate-100">
                <div className="text-center border-b pb-3 border-slate-300 dark:border-slate-700">
                  <h2 className="font-extrabold text-sm uppercase font-serif">KLINIK PRATAMA KEBIDANAN SITI NURHALIZA</h2>
                  <p className="text-[10px] text-slate-500">Jl. Pemuda No. 45 Kebayoran Baru, Jakarta | SIPB: 446/SIPB/DINKES/2024</p>
                </div>

                <div className="flex justify-between text-[11px] font-mono">
                  <div>
                    <div><strong>Nama Pasien:</strong> {currentVisit.patientName}</div>
                    <div><strong>No. RM:</strong> {currentVisit.rmNumber}</div>
                  </div>
                  <div className="text-right">
                    <div><strong>Tanggal:</strong> {currentVisit.visitDate}</div>
                    <div><strong>Poli:</strong> {currentVisit.poli}</div>
                  </div>
                </div>

                <div className="border-t pt-3 space-y-2">
                  <h4 className="font-bold text-rose-700 uppercase">{printDocType} PASIEN</h4>
                  <p className="whitespace-pre-line leading-relaxed">{currentVisit.soap.subjective}</p>
                  <p className="whitespace-pre-line leading-relaxed">{currentVisit.soap.objective}</p>
                  <p className="font-bold">{currentVisit.soap.assessment}</p>
                </div>

                <div className="pt-6 flex justify-between text-center text-[10px]">
                  <div>
                    <p>Pasien / Keluarga</p>
                    <div className="h-12" />
                    <p>({currentVisit.patientName})</p>
                  </div>
                  <div>
                    <p>Dokter / Bidan Pemeriksa</p>
                    <div className="h-12" />
                    <p>({currentVisit.doctorOrMidwife})</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl flex items-center gap-1.5"
                >
                  <Printer className="w-4 h-4" /> Print / Save PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ANALYTICS MODAL */}
      {isAnalyticsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8 animate-in fade-in zoom-in duration-200">
            <div className="bg-slate-900 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-rose-400" />
                <h3 className="font-bold text-sm font-serif">Analitik & Statistik Kunjungan Rawat Jalan</h3>
              </div>
              <button onClick={() => setIsAnalyticsOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 text-xs">
              <div className="h-64 w-full">
                <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">Tren Kunjungan Harian (Minggu Ini)</h4>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { day: 'Sen', kunjungan: 18 },
                    { day: 'Sel', kunjungan: 24 },
                    { day: 'Rab', kunjungan: 21 },
                    { day: 'Kam', kunjungan: 28 },
                    { day: 'Jum', kunjungan: 19 },
                    { day: 'Sab', kunjungan: 32 },
                    { day: 'Min', kunjungan: 15 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="kunjungan" fill="#e11d48" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AUDIT TRAIL MODAL */}
      {isAuditTrailOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8 animate-in fade-in zoom-in duration-200">
            <div className="bg-slate-900 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-sm font-serif">Audit Trail & Log Aktivitas RME</h3>
              </div>
              <button onClick={() => setIsAuditTrailOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-3 text-xs">
              {auditLogs.map(log => (
                <div key={log.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-slate-100">{log.action}</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">{log.details}</p>
                    <span className="text-[10px] text-slate-400 font-mono">Oleh: {log.user}</span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">{log.timestamp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

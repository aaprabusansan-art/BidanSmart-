import React, { useState, useMemo } from 'react';
import {
  Baby,
  Sparkles,
  PlusCircle,
  Clock,
  Heart,
  Droplets,
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  TrendingUp,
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
  Thermometer,
  QrCode,
  Link as LinkIcon,
  Milk,
  Zap,
  Sun,
  ShieldCheck,
  Phone,
  Grid,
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

interface NewbornNicuViewProps {
  patients?: Patient[];
  queues?: QueueItem[];
  onNavigate?: (view: NavView) => void;
  onShowToast?: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

export interface MotherBabyLink {
  motherRm: string;
  motherName: string;
  motherNik: string;
  motherPhone: string;
  deliveryDate: string;
  deliveryType: string;
  pregnancyType: 'Tunggal' | 'Kembar 2 (Gemelli)' | 'Kembar 3 (Triplet)';
  dpjpDoctor: string;
  primaryMidwife: string;
  babies: {
    babyId: string;
    babyRm: string;
    babyName: string;
    gender: 'Laki-laki' | 'Perempuan';
    birthWeightGrams: number;
    birthLengthCm: number;
    apgar5m: number;
    status: 'Stabil (Rawat Gabung)' | 'NICU Observasi' | 'Risiko Tinggi / BBLR' | 'Siap Pulang' | 'Pulang';
  }[];
}

export interface NicuIncubator {
  id: string;
  unitCode: string;
  incubatorName: string;
  status: 'Terisi' | 'Kosong' | 'Maintenance' | 'Dibersihkan';
  currentBabyName?: string;
  currentBabyRm?: string;
  motherName?: string;
  gestationalWeeks?: number;
  phototherapyActive: boolean;
  cpapActive: boolean;
  tempSettingC: number;
  humidityPercent: number;
}

export interface DailyNewbornObservation {
  id: string;
  date: string;
  time: string;
  performerName: string;
  performerRole: 'Dokter Spesialis Anak (Sp.A)' | 'Bidan Neonatal' | 'Perawat NICU';
  weightGrams: number;
  vitals: {
    temperatureC: number;
    heartRateBpm: number;
    respirationRate: number;
    spo2Percent: number;
  };
  feeding: {
    type: 'ASI Eksklusif' | 'ASI Perah (ASIP)' | 'Susu Formula Khusus' | 'Donor ASI';
    volumeMl: number;
    frequency: string; // e.g. 'Per 2 Jam'
    latchQuality: 'Sangat Baik' | 'Perlu Bantuan' | 'Refleks Hisap Lemah';
  };
  elimination: {
    urinationBakCount: number; // Jumlah BAK per 24 jam
    defecationBabColor: 'Meconium Hitam/Hijau' | 'Kuning Transisi' | 'Kuning Cerah Normal' | 'Diare/Cair';
  };
  physical: {
    skinColor: 'Kemerahan Sehat' | 'Kuning / Ikterik' | 'Sianosis Perifer' | 'Pucat';
    umbilicalCordCondition: 'Tali Pusat Kering' | 'Tali Pusat Basah' | 'Kemerahan / Bau (Omfalitis)';
    jaundiceKramerStage: 'Grade 0 (Tidak Ikterik)' | 'Grade 1 (Kepala/Leher)' | 'Grade 2 (Dada/Pusat)' | 'Grade 3 (Perut/Paha)' | 'Grade 4 (Lengan/Tungkai)' | 'Grade 5 (Telapak Tangan/Kaki)';
    muscleTone: 'Aktif Fleksi' | 'Hipotonia / Lemah';
    crying: 'Kuat / Nyaring' | 'Merintih / Weak Cry';
  };
  notes: string;
}

export interface NewbornSession {
  id: string;
  babyRm: string;
  barcodeWristbandId: string;
  babyName: string; // e.g. 'By. Ny. Dewi Rahmawati'
  gender: 'Laki-laki' | 'Perempuan';
  birthDateTime: string;
  gestationalWeeks: number; // e.g. 38
  gestationalCategory: 'Aterm (Cukup Bulan)' | 'Prematur' | 'Postmatur';
  weightCategory: 'BBLN (Normal)' | 'BBLR (Rendah)' | 'BBLSR (Sangat Rendah)' | 'Makrosomia (Besar)';
  
  motherRm: string;
  motherName: string;
  motherNik: string;
  fatherName: string;
  motherPhone: string;
  deliveryType: 'Postpartum APN Normal' | 'Postpartum SC' | 'Vakum / Tindakan';
  dpjpPediatrician: string;
  deliveringMidwife: string;
  
  // Anthropometry at birth
  birthWeightGrams: number;
  birthLengthCm: number;
  headCircumferenceCm: number;
  chestCircumferenceCm: number;
  bloodType: 'A+' | 'B+' | 'AB+' | 'O+' | 'Belum Diperiksa';

  // APGAR Scores
  apgarScore: {
    min1: number;
    min5: number;
    min10?: number;
    detailsMin1: string;
    detailsMin5: string;
  };

  locationType: 'Rawat Gabung (Rooming-in)' | 'Ruang NICU / Isolette' | 'Ruang Perinatologi Resiko';
  roomBedName: string;
  status: 'Stabil (Rawat Gabung)' | 'NICU Observasi' | 'Risiko Tinggi / BBLR' | 'Siap Pulang' | 'Pulang' | 'Dirujuk PONEK';
  
  // Daily Records
  observations: DailyNewbornObservation[];
  
  // Initial Immunization Record
  immunizations: {
    vitaminK1: { status: 'Sudah (1 mg IM)' | 'Belum'; givenTime?: string };
    eyeOintment: { status: 'Sudah (Salep Eritromisin/TETRA)' | 'Belum'; givenTime?: string };
    hb0: { status: 'Sudah (Hepatitis B 0)' | 'Belum'; givenTime?: string };
    bcg: { status: 'Sudah' | 'Belum' | 'Ditunda (BBLR)'; givenTime?: string };
    polio0: { status: 'Sudah (OPV 0)' | 'Belum'; givenTime?: string };
  };

  // Procedures & Billing
  procedures: { id: string; date: string; name: string; performer: string; feeRp: number }[];
  
  // Prescriptions & Labs
  prescriptions: { id: string; drugName: string; dosage: string; status: 'Diserahkan' | 'Disiapkan' }[];
  labRequests: { id: string; testName: string; result?: string; status: 'Menunggu' | 'Diproses' | 'Selesai' }[];

  // Parent Education Checklist
  parentEducation: {
    breastfeedingPosition: boolean;
    umbilicalCordCare: boolean;
    bathingBabyTechnique: boolean;
    warningSignsJaundiceFever: boolean;
    immunizationSchedule: boolean;
    safeSleepSidsPrevention: boolean;
    newbornScreeningKemenkes: boolean;
  };

  dischargeInfo?: {
    dischargeDate?: string;
    dischargeWeightGrams?: number;
    conditionAtDischarge: 'Sehat & Stabil' | 'Rujukan NICU PONEK' | 'Atas Permintaan Sendiri (APS)';
    dischargeSummary: string;
    followUpControlDate: string;
    doctorApproval: boolean;
  };

  aiAlert?: string;
  clinicBranch: string;
}

const INITIAL_NICU_INCUBATORS: NicuIncubator[] = [
  { id: 'INC-01', unitCode: 'NICU-BOX-01', incubatorName: 'Inkubator Isolette Atom V-2100', status: 'Terisi', currentBabyName: 'By. Ny. Ratna Juwita (Kembar 1)', currentBabyRm: 'RM-BY-2026-002', motherName: 'Ny. Ratna Juwita', gestationalWeeks: 35, phototherapyActive: true, cpapActive: true, tempSettingC: 36.5, humidityPercent: 65 },
  { id: 'INC-02', unitCode: 'NICU-BOX-02', incubatorName: 'Inkubator Draeger C2000', status: 'Kosong', phototherapyActive: false, cpapActive: false, tempSettingC: 36.0, humidityPercent: 60 },
  { id: 'INC-03', unitCode: 'NICU-BOX-03', incubatorName: 'Inkubator Radiance Warming Bed', status: 'Terisi', currentBabyName: 'By. Ny. Maria Ulfa', currentBabyRm: 'RM-BY-2026-005', motherName: 'Ny. Maria Ulfa', gestationalWeeks: 34, phototherapyActive: false, cpapActive: true, tempSettingC: 36.8, humidityPercent: 70 },
  { id: 'INC-04', unitCode: 'NICU-BOX-04', incubatorName: 'Inkubator Isolette Standar 04', status: 'Maintenance', phototherapyActive: false, cpapActive: false, tempSettingC: 36.0, humidityPercent: 55 },
];

const INITIAL_NEWBORN_SESSIONS: NewbornSession[] = [
  {
    id: 'BY-2026-001',
    babyRm: 'RM-BY-2026-001',
    barcodeWristbandId: 'QR-BY-99201-AZ',
    babyName: 'By. Ny. Dewi Rahmawati',
    gender: 'Laki-laki',
    birthDateTime: '2026-07-31 08:15',
    gestationalWeeks: 39,
    gestationalCategory: 'Aterm (Cukup Bulan)',
    weightCategory: 'BBLN (Normal)',
    motherRm: 'RM-2026-0101',
    motherName: 'Ibu Dewi Rahmawati',
    motherNik: '3271044408960001',
    fatherName: 'Bpk. Rizky Pratama',
    motherPhone: '081298765432',
    deliveryType: 'Postpartum APN Normal',
    dpjpPediatrician: 'dr. Anisa Sp.A',
    deliveringMidwife: 'Bidan Hjh. Siti Nurhaliza',
    birthWeightGrams: 3200,
    birthLengthCm: 49,
    headCircumferenceCm: 34,
    chestCircumferenceCm: 33,
    bloodType: 'O+',
    apgarScore: {
      min1: 8,
      min5: 10,
      min10: 10,
      detailsMin1: 'Tubuh kemerahan, ekstremitas agak biru (2), Nadi >100 (2), Meringis (1), Tonus baik (2), Usaha napas kuat (2)',
      detailsMin5: 'Seluruh tubuh kemerahan (2), Nadi >100 (2), Batuk/Bersin (2), Tonus aktif (2), Tangis kuat (2)',
    },
    locationType: 'Rawat Gabung (Rooming-in)',
    roomBedName: 'Kamar Mawar 101 - Bed A (Samping Ibu)',
    status: 'Stabil (Rawat Gabung)',
    observations: [
      {
        id: 'OBS-BY-01',
        date: '2026-07-31',
        time: '12:00',
        performerName: 'Bidan Hjh. Siti Nurhaliza',
        performerRole: 'Bidan Neonatal',
        weightGrams: 3180,
        vitals: { temperatureC: 36.7, heartRateBpm: 138, respirationRate: 44, spo2Percent: 99 },
        feeding: { type: 'ASI Eksklusif', volumeMl: 15, frequency: 'Per 2 Jam (On Demand)', latchQuality: 'Sangat Baik' },
        elimination: { urinationBakCount: 3, defecationBabColor: 'Meconium Hitam/Hijau' },
        physical: { skinColor: 'Kemerahan Sehat', umbilicalCordCondition: 'Tali Pusat Kering', jaundiceKramerStage: 'Grade 0 (Tidak Ikterik)', muscleTone: 'Aktif Fleksi', crying: 'Kuat / Nyaring' },
        notes: 'Refleks rooting & sucking sangat kuat. IMD berhasil 1 jam penuh. Tali pusat bersih.',
      },
    ],
    immunizations: {
      vitaminK1: { status: 'Sudah (1 mg IM)', givenTime: '2026-07-31 09:15' },
      eyeOintment: { status: 'Sudah (Salep Eritromisin/TETRA)', givenTime: '2026-07-31 09:00' },
      hb0: { status: 'Sudah (Hepatitis B 0)', givenTime: '2026-07-31 10:15' },
      bcg: { status: 'Belum' },
      polio0: { status: 'Sudah (OPV 0)', givenTime: '2026-07-31 10:30' },
    },
    procedures: [
      { id: 'PROC-BY-01', date: '2026-07-31', name: 'Inisiasi Menyusu Dini (IMD) 1 Jam Pertama', performer: 'Bidan Hjh. Siti Nurhaliza', feeRp: 75000 },
      { id: 'PROC-BY-02', date: '2026-07-31', name: 'Pemeriksaan Fisik Bayi Baru Lahir & Antropometri', performer: 'dr. Anisa Sp.A', feeRp: 150000 },
      { id: 'PROC-BY-03', date: '2026-07-31', name: 'Perawatan Tali Pusat Steril & Profilaksis Mata/Vit K', performer: 'Bidan Hjh. Siti Nurhaliza', feeRp: 60000 },
    ],
    prescriptions: [
      { id: 'RX-BY-01', drugName: 'Vitamin K1 Phytomenadione 1 mg IM', dosage: '1 mg Ampul Single Dose', status: 'Diserahkan' },
      { id: 'RX-BY-02', drugName: 'Salep Mata Profilaksis Chloramphenicol 1%', dosage: 'Oles mata kanan & kiri', status: 'Diserahkan' },
    ],
    labRequests: [
      { id: 'LAB-BY-01', testName: 'Pemeriksaan Golongan Darah & Rhesus Bayi', result: 'Golongan Darah O, Rhesus Positif (+)', status: 'Selesai' },
    ],
    parentEducation: {
      breastfeedingPosition: true,
      umbilicalCordCare: true,
      bathingBabyTechnique: true,
      warningSignsJaundiceFever: true,
      immunizationSchedule: true,
      safeSleepSidsPrevention: true,
      newbornScreeningKemenkes: true,
    },
    dischargeInfo: {
      dischargeDate: '2026-08-01',
      dischargeWeightGrams: 3180,
      conditionAtDischarge: 'Sehat & Stabil',
      dischargeSummary: 'Bayi lahir cukup bulan 39 minggu, BBLN 3200g, APGAR 8/10. Rawat gabung lancar, ASI Eksklusif aktif, Imunisasi HB0 & Vit K1 sudah diberikan.',
      followUpControlDate: '2026-08-07',
      doctorApproval: true,
    },
    aiAlert: 'APGAR 8/10 sempurna. Tali pusat kering, refleks isap kuat. Siap untuk discharge planning bersama ibu.',
    clinicBranch: 'Cabang Utama Kebayoran',
  },
  {
    id: 'BY-2026-002',
    babyRm: 'RM-BY-2026-002',
    barcodeWristbandId: 'QR-BY-99202-B1',
    babyName: 'By. Ny. Ratna Juwita (Kembar 1)',
    gender: 'Perempuan',
    birthDateTime: '2026-07-30 14:20',
    gestationalWeeks: 35,
    gestationalCategory: 'Prematur',
    weightCategory: 'BBLR (Rendah)',
    motherRm: 'RM-2026-0108',
    motherName: 'Ibu Ratna Juwita',
    motherNik: '3271042203940002',
    fatherName: 'Bpk. Hendra Wijaya',
    motherPhone: '081311223344',
    deliveryType: 'Postpartum SC',
    dpjpPediatrician: 'dr. Anisa Sp.A',
    deliveringMidwife: 'Bidan Ratna Sari',
    birthWeightGrams: 2100,
    birthLengthCm: 44,
    headCircumferenceCm: 30,
    chestCircumferenceCm: 28,
    bloodType: 'B+',
    apgarScore: {
      min1: 6,
      min5: 8,
      min10: 9,
      detailsMin1: 'Rintihan ringan, sianosis perifer, tonus agak fleksi',
      detailsMin5: 'Napas teratur dengan CPAP, tangis membaik',
    },
    locationType: 'Ruang NICU / Isolette',
    roomBedName: 'Inkubator Isolette Atom V-2100 (NICU-BOX-01)',
    status: 'NICU Observasi',
    observations: [
      {
        id: 'OBS-BY-02',
        date: '2026-07-31',
        time: '08:00',
        performerName: 'Perawat Dewi (NICU)',
        performerRole: 'Perawat NICU',
        weightGrams: 2060,
        vitals: { temperatureC: 36.6, heartRateBpm: 142, respirationRate: 52, spo2Percent: 96 },
        feeding: { type: 'ASI Perah (ASIP)', volumeMl: 10, frequency: 'Per 3 Jam via OG Tube', latchQuality: 'Refleks Hisap Lemah' },
        elimination: { urinationBakCount: 4, defecationBabColor: 'Kuning Transisi' },
        physical: { skinColor: 'Kuning / Ikterik', umbilicalCordCondition: 'Tali Pusat Kering', jaundiceKramerStage: 'Grade 2 (Dada/Pusat)', muscleTone: 'Hipotonia / Lemah', crying: 'Merintih / Weak Cry' },
        notes: 'Bayi prematur 35 mgg BBLR 2100g. Fototerapi intensif 24 jam diaktifkan karena Bilirubin Total 12.8 mg/dL.',
      },
    ],
    immunizations: {
      vitaminK1: { status: 'Sudah (1 mg IM)', givenTime: '2026-07-30 15:00' },
      eyeOintment: { status: 'Sudah (Salep Eritromisin/TETRA)', givenTime: '2026-07-30 14:45' },
      hb0: { status: 'Belum' },
      bcg: { status: 'Ditunda (BBLR)' },
      polio0: { status: 'Belum' },
    },
    procedures: [
      { id: 'PROC-BY-10', date: '2026-07-31', name: 'Sinar Fototerapi Neonatal Intensif 24 Jam', performer: 'Perawat NICU', feeRp: 350000 },
      { id: 'PROC-BY-11', date: '2026-07-31', name: 'Pemasangan OGT (Oral Gastric Tube) & Monitoring CPAP', performer: 'dr. Anisa Sp.A', feeRp: 125000 },
    ],
    prescriptions: [
      { id: 'RX-BY-10', drugName: 'Caffeine Citrate Oral 20 mg/mL', dosage: '5 mg/kgBB OGT', status: 'Diserahkan' },
    ],
    labRequests: [
      { id: 'LAB-BY-10', testName: 'Bilirubin Total, Direct & Indirect Neonatal', result: 'Bilirubin Total 12.8 mg/dL (Indikasi Fototerapi)', status: 'Selesai' },
    ],
    parentEducation: {
      breastfeedingPosition: false,
      umbilicalCordCare: true,
      bathingBabyTechnique: false,
      warningSignsJaundiceFever: true,
      immunizationSchedule: true,
      safeSleepSidsPrevention: true,
      newbornScreeningKemenkes: true,
    },
    aiAlert: 'BBLR 2100g + Ikterus Kramer II (Bilirubin 12.8). Fototerapi sedang berjalan. Tunda HB0 sampai kondisi klinis stabil.',
    clinicBranch: 'Cabang Utama Kebayoran',
  },
];

export const NewbornNicuView: React.FC<NewbornNicuViewProps> = ({
  patients = [],
  queues = [],
  onNavigate,
  onShowToast,
}) => {
  // States
  const [incubators, setIncubators] = useState<NicuIncubator[]>(INITIAL_NICU_INCUBATORS);
  const [sessions, setSessions] = useState<NewbornSession[]>(INITIAL_NEWBORN_SESSIONS);
  const [selectedSessionId, setSelectedSessionId] = useState<string>(INITIAL_NEWBORN_SESSIONS[0].id);
  const [activeTab, setActiveTab] = useState<'board' | 'exam' | 'rooming-in' | 'nicu' | 'observation' | 'procedures' | 'prescriptions' | 'ai-analytics' | 'discharge'>('board');

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [filterLocation, setFilterLocation] = useState<string>('ALL');

  // Modals
  const [isNewRegistrationOpen, setIsNewRegistrationOpen] = useState(false);
  const [isNewObsOpen, setIsNewObsOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [printDocType, setPrintDocType] = useState<'summary' | 'wristband' | 'resume' | 'surat-pulang'>('summary');
  const [isAuditTrailOpen, setIsAuditTrailOpen] = useState(false);
  const [analyzingAI, setAnalyzingAI] = useState(false);

  // New Observation Form State
  const [obsForm, setObsForm] = useState({
    weightGrams: 3200,
    temperatureC: 36.7,
    heartRateBpm: 140,
    respirationRate: 44,
    spo2Percent: 99,
    feedingType: 'ASI Eksklusif' as any,
    feedingVolumeMl: 20,
    feedingFreq: 'Per 2 Jam',
    latchQuality: 'Sangat Baik' as any,
    urinationBakCount: 4,
    defecationBabColor: 'Meconium Hitam/Hijau' as any,
    skinColor: 'Kemerahan Sehat' as any,
    umbilicalCordCondition: 'Tali Pusat Kering' as any,
    jaundiceKramerStage: 'Grade 0 (Tidak Ikterik)' as any,
    muscleTone: 'Aktif Fleksi' as any,
    crying: 'Kuat / Nyaring' as any,
    notes: 'Kondisi umum bayi sehat dan stabil.',
  });

  // Current Selected Session
  const currentSession = useMemo(() => {
    return sessions.find(s => s.id === selectedSessionId) || sessions[0];
  }, [sessions, selectedSessionId]);

  // Executive Dashboard Stats
  const stats = useMemo(() => {
    const todayStr = new Date().toISOString().substring(0, 10);
    const bornToday = sessions.filter(s => s.birthDateTime.startsWith(todayStr)).length;
    const roomingInCount = sessions.filter(s => s.locationType === 'Rawat Gabung (Rooming-in)').length;
    const nicuCount = sessions.filter(s => s.locationType === 'Ruang NICU / Isolette').length;
    const dischargedCount = sessions.filter(s => s.dischargeInfo?.dischargeDate === todayStr).length;
    const highRiskCount = sessions.filter(s => s.status === 'Risiko Tinggi / BBLR' || s.status === 'NICU Observasi').length;
    const prematureCount = sessions.filter(s => s.gestationalCategory === 'Prematur').length;
    const bblrCount = sessions.filter(s => s.weightCategory === 'BBLR (Rendah)' || s.weightCategory === 'BBLSR (Sangat Rendah)').length;
    const occupiedIncubators = incubators.filter(i => i.status === 'Terisi').length;
    const nicuOccupancyPercent = Math.round((occupiedIncubators / incubators.length) * 100);
    const referrals = sessions.filter(s => s.status === 'Dirujuk PONEK').length;

    return {
      bornToday,
      roomingInCount,
      nicuCount,
      dischargedCount,
      highRiskCount,
      prematureCount,
      bblrCount,
      nicuOccupancyPercent,
      referrals,
      totalThisMonth: sessions.length + 14,
    };
  }, [sessions, incubators]);

  // Filtered Sessions
  const filteredSessions = useMemo(() => {
    return sessions.filter(s => {
      const matchSearch =
        s.babyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.babyRm.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.motherName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.dpjpPediatrician.toLowerCase().includes(searchQuery.toLowerCase());

      const matchStatus = filterStatus === 'ALL' || s.status === filterStatus;
      const matchLoc = filterLocation === 'ALL' || s.locationType === filterLocation;

      return matchSearch && matchStatus && matchLoc;
    });
  }, [sessions, searchQuery, filterStatus, filterLocation]);

  // Audit Log State
  const [auditLogs, setAuditLogs] = useState([
    { id: 'AUD-NEWBORN-01', action: 'NEWBORN_REGISTERED', user: 'Bidan Hjh. Siti Nurhaliza', timestamp: '2026-07-31 08:30', details: 'Registrasi otomatis bayi By. Ny. Dewi Rahmawati (RM-BY-2026-001) & Link dengan Ibu Dewi Rahmawati' },
    { id: 'AUD-NEWBORN-02', action: 'APGAR_SCORED', user: 'dr. Anisa Sp.A', timestamp: '2026-07-31 08:35', details: 'Input Skor APGAR 1m=8, 5m=10, 10m=10' },
    { id: 'AUD-NEWBORN-03', action: 'IMMUNIZATION_VITK_HB0', user: 'Bidan Hjh. Siti Nurhaliza', timestamp: '2026-07-31 10:15', details: 'Pemberian Profilaksis Vit K1 1mg IM dan Hepatitis B 0 (HB0)' },
  ]);

  const addAudit = (action: string, details: string) => {
    setAuditLogs(prev => [
      {
        id: `AUD-NEWBORN-${Date.now()}`,
        action,
        user: 'Tim Neonatal / Perawat NICU',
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

    const newObs: DailyNewbornObservation = {
      id: `OBS-BY-${Date.now()}`,
      date: new Date().toISOString().substring(0, 10),
      time: new Date().toISOString().substring(11, 16),
      performerName: 'Bidan Neonatal Jaga',
      performerRole: 'Bidan Neonatal',
      weightGrams: Number(obsForm.weightGrams),
      vitals: {
        temperatureC: Number(obsForm.temperatureC),
        heartRateBpm: Number(obsForm.heartRateBpm),
        respirationRate: Number(obsForm.respirationRate),
        spo2Percent: Number(obsForm.spo2Percent),
      },
      feeding: {
        type: obsForm.feedingType,
        volumeMl: Number(obsForm.feedingVolumeMl),
        frequency: obsForm.feedingFreq,
        latchQuality: obsForm.latchQuality,
      },
      elimination: {
        urinationBakCount: Number(obsForm.urinationBakCount),
        defecationBabColor: obsForm.defecationBabColor,
      },
      physical: {
        skinColor: obsForm.skinColor,
        umbilicalCordCondition: obsForm.umbilicalCordCondition,
        jaundiceKramerStage: obsForm.jaundiceKramerStage,
        muscleTone: obsForm.muscleTone,
        crying: obsForm.crying,
      },
      notes: obsForm.notes,
    };

    setSessions(prev =>
      prev.map(s => (s.id === currentSession.id ? { ...s, observations: [newObs, ...s.observations] } : s))
    );

    addAudit('OBSERVATION_ADD', `Catat observasi neonatal harian untuk ${currentSession.babyName}`);
    setIsNewObsOpen(false);
    if (onShowToast) onShowToast('Observasi Disimpan', `Pencatatan perkembangan harian bayi ${currentSession.babyName} berhasil ditambahkan.`);
  };

  // Trigger AI Analysis
  const handleTriggerAI = async () => {
    setAnalyzingAI(true);
    setTimeout(() => {
      setAnalyzingAI(false);
      addAudit('AI_NEONATAL_ANALYZE', `Menjalankan AI Clinical Insight Neonatal untuk ${currentSession?.babyName}`);
      if (onShowToast) onShowToast('Analisis AI Neonatal Selesai', 'Rekomendasi pemantauan ikterus, berat badan, nutrisi ASI & jadwal imunisasi berhasil diproses.');
    }, 1000);
  };

  return (
    <div id="view-newborn-nicu" className="space-y-6 pb-16">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-sky-950 via-slate-900 to-indigo-950 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-sky-800/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-1 bg-sky-500/20 text-sky-300 text-xs font-semibold rounded-full border border-sky-500/30 flex items-center gap-1">
                <Baby className="w-3.5 h-3.5" /> Sprint 12 Smart Newborn & NICU Management
              </span>
              <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/30 flex items-center gap-1">
                <LinkIcon className="w-3.5 h-3.5" /> Mother-Baby Linking
              </span>
              <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded-full border border-amber-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Neonatal & NICU Isolette Board
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Smart Perawatan Bayi Baru Lahir & NICU
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Sistem Pelayanan Neonatal Terpadu: Registrasi Otomatis & Gelang QR, Linking Ibu-Bayi, APGAR Score, Rawat Gabung, NICU Board, Observasi Nutrisi/ASI, Imunisasi Awal, dan Discharge Planning.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsNewRegistrationOpen(true)}
              className="px-3.5 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-sky-600/30 transition-all flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" /> Registrasi Bayi Baru Lahir
            </button>
            <button
              onClick={handleTriggerAI}
              disabled={analyzingAI}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Sparkles className={`w-4 h-4 text-amber-400 ${analyzingAI ? 'animate-spin' : ''}`} />
              {analyzingAI ? 'Menganalisis...' : 'Analisis AI Neonatal'}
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
          { label: 'Bayi Lahir Hari Ini', val: stats.bornToday, icon: Baby, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/40' },
          { label: 'Rawat Gabung', val: stats.roomingInCount, icon: Heart, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Bayi di NICU', val: stats.nicuCount, icon: Zap, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
          { label: 'Bayi Pulang', val: stats.dischargedCount, icon: CheckCircle2, color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/40' },
          { label: 'Risiko Tinggi', val: stats.highRiskCount, icon: AlertTriangle, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
          { label: 'Bayi Prematur', val: stats.prematureCount, icon: Clock, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
          { label: 'Bayi BBLR', val: stats.bblrCount, icon: Thermometer, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Occupancy NICU', val: `${stats.nicuOccupancyPercent}%`, icon: Building, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
          { label: 'Rujukan PONEK', val: stats.referrals, icon: Send, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Kelahiran Bln Ini', val: stats.totalThisMonth, icon: Calendar, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40' },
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

      {/* Visual Service Alur Pelayanan Pipeline */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-3 border-b border-slate-200 dark:border-slate-800 pb-2">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <Layers className="w-4 h-4 text-sky-500" /> Alur Pelayanan Bayi Baru Lahir & Perinatologi / NICU
          </h3>
          <span className="text-[11px] text-slate-400 font-mono">Pedoman Nasional Pelayanan Kedokteran IDAI</span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-10 gap-1.5 text-center">
          {[
            '1. Persalinan', '2. Auto Registrasi', '3. Linking Ibu-Bayi', '4. APGAR & Exam',
            '5. Rawat Gabung/NICU', '6. Observasi Nutrisi', '7. Tindakan VitK1', '8. Lab Bilirubin',
            '9. Imunisasi HB0', '10. Discharge Bayi'
          ].map((step, idx) => (
            <div key={idx} className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-[9px] font-bold text-slate-700 dark:text-slate-300 truncate">{step}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Newborn Patient Directory & Mother-Baby Link List (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Baby className="w-4 h-4 text-sky-500" /> Daftar Bayi & Mother-Baby Link
              </h3>
              <button
                onClick={() => setIsNewRegistrationOpen(true)}
                className="px-2.5 py-1 bg-sky-600 hover:bg-sky-500 text-white text-[10px] font-bold rounded-lg flex items-center gap-1 shadow-xs"
              >
                <PlusCircle className="w-3 h-3" /> Reg Bayi
              </button>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari bayi, RM, nama ibu, dokter Sp.A..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-sky-500"
              />
            </div>

            {/* Location Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {[
                { id: 'ALL', label: 'Semua Lokasi' },
                { id: 'Rawat Gabung (Rooming-in)', label: 'Rawat Gabung' },
                { id: 'Ruang NICU / Isolette', label: 'NICU Isolette' },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setFilterLocation(f.id)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all whitespace-nowrap ${
                    filterLocation === f.id
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Baby Cards List */}
            <div className="space-y-2 max-h-[640px] overflow-y-auto pr-1">
              {filteredSessions.map(s => {
                const isSelected = selectedSessionId === s.id;
                return (
                  <div
                    key={s.id}
                    onClick={() => setSelectedSessionId(s.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-sky-50/80 dark:bg-sky-950/40 border-sky-400 dark:border-sky-600 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-xs text-slate-900 dark:text-slate-100 flex items-center gap-1">
                          {s.babyName}
                          <span className="text-[10px] text-slate-500 font-normal">({s.gender})</span>
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                          {s.babyRm} • Gelang: {s.barcodeWristbandId}
                        </div>
                      </div>

                      <span
                        className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                          s.status === 'NICU Observasi'
                            ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                            : s.status === 'Risiko Tinggi / BBLR'
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {s.status}
                      </span>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-sky-700 dark:text-sky-400 bg-sky-100/60 dark:bg-sky-950/60 px-2 py-0.5 rounded flex items-center gap-1">
                        <LinkIcon className="w-3 h-3 text-sky-600" /> Mother: {s.motherName}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300 font-bold text-[10px]">
                        {s.birthWeightGrams} g ({s.weightCategory})
                      </span>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500">
                      <span>Lokasi: <strong className="text-slate-700 dark:text-slate-300">{s.roomBedName}</strong></span>
                      <span className="text-slate-400">APGAR: {s.apgarScore.min1}/{s.apgarScore.min5}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Selected Baby Workspace & Sub-Tabs (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          {currentSession ? (
            <>
              {/* Selected Baby Header Summary Card */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-indigo-700 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-sky-600/20">
                      <Baby className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-bold text-lg text-slate-900 dark:text-slate-100 font-serif">{currentSession.babyName}</h2>
                        <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md font-mono font-bold border border-slate-200 dark:border-slate-700">
                          {currentSession.babyRm}
                        </span>
                        <span className="text-xs bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 px-2 py-0.5 rounded-md font-bold flex items-center gap-1">
                          <QrCode className="w-3 h-3" /> Gelang: {currentSession.barcodeWristbandId}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Ibu: <strong>{currentSession.motherName} ({currentSession.motherRm})</strong> | DPJP Anak: <strong>{currentSession.dpjpPediatrician}</strong> | Bidan: <strong>{currentSession.deliveringMidwife}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsNewObsOpen(true)}
                      className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-sky-600/20"
                    >
                      <PlusCircle className="w-3.5 h-3.5" /> Input Observasi Bayi
                    </button>
                    <button
                      onClick={() => {
                        setPrintDocType('wristband');
                        setIsPrintModalOpen(true);
                      }}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center gap-1.5"
                    >
                      <QrCode className="w-3.5 h-3.5" /> Gelang Bayi
                    </button>
                  </div>
                </div>

                {/* AI Alert Banner */}
                {currentSession.aiAlert && (
                  <div className="p-3 bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 rounded-xl flex items-start gap-2 text-xs text-sky-900 dark:text-sky-200">
                    <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold">AI Clinical Insight Neonatal:</strong>
                      {currentSession.aiAlert}
                    </div>
                  </div>
                )}

                {/* Quick Info Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Antropometri Lahir:</span>
                    <strong className="text-slate-900 dark:text-slate-100 font-bold">{currentSession.birthWeightGrams} g | {currentSession.birthLengthCm} cm</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Skor APGAR (1m/5m):</span>
                    <strong className="text-emerald-600 dark:text-emerald-400 font-bold">{currentSession.apgarScore.min1} / {currentSession.apgarScore.min5} ({currentSession.apgarScore.min10 ? `${currentSession.apgarScore.min10}` : ''})</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Masa Gestasi:</span>
                    <strong className="text-slate-900 dark:text-slate-100 font-bold">{currentSession.gestationalWeeks} Mgg ({currentSession.gestationalCategory})</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Penempatan & Status:</span>
                    <strong className="text-sky-600 dark:text-sky-400 font-bold">{currentSession.status}</strong>
                  </div>
                </div>
              </div>

              {/* Navigation Sub-Tabs */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
                <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-800/50 p-1.5 scrollbar-none gap-1">
                  {[
                    { id: 'board', label: '1. Mother-Baby Link', icon: LinkIcon },
                    { id: 'exam', label: '2. APGAR & Exam Neonatal', icon: Stethoscope },
                    { id: 'rooming-in', label: '3. Rawat Gabung', icon: Heart },
                    { id: 'nicu', label: '4. Dashboard NICU', icon: Zap },
                    { id: 'observation', label: '5. Observasi & Nutrisi', icon: Milk, badge: currentSession.observations.length },
                    { id: 'procedures', label: '6. Tindakan & Imunisasi Awal', icon: Syringe },
                    { id: 'prescriptions', label: '7. e-Resep & Lab', icon: Pill },
                    { id: 'ai-analytics', label: '8. AI Insight & Risk', icon: Sparkles },
                    { id: 'discharge', label: '9. Discharge & Edukasi', icon: FileCheck2 },
                  ].map(tab => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`px-3 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 whitespace-nowrap transition-all ${
                          isActive
                            ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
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

                {/* TAB 1: MOTHER-BABY LINKING BOARD */}
                {activeTab === 'board' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Mother-Baby Link & Identitas Keluarga
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Hubungan rekam medis otomatis antara Ibu dan Bayi Baru Lahir (Mendukung Kelahiran Kembar/Triplet).
                        </p>
                      </div>
                      <span className="px-2.5 py-1 bg-sky-100 text-sky-800 dark:bg-sky-950 text-[10px] font-bold rounded-lg border border-sky-300">
                        Linked RM: {currentSession.motherRm} ➔ {currentSession.babyRm}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Mother Info Card */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                          <h4 className="font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5 text-xs">
                            <User className="w-4 h-4" /> Data Ibu Kandung
                          </h4>
                          <span className="text-[10px] bg-sky-100 text-sky-800 px-2 py-0.5 rounded font-mono font-bold">
                            {currentSession.motherRm}
                          </span>
                        </div>

                        <div className="space-y-1.5 text-[11px]">
                          <div><span className="text-slate-500">Nama Ibu:</span> <strong>{currentSession.motherName}</strong></div>
                          <div><span className="text-slate-500">NIK Ibu:</span> <strong className="font-mono">{currentSession.motherNik}</strong></div>
                          <div><span className="text-slate-500">Nama Ayah:</span> <strong>{currentSession.fatherName}</strong></div>
                          <div><span className="text-slate-500">No. Telepon/WA:</span> <strong className="font-mono">{currentSession.motherPhone}</strong></div>
                          <div><span className="text-slate-500">Jenis Persalinan:</span> <strong>{currentSession.deliveryType}</strong></div>
                        </div>
                      </div>

                      {/* Baby Linked Card */}
                      <div className="p-4 bg-sky-50/60 dark:bg-sky-950/30 rounded-xl border border-sky-200 dark:border-sky-800 space-y-3">
                        <div className="flex items-center justify-between border-b border-sky-200 dark:border-sky-800 pb-2">
                          <h4 className="font-bold text-sky-800 dark:text-sky-300 flex items-center gap-1.5 text-xs">
                            <Baby className="w-4 h-4" /> Gelang & Identitas Bayi
                          </h4>
                          <span className="text-[10px] bg-sky-600 text-white px-2 py-0.5 rounded font-mono font-bold">
                            {currentSession.barcodeWristbandId}
                          </span>
                        </div>

                        <div className="space-y-1.5 text-[11px]">
                          <div><span className="text-slate-500">Nama Bayi:</span> <strong>{currentSession.babyName}</strong></div>
                          <div><span className="text-slate-500">Jenis Kelamin:</span> <strong>{currentSession.gender}</strong></div>
                          <div><span className="text-slate-500">Waktu Lahir:</span> <strong>{currentSession.birthDateTime} WIB</strong></div>
                          <div><span className="text-slate-500">Golongan Darah:</span> <strong className="text-rose-600">{currentSession.bloodType}</strong></div>
                          <div><span className="text-slate-500">Lokasi Perawatan:</span> <strong>{currentSession.locationType} - {currentSession.roomBedName}</strong></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: APGAR SCORE & NEONATAL EXAMINATION */}
                {activeTab === 'exam' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Hasil Skor APGAR & Pemeriksaan Neonatal Awal
                    </h3>

                    {/* APGAR Card Component */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800 text-center space-y-1">
                        <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300">APGAR Menit Ke-1</span>
                        <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">{currentSession.apgarScore.min1} / 10</div>
                        <p className="text-[10px] text-slate-600 dark:text-slate-300">{currentSession.apgarScore.detailsMin1}</p>
                      </div>

                      <div className="p-3.5 bg-sky-50 dark:bg-sky-950/40 rounded-xl border border-sky-200 dark:border-sky-800 text-center space-y-1">
                        <span className="text-[10px] font-bold text-sky-800 dark:text-sky-300">APGAR Menit Ke-5</span>
                        <div className="text-3xl font-extrabold text-sky-600 dark:text-sky-400">{currentSession.apgarScore.min5} / 10</div>
                        <p className="text-[10px] text-slate-600 dark:text-slate-300">{currentSession.apgarScore.detailsMin5}</p>
                      </div>

                      <div className="p-3.5 bg-purple-50 dark:bg-purple-950/40 rounded-xl border border-purple-200 dark:border-purple-800 text-center space-y-1">
                        <span className="text-[10px] font-bold text-purple-800 dark:text-purple-300">APGAR Menit Ke-10</span>
                        <div className="text-3xl font-extrabold text-purple-600 dark:text-purple-400">{currentSession.apgarScore.min10 || 10} / 10</div>
                        <p className="text-[10px] text-slate-600 dark:text-slate-300">Resusitasi tidak diperlukan / Stabil</p>
                      </div>
                    </div>

                    {/* Anthropometry Details */}
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                      <h4 className="font-bold text-slate-800 dark:text-slate-200">Ukuran Antropometri Lahir</h4>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
                        <div><span className="text-slate-500">Berat Badan Lahir:</span> <strong className="text-slate-900 dark:text-slate-100 block">{currentSession.birthWeightGrams} Gram</strong></div>
                        <div><span className="text-slate-500">Panjang Badan:</span> <strong className="text-slate-900 dark:text-slate-100 block">{currentSession.birthLengthCm} cm</strong></div>
                        <div><span className="text-slate-500">Lingkar Kepala:</span> <strong className="text-slate-900 dark:text-slate-100 block">{currentSession.headCircumferenceCm} cm</strong></div>
                        <div><span className="text-slate-500">Lingkar Dada:</span> <strong className="text-slate-900 dark:text-slate-100 block">{currentSession.chestCircumferenceCm} cm</strong></div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: RAWAT GABUNG (ROOMING-IN) */}
                {activeTab === 'rooming-in' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Status Perawatan Rawat Gabung (Rooming-in)
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Memastikan bayi dirawat 24 jam bersama ibu untuk mendukung pemberian ASI Eksklusif & Bonding.
                        </p>
                      </div>
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 text-[10px] font-bold rounded-lg border border-emerald-300">
                        {currentSession.locationType}
                      </span>
                    </div>

                    <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800 space-y-3">
                      <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-200 font-bold">
                        <Heart className="w-4 h-4 text-emerald-600" />
                        Lokasi Bed Rawat Gabung: {currentSession.roomBedName}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                        <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                          <strong className="block text-slate-700 dark:text-slate-300 mb-1">Dukungan Laktasi 24 Jam:</strong>
                          <p className="text-slate-600 dark:text-slate-400">Bayi menyusu secara aktif on demand (per 2 jam). Posisi pelekatan telah dievaluasi oleh bidan jaga.</p>
                        </div>
                        <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                          <strong className="block text-slate-700 dark:text-slate-300 mb-1">Perawatan Tali Pusat Bersih & Kering:</strong>
                          <p className="text-slate-600 dark:text-slate-400">Tali pusat dibiarkan terbuka, bersih & kering tanpa pemberian alkohol/betadine sesuai pedoman WHO/Kemenkes.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: NICU MANAGEMENT BOARD */}
                {activeTab === 'nicu' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Dashboard Unit NICU & Inkubator Isolette
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Monitoring real-time inkubator, mode fototerapi, CPAP, dan suhu untuk bayi prematur / BBLR.
                        </p>
                      </div>
                      <span className="px-2.5 py-1 bg-indigo-100 text-indigo-800 dark:bg-indigo-950 text-[10px] font-bold rounded-lg border border-indigo-300">
                        {incubators.filter(i => i.status === 'Terisi').length} / {incubators.length} Unit Inkubator Terisi
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {incubators.map(inc => (
                        <div
                          key={inc.id}
                          className={`p-4 rounded-xl border transition-all space-y-2 ${
                            inc.status === 'Terisi'
                              ? 'bg-indigo-50/60 dark:bg-indigo-950/30 border-indigo-300 dark:border-indigo-800'
                              : inc.status === 'Kosong'
                              ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                              : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] font-bold text-indigo-700 dark:text-indigo-400">{inc.unitCode}</span>
                            <span
                              className={`px-2 py-0.5 rounded text-[9px] font-extrabold ${
                                inc.status === 'Terisi'
                                  ? 'bg-indigo-200 text-indigo-900 dark:bg-indigo-900 dark:text-indigo-200'
                                  : inc.status === 'Kosong'
                                  ? 'bg-emerald-200 text-emerald-900 dark:bg-emerald-900 dark:text-emerald-200'
                                  : 'bg-slate-200 text-slate-800'
                              }`}
                            >
                              {inc.status}
                            </span>
                          </div>

                          <strong className="block text-xs font-bold text-slate-900 dark:text-slate-100">{inc.incubatorName}</strong>

                          {inc.currentBabyName ? (
                            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] space-y-1">
                              <div className="font-bold text-indigo-900 dark:text-indigo-200">{inc.currentBabyName}</div>
                              <div className="text-[10px] text-slate-500">Masa Gestasi: {inc.gestationalWeeks} Minggu</div>

                              <div className="flex items-center gap-2 pt-1">
                                {inc.phototherapyActive && (
                                  <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[9px] font-bold rounded flex items-center gap-1">
                                    <Sun className="w-3 h-3 text-amber-600" /> Fototerapi Aktif
                                  </span>
                                )}
                                {inc.cpapActive && (
                                  <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[9px] font-bold rounded flex items-center gap-1">
                                    <Zap className="w-3 h-3 text-blue-600" /> CPAP Support
                                  </span>
                                )}
                              </div>
                            </div>
                          ) : (
                            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-400 italic">
                              Inkubator Siap Menerima Pasien NICU
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 5: DAILY OBSERVATION & NUTRITION */}
                {activeTab === 'observation' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                        Riwayat Observasi Harian & Asupan Nutrisi Bayi
                      </h3>
                      <button
                        onClick={() => setIsNewObsOpen(true)}
                        className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-sky-600/20"
                      >
                        <PlusCircle className="w-3.5 h-3.5" /> Tambah Observasi
                      </button>
                    </div>

                    <div className="space-y-3">
                      {currentSession.observations.map(obs => (
                        <div key={obs.id} className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                            <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                              Observasi {obs.date} Jam {obs.time} WIB ({obs.performerName})
                            </span>
                            <span className="px-2 py-0.5 bg-sky-100 text-sky-800 text-[10px] font-bold rounded">
                              BB: {obs.weightGrams} Gram
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                            <div><span className="text-slate-500">Suhu Aksila:</span> <strong>{obs.vitals.temperatureC} °C</strong></div>
                            <div><span className="text-slate-500">Laju Nadi:</span> <strong>{obs.vitals.heartRateBpm} x/menit</strong></div>
                            <div><span className="text-slate-500">Laju Napas:</span> <strong>{obs.vitals.respirationRate} x/menit</strong></div>
                            <div><span className="text-slate-500">Saturasi O2:</span> <strong>{obs.vitals.spo2Percent} %</strong></div>
                          </div>

                          <div className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1 text-[11px]">
                            <div><strong>Nutrisi/ASI:</strong> {obs.feeding.type} ({obs.feeding.volumeMl} ml, {obs.feeding.frequency}) — Pelekatan: {obs.feeding.latchQuality}</div>
                            <div><strong>Eliminasi & Kulit:</strong> BAK {obs.elimination.urinationBakCount}x/24j | BAB: {obs.elimination.defecationBabColor} | Ikterus: {obs.physical.jaundiceKramerStage}</div>
                            <div><strong>Kondisi Umum:</strong> Refleks {obs.physical.muscleTone}, Tangis {obs.physical.crying}, Tali Pusat: {obs.physical.umbilicalCordCondition}</div>
                            {obs.notes && <div className="text-slate-500 italic mt-1 font-mono">"{obs.notes}"</div>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 6: PROCEDURES & INITIAL IMMUNIZATION FOUNDATION */}
                {activeTab === 'procedures' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Tindakan Neonatal & Foundation Imunisasi Awal (Sprint 13 Ready)
                    </h3>

                    {/* Immunization Checklist Card */}
                    <div className="p-4 bg-sky-50/60 dark:bg-sky-950/30 rounded-xl border border-sky-200 dark:border-sky-800 space-y-3">
                      <h4 className="font-bold text-sky-900 dark:text-sky-200 flex items-center gap-1.5 text-xs">
                        <Syringe className="w-4 h-4 text-sky-600" /> Profilaksis & Imunisasi Bayi Baru Lahir (0 - 24 Jam)
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                        {[
                          { name: 'Vitamin K1 Phytomenadione 1 mg IM', status: currentSession.immunizations.vitaminK1.status, time: currentSession.immunizations.vitaminK1.givenTime },
                          { name: 'Salep Mata Profilaksis Infeksi Mata', status: currentSession.immunizations.eyeOintment.status, time: currentSession.immunizations.eyeOintment.givenTime },
                          { name: 'Imunisasi Hepatitis B 0 (HB0 Uniject)', status: currentSession.immunizations.hb0.status, time: currentSession.immunizations.hb0.givenTime },
                          { name: 'Imunisasi BCG (Bila Aterm & Stabil)', status: currentSession.immunizations.bcg.status, time: currentSession.immunizations.bcg.givenTime },
                          { name: 'Imunisasi Polio 0 (OPV 0 Drops)', status: currentSession.immunizations.polio0.status, time: currentSession.immunizations.polio0.givenTime },
                        ].map((item, idx) => (
                          <div key={idx} className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-[11px] space-y-1">
                            <strong className="block text-slate-800 dark:text-slate-200 font-bold">{item.name}</strong>
                            <div className="flex items-center justify-between text-[10px]">
                              <span className={`px-2 py-0.5 rounded font-bold ${
                                item.status.startsWith('Sudah') ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                              }`}>
                                {item.status}
                              </span>
                              <span className="text-slate-400 font-mono">{item.time || '-'}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Procedure Billing Table */}
                    <div className="space-y-2">
                      <h4 className="font-bold text-slate-800 dark:text-slate-200">Daftar Tindakan & Asuhan Neonatal</h4>
                      <table className="w-full text-left text-[11px] border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                            <th className="p-2">Tanggal</th>
                            <th className="p-2">Nama Tindakan</th>
                            <th className="p-2">Pelaksana</th>
                            <th className="p-2 text-right">Tarif (Rp)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentSession.procedures.map(proc => (
                            <tr key={proc.id} className="border-b border-slate-100 dark:border-slate-800/50">
                              <td className="p-2 font-mono text-slate-500">{proc.date}</td>
                              <td className="p-2 font-bold text-slate-800 dark:text-slate-200">{proc.name}</td>
                              <td className="p-2 text-slate-600 dark:text-slate-400">{proc.performer}</td>
                              <td className="p-2 text-right font-mono font-bold text-emerald-600">Rp {proc.feeRp.toLocaleString('id-ID')}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* TAB 7: E-RESEP & LAB */}
                {activeTab === 'prescriptions' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      e-Resep Obat & Permintaan Laboratorium Neonatal
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Prescriptions */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
                          <Pill className="w-4 h-4" /> Resep Obat Neonatus (Apotek)
                        </h4>
                        <div className="space-y-1.5">
                          {currentSession.prescriptions.map(rx => (
                            <div key={rx.id} className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-[11px] flex items-center justify-between">
                              <div>
                                <strong className="text-slate-800 dark:text-slate-200 block">{rx.drugName}</strong>
                                <span className="text-[10px] text-slate-500">{rx.dosage}</span>
                              </div>
                              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[9px] font-bold rounded">
                                {rx.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Labs */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                        <h4 className="font-bold text-indigo-700 dark:text-indigo-400 flex items-center gap-1.5">
                          <FileText className="w-4 h-4" /> Hasil Laboratorium Neonatal
                        </h4>
                        <div className="space-y-1.5">
                          {currentSession.labRequests.map(lab => (
                            <div key={lab.id} className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-[11px] flex items-center justify-between">
                              <div>
                                <strong className="text-slate-800 dark:text-slate-200 block">{lab.testName}</strong>
                                <span className="text-[10px] text-sky-600 font-mono font-bold">{lab.result || 'Memproses...'}</span>
                              </div>
                              <span className="px-2 py-0.5 bg-sky-100 text-sky-800 text-[9px] font-bold rounded">
                                {lab.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 8: AI CLINICAL INSIGHTS & RISK ANALYTICS */}
                {activeTab === 'ai-analytics' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-500" /> Smart AI Neonatal Clinical Assistant
                      </h3>
                      <button
                        onClick={handleTriggerAI}
                        disabled={analyzingAI}
                        className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg flex items-center gap-1 text-[11px]"
                      >
                        <RefreshCw className={`w-3 h-3 ${analyzingAI ? 'animate-spin' : ''}`} />
                        Refresh AI Rules
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3.5 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-800 space-y-1">
                        <strong className="block text-amber-900 dark:text-amber-200 font-bold text-xs">Pencegahan Hiperbilirubinemia (Kuning):</strong>
                        <p className="text-slate-700 dark:text-slate-300 text-[11px]">Evaluasi kadar bilirubin total jika tampak ikterus Kramer Grade II. Lanjutkan ASI eksklusif per 2 jam.</p>
                      </div>

                      <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800 space-y-1">
                        <strong className="block text-emerald-900 dark:text-emerald-200 font-bold text-xs">Evaluasi Penurunan Berat Badan Normal (5-10%):</strong>
                        <p className="text-slate-700 dark:text-slate-300 text-[11px]">Penurunan BB hari ke-1 sebesar 20g (0.6%) masih sangat wajar. Asupan colostrum memadai.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 9: DISCHARGE PLANNING & PARENT EDUCATION CHECKLIST */}
                {activeTab === 'discharge' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Checklist Edukasi Orang Tua & Discharge Planning Bayi
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Memastikan kesiapan orang tua membawa pulang bayi, pemahaman tanda bahaya & jadwal kontrol/imunisasi.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setPrintDocType('surat-pulang');
                          setIsPrintModalOpen(true);
                        }}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-600/20"
                      >
                        <Printer className="w-3.5 h-3.5" /> Cetak Surat Pulang & Resume
                      </button>
                    </div>

                    {/* Parent Education Checklist */}
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                      <h4 className="font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 pb-1">
                        Checklist Edukasi Orang Tua (Bidan / Perawat)
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                        {[
                          { label: 'Teknik & Posisi Menyusi ASI Eksklusif', val: currentSession.parentEducation.breastfeedingPosition },
                          { label: 'Perawatan Tali Pusat Bersih & Kering', val: currentSession.parentEducation.umbilicalCordCare },
                          { label: 'Cara Memandikan & Merawat Kulit Bayi', val: currentSession.parentEducation.bathingBabyTechnique },
                          { label: 'Mengenali Tanda Bahaya (Demam, Kuning, Kejang)', val: currentSession.parentEducation.warningSignsJaundiceFever },
                          { label: 'Jadwal Imunisasi Lanjutan Kemenkes RI', val: currentSession.parentEducation.immunizationSchedule },
                          { label: 'Pencegahan SIDS / Tidur Aman (Safe Sleep)', val: currentSession.parentEducation.safeSleepSidsPrevention },
                        ].map((chk, idx) => (
                          <label key={idx} className="flex items-center gap-2 p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer">
                            <input type="checkbox" checked={chk.val} readOnly className="rounded text-sky-600 focus:ring-sky-500" />
                            <span className="font-medium text-slate-800 dark:text-slate-200">{chk.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Discharge Info */}
                    {currentSession.dischargeInfo && (
                      <div className="p-4 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800 space-y-2 text-[11px]">
                        <h4 className="font-bold text-emerald-900 dark:text-emerald-200">Ringkasan Kepulangan Bayi</h4>
                        <div className="grid grid-cols-2 gap-2">
                          <div><span className="text-slate-500">Tanggal Pulang:</span> <strong>{currentSession.dischargeInfo.dischargeDate}</strong></div>
                          <div><span className="text-slate-500">BB Saat Pulang:</span> <strong>{currentSession.dischargeInfo.dischargeWeightGrams} Gram</strong></div>
                          <div><span className="text-slate-500">Kondisi Kepulangan:</span> <strong className="text-emerald-700">{currentSession.dischargeInfo.conditionAtDischarge}</strong></div>
                          <div><span className="text-slate-500">Jadwal Kontrol Ulang:</span> <strong className="text-indigo-600 font-bold">{currentSession.dischargeInfo.followUpControlDate}</strong></div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="p-8 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              Pilih data bayi baru lahir dari daftar di sebelah kiri.
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: NEWBORN AUTOMATIC REGISTRATION MODAL */}
      {isNewRegistrationOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-xl w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base font-serif flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-sky-500" /> Registrasi Bayi Baru Lahir & Barcode Gelang
              </h3>
              <button onClick={() => setIsNewRegistrationOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={e => {
                e.preventDefault();
                setIsNewRegistrationOpen(false);
                addAudit('REGISTER_NEWBORN', 'Registrasi manual bayi baru lahir sukses');
                if (onShowToast) onShowToast('Registrasi Bayi Sukses', 'Nomor RM Bayi & Barcode Gelang otomatis diterbitkan.');
              }}
              className="space-y-3 text-xs"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-bold mb-1">Pilih Ibu Kandung</label>
                  <select className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700">
                    <option>Ny. Dewi Rahmawati (RM-2026-0101)</option>
                    <option>Ny. Ratna Juwita (RM-2026-0108)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-bold mb-1">Jenis Kelamin Bayi</label>
                  <select className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700">
                    <option>Laki-laki</option>
                    <option>Perempuan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-bold mb-1">Berat Badan (Gram)</label>
                  <input type="number" defaultValue={3100} className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700" />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-bold mb-1">Panjang Badan (cm)</label>
                  <input type="number" defaultValue={49} className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700" />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewRegistrationOpen(false)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-600 text-white rounded-xl font-bold hover:bg-sky-500 shadow-md shadow-sky-600/20"
                >
                  Simpan & Terbit Gelang QR
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: INPUT DAILY NEONATAL OBSERVATION MODAL */}
      {isNewObsOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-xl w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base font-serif flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-sky-500" /> Input Observasi Harian & Nutrisi Bayi
              </h3>
              <button onClick={() => setIsNewObsOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveObservation} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-bold mb-1">Berat Badan (Gram)</label>
                  <input
                    type="number"
                    value={obsForm.weightGrams}
                    onChange={e => setObsForm({ ...obsForm, weightGrams: Number(e.target.value) })}
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-bold mb-1">Suhu (°C)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={obsForm.temperatureC}
                    onChange={e => setObsForm({ ...obsForm, temperatureC: Number(e.target.value) })}
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-bold mb-1">Nadi (x/m)</label>
                  <input
                    type="number"
                    value={obsForm.heartRateBpm}
                    onChange={e => setObsForm({ ...obsForm, heartRateBpm: Number(e.target.value) })}
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-bold mb-1">Catatan Perkembangan</label>
                <textarea
                  rows={2}
                  value={obsForm.notes}
                  onChange={e => setObsForm({ ...obsForm, notes: e.target.value })}
                  className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewObsOpen(false)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-600 text-white rounded-xl font-bold hover:bg-sky-500 shadow-md shadow-sky-600/20"
                >
                  Simpan Observasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: PRINT PREVIEW MODAL */}
      {isPrintModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base font-serif flex items-center gap-2">
                <Printer className="w-5 h-5 text-sky-500" /> Cetak Dokumen Rekam Medis Neonatal
              </h3>
              <button onClick={() => setIsPrintModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
              <div className="font-bold text-center text-sm font-serif">
                KLINIK UTAMA BIDAN & RUMAH BERSALIN ENTERPRISE
              </div>
              <div className="text-center text-[11px] text-slate-500 border-b border-slate-200 dark:border-slate-700 pb-2">
                Dokumen Resmi Pelayanan Perawatan Bayi Baru Lahir & NICU
              </div>

              <div className="space-y-1 text-[11px] pt-2">
                <div>Nama Bayi: <strong>{currentSession?.babyName}</strong></div>
                <div>RM Bayi: <strong className="font-mono">{currentSession?.babyRm}</strong></div>
                <div>Ibu Kandung: <strong>{currentSession?.motherName} ({currentSession?.motherRm})</strong></div>
                <div>APGAR 1m/5m: <strong>{currentSession?.apgarScore.min1} / {currentSession?.apgarScore.min5}</strong></div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsPrintModalOpen(false)}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-bold text-xs"
              >
                Tutup
              </button>
              <button
                onClick={() => {
                  setIsPrintModalOpen(false);
                  if (onShowToast) onShowToast('Cetak Berhasil', 'Dokumen rekam medis neonatal berhasil dikirim ke printer.');
                }}
                className="px-4 py-2 bg-sky-600 text-white rounded-xl font-bold text-xs hover:bg-sky-500 shadow-md shadow-sky-600/20"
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

export default NewbornNicuView;

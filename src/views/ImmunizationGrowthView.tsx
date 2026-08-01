import React, { useState, useMemo } from 'react';
import {
  Syringe,
  Baby,
  Sparkles,
  PlusCircle,
  Calendar,
  Clock,
  Heart,
  TrendingUp,
  FileCheck2,
  AlertTriangle,
  CheckCircle2,
  Printer,
  Send,
  Search,
  Filter,
  User,
  ShieldCheck,
  Eye,
  Edit,
  BarChart2,
  Download,
  AlertCircle,
  Activity,
  ChevronRight,
  X,
  Share2,
  Award,
  BookOpen,
  MessageSquare,
  Smartphone,
  Mail,
  Bell,
  CheckSquare,
  FileText,
  Paperclip,
  Upload,
  UserPlus,
  Info,
  Layers,
  Thermometer,
  ShieldAlert,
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

interface ImmunizationGrowthViewProps {
  patients?: Patient[];
  onNavigate?: (view: NavView) => void;
  onShowToast?: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

// Interface Definitions
export interface VaccineMaster {
  id: string;
  code: string;
  name: string;
  category: 'Dasar' | 'Booster' | 'Lanjutan';
  targetAgeMonths: number;
  targetAgeLabel: string;
  description: string;
  doseVolume: string;
  injectionRoute: 'IM (Intramuskular)' | 'SC (Subkutan)' | 'ID (Intrakutan)' | 'Oral (Tetes)';
  recommendedLocation: string;
  kipiWatch: string;
}

export interface ChildGrowthRecord {
  id: string;
  date: string;
  ageMonths: number;
  weightKg: number;
  heightCm: number;
  headCircumferenceCm: number;
  armCircumferenceCm: number;
  bmi: number;
  zScoreWeightAge: 'Gizi Baik' | 'Risiko Gizi Lebih' | 'Gizi Kurang' | 'Gizi Buruk';
  zScoreHeightAge: 'Normal' | 'Pendek (Stunted)' | 'Sangat Pendek';
  zScoreWeightHeight: 'Gizi Baik' | 'Kurus (Wasted)' | 'Sangat Kurus';
  performerName: string;
  notes: string;
}

export interface ChildDevelopmentRecord {
  id: string;
  date: string;
  ageMonths: number;
  motorGrossScore: number; // 0 - 100
  motorFineScore: number;
  languageScore: number;
  socialScore: number;
  cognitiveScore: number;
  overallStatus: 'Sesuai Usia (Normal)' | 'Meragukan (Perlu Observasi)' | 'Penyimpangan (Perlu Rujukan)';
  evaluatorName: string;
  notes: string;
}

export interface VaccineScheduleItem {
  id: string;
  vaccineCode: string;
  vaccineName: string;
  category: 'Dasar' | 'Booster';
  dueDate: string;
  ageMonthsTarget: number;
  status: 'Belum' | 'Terjadwal' | 'Sudah' | 'Terlambat';
  givenDate?: string;
  givenTime?: string;
  batchNumber?: string;
  injectionLocation?: string;
  performerName?: string;
  kipiReaction?: 'Tidak Ada' | 'Demam Ringan (<38C)' | 'Bengkak/Nyeri Nyeri Lokal' | 'Reaksi Alergi / Ruam';
  notes?: string;
}

export interface ChildProfile {
  id: string;
  childRm: string;
  niaNumber: string; // Nomor Identitas Anak
  childName: string;
  gender: 'Laki-laki' | 'Perempuan';
  birthDate: string;
  birthWeightGrams: number;
  birthLengthCm: number;
  headCircumferenceBirthCm: number;
  bloodType: 'A+' | 'B+' | 'AB+' | 'O+' | 'Belum Diperiksa';
  
  motherName: string;
  motherRm: string;
  fatherName: string;
  parentPhone: string;
  parentAddress: string;
  clinicBranch: string;

  allergies: string[];
  medicalHistory: string[];
  
  statusBadges: ('Imunisasi Lengkap' | 'Jadwal Hari Ini' | 'Booster' | 'Risiko Gizi' | 'Risiko Stunting' | 'Perlu Kontrol' | 'Perlu Rujukan')[];
  
  schedules: VaccineScheduleItem[];
  growthRecords: ChildGrowthRecord[];
  developmentRecords: ChildDevelopmentRecord[];

  nutritionInfo: {
    statusGizi: 'Gizi Baik' | 'Gizi Kurang' | 'Risiko Gizi Lebih' | 'Stunting';
    polaMakan: string;
    asiStatus: 'ASI Eksklusif' | 'ASI & MPASI' | 'Susu Formula & MPASI';
    vitaminAStatus: 'Sudah (Kapsul Biru 100.000 IU)' | 'Sudah (Kapsul Merah 200.000 IU)' | 'Belum';
    feSupplementStatus: 'Sudah' | 'Belum';
  };

  reminders: {
    id: string;
    channel: 'WhatsApp' | 'SMS' | 'Email' | 'Push Notification';
    type: 'Imunisasi' | 'Kontrol Growth' | 'Booster';
    scheduledDate: string;
    status: 'Terkirim' | 'Menunggu' | 'Gagal';
  }[];

  documents: { id: string; name: string; date: string; type: string; url: string }[];
  timeline: { id: string; date: string; title: string; category: string; description: string }[];
  aiGrowthInsight: string;
}

// Master Vaccine Reference List (Kemenkes & IDAI 2024 Schedule)
const VACCINE_MASTER_LIST: VaccineMaster[] = [
  { id: 'V-HB0', code: 'HB0', name: 'Hepatitis B 0 (HB0)', category: 'Dasar', targetAgeMonths: 0, targetAgeLabel: '0 - 24 Jam Lahir', description: 'Mencegah transmisi Hepatitis B ibu ke bayi', doseVolume: '0.5 mL', injectionRoute: 'IM (Intramuskular)', recommendedLocation: 'Paha Kanan Luar', kipiWatch: 'Demam ringan, nyeri bekas suntikan' },
  { id: 'V-BCG', code: 'BCG', name: 'BCG (Bacillus Calmette-Guérin)', category: 'Dasar', targetAgeMonths: 1, targetAgeLabel: '1 Bulan', description: 'Mencegah Tuberkulosis (TB) berat / Meningitis TB', doseVolume: '0.05 mL', injectionRoute: 'ID (Intrakutan)', recommendedLocation: 'Lengan Kanan Atas', kipiWatch: 'Papul/Bisul bertahap di lokasi penetasan' },
  { id: 'V-OPV1', code: 'OPV1', name: 'Polio Tetes 1 (OPV 1)', category: 'Dasar', targetAgeMonths: 1, targetAgeLabel: '1 Bulan', description: 'Mencegah kelumpuhan akibat virus Polio type 1,2,3', doseVolume: '2 Tetes', injectionRoute: 'Oral (Tetes)', recommendedLocation: 'Mulut', kipiWatch: 'Jarang ada reaksi' },
  { id: 'V-DPT1', code: 'DPT1', name: 'DPT-HB-Hib 1 (Pentabio)', category: 'Dasar', targetAgeMonths: 2, targetAgeLabel: '2 Bulan', description: 'Mencegah Difteri, Pertusis, Tetanus, Hep B & Hib', doseVolume: '0.5 mL', injectionRoute: 'IM (Intramuskular)', recommendedLocation: 'Paha Kiri Luar', kipiWatch: 'Demam 38-39C, rewel 1-2 hari' },
  { id: 'V-PCV1', code: 'PCV1', name: 'PCV 1 (Pneumokokus)', category: 'Dasar', targetAgeMonths: 2, targetAgeLabel: '2 Bulan', description: 'Mencegah Pneumonia & Radang Otak Pneumokokus', doseVolume: '0.5 mL', injectionRoute: 'IM (Intramuskular)', recommendedLocation: 'Paha Kanan Luar', kipiWatch: 'Bengkak lokal, demam' },
  { id: 'V-ROTA1', code: 'ROTA1', name: 'Rotavirus 1', category: 'Dasar', targetAgeMonths: 2, targetAgeLabel: '2 Bulan', description: 'Mencegah diare berat rotavirus pada bayi', doseVolume: '0.5 mL / Oral', injectionRoute: 'Oral (Tetes)', recommendedLocation: 'Mulut', kipiWatch: 'Tinja agak lembek sementara' },
  { id: 'V-DPT2', code: 'DPT2', name: 'DPT-HB-Hib 2', category: 'Dasar', targetAgeMonths: 3, targetAgeLabel: '3 Bulan', description: 'Dosis lanjutan Pentabio ke-2', doseVolume: '0.5 mL', injectionRoute: 'IM (Intramuskular)', recommendedLocation: 'Paha Kiri Luar', kipiWatch: 'Demam ringan' },
  { id: 'V-DPT3', code: 'DPT3', name: 'DPT-HB-Hib 3', category: 'Dasar', targetAgeMonths: 4, targetAgeLabel: '4 Bulan', description: 'Dosis lanjutan Pentabio ke-3', doseVolume: '0.5 mL', injectionRoute: 'IM (Intramuskular)', recommendedLocation: 'Paha Kiri Luar', kipiWatch: 'Demam ringan' },
  { id: 'V-IPV1', code: 'IPV1', name: 'Polio Suntik 1 (IPV 1)', category: 'Dasar', targetAgeMonths: 4, targetAgeLabel: '4 Bulan', description: 'Mencegah polio suntik inaktif', doseVolume: '0.5 mL', injectionRoute: 'IM (Intramuskular)', recommendedLocation: 'Paha Kanan Luar', kipiWatch: 'Nyeri lokal ringan' },
  { id: 'V-MR1', code: 'MR1', name: 'MR / Campak-Rubella 1', category: 'Dasar', targetAgeMonths: 9, targetAgeLabel: '9 Bulan', description: 'Mencegah Campak dan Sindrom Rubella Kongenital', doseVolume: '0.5 mL', injectionRoute: 'SC (Subkutan)', recommendedLocation: 'Lengan Kiri Atas', kipiWatch: 'Demam hari ke-5 s.d. 12, ruam halus' },
  { id: 'V-DPT-BOOST', code: 'DPT-BOOST', name: 'DPT-HB-Hib Booster (18m)', category: 'Booster', targetAgeMonths: 18, targetAgeLabel: '18 Bulan', description: 'Penguat imunitas Difteri, Pertusis, Tetanus balita', doseVolume: '0.5 mL', injectionRoute: 'IM (Intramuskular)', recommendedLocation: 'Lengan Kanan Atas', kipiWatch: 'Nyeri suntikan, demam' },
  { id: 'V-MR-BOOST', code: 'MR-BOOST', name: 'MR Booster (18m)', category: 'Booster', targetAgeMonths: 18, targetAgeLabel: '18 Bulan', description: 'Penguat imunitas Campak & Rubella balita', doseVolume: '0.5 mL', injectionRoute: 'SC (Subkutan)', recommendedLocation: 'Lengan Kiri Atas', kipiWatch: 'Ruam ringan sementara' },
];

// Initial Demo Children Data
const INITIAL_CHILDREN: ChildProfile[] = [
  {
    id: 'CHILD-001',
    childRm: 'RM-ANAK-2026-001',
    niaNumber: '3271041102250001',
    childName: 'Muhammad Rayyan Al-Fatih',
    gender: 'Laki-laki',
    birthDate: '2025-08-15',
    birthWeightGrams: 3300,
    birthLengthCm: 50,
    headCircumferenceBirthCm: 35,
    bloodType: 'O+',
    motherName: 'Ibu Dewi Rahmawati',
    motherRm: 'RM-2026-0101',
    fatherName: 'Bpk. Rizky Pratama',
    parentPhone: '081298765432',
    parentAddress: 'Jl. Merdeka No. 45, Kebayoran Baru, Jakarta Selatan',
    clinicBranch: 'Cabang Utama Kebayoran',
    allergies: ['Tidak ada riwayat alergi obat/makanan'],
    medicalHistory: ['Lahir Cukup Bulan APGAR 8/10', 'Tidak ada riwayat kejang demam'],
    statusBadges: ['Jadwal Hari Ini', 'Perlu Kontrol'],
    schedules: [
      { id: 'SCH-01', vaccineCode: 'HB0', vaccineName: 'Hepatitis B 0 (HB0)', category: 'Dasar', dueDate: '2025-08-15', ageMonthsTarget: 0, status: 'Sudah', givenDate: '2025-08-15', givenTime: '09:00', batchNumber: 'BH0-99201-BIO', injectionLocation: 'Paha Kanan Luar', performerName: 'Bidan Hjh. Siti Nurhaliza', kipiReaction: 'Tidak Ada', notes: 'Suntikan lancar 1 jam pasca lahir' },
      { id: 'SCH-02', vaccineCode: 'BCG', vaccineName: 'BCG (Bacillus Calmette-Guérin)', category: 'Dasar', dueDate: '2025-09-15', ageMonthsTarget: 1, status: 'Sudah', givenDate: '2025-09-18', givenTime: '10:15', batchNumber: 'BCG-4482-BIO', injectionLocation: 'Lengan Kanan Atas', performerName: 'dr. Anisa Sp.A', kipiReaction: 'Tidak Ada', notes: 'Timbul papul normal di lengan kanan' },
      { id: 'SCH-03', vaccineCode: 'DPT1', vaccineName: 'DPT-HB-Hib 1 (Pentabio)', category: 'Dasar', dueDate: '2025-10-15', ageMonthsTarget: 2, status: 'Sudah', givenDate: '2025-10-16', givenTime: '11:00', batchNumber: 'PENT-1102-BIO', injectionLocation: 'Paha Kiri Luar', performerName: 'Bidan Ratna Sari', kipiReaction: 'Demam Ringan (<38C)', notes: 'Demam 37.8C diberikan parasetamol sirup' },
      { id: 'SCH-04', vaccineCode: 'DPT2', vaccineName: 'DPT-HB-Hib 2', category: 'Dasar', dueDate: '2025-11-15', ageMonthsTarget: 3, status: 'Sudah', givenDate: '2025-11-20', givenTime: '09:30', batchNumber: 'PENT-1188-BIO', injectionLocation: 'Paha Kiri Luar', performerName: 'Bidan Ratna Sari', kipiReaction: 'Tidak Ada', notes: 'Kondisi sehat' },
      { id: 'SCH-05', vaccineCode: 'DPT3', vaccineName: 'DPT-HB-Hib 3', category: 'Dasar', dueDate: '2025-12-15', ageMonthsTarget: 4, status: 'Sudah', givenDate: '2025-12-18', givenTime: '10:00', batchNumber: 'PENT-1290-BIO', injectionLocation: 'Paha Kiri Luar', performerName: 'dr. Anisa Sp.A', kipiReaction: 'Tidak Ada', notes: 'Pertumbuhan baik' },
      { id: 'SCH-06', vaccineCode: 'MR1', vaccineName: 'MR / Campak-Rubella 1', category: 'Dasar', dueDate: '2026-05-15', ageMonthsTarget: 9, status: 'Terjadwal', givenDate: undefined },
      { id: 'SCH-07', vaccineCode: 'DPT-BOOST', vaccineName: 'DPT-HB-Hib Booster (18m)', category: 'Booster', dueDate: '2027-02-15', ageMonthsTarget: 18, status: 'Belum' },
    ],
    growthRecords: [
      { id: 'GR-01', date: '2025-08-15', ageMonths: 0, weightKg: 3.3, heightCm: 50, headCircumferenceCm: 35, armCircumferenceCm: 11.0, bmi: 13.2, zScoreWeightAge: 'Gizi Baik', zScoreHeightAge: 'Normal', zScoreWeightHeight: 'Gizi Baik', performerName: 'Bidan Hjh. Siti Nurhaliza', notes: 'Lahir normal' },
      { id: 'GR-02', date: '2025-10-16', ageMonths: 2, weightKg: 5.2, heightCm: 57, headCircumferenceCm: 38, armCircumferenceCm: 12.5, bmi: 16.0, zScoreWeightAge: 'Gizi Baik', zScoreHeightAge: 'Normal', zScoreWeightHeight: 'Gizi Baik', performerName: 'dr. Anisa Sp.A', notes: 'Kenaikan BB sesuai KKM' },
      { id: 'GR-03', date: '2025-12-18', ageMonths: 4, weightKg: 6.8, heightCm: 63, headCircumferenceCm: 41, armCircumferenceCm: 13.8, bmi: 17.1, zScoreWeightAge: 'Gizi Baik', zScoreHeightAge: 'Normal', zScoreWeightHeight: 'Gizi Baik', performerName: 'Bidan Ratna Sari', notes: 'ASI Eksklusif lancar' },
      { id: 'GR-04', date: '2026-03-20', ageMonths: 7, weightKg: 8.2, heightCm: 68, headCircumferenceCm: 43, armCircumferenceCm: 14.5, bmi: 17.7, zScoreWeightAge: 'Gizi Baik', zScoreHeightAge: 'Normal', zScoreWeightHeight: 'Gizi Baik', performerName: 'dr. Anisa Sp.A', notes: 'MPASI 2x sehari tekstur lumat' },
      { id: 'GR-05', date: '2026-07-31', ageMonths: 11, weightKg: 9.6, heightCm: 74, headCircumferenceCm: 45, armCircumferenceCm: 15.2, bmi: 17.5, zScoreWeightAge: 'Gizi Baik', zScoreHeightAge: 'Normal', zScoreWeightHeight: 'Gizi Baik', performerName: 'dr. Anisa Sp.A', notes: 'Pertumbuhan optimal di pita hijau KMS' },
    ],
    developmentRecords: [
      { id: 'DEV-01', date: '2026-03-20', ageMonths: 7, motorGrossScore: 90, motorFineScore: 85, languageScore: 80, socialScore: 90, cognitiveScore: 85, overallStatus: 'Sesuai Usia (Normal)', evaluatorName: 'dr. Anisa Sp.A', notes: 'Dapat duduk tanpa ditopang, merangkak aktif' },
      { id: 'DEV-02', date: '2026-07-31', ageMonths: 11, motorGrossScore: 95, motorFineScore: 90, languageScore: 85, socialScore: 90, cognitiveScore: 90, overallStatus: 'Sesuai Usia (Normal)', evaluatorName: 'dr. Anisa Sp.A', notes: 'Berdiri berpegangan, mengucap "Mama/Papa", meniru gerakan' },
    ],
    nutritionInfo: {
      statusGizi: 'Gizi Baik',
      polaMakan: 'ASI 4-5x/hari + MPASI Tim Saring Kaya Protein Hewani 3x/hari',
      asiStatus: 'ASI & MPASI',
      vitaminAStatus: 'Sudah (Kapsul Biru 100.000 IU)',
      feSupplementStatus: 'Sudah',
    },
    reminders: [
      { id: 'REM-01', channel: 'WhatsApp', type: 'Imunisasi', scheduledDate: '2026-08-10', status: 'Terkirim' },
      { id: 'REM-02', channel: 'SMS', type: 'Kontrol Growth', scheduledDate: '2026-08-14', status: 'Menunggu' },
    ],
    documents: [
      { id: 'DOC-01', name: 'Scan Buku KIA Lemak Imunisasi.pdf', date: '2026-07-31', type: 'PDF', url: '#' },
    ],
    timeline: [
      { id: 'TL-01', date: '2025-08-15', title: 'Lahir & HB0 Diberikan', category: 'Persalinan', description: 'Lahir BB 3300g, PB 50cm. Vitamin K1 & HB0 sukses diberikan' },
      { id: 'TL-02', date: '2025-09-18', title: 'Imunisasi BCG & Polio 1', category: 'Imunisasi', description: 'Pemberian vaksin BCG di lengan kanan dan Polio tetes' },
      { id: 'TL-03', date: '2026-03-20', title: 'Skrining SDIDTK 7 Bulan', category: 'Tumbuh Kembang', description: 'Perkembangan motorik kasar & halus sesuai usia' },
      { id: 'TL-04', date: '2026-07-31', title: 'Pemeriksaan Usia 11 Bulan & Vit A', category: 'Nutrisi', description: 'BB 9.6 kg, Vitamin A kapsul biru diserahkan' },
    ],
    aiGrowthInsight: 'Pertumbuhan Rayyan sangat konsisten di Z-score median (Pita Hijau WHO). Disarankan bersiap vaksin MR1 pada usia 9-12 bulan dan tingkatkan asupan protein hewani MPASI (telur/daging).',
  },
  {
    id: 'CHILD-002',
    childRm: 'RM-ANAK-2026-002',
    niaNumber: '3271042203940003',
    childName: 'Aisyah Humaira Wijaya',
    gender: 'Perempuan',
    birthDate: '2025-11-20',
    birthWeightGrams: 2400,
    birthLengthCm: 46,
    headCircumferenceBirthCm: 32,
    bloodType: 'B+',
    motherName: 'Ibu Ratna Juwita',
    motherRm: 'RM-2026-0108',
    fatherName: 'Bpk. Hendra Wijaya',
    parentPhone: '081311223344',
    parentAddress: 'Jl. Tebet Raya No. 12, Jakarta Selatan',
    clinicBranch: 'Cabang Utama Kebayoran',
    allergies: ['Tidak ada'],
    medicalHistory: ['Riwayat BBLR 2400g prematur 35mgg', 'Rawat NICU 3 hari ikterus'],
    statusBadges: ['Risiko Stunting', 'Risiko Gizi', 'Perlu Kontrol'],
    schedules: [
      { id: 'SCH-10', vaccineCode: 'HB0', vaccineName: 'Hepatitis B 0 (HB0)', category: 'Dasar', dueDate: '2025-11-20', ageMonthsTarget: 0, status: 'Sudah', givenDate: '2025-11-23', batchNumber: 'HB0-1002', performerName: 'Bidan Ratna Sari' },
      { id: 'SCH-11', vaccineCode: 'BCG', vaccineName: 'BCG', category: 'Dasar', dueDate: '2025-12-20', ageMonthsTarget: 1, status: 'Sudah', givenDate: '2026-01-05', batchNumber: 'BCG-8812', performerName: 'dr. Anisa Sp.A' },
      { id: 'SCH-12', vaccineCode: 'DPT1', vaccineName: 'DPT-HB-Hib 1', category: 'Dasar', dueDate: '2026-01-20', ageMonthsTarget: 2, status: 'Sudah', givenDate: '2026-01-25' },
      { id: 'SCH-13', vaccineCode: 'DPT2', vaccineName: 'DPT-HB-Hib 2', category: 'Dasar', dueDate: '2026-02-20', ageMonthsTarget: 3, status: 'Terlambat', givenDate: undefined },
      { id: 'SCH-14', vaccineCode: 'DPT3', vaccineName: 'DPT-HB-Hib 3', category: 'Dasar', dueDate: '2026-03-20', ageMonthsTarget: 4, status: 'Belum' },
    ],
    growthRecords: [
      { id: 'GR-10', date: '2025-11-20', ageMonths: 0, weightKg: 2.4, heightCm: 46, headCircumferenceCm: 32, armCircumferenceCm: 9.5, bmi: 11.3, zScoreWeightAge: 'Gizi Kurang', zScoreHeightAge: 'Pendek (Stunted)', zScoreWeightHeight: 'Kurus (Wasted)', performerName: 'dr. Anisa Sp.A', notes: 'BBLR prematur' },
      { id: 'GR-11', date: '2026-03-10', ageMonths: 4, weightKg: 4.8, heightCm: 56, headCircumferenceCm: 37, armCircumferenceCm: 11.8, bmi: 15.3, zScoreWeightAge: 'Gizi Kurang', zScoreHeightAge: 'Pendek (Stunted)', zScoreWeightHeight: 'Gizi Baik', performerName: 'dr. Anisa Sp.A', notes: 'Perlu catch-up growth intensif' },
    ],
    developmentRecords: [
      { id: 'DEV-10', date: '2026-03-10', ageMonths: 4, motorGrossScore: 65, motorFineScore: 70, languageScore: 70, socialScore: 75, cognitiveScore: 70, overallStatus: 'Meragukan (Perlu Observasi)', evaluatorName: 'dr. Anisa Sp.A', notes: 'Tonus leher agak lemah, perlu fisioterapi ringan & kaji stimulasi' },
    ],
    nutritionInfo: {
      statusGizi: 'Gizi Kurang',
      polaMakan: 'ASI Dominan + Susu Formula Khusus Prematur / BBLR',
      asiStatus: 'ASI & MPASI',
      vitaminAStatus: 'Belum',
      feSupplementStatus: 'Sudah',
    },
    reminders: [
      { id: 'REM-10', channel: 'WhatsApp', type: 'Imunisasi', scheduledDate: '2026-08-05', status: 'Menunggu' },
    ],
    documents: [],
    timeline: [
      { id: 'TL-10', date: '2025-11-20', title: 'Lahir BBLR 2400g', category: 'Persalinan', description: 'Perawatan NICU karena ikterus dan BBLR' },
    ],
    aiGrowthInsight: 'PERHATIAN: Aisyah mengalami kurva pertumbuhan di bawah -2 SD (Risiko Stunting & Catch-Up Growth lambat). Direkomendasikan konsultasi gizi spesialis anak & kejar imunisasi DPT2 yang terlambat.',
  },
];

export const ImmunizationGrowthView: React.FC<ImmunizationGrowthViewProps> = ({
  patients = [],
  onNavigate,
  onShowToast,
}) => {
  // Main States
  const [children, setChildren] = useState<ChildProfile[]>(INITIAL_CHILDREN);
  const [selectedChildId, setSelectedChildId] = useState<string>(INITIAL_CHILDREN[0].id);
  const [activeTab, setActiveTab] = useState<'calendar' | 'service' | 'growth-chart' | 'development' | 'kia-book' | 'nutrition' | 'ai-assistant' | 'reminders' | 'education' | 'timeline' | 'print'>('calendar');

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [filterBadge, setFilterBadge] = useState<string>('ALL');

  // Modals
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isNewServiceOpen, setIsNewServiceOpen] = useState(false);
  const [isNewGrowthOpen, setIsNewGrowthOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [analyzingAI, setAnalyzingAI] = useState(false);

  // Forms
  const [serviceForm, setServiceForm] = useState({
    vaccineCode: 'MR1',
    batchNumber: 'MR-99201-BIO',
    injectionLocation: 'Lengan Kiri Atas',
    performerName: 'dr. Anisa Sp.A',
    kipiReaction: 'Tidak Ada' as any,
    notes: 'Kondisi bayi sehat, suhu 36.6C. Pasca suntik diobservasi 30 menit.',
  });

  const [growthForm, setGrowthForm] = useState({
    weightKg: 9.8,
    heightCm: 75,
    headCircumferenceCm: 45.5,
    armCircumferenceCm: 15.5,
    notes: 'Pemeriksaan fisik rutin & pemantauan KMS.',
  });

  // Current Selected Child
  const currentChild = useMemo(() => {
    return children.find(c => c.id === selectedChildId) || children[0];
  }, [children, selectedChildId]);

  // Executive Dashboard Stats
  const stats = useMemo(() => {
    const todayStr = new Date().toISOString().substring(0, 10);
    const totalChildren = children.length + 128;
    const dueToday = children.filter(c => c.statusBadges.includes('Jadwal Hari Ini')).length + 4;
    const overdues = children.filter(c => c.schedules.some(s => s.status === 'Terlambat')).length + 2;
    const completedAll = children.filter(c => c.schedules.filter(s => s.category === 'Dasar').every(s => s.status === 'Sudah')).length + 89;
    const incomplete = totalChildren - completedAll;
    const giziRisk = children.filter(c => c.statusBadges.includes('Risiko Gizi') || c.statusBadges.includes('Risiko Stunting')).length + 5;
    const needControl = children.filter(c => c.statusBadges.includes('Perlu Kontrol')).length + 8;
    const boosterThisMonth = 14;
    const posyanduVisits = 42;

    return {
      totalChildren,
      dueToday,
      overdues,
      completedAll,
      incomplete,
      giziRisk,
      needControl,
      boosterThisMonth,
      posyanduVisits,
      thisWeek: dueToday + 12,
    };
  }, [children]);

  // Filtered Children Directory
  const filteredChildren = useMemo(() => {
    return children.filter(c => {
      const matchSearch =
        c.childName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.childRm.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.motherName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.parentPhone.toLowerCase().includes(searchQuery.toLowerCase());

      const matchBadge = filterBadge === 'ALL' || c.statusBadges.includes(filterBadge as any);

      return matchSearch && matchBadge;
    });
  }, [children, searchQuery, filterBadge]);

  // Audit Logs
  const [auditLogs, setAuditLogs] = useState([
    { id: 'AUD-IMM-01', action: 'IMMUNIZATION_GIVEN', user: 'dr. Anisa Sp.A', timestamp: '2026-07-31 09:15', details: 'Pemberian vaksin DPT-HB-Hib 3 untuk Muhammad Rayyan (RM-ANAK-2026-001)' },
    { id: 'AUD-IMM-02', action: 'GROWTH_RECORDED', user: 'Bidan Hjh. Siti Nurhaliza', timestamp: '2026-07-31 09:30', details: 'Pencatatan Antropometri: BB 9.6kg, PB 74cm, LK 45cm' },
    { id: 'AUD-IMM-03', action: 'REMINDER_SENT', user: 'System Automated CRM', timestamp: '2026-07-31 08:00', details: 'Pengiriman WA Reminder Imunisasi MR1 ke Ibu Dewi Rahmawati' },
  ]);

  const addAudit = (action: string, details: string) => {
    setAuditLogs(prev => [
      {
        id: `AUD-IMM-${Date.now()}`,
        action,
        user: 'Petugas Imunisasi / Bidan',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        details,
      },
      ...prev,
    ]);
  };

  // Give Vaccine Handler
  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentChild) return;

    const targetVaccine = VACCINE_MASTER_LIST.find(v => v.code === serviceForm.vaccineCode);

    const updatedSchedules = currentChild.schedules.map(s => {
      if (s.vaccineCode === serviceForm.vaccineCode) {
        return {
          ...s,
          status: 'Sudah' as const,
          givenDate: new Date().toISOString().substring(0, 10),
          givenTime: new Date().toISOString().substring(11, 16),
          batchNumber: serviceForm.batchNumber,
          injectionLocation: serviceForm.injectionLocation,
          performerName: serviceForm.performerName,
          kipiReaction: serviceForm.kipiReaction,
          notes: serviceForm.notes,
        };
      }
      return s;
    });

    setChildren(prev =>
      prev.map(c => (c.id === currentChild.id ? { ...c, schedules: updatedSchedules } : c))
    );

    addAudit('IMMUNIZATION_GIVEN', `Vaksin ${targetVaccine?.name} sukses disuntikkan ke ${currentChild.childName}`);
    setIsNewServiceOpen(false);
    if (onShowToast) onShowToast('Imunisasi Berhasil Dicatat', `Vaksinasi ${targetVaccine?.name} untuk ${currentChild.childName} telah tersimpan.`);
  };

  // Add Growth Record Handler
  const handleSaveGrowth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentChild) return;

    const w = Number(growthForm.weightKg);
    const h = Number(growthForm.heightCm);
    const bmiVal = Math.round((w / ((h / 100) * (h / 100))) * 10) / 10;

    const newGR: ChildGrowthRecord = {
      id: `GR-${Date.now()}`,
      date: new Date().toISOString().substring(0, 10),
      ageMonths: 11,
      weightKg: w,
      heightCm: h,
      headCircumferenceCm: Number(growthForm.headCircumferenceCm),
      armCircumferenceCm: Number(growthForm.armCircumferenceCm),
      bmi: bmiVal,
      zScoreWeightAge: 'Gizi Baik',
      zScoreHeightAge: 'Normal',
      zScoreWeightHeight: 'Gizi Baik',
      performerName: 'dr. Anisa Sp.A',
      notes: growthForm.notes,
    };

    setChildren(prev =>
      prev.map(c =>
        c.id === currentChild.id ? { ...c, growthRecords: [...c.growthRecords, newGR] } : c
      )
    );

    addAudit('GROWTH_RECORDED', `Input pertumbuhan baru BB: ${w}kg, TB: ${h}cm untuk ${currentChild.childName}`);
    setIsNewGrowthOpen(false);
    if (onShowToast) onShowToast('Data Tumbuh Kembang Disimpan', `Pengukuran Antropometri ${currentChild.childName} berhasil dicatat.`);
  };

  // Trigger AI Analysis
  const handleTriggerAI = async () => {
    setAnalyzingAI(true);
    setTimeout(() => {
      setAnalyzingAI(false);
      addAudit('AI_GROWTH_INSIGHT', `Menjalankan AI Child Health Insight untuk ${currentChild?.childName}`);
      if (onShowToast) onShowToast('Analisis AI Tumbuh Kembang Selesai', 'Rekomendasi KMS, Z-Score WHO, dan Jadwal Vaksinasi berikutnya berhasil diproses.');
    }, 1000);
  };

  return (
    <div id="view-immunization-growth" className="space-y-6 pb-16">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-sky-950 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-teal-800/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/30 flex items-center gap-1">
                <Syringe className="w-3.5 h-3.5" /> Sprint 13 Smart Immunization & Child Growth Management
              </span>
              <span className="px-2.5 py-1 bg-sky-500/20 text-sky-300 text-xs font-semibold rounded-full border border-sky-500/30 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> Buku KIA Digital
              </span>
              <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded-full border border-amber-500/30 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> Grafik KMS WHO Standard
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Smart Imunisasi, Tumbuh Kembang & Buku KIA
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Sistem Pelayanan Imunisasi Dasar & Booster Lengkap, Grafik Pertumbuhan Z-Score WHO, Skrining Perkembangan SDIDTK, Nutrisi & Stunting Prevention, serta Multi-Channel Reminder.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsNewServiceOpen(true)}
              className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-teal-600/30 transition-all flex items-center gap-1.5"
            >
              <Syringe className="w-4 h-4" /> Pelayanan Imunisasi
            </button>
            <button
              onClick={() => setIsNewGrowthOpen(true)}
              className="px-3.5 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-sky-600/30 transition-all flex items-center gap-1.5"
            >
              <Activity className="w-4 h-4" /> Input Tumbuh Kembang
            </button>
            <button
              onClick={handleTriggerAI}
              disabled={analyzingAI}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Sparkles className={`w-4 h-4 text-amber-400 ${analyzingAI ? 'animate-spin' : ''}`} />
              {analyzingAI ? 'Menganalisis...' : 'Analisis AI Child Health'}
            </button>
          </div>
        </div>
      </div>

      {/* 10 Executive Metric Dashboard Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
        {[
          { label: 'Imunisasi Hari Ini', val: stats.dueToday, icon: Syringe, color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/40' },
          { label: 'Anak Terdaftar', val: stats.totalChildren, icon: Baby, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/40' },
          { label: 'Jadwal Minggu Ini', val: stats.thisWeek, icon: Calendar, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
          { label: 'Jadwal Terlewat', val: stats.overdues, icon: AlertTriangle, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Imunisasi Lengkap', val: stats.completedAll, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Belum Lengkap', val: stats.incomplete, icon: Clock, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
          { label: 'Risiko Gizi/Stunting', val: stats.giziRisk, icon: Thermometer, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Perlu Kontrol', val: stats.needControl, icon: Bell, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
          { label: 'Booster Bln Ini', val: stats.boosterThisMonth, icon: Award, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
          { label: 'Visits Posyandu', val: stats.posyanduVisits, icon: ShieldCheck, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40' },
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
            <Layers className="w-4 h-4 text-teal-500" /> Alur Pelayanan Imunisasi & Tumbuh Kembang (Pedoman Kemenkes IDAI)
          </h3>
          <span className="text-[11px] text-slate-400 font-mono">Permenkes No. 12 Tahun 2017 & Buku KIA</span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-9 gap-1.5 text-center">
          {[
            '1. Registrasi', '2. Pemeriksaan Anak', '3. Tumbuh Kembang', '4. Imunisasi',
            '5. Catat KIA', '6. Edukasi Ortu', '7. Jadwal Berikutnya', '8. Reminder WA', '9. Selesai'
          ].map((step, idx) => (
            <div key={idx} className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-[9px] font-bold text-slate-700 dark:text-slate-300 truncate">{step}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Children Directory (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Baby className="w-4 h-4 text-teal-500" /> Direktori Anak & Imunisasi
              </h3>
              <span className="text-[10px] bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 px-2 py-0.5 rounded font-mono font-bold">
                {filteredChildren.length} Pasien
              </span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari nama anak, RM, nama ortu, no. HP..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {/* Badge Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {[
                { id: 'ALL', label: 'Semua Status' },
                { id: 'Jadwal Hari Ini', label: 'Hari Ini' },
                { id: 'Imunisasi Lengkap', label: 'Lengkap' },
                { id: 'Risiko Stunting', label: 'Risiko Stunting' },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setFilterBadge(f.id)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all whitespace-nowrap ${
                    filterBadge === f.id
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Child Card Item List */}
            <div className="space-y-2 max-h-[640px] overflow-y-auto pr-1">
              {filteredChildren.map(c => {
                const isSelected = selectedChildId === c.id;
                return (
                  <div
                    key={c.id}
                    onClick={() => setSelectedChildId(c.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-teal-50/80 dark:bg-teal-950/40 border-teal-400 dark:border-teal-600 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-xs text-slate-900 dark:text-slate-100 flex items-center gap-1">
                          {c.childName}
                          <span className="text-[10px] text-slate-500 font-normal">({c.gender})</span>
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                          {c.childRm} • NIA: {c.niaNumber}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        {c.statusBadges.map((b, i) => (
                          <span
                            key={i}
                            className={`px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase ${
                              b === 'Risiko Stunting' || b === 'Risiko Gizi'
                                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                                : b === 'Jadwal Hari Ini'
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            }`}
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[11px]">
                      <span className="text-slate-600 dark:text-slate-300">Ibu: <strong>{c.motherName}</strong></span>
                      <span className="font-mono text-[10px] text-slate-500">{c.parentPhone}</span>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500">
                      <span>Lahir: <strong>{c.birthDate}</strong></span>
                      <span className="text-teal-700 dark:text-teal-400 font-bold">
                        Vaksin: {c.schedules.filter(s => s.status === 'Sudah').length} / {c.schedules.length}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Child Workspace & Interactive Sub-Tabs (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          {currentChild ? (
            <>
              {/* Child Selected Profile Header Card */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-600 to-sky-700 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-teal-600/20">
                      <Baby className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-bold text-lg text-slate-900 dark:text-slate-100 font-serif">{currentChild.childName}</h2>
                        <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md font-mono font-bold border border-slate-200 dark:border-slate-700">
                          {currentChild.childRm}
                        </span>
                        <span className="text-xs bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 px-2 py-0.5 rounded-md font-bold">
                          NIA: {currentChild.niaNumber}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Tgl Lahir: <strong>{currentChild.birthDate}</strong> | Jenis Kelamin: <strong>{currentChild.gender}</strong> | Ibu: <strong>{currentChild.motherName}</strong> | HP Ortu: <strong className="font-mono">{currentChild.parentPhone}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsNewServiceOpen(true)}
                      className="px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-teal-600/20"
                    >
                      <Syringe className="w-3.5 h-3.5" /> Suntik Vaksin
                    </button>
                    <button
                      onClick={() => {
                        setIsPrintModalOpen(true);
                      }}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5" /> Cetak Kartu KIA
                    </button>
                  </div>
                </div>

                {/* AI Growth Insight Banner */}
                {currentChild.aiGrowthInsight && (
                  <div className="p-3 bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 rounded-xl flex items-start gap-2 text-xs text-teal-900 dark:text-teal-200">
                    <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold">Smart AI Child Health Insight:</strong>
                      {currentChild.aiGrowthInsight}
                    </div>
                  </div>
                )}

                {/* Quick Info Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Antropometri Lahir:</span>
                    <strong className="text-slate-900 dark:text-slate-100 font-bold">{currentChild.birthWeightGrams} g | {currentChild.birthLengthCm} cm</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Golongan Darah & Alergi:</span>
                    <strong className="text-rose-600 font-bold">{currentChild.bloodType} ({currentChild.allergies[0]})</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Status Gizi (WHO):</span>
                    <strong className="text-emerald-600 font-bold">{currentChild.nutritionInfo.statusGizi}</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block">Cakupan Imunisasi:</span>
                    <strong className="text-teal-600 font-bold">
                      {Math.round((currentChild.schedules.filter(s => s.status === 'Sudah').length / currentChild.schedules.length) * 100)}% Lengkap
                    </strong>
                  </div>
                </div>
              </div>

              {/* Sub-Tabs Bar */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
                <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-800/50 p-1.5 scrollbar-none gap-1">
                  {[
                    { id: 'calendar', label: '1. Jadwal Imunisasi', icon: Calendar },
                    { id: 'service', label: '2. Pelayanan & KIPI', icon: Syringe },
                    { id: 'growth-chart', label: '3. Grafik Pertumbuhan (WHO)', icon: TrendingUp },
                    { id: 'development', label: '4. Skrining Tumbuh Kembang', icon: Activity },
                    { id: 'kia-book', label: '5. Buku KIA Digital', icon: BookOpen },
                    { id: 'nutrition', label: '6. Gizi & Nutrisi', icon: Thermometer },
                    { id: 'ai-assistant', label: '7. AI Child Assistant', icon: Sparkles },
                    { id: 'reminders', label: '8. Reminder Multi-Channel', icon: Bell },
                    { id: 'education', label: '9. Edukasi Ortu', icon: Info },
                    { id: 'timeline', label: '10. Timeline Anak', icon: Clock },
                  ].map(tab => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`px-3 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 whitespace-nowrap transition-all ${
                          isActive
                            ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* TAB 1: IMMUNIZATION SCHEDULE & CALENDAR */}
                {activeTab === 'calendar' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Jadwal Kalender Imunisasi Rekomendasi Kemenkes & IDAI
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Matriks pemberian imunisasi dasar dan booster terpadu berdasarkan usia anak.
                        </p>
                      </div>
                      <span className="px-2.5 py-1 bg-teal-100 text-teal-800 text-[10px] font-bold rounded-lg border border-teal-300">
                        {currentChild.schedules.filter(s => s.status === 'Sudah').length} Diberikan
                      </span>
                    </div>

                    <div className="space-y-3">
                      {currentChild.schedules.map((sch, idx) => {
                        const isDone = sch.status === 'Sudah';
                        const isLate = sch.status === 'Terlambat';
                        const isToday = sch.status === 'Terjadwal';

                        return (
                          <div
                            key={sch.id}
                            className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                              isDone
                                ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                                : isLate
                                ? 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-300 dark:border-rose-800'
                                : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                                  isDone
                                    ? 'bg-emerald-600 text-white'
                                    : isLate
                                    ? 'bg-rose-600 text-white'
                                    : 'bg-teal-600 text-white'
                                }`}
                              >
                                {sch.ageMonthsTarget}m
                              </div>
                              <div>
                                <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                                  {sch.vaccineName}
                                  <span className="text-[10px] bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded font-mono">
                                    {sch.category}
                                  </span>
                                </div>
                                <div className="text-[11px] text-slate-500 mt-0.5">
                                  Target Usia: <strong>Usia {sch.ageMonthsTarget} Bulan</strong> | Jatuh Tempo: <strong className="font-mono">{sch.dueDate}</strong>
                                </div>
                                {isDone && (
                                  <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium mt-1">
                                    ✓ Diberikan: {sch.givenDate} ({sch.batchNumber || 'Batch-BIO'}) • Petugas: {sch.performerName || 'Bidan'} • KIPI: {sch.kipiReaction || 'Tidak Ada'}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 self-end sm:self-center">
                              <span
                                className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase ${
                                  isDone
                                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                    : isLate
                                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                }`}
                              >
                                {sch.status}
                              </span>
                              {!isDone && (
                                <button
                                  onClick={() => {
                                    setServiceForm(prev => ({ ...prev, vaccineCode: sch.vaccineCode }));
                                    setIsNewServiceOpen(true);
                                  }}
                                  className="px-2.5 py-1 bg-teal-600 hover:bg-teal-500 text-white text-[10px] font-bold rounded-lg shadow-xs"
                                >
                                  Berikan
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* TAB 2: PELAYANAN VAKSINASI & KIPI */}
                {activeTab === 'service' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Riwayat Pelayanan Vaksinasi & Pemantauan KIPI
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Catatan teknis penyuntikan, nomor batch, lokasi penetasan, dan pemantauan Kejadian Ikutan Pasca Imunisasi (KIPI).
                        </p>
                      </div>
                      <button
                        onClick={() => setIsNewServiceOpen(true)}
                        className="px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold rounded-xl flex items-center gap-1"
                      >
                        <PlusCircle className="w-3.5 h-3.5" /> Catat Imunisasi Baru
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                          <tr>
                            <th className="p-2.5">Tanggal</th>
                            <th className="p-2.5">Nama Vaksin</th>
                            <th className="p-2.5">Batch / Lot</th>
                            <th className="p-2.5">Lokasi Suntik</th>
                            <th className="p-2.5">Petugas</th>
                            <th className="p-2.5">Reaksi KIPI</th>
                            <th className="p-2.5">Catatan</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {currentChild.schedules.filter(s => s.status === 'Sudah').map(s => (
                            <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                              <td className="p-2.5 font-mono text-[11px] font-bold">{s.givenDate}</td>
                              <td className="p-2.5 font-bold text-teal-700 dark:text-teal-400">{s.vaccineName}</td>
                              <td className="p-2.5 font-mono text-[11px]">{s.batchNumber || 'BIO-2026-X'}</td>
                              <td className="p-2.5">{s.injectionLocation || 'Paha Kanan Luar'}</td>
                              <td className="p-2.5 font-medium">{s.performerName || 'Bidan Jaga'}</td>
                              <td className="p-2.5">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  s.kipiReaction === 'Tidak Ada'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-amber-100 text-amber-800'
                                }`}>
                                  {s.kipiReaction || 'Tidak Ada'}
                                </span>
                              </td>
                              <td className="p-2.5 text-slate-500 italic text-[11px]">{s.notes || '-'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* TAB 3: GRAFIK PERTUMBUHAN INTERAKTIF WHO STANDARD */}
                {activeTab === 'growth-chart' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Grafik Pertumbuhan Anak (WHO Child Growth Standards)
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Kurva Kartu Menuju Sehat (KMS) digital untuk Berat Badan (BB/U), Panjang Badan (PB/U), dan Lingkar Kepala.
                        </p>
                      </div>
                      <button
                        onClick={() => setIsNewGrowthOpen(true)}
                        className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl flex items-center gap-1"
                      >
                        <PlusCircle className="w-3.5 h-3.5" /> Tambah Ukuran
                      </button>
                    </div>

                    {/* Chart Container */}
                    <div className="h-72 w-full bg-slate-50 dark:bg-slate-800/30 p-3 rounded-2xl border border-slate-200 dark:border-slate-800">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={currentChild.growthRecords}>
                          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                          <XAxis dataKey="ageMonths" label={{ value: 'Usia (Bulan)', position: 'insideBottom', offset: -5 }} />
                          <YAxis label={{ value: 'Berat Badan (kg)', angle: -90, position: 'insideLeft' }} />
                          <Tooltip />
                          <Legend />
                          <Line type="monotone" dataKey="weightKg" name="BB Anak (kg)" stroke="#0d9488" strokeWidth={3} dot={{ r: 5 }} />
                          <Line type="monotone" dataKey="heightCm" name="TB/PB Anak (cm)" stroke="#0284c7" strokeWidth={2} dot={{ r: 4 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Antropometri History Table */}
                    <div className="overflow-x-auto pt-2">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                          <tr>
                            <th className="p-2">Tgl Ukur</th>
                            <th className="p-2">Usia</th>
                            <th className="p-2">BB (kg)</th>
                            <th className="p-2">TB/PB (cm)</th>
                            <th className="p-2">LK (cm)</th>
                            <th className="p-2">BMI</th>
                            <th className="p-2">Status BB/U</th>
                            <th className="p-2">Status TB/U</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {currentChild.growthRecords.map(gr => (
                            <tr key={gr.id}>
                              <td className="p-2 font-mono font-bold">{gr.date}</td>
                              <td className="p-2">{gr.ageMonths} Bulan</td>
                              <td className="p-2 font-bold text-teal-700">{gr.weightKg} kg</td>
                              <td className="p-2 font-bold text-sky-700">{gr.heightCm} cm</td>
                              <td className="p-2">{gr.headCircumferenceCm} cm</td>
                              <td className="p-2 font-mono">{gr.bmi}</td>
                              <td className="p-2">
                                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                                  {gr.zScoreWeightAge}
                                </span>
                              </td>
                              <td className="p-2">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  gr.zScoreHeightAge.includes('Pendek') ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                                }`}>
                                  {gr.zScoreHeightAge}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* TAB 4: SKRINING PERKEMBANGAN (SDIDTK / ASQ) */}
                {activeTab === 'development' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Skrining Perkembangan Anak (SDIDTK / KPSP)
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {currentChild.developmentRecords.map(dev => (
                        <div key={dev.id} className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                            <span className="font-bold text-teal-700 dark:text-teal-400">Usia Skrining: {dev.ageMonths} Bulan ({dev.date})</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              dev.overallStatus.includes('Normal') ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                            }`}>
                              {dev.overallStatus}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-[11px]">
                            <div>Motorik Kasar: <strong>{dev.motorGrossScore}%</strong></div>
                            <div>Motorik Halus: <strong>{dev.motorFineScore}%</strong></div>
                            <div>Bicara/Bahasa: <strong>{dev.languageScore}%</strong></div>
                            <div>Sosialisasi/Kemandirian: <strong>{dev.socialScore}%</strong></div>
                          </div>

                          <div className="text-[11px] text-slate-500 italic pt-2 border-t border-slate-200 dark:border-slate-700">
                            Catatan Evaluator ({dev.evaluatorName}): "{dev.notes}"
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 5: BUKU KIA DIGITAL */}
                {activeTab === 'kia-book' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                          Buku KIA Digital (Kesehatan Ibu & Anak)
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          Catatan medis lengkap ibu hamil, persalinan, bayi baru lahir, imunisasi, dan kesehatan balita.
                        </p>
                      </div>
                      <span className="px-2 py-1 bg-sky-100 text-sky-800 font-bold rounded font-mono text-[10px]">
                        Standar Kemenkes RI
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1">
                        <strong className="text-teal-700 dark:text-teal-400 block font-bold">1. Catatan Kehamilan Ibu</strong>
                        <p className="text-slate-600 dark:text-slate-300">ANC Teratur 6x, Suplemen Fe tuntas, HPHT 10 Nov 2024</p>
                      </div>

                      <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1">
                        <strong className="text-teal-700 dark:text-teal-400 block font-bold">2. Catatan Persalinan</strong>
                        <p className="text-slate-600 dark:text-slate-300">Spontan APN di Klinik Utama, Usia gestasi 39mgg, IMD 1 Jam</p>
                      </div>

                      <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1">
                        <strong className="text-teal-700 dark:text-teal-400 block font-bold">3. Catatan Bayi Baru Lahir</strong>
                        <p className="text-slate-600 dark:text-slate-300">BBLN 3300g, PB 50cm, APGAR 8/10, Salep Mata & Vit K1 1mg IM</p>
                      </div>

                      <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1">
                        <strong className="text-teal-700 dark:text-teal-400 block font-bold">4. Catatan Imunisasi & Vitamin A</strong>
                        <p className="text-slate-600 dark:text-slate-300">HB0, BCG, DPT 1-3 tuntas. Kapsul Biru Vit A diberikan Maret 2026</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 6: STATUS GIZI & NUTRISI */}
                {activeTab === 'nutrition' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Pemantauan Gizi, Pola Makan & Pemberian MPASI
                    </h3>

                    <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
                        <div>Status Gizi: <strong className="text-emerald-600 block">{currentChild.nutritionInfo.statusGizi}</strong></div>
                        <div>Status ASI: <strong className="block">{currentChild.nutritionInfo.asiStatus}</strong></div>
                        <div>Vitamin A: <strong className="block">{currentChild.nutritionInfo.vitaminAStatus}</strong></div>
                        <div>Suplemen Fe: <strong className="block">{currentChild.nutritionInfo.feSupplementStatus}</strong></div>
                      </div>

                      <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                        <span className="text-slate-500 block text-[10px]">Pola Makan & MPASI:</span>
                        <strong className="text-slate-800 dark:text-slate-200">{currentChild.nutritionInfo.polaMakan}</strong>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 7: AI CHILD ASSISTANT */}
                {activeTab === 'ai-assistant' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-500" /> Smart AI Child Health Assistant
                      </h3>
                      <button
                        onClick={handleTriggerAI}
                        disabled={analyzingAI}
                        className="px-3 py-1 bg-slate-800 text-slate-200 text-xs font-bold rounded-lg flex items-center gap-1"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Re-Analyze
                      </button>
                    </div>

                    <div className="space-y-2">
                      {[
                        { title: 'Rekomendasi Vaksinasi Berikutnya', text: 'Jadwal MR1 pada usia 9 bulan. Pastikan anak dalam kondisi fit tanpa demam saat kunjungan.' },
                        { title: 'Analisis Kurva KMS WHO', text: 'Pertumbuhan BB dan PB konsisten di persentil 50. Risiko stunting sangat rendah.' },
                        { title: 'Anjuran Edukasi MPASI', text: 'Tingkatkan kerapatan energi MPASI dengan menambahkan lemak sehat (santan/minyak kelapa) dan protein hewani ganda.' },
                      ].map((insight, idx) => (
                        <div key={idx} className="p-3 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/50 rounded-xl space-y-1">
                          <strong className="text-amber-900 dark:text-amber-200 font-bold block">{insight.title}</strong>
                          <p className="text-slate-600 dark:text-slate-300 text-[11px]">{insight.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 8: REMINDER MULTI-CHANNEL */}
                {activeTab === 'reminders' && (
                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                        Pengingat Otomatis Imunisasi & Kontrol Ortu
                      </h3>
                      <span className="text-[10px] bg-teal-100 text-teal-800 px-2 py-0.5 rounded font-bold">
                        Integration CRM Ready
                      </span>
                    </div>

                    <div className="space-y-2">
                      {currentChild.reminders.map(rem => (
                        <div key={rem.id} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Bell className="w-4 h-4 text-teal-600" />
                            <div>
                              <strong className="font-bold text-slate-800 dark:text-slate-200">{rem.type} ({rem.channel})</strong>
                              <div className="text-[10px] text-slate-500">Jadwal Kirim: {rem.scheduledDate}</div>
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                            {rem.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 9: EDUKASI ORANG TUA */}
                {activeTab === 'education' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Perpustakaan Materia Edukasi Orang Tua (Buku KIA)
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { title: 'Pentingnya Vaksinasi Dasar & Reaksi KIPI Normal', cat: 'Imunisasi' },
                        { title: 'Panduan Pemberian MPASI Tepat Kaya Protein Hewani', cat: 'Nutrisi' },
                        { title: 'Tanda Bahaya Demam & Diare Pada Bayi', cat: 'Pencegahan' },
                        { title: 'Stimulasi Motorik Kasar & Halus Sesuai Usia', cat: 'Tumbuh Kembang' },
                      ].map((e, idx) => (
                        <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                          <span className="text-[9px] bg-teal-100 text-teal-800 px-2 py-0.5 rounded font-bold">{e.cat}</span>
                          <strong className="block text-slate-800 dark:text-slate-200 font-bold">{e.title}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 10: TIMELINE ANAK */}
                {activeTab === 'timeline' && (
                  <div className="p-5 space-y-4 text-xs">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif border-b border-slate-200 dark:border-slate-800 pb-2">
                      Kronologi Timeline Kesehatan Anak
                    </h3>

                    <div className="space-y-3 relative pl-4 border-l-2 border-teal-500">
                      {currentChild.timeline.map(tl => (
                        <div key={tl.id} className="relative">
                          <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-teal-600 border-2 border-white dark:border-slate-900" />
                          <div className="font-mono text-[10px] text-teal-600 font-bold">{tl.date} • {tl.category}</div>
                          <strong className="text-slate-900 dark:text-slate-100 font-bold text-xs">{tl.title}</strong>
                          <p className="text-slate-600 dark:text-slate-300 text-[11px] mt-0.5">{tl.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="p-8 text-center text-slate-500 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              Pilih data anak dari daftar kiri untuk melihat rekam imunisasi & tumbuh kembang.
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: SUNTIK VAKSINASI / INPUT PELAYANAN */}
      {isNewServiceOpen && currentChild && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Syringe className="w-5 h-5 text-teal-600" /> Catat Pemberian Vaksinasi
              </h3>
              <button onClick={() => setIsNewServiceOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Pilih Jenis Vaksin:</label>
                <select
                  value={serviceForm.vaccineCode}
                  onChange={e => setServiceForm({ ...serviceForm, vaccineCode: e.target.value })}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-bold"
                >
                  {VACCINE_MASTER_LIST.map(v => (
                    <option key={v.id} value={v.code}>{v.name} ({v.targetAgeLabel})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Nomor Batch / Lot:</label>
                  <input
                    type="text"
                    value={serviceForm.batchNumber}
                    onChange={e => setServiceForm({ ...serviceForm, batchNumber: e.target.value })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Lokasi Suntikan:</label>
                  <input
                    type="text"
                    value={serviceForm.injectionLocation}
                    onChange={e => setServiceForm({ ...serviceForm, injectionLocation: e.target.value })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Petugas Vaksinasi:</label>
                  <input
                    type="text"
                    value={serviceForm.performerName}
                    onChange={e => setServiceForm({ ...serviceForm, performerName: e.target.value })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Observasi KIPI:</label>
                  <select
                    value={serviceForm.kipiReaction}
                    onChange={e => setServiceForm({ ...serviceForm, kipiReaction: e.target.value as any })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-bold"
                  >
                    <option value="Tidak Ada">Tidak Ada Reaksi</option>
                    <option value="Demam Ringan (<38C)">Demam Ringan (&lt;38C)</option>
                    <option value="Bengkak/Nyeri Nyeri Lokal">Bengkak/Nyeri Lokal</option>
                    <option value="Reaksi Alergi / Ruam">Reaksi Alergi / Ruam</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Catatan Petugas:</label>
                <textarea
                  value={serviceForm.notes}
                  onChange={e => setServiceForm({ ...serviceForm, notes: e.target.value })}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl h-16"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewServiceOpen(false)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl shadow-md shadow-teal-600/30"
                >
                  Simpan Imunisasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: INPUT UKURAN TUMBUH KEMBANG */}
      {isNewGrowthOpen && currentChild && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Activity className="w-5 h-5 text-sky-600" /> Catat Pengukuran Antropometri Baru
              </h3>
              <button onClick={() => setIsNewGrowthOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveGrowth} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Berat Badan (kg):</label>
                  <input
                    type="number"
                    step="0.1"
                    value={growthForm.weightKg}
                    onChange={e => setGrowthForm({ ...growthForm, weightKg: Number(e.target.value) })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Tinggi / Panjang (cm):</label>
                  <input
                    type="number"
                    step="0.1"
                    value={growthForm.heightCm}
                    onChange={e => setGrowthForm({ ...growthForm, heightCm: Number(e.target.value) })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-bold"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Lingkar Kepala (cm):</label>
                  <input
                    type="number"
                    step="0.1"
                    value={growthForm.headCircumferenceCm}
                    onChange={e => setGrowthForm({ ...growthForm, headCircumferenceCm: Number(e.target.value) })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Lingkar Lengan (LiLA cm):</label>
                  <input
                    type="number"
                    step="0.1"
                    value={growthForm.armCircumferenceCm}
                    onChange={e => setGrowthForm({ ...growthForm, armCircumferenceCm: Number(e.target.value) })}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-bold"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1">Catatan Evaluasi / KMS:</label>
                <textarea
                  value={growthForm.notes}
                  onChange={e => setGrowthForm({ ...growthForm, notes: e.target.value })}
                  className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl h-16"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewGrowthOpen(false)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl shadow-md shadow-sky-600/30"
                >
                  Simpan Antropometri
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: CETAK KARTU IMUNISASI & BUKU KIA */}
      {isPrintModalOpen && currentChild && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Printer className="w-5 h-5 text-teal-600" /> Cetak Kartu Imunisasi & Buku KIA Ringkas
              </h3>
              <button onClick={() => setIsPrintModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                <div>
                  <strong className="text-sm font-bold text-slate-900 dark:text-slate-100">{currentChild.childName}</strong>
                  <div className="text-[10px] text-slate-500 font-mono">RM: {currentChild.childRm} • NIA: {currentChild.niaNumber}</div>
                </div>
                <span className="text-[10px] bg-teal-100 text-teal-800 px-2 py-0.5 rounded font-bold">Resmi Klinik</span>
              </div>

              <p className="text-slate-600 dark:text-slate-300">
                Dokumen resmi mencakup riwayat imunisasi dasar, booster, grafik KMS WHO, serta jadwal vaksinasi lanjutan.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsPrintModalOpen(false)}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-xs"
              >
                Tutup
              </button>
              <button
                onClick={() => {
                  window.print();
                  setIsPrintModalOpen(false);
                }}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-teal-600/30"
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

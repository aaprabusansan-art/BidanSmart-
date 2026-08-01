import React, { useState, useMemo } from 'react';
import {
  FlaskConical,
  PlusCircle,
  AlertTriangle,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  Printer,
  FileText,
  Barcode,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  BarChart2,
  User,
  Calendar,
  Filter,
  Eye,
  Edit,
  Trash2,
  FileCheck,
  Paperclip,
  Activity,
  Send,
  Building2,
  Database,
  Lock,
  Download,
  Share2,
  QrCode,
  Layers,
  CheckSquare,
  AlertCircle,
  HelpCircle,
  Microscope,
  Boxes,
  Thermometer,
  ArrowRightLeft,
  X,
  Upload,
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

import { Patient, NavView } from '../types';

interface LaboratoryViewProps {
  patients?: Patient[];
  onNavigate?: (view: NavView) => void;
  onShowToast?: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

// Data Interfaces
export interface LabTestCategory {
  id: string;
  name: 'Hematologi' | 'Kimia Klinik' | 'Urinalisa' | 'Serologi' | 'Kehamilan & Kespro';
  description: string;
}

export interface LabTestMaster {
  id: string;
  code: string;
  name: string;
  category: 'Hematologi' | 'Kimia Klinik' | 'Urinalisa' | 'Serologi' | 'Kehamilan & Kespro';
  sampleType: 'Darah EDTA' | 'Serum' | 'Urine Midstream' | 'Swab Vagina' | 'Darah Kapiler' | 'Cairan Ketuban';
  price: number;
  tatMinutes: number;
  fastingRequired: boolean;
  active: boolean;
  parameters: LabParameterMaster[];
}

export interface LabParameterMaster {
  id: string;
  testId: string;
  parameterName: string;
  unit: string;
  normalRangeText: string;
  normalMin?: number;
  normalMax?: number;
  criticalMin?: number;
  criticalMax?: number;
  genderFilter?: 'Semua' | 'Wanita' | 'Pria';
  methodReference: string;
}

export interface LabOrder {
  id: string;
  orderNo: string;
  date: string;
  time: string;
  sourceModule: 'Rawat Jalan' | 'Poliklinik ANC' | 'Persalinan (VK)' | 'Rawat Inap Ibu' | 'Bayi Baru Lahir' | 'Poli KB';
  patientName: string;
  rmNumber: string;
  age: number;
  gender: 'Perempuan' | 'Laki-laki';
  doctorName: string;
  priority: 'Rutin' | 'CITO (Darurat)';
  tests: { testId: string; testName: string; price: number }[];
  status: 'Baru' | 'Diverifikasi' | 'Sampel Diambil' | 'Diproses' | 'Validasi' | 'Selesai' | 'Batal';
  notes?: string;
  sampleBarcode?: string;
}

export interface SampleRecord {
  id: string;
  orderId: string;
  orderNo: string;
  patientName: string;
  sampleType: string;
  barcodeNumber: string;
  collectorName: string;
  collectedAt: string;
  sampleCondition: 'Baik & Cukup' | 'Hemolisis Ringan' | 'Kurang Volume' | 'Sesuai Suhu Cold Chain';
  notes?: string;
}

export interface LabResultItem {
  parameterId: string;
  parameterName: string;
  unit: string;
  value: string;
  numericValue?: number;
  normalRangeText: string;
  flag: 'Normal' | 'Rendah' | 'Tinggi' | 'Kritis';
  notes?: string;
}

export interface LabResultRecord {
  id: string;
  orderId: string;
  orderNo: string;
  patientName: string;
  rmNumber: string;
  age: number;
  doctorName: string;
  sourceModule: string;
  testDate: string;
  testItems: LabResultItem[];
  impressionNotes: string;
  atlmName: string; // Ahli Teknologi Laboratorium Medik
  dpjpName: string; // Dokter Penanggung Jawab Lab
  status: 'Draft Input' | 'Review ATLM' | 'Validasi DPJP' | 'Released';
  validatedAt?: string;
  digitalSignatureHash?: string;
}

export interface LabAuditLog {
  id: string;
  timestamp: string;
  action: 'ORDER_CREATED' | 'SAMPLE_COLLECTED' | 'BARCODE_PRINTED' | 'RESULT_ENTERED' | 'ATLM_VERIFIED' | 'DPJP_RELEASED' | 'RESULT_PRINTED';
  user: string;
  details: string;
  ipAddress: string;
}

// Initial Mock Datasets
const INITIAL_MASTERS: LabTestMaster[] = [
  {
    id: 'TEST-001',
    code: 'LAB-HEM-01',
    name: 'Darah Lengkap (Hematologi Rutin)',
    category: 'Hematologi',
    sampleType: 'Darah EDTA',
    price: 95000,
    tatMinutes: 30,
    fastingRequired: false,
    active: true,
    parameters: [
      { id: 'PARAM-01', testId: 'TEST-001', parameterName: 'Hemoglobin (Hb)', unit: 'g/dL', normalRangeText: '11.0 - 16.5', normalMin: 11.0, normalMax: 16.5, criticalMin: 8.0, criticalMax: 18.0, genderFilter: 'Wanita', methodReference: 'Cyanmethemoglobin / Automated' },
      { id: 'PARAM-02', testId: 'TEST-001', parameterName: 'Hematokrit (Ht)', unit: '%', normalRangeText: '35 - 47', normalMin: 35, normalMax: 47, criticalMin: 25, criticalMax: 55, genderFilter: 'Wanita', methodReference: 'Automated Hematology' },
      { id: 'PARAM-03', testId: 'TEST-001', parameterName: 'Leukosit (WBC)', unit: '/µL', normalRangeText: '4,000 - 11,000', normalMin: 4000, normalMax: 11000, criticalMin: 2000, criticalMax: 25000, genderFilter: 'Semua', methodReference: 'Flow Cytometry' },
      { id: 'PARAM-04', testId: 'TEST-001', parameterName: 'Trombosit (PLT)', unit: '/µL', normalRangeText: '150,000 - 450,000', normalMin: 150000, normalMax: 450000, criticalMin: 50000, criticalMax: 800000, genderFilter: 'Semua', methodReference: 'Electrical Impedance' },
      { id: 'PARAM-05', testId: 'TEST-001', parameterName: 'Eritrosit (RBC)', unit: 'juta/µL', normalRangeText: '3.8 - 5.2', normalMin: 3.8, normalMax: 5.2, criticalMin: 2.5, criticalMax: 6.5, genderFilter: 'Semua', methodReference: 'Optical Count' },
    ],
  },
  {
    id: 'TEST-002',
    code: 'LAB-KIM-01',
    name: 'Gula Darah Sewaktu & Puasa',
    category: 'Kimia Klinik',
    sampleType: 'Serum',
    price: 45000,
    tatMinutes: 20,
    fastingRequired: true,
    active: true,
    parameters: [
      { id: 'PARAM-06', testId: 'TEST-002', parameterName: 'Gula Darah Sewaktu (GDS)', unit: 'mg/dL', normalRangeText: '< 140', normalMin: 70, normalMax: 140, criticalMin: 50, criticalMax: 300, genderFilter: 'Semua', methodReference: 'Hexokinase Method' },
      { id: 'PARAM-07', testId: 'TEST-002', parameterName: 'Gula Darah Puasa (GDP)', unit: 'mg/dL', normalRangeText: '70 - 100', normalMin: 70, normalMax: 100, criticalMin: 50, criticalMax: 250, genderFilter: 'Semua', methodReference: 'Hexokinase Method' },
    ],
  },
  {
    id: 'TEST-003',
    code: 'LAB-URI-01',
    name: 'Urinalisa Lengkap (Urine Rutin & Protein)',
    category: 'Urinalisa',
    sampleType: 'Urine Midstream',
    price: 60000,
    tatMinutes: 25,
    fastingRequired: false,
    active: true,
    parameters: [
      { id: 'PARAM-08', testId: 'TEST-003', parameterName: 'Protein Urine', unit: 'Qualitative', normalRangeText: 'Negatif (-)', methodReference: 'Dipstick Strip / Dipikramat' },
      { id: 'PARAM-09', testId: 'TEST-003', parameterName: 'Glukosa Urine', unit: 'Qualitative', normalRangeText: 'Negatif (-)', methodReference: 'Glucose Oxidase' },
      { id: 'PARAM-10', testId: 'TEST-003', parameterName: 'pH Urine', unit: 'pH', normalRangeText: '5.0 - 7.5', normalMin: 5.0, normalMax: 7.5, methodReference: 'pH Indicator' },
    ],
  },
  {
    id: 'TEST-004',
    code: 'LAB-SER-01',
    name: 'Triple Elimination Skrining (HBsAg, HIV, Sifilis)',
    category: 'Serologi',
    sampleType: 'Serum',
    price: 180000,
    tatMinutes: 45,
    fastingRequired: false,
    active: true,
    parameters: [
      { id: 'PARAM-11', testId: 'TEST-004', parameterName: 'HBsAg Rapid Screen', unit: 'Kualitatif', normalRangeText: 'Non-Reaktif (-)', methodReference: 'Immunochromatography (ICT)' },
      { id: 'PARAM-12', testId: 'TEST-004', parameterName: 'HIV 1/2 Rapid Screen', unit: 'Kualitatif', normalRangeText: 'Non-Reaktif (-)', methodReference: 'ICT Rapid Test' },
      { id: 'PARAM-13', testId: 'TEST-004', parameterName: 'Sifilis (Syphilis TP Rapid)', unit: 'Kualitatif', normalRangeText: 'Non-Reaktif (-)', methodReference: 'Treponema Rapid Test' },
    ],
  },
  {
    id: 'TEST-005',
    code: 'LAB-KEH-01',
    name: 'Tes Kehamilan (PPT / HCG) & Golongan Darah',
    category: 'Kehamilan & Kespro',
    sampleType: 'Urine Midstream',
    price: 50000,
    tatMinutes: 15,
    fastingRequired: false,
    active: true,
    parameters: [
      { id: 'PARAM-14', testId: 'TEST-005', parameterName: 'Tes Kehamilan HCG Urine', unit: 'Kualitatif', normalRangeText: 'Positif (+) / Negatif (-)', methodReference: 'beta-HCG Dipstick' },
      { id: 'PARAM-15', testId: 'TEST-005', parameterName: 'Golongan Darah ABO & Rhesus', unit: 'Tipe', normalRangeText: 'A / B / AB / O (Rhesus +/-)', methodReference: 'Agglutination Slide' },
    ],
  }
];

const INITIAL_ORDERS: LabOrder[] = [
  {
    id: 'ORD-2026-001',
    orderNo: 'LAB-ORD-8801',
    date: '2026-07-31',
    time: '08:30',
    sourceModule: 'Poliklinik ANC',
    patientName: 'Ny. Siti Aminah',
    rmNumber: 'RM-2026-0045',
    age: 28,
    gender: 'Perempuan',
    doctorName: 'dr. Anisa Sp.OG',
    priority: 'CITO (Darurat)',
    tests: [
      { testId: 'TEST-001', testName: 'Darah Lengkap (Hematologi Rutin)', price: 95000 },
      { testId: 'TEST-003', testName: 'Urinalisa Lengkap (Protein Urine)', price: 60000 },
    ],
    status: 'Diproses',
    notes: 'Pasien trimester 3 dengan keluhan pusing & TD 140/90. Cek protein urine.',
    sampleBarcode: 'SMP-2026-0891',
  },
  {
    id: 'ORD-2026-002',
    orderNo: 'LAB-ORD-8802',
    date: '2026-07-31',
    time: '09:10',
    sourceModule: 'Persalinan (VK)',
    patientName: 'Ny. Rahma Yulia',
    rmNumber: 'RM-2026-0082',
    age: 31,
    gender: 'Perempuan',
    doctorName: 'Bidan Ratna Sari, S.Tr.Keb',
    priority: 'Rutin',
    tests: [
      { testId: 'TEST-001', testName: 'Darah Lengkap (Hematologi Rutin)', price: 95000 },
      { testId: 'TEST-004', testName: 'Triple Elimination Skrining', price: 180000 },
    ],
    status: 'Validasi',
    notes: 'Persiapan persalinan kala 1 aktif. Periksa Hb dan Triple Elimination.',
    sampleBarcode: 'SMP-2026-0892',
  },
  {
    id: 'ORD-2026-003',
    orderNo: 'LAB-ORD-8803',
    date: '2026-07-31',
    time: '09:45',
    sourceModule: 'Bayi Baru Lahir',
    patientName: 'By. Ny. Siti Aminah (BBL)',
    rmNumber: 'RM-2026-0119',
    age: 1,
    gender: 'Laki-laki',
    doctorName: 'dr. Budi Sp.A',
    priority: 'CITO (Darurat)',
    tests: [
      { testId: 'TEST-005', testName: 'Golongan Darah ABO & Rhesus', price: 50000 },
    ],
    status: 'Selesai',
    notes: 'Pemeriksaan golongan darah bayi baru lahir.',
    sampleBarcode: 'SMP-2026-0893',
  }
];

const INITIAL_RESULTS: LabResultRecord[] = [
  {
    id: 'RES-001',
    orderId: 'ORD-2026-003',
    orderNo: 'LAB-ORD-8803',
    patientName: 'By. Ny. Siti Aminah (BBL)',
    rmNumber: 'RM-2026-0119',
    age: 1,
    doctorName: 'dr. Budi Sp.A',
    sourceModule: 'Bayi Baru Lahir',
    testDate: '2026-07-31 10:15',
    testItems: [
      { parameterId: 'PARAM-15', parameterName: 'Golongan Darah ABO & Rhesus', unit: 'Tipe', value: 'Golongan Darah O, Rhesus Positif (+)', normalRangeText: 'A / B / AB / O', flag: 'Normal' },
    ],
    impressionNotes: 'Hasil tes sampel bayi menunjukkan Golongan Darah O, Rhesus (+). Kondisi sampel jernih.',
    atlmName: 'Rina S.Tr.Kes (ATLM)',
    dpjpName: 'dr. Hendra Sp.PK (DPJP Lab)',
    status: 'Released',
    validatedAt: '2026-07-31 10:20',
    digitalSignatureHash: 'DS-LAB-8803-SHA256-EF99120',
  }
];

const INITIAL_SAMPLES: SampleRecord[] = [
  { id: 'SMP-01', orderId: 'ORD-2026-001', orderNo: 'LAB-ORD-8801', patientName: 'Ny. Siti Aminah', sampleType: 'Darah EDTA & Urine Midstream', barcodeNumber: 'SMP-2026-0891', collectorName: 'Rina S.Tr.Kes (ATLM)', collectedAt: '2026-07-31 08:45', sampleCondition: 'Baik & Cukup', notes: 'Darah EDTA 3ml + Urine 10ml.' },
  { id: 'SMP-02', orderId: 'ORD-2026-002', orderNo: 'LAB-ORD-8802', patientName: 'Ny. Rahma Yulia', sampleType: 'Darah EDTA & Serum', barcodeNumber: 'SMP-2026-0892', collectorName: 'Bidan Ratna', collectedAt: '2026-07-31 09:20', sampleCondition: 'Sesuai Suhu Cold Chain', notes: 'Tabung EDTA ungu & Merah serum.' },
];

export const LaboratoryView: React.FC<LaboratoryViewProps> = ({
  patients = [],
  onNavigate,
  onShowToast,
}) => {
  // Navigation Sub-Tabs
  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'master-tests'
    | 'orders'
    | 'samples'
    | 'lab-process'
    | 'validation'
    | 'results-print'
    | 'ai-assistant'
    | 'analytics'
    | 'reagents'
    | 'attachments'
    | 'audit-trail'
    | 'api-docs'
  >('dashboard');

  // Core State
  const [masters, setMasters] = useState<LabTestMaster[]>(INITIAL_MASTERS);
  const [orders, setOrders] = useState<LabOrder[]>(INITIAL_ORDERS);
  const [samples, setSamples] = useState<SampleRecord[]>(INITIAL_SAMPLES);
  const [results, setResults] = useState<LabResultRecord[]>(INITIAL_RESULTS);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Modals & Active Selections
  const [isNewOrderModalOpen, setIsNewOrderModalOpen] = useState(false);
  const [isNewMasterModalOpen, setIsNewMasterModalOpen] = useState(false);
  const [selectedOrderForInput, setSelectedOrderForInput] = useState<LabOrder | null>(null);
  const [selectedResultForPrint, setSelectedResultForPrint] = useState<LabResultRecord | null>(results[0] || null);

  // Dynamic Input Form State
  const [inputResultValues, setInputResultValues] = useState<{ [paramId: string]: string }>({
    'PARAM-01': '10.2', // Hb rendah
    'PARAM-02': '32',
    'PARAM-03': '12500',
    'PARAM-04': '240000',
    'PARAM-05': '4.1',
    'PARAM-08': 'Positif (2+)', // Protein urine positif
  });
  const [inputImpression, setInputImpression] = useState('Anemia gestasional ringan (Hb 10.2 g/dL) & Proteinuria 2+. Perlu konfirmasi DPJP Sp.OG.');

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState<LabAuditLog[]>([
    { id: 'LOG-01', timestamp: '2026-07-31 08:30', action: 'ORDER_CREATED', user: 'dr. Anisa Sp.OG', details: 'Order Lab CITO LAB-ORD-8801 untuk Ny. Siti Aminah (Hb & Protein Urine)', ipAddress: '192.168.1.22' },
    { id: 'LOG-02', timestamp: '2026-07-31 08:45', action: 'SAMPLE_COLLECTED', user: 'Rina S.Tr.Kes (ATLM)', details: 'Pengambilan Sampel Darah EDTA & Urine (Barcode: SMP-2026-0891)', ipAddress: '192.168.1.35' },
    { id: 'LOG-03', timestamp: '2026-07-31 10:20', action: 'DPJP_RELEASED', user: 'dr. Hendra Sp.PK', details: 'Validasi & Rilis Hasil Lab LAB-ORD-8803 (Golongan Darah Bayi Ny. Siti)', ipAddress: '192.168.1.18' },
  ]);

  const addAudit = (action: LabAuditLog['action'], details: string) => {
    setAuditLogs(prev => [
      {
        id: `LOG-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        action,
        user: 'Petugas Laboratorium / Dokter',
        details,
        ipAddress: '192.168.1.100',
      },
      ...prev,
    ]);
  };

  // Executive Dashboard Stats
  const stats = useMemo(() => {
    const todayOrders = orders.length + 18;
    const pendingSamples = orders.filter(o => o.status === 'Baru' || o.status === 'Diverifikasi').length;
    const processingSamples = orders.filter(o => o.status === 'Diproses').length;
    const pendingValidation = orders.filter(o => o.status === 'Validasi').length;
    const completedToday = orders.filter(o => o.status === 'Selesai').length + 14;
    const ancTests = 12;
    const deliveryTests = 8;
    const inpatientTests = 5;
    const newbornTests = 4;
    const kbTests = 3;

    return {
      todayOrders,
      pendingSamples,
      processingSamples,
      pendingValidation,
      completedToday,
      ancTests,
      deliveryTests,
      inpatientTests,
      newbornTests,
      kbTests,
    };
  }, [orders]);

  // Handlers
  const handleCreateNewOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrd: LabOrder = {
      id: `ORD-${Date.now()}`,
      orderNo: `LAB-ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().substring(0, 10),
      time: new Date().toTimeString().substring(0, 5),
      sourceModule: 'Poliklinik ANC',
      patientName: 'Ny. Dewi Kurniawati',
      rmNumber: 'RM-2026-0112',
      age: 32,
      gender: 'Perempuan',
      doctorName: 'dr. Anisa Sp.OG',
      priority: 'CITO (Darurat)',
      tests: [
        { testId: 'TEST-001', testName: 'Darah Lengkap (Hematologi Rutin)', price: 95000 },
      ],
      status: 'Baru',
      notes: 'Pemeriksaan rutin trimester 2.',
    };

    setOrders(prev => [newOrd, ...prev]);
    addAudit('ORDER_CREATED', `Order Lab Baru ${newOrd.orderNo} untuk ${newOrd.patientName}`);
    setIsNewOrderModalOpen(false);
    if (onShowToast) onShowToast('Order Lab Dibuat', `Order ${newOrd.orderNo} berhasil didaftarkan ke sistem LIS.`);
  };

  const handleCollectSample = (ord: LabOrder) => {
    const newBarcode = `SMP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newSamp: SampleRecord = {
      id: `SMP-${Date.now()}`,
      orderId: ord.id,
      orderNo: ord.orderNo,
      patientName: ord.patientName,
      sampleType: 'Darah EDTA / Serum',
      barcodeNumber: newBarcode,
      collectorName: 'Rina S.Tr.Kes (ATLM)',
      collectedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      sampleCondition: 'Baik & Cukup',
      notes: 'Sampel diambil sesuai SOP laboratorium.',
    };

    setSamples(prev => [newSamp, ...prev]);
    setOrders(prev =>
      prev.map(o => (o.id === ord.id ? { ...o, status: 'Diproses', sampleBarcode: newBarcode } : o))
    );

    addAudit('SAMPLE_COLLECTED', `Pengambilan Sampel ${ord.orderNo} Barcode: ${newBarcode}`);
    if (onShowToast) onShowToast('Sampel Berhasil Diambil', `Barcode ${newBarcode} telah di-generate dan siap ditempel pada vial.`);
  };

  const handleSaveResultAndSendValidation = () => {
    if (!selectedOrderForInput) return;

    const newResult: LabResultRecord = {
      id: `RES-${Date.now()}`,
      orderId: selectedOrderForInput.id,
      orderNo: selectedOrderForInput.orderNo,
      patientName: selectedOrderForInput.patientName,
      rmNumber: selectedOrderForInput.rmNumber,
      age: selectedOrderForInput.age,
      doctorName: selectedOrderForInput.doctorName,
      sourceModule: selectedOrderForInput.sourceModule,
      testDate: new Date().toISOString().replace('T', ' ').substring(0, 16),
      testItems: [
        { parameterId: 'PARAM-01', parameterName: 'Hemoglobin (Hb)', unit: 'g/dL', value: inputResultValues['PARAM-01'] || '10.2', normalRangeText: '11.0 - 16.5', flag: 'Rendah', notes: 'Rendah (Anemia Mild)' },
        { parameterId: 'PARAM-08', parameterName: 'Protein Urine', unit: 'Qualitative', value: inputResultValues['PARAM-08'] || 'Positif (2+)', normalRangeText: 'Negatif (-)', flag: 'Tinggi', notes: 'Proteinuria 2+' },
      ],
      impressionNotes: inputImpression,
      atlmName: 'Rina S.Tr.Kes (ATLM)',
      dpjpName: 'dr. Hendra Sp.PK (DPJP Lab)',
      status: 'Validasi DPJP',
    };

    setResults(prev => [newResult, ...prev]);
    setOrders(prev =>
      prev.map(o => (o.id === selectedOrderForInput.id ? { ...o, status: 'Validasi' } : o))
    );

    addAudit('RESULT_ENTERED', `Input Hasil Lab ${selectedOrderForInput.orderNo} & Dikirim ke DPJP`);
    setSelectedOrderForInput(null);
    if (onShowToast) onShowToast('Hasil Diinput', 'Hasil pemeriksaan lab telah tersimpan dan dikirim untuk validasi DPJP.');
  };

  const handleValidateAndRelease = (resId: string) => {
    setResults(prev =>
      prev.map(r => {
        if (r.id === resId) {
          return {
            ...r,
            status: 'Released',
            validatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
            digitalSignatureHash: `DS-LAB-${Math.floor(1000 + Math.random() * 9000)}-SHA256`,
          };
        }
        return r;
      })
    );

    addAudit('DPJP_RELEASED', `Validasi & Rilis Digital Result ${resId} oleh DPJP`);
    if (onShowToast) onShowToast('Hasil Lab Dirilis (Released)', 'Hasil lab telah divalidasi DPJP dan otomatis terhubung ke Rekam Medis EMR & Billing.');
  };

  return (
    <div id="view-laboratory" className="space-y-6 pb-16">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-indigo-950 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-teal-800/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/30 flex items-center gap-1">
                <FlaskConical className="w-3.5 h-3.5 text-teal-400" /> Sprint 16 Smart Laboratory Management
              </span>
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Compliance ISO 15189 & Kemenkes RME
              </span>
              <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/30 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> AI Clinical Laboratory Assistant
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Smart Laboratory Management & LIS Integration
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Pengelolaan Order Laboratorium Terintegrasi ANC, Persalinan, Ranap, Bayi Baru Lahir & KB, Pengambilan Sampel Barcode, Workflow Analisis, Dynamic Result Input, Validasi ATLM/DPJP & Digital Signature.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsNewOrderModalOpen(true)}
              className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-teal-600/30 transition-all flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" /> Order Lab Baru
            </button>
            <button
              onClick={() => setActiveTab('master-tests')}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Microscope className="w-4 h-4 text-emerald-400" /> Master Test & Parameter
            </button>
          </div>
        </div>
      </div>

      {/* Executive Metric Dashboard Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
        {[
          { label: 'Pemeriksaan Hari Ini', val: stats.todayOrders, icon: FlaskConical, color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/40' },
          { label: 'Sampel Menunggu', val: stats.pendingSamples, icon: Clock, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
          { label: 'Sampel Diproses', val: stats.processingSamples, icon: Activity, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
          { label: 'Hasil Belum Validasi', val: stats.pendingValidation, icon: AlertCircle, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
          { label: 'Hasil Selesai (Released)', val: stats.completedToday, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Lab Poli ANC', val: stats.ancTests, icon: User, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/40' },
          { label: 'Lab Persalinan (VK)', val: stats.deliveryTests, icon: Building2, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Lab Rawat Inap', val: stats.inpatientTests, icon: Layers, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
          { label: 'Lab Bayi Baru Lahir', val: stats.newbornTests, icon: Activity, color: 'text-orange-600 bg-orange-50 dark:bg-orange-950/40' },
          { label: 'Lab Poli KB', val: stats.kbTests, icon: FileText, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40' },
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

      {/* Main Laboratory Workflow Stepper */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-3 border-b border-slate-200 dark:border-slate-800 pb-2">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-teal-600" /> Standard Operating Procedure (SOP) Alur Pemeriksaan Laboratorium Clinic
          </h3>
          <span className="text-[11px] text-slate-400 font-mono">Integrated Barcode & Digital Signature LIS</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-9 gap-1.5 text-center">
          {[
            '1. Order Modul', '2. Verifikasi Lab', '3. Sampling & Barcode', '4. Analisis Lab',
            '5. Dynamic Input', '6. Review ATLM', '7. Validasi DPJP', '8. Digital Result', '9. Sync EMR'
          ].map((step, idx) => (
            <div key={idx} className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="text-[9px] font-bold text-slate-700 dark:text-slate-300 truncate">{step}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Navigation Sub-Tabs Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-800/50 p-1.5 scrollbar-none gap-1">
          {[
            { id: 'dashboard', label: '1. Dashboard Lab', icon: BarChart2 },
            { id: 'master-tests', label: '2. Master Test & Parameter', icon: Microscope },
            { id: 'orders', label: '3. Order Lab Terintegrasi', icon: FileText },
            { id: 'samples', label: '4. Pengambilan Sampel & Barcode', icon: Barcode },
            { id: 'lab-process', label: '5. Workflow & Input Hasil', icon: Activity },
            { id: 'validation', label: '6. Validasi ATLM & DPJP', icon: ShieldCheck },
            { id: 'results-print', label: '7. Hasil Lab Digital & Cetak', icon: Printer },
            { id: 'ai-assistant', label: '8. AI Lab Assistant', icon: Sparkles },
            { id: 'analytics', label: '9. Analitik & TAT', icon: TrendingUp },
            { id: 'reagents', label: '10. Reagen & Inventory Lab', icon: Boxes },
            { id: 'attachments', label: '11. Lampiran & Dokumen', icon: Paperclip },
            { id: 'audit-trail', label: '12. Audit Trail Log', icon: ShieldCheck },
            { id: 'api-docs', label: '13. Database & API Docs', icon: Database },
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

        {/* TAB 1: DASHBOARD LAB */}
        {activeTab === 'dashboard' && (
          <div className="p-5 space-y-6 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Overview & Visual Analytics Laboratorium Klinik
              </h3>
              <span className="text-[10px] text-slate-500 font-mono">Real-time Integration LIS Engine</span>
            </div>

            {/* Recharts Visual Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Chart 1: Daily Test Volume by Category */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-teal-600 dark:text-teal-400 text-xs flex items-center gap-1.5">
                  <BarChart2 className="w-4 h-4" /> Volume Pemeriksaan per Kategori (7 Hari Terakhir)
                </h4>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsBarChart data={[
                      { day: 'Sen', Hematologi: 24, Kimia: 12, Urinalisa: 18, Serologi: 10, Kehamilan: 15 },
                      { day: 'Sel', Hematologi: 28, Kimia: 15, Urinalisa: 20, Serologi: 12, Kehamilan: 18 },
                      { day: 'Rab', Hematologi: 32, Kimia: 18, Urinalisa: 22, Serologi: 14, Kehamilan: 20 },
                      { day: 'Kam', Hematologi: 26, Kimia: 14, Urinalisa: 19, Serologi: 11, Kehamilan: 16 },
                      { day: 'Jum', Hematologi: 35, Kimia: 20, Urinalisa: 25, Serologi: 16, Kehamilan: 22 },
                      { day: 'Sab', Hematologi: 40, Kimia: 22, Urinalisa: 28, Serologi: 18, Kehamilan: 25 },
                      { day: 'Ming', Hematologi: 18, Kimia: 8, Urinalisa: 12, Serologi: 6, Kehamilan: 10 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="day" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="Hematologi" fill="#0d9488" stackId="a" />
                      <Bar dataKey="Urinalisa" fill="#0284c7" stackId="a" />
                      <Bar dataKey="Serologi" fill="#16a34a" stackId="a" />
                      <Bar dataKey="Kehamilan" fill="#e11d48" stackId="a" />
                    </RechartsBarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2: TAT Compliance & Turnaround Time */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> Rata-Rata Turnaround Time (TAT Dalam Menit)
                </h4>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      { cat: 'Hematologi', target: 30, actual: 24 },
                      { cat: 'Kimia Klinik', target: 30, actual: 22 },
                      { cat: 'Urinalisa', target: 25, actual: 18 },
                      { cat: 'Serologi', target: 45, actual: 35 },
                      { cat: 'Kehamilan', target: 15, actual: 10 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="cat" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="target" name="Target SPM (Mnt)" stroke="#94a3b8" strokeDasharray="5 5" />
                      <Line type="monotone" dataKey="actual" name="Capaian Realisasi (Mnt)" stroke="#059669" strokeWidth={2.5} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Quick Pending Orders Strip */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-500" /> Order Laboratorium Aktif Membutuhkan Respon
              </h4>
              <div className="space-y-2">
                {orders.map(ord => (
                  <div key={ord.id} className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-teal-600">{ord.orderNo}</span>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold ${
                          ord.priority.includes('CITO') ? 'bg-rose-100 text-rose-800 animate-pulse' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {ord.priority}
                        </span>
                        <span className="text-[10px] text-slate-400">Modul: {ord.sourceModule}</span>
                      </div>
                      <h5 className="font-bold text-slate-800 dark:text-slate-200 text-xs">{ord.patientName} ({ord.rmNumber})</h5>
                      <p className="text-[10px] text-slate-500">Pemeriksaan: {ord.tests.map(t => t.testName).join(', ')}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded-lg text-[10px] font-bold">
                        {ord.status}
                      </span>
                      {ord.status === 'Baru' && (
                        <button
                          onClick={() => handleCollectSample(ord)}
                          className="px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-lg text-[10px]"
                        >
                          Ambil Sampel
                        </button>
                      )}
                      {ord.status === 'Diproses' && (
                        <button
                          onClick={() => {
                            setSelectedOrderForInput(ord);
                            setActiveTab('lab-process');
                          }}
                          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-[10px]"
                        >
                          Input Hasil
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MASTER TEST & PARAMETER */}
        {activeTab === 'master-tests' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Master Katalog Pemeriksaan & Parameter Laboratorium
                </h3>
                <p className="text-[11px] text-slate-500">
                  Definisi nilai rujukan normal, satuan, batas nilai kritis, sampel, dan tarif pemeriksaan.
                </p>
              </div>

              <button
                onClick={() => setIsNewMasterModalOpen(true)}
                className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-teal-600/20"
              >
                <PlusCircle className="w-4 h-4" /> Tambah Master Test
              </button>
            </div>

            {/* Test Cards List */}
            <div className="space-y-4">
              {masters.map(m => (
                <div key={m.id} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-teal-600">{m.code}</span>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">{m.name}</h4>
                      <p className="text-[10px] text-slate-500">
                        Kategori: <strong>{m.category}</strong> | Jenis Sampel: <strong>{m.sampleType}</strong> | TAT: <strong>{m.tatMinutes} Menit</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-teal-600 font-extrabold text-sm">Rp {m.price.toLocaleString()}</span>
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded text-[9px] font-bold">Aktif</span>
                    </div>
                  </div>

                  {/* Parameters Sub-table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[11px]">
                      <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold">
                        <tr>
                          <th className="p-2">Nama Parameter</th>
                          <th className="p-2">Satuan</th>
                          <th className="p-2">Nilai Rujukan Normal</th>
                          <th className="p-2">Metode Referensi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {m.parameters.map(p => (
                          <tr key={p.id}>
                            <td className="p-2 font-bold text-slate-800 dark:text-slate-200">{p.parameterName}</td>
                            <td className="p-2 font-mono">{p.unit}</td>
                            <td className="p-2 text-emerald-600 font-bold">{p.normalRangeText}</td>
                            <td className="p-2 text-slate-400 italic">{p.methodReference}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ORDER LAB TERINTEGRASI */}
        {activeTab === 'orders' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Daftar Permintaan Order Laboratorium Terintegrasi
                </h3>
                <p className="text-[11px] text-slate-500">
                  Daftar order dari Poliklinik ANC, VK Persalinan, Rawat Inap Ibu, Bayi Baru Lahir, & Poli KB.
                </p>
              </div>

              <button
                onClick={() => setIsNewOrderModalOpen(true)}
                className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl flex items-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4" /> Order Manual
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                  <tr>
                    <th className="p-3">No Order & Tgl</th>
                    <th className="p-3">Pasien & No RM</th>
                    <th className="p-3">Asal Modul / Dokter</th>
                    <th className="p-3">Prioritas</th>
                    <th className="p-3">Pemeriksaan</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {orders.map(o => (
                    <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-mono font-bold text-teal-600">
                        {o.orderNo}
                        <span className="block text-[10px] text-slate-400 font-normal">{o.date} {o.time}</span>
                      </td>
                      <td className="p-3 font-bold text-slate-900 dark:text-slate-100">
                        {o.patientName}
                        <span className="block text-[10px] text-slate-500">{o.rmNumber} ({o.age} thn)</span>
                      </td>
                      <td className="p-3">
                        <strong className="block text-slate-800 dark:text-slate-200">{o.sourceModule}</strong>
                        <span className="text-[10px] text-slate-400">{o.doctorName}</span>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          o.priority.includes('CITO') ? 'bg-rose-100 text-rose-800 animate-pulse' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {o.priority}
                        </span>
                      </td>
                      <td className="p-3">
                        {o.tests.map(t => t.testName).join(', ')}
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded text-[10px] font-extrabold">
                          {o.status}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1">
                        {o.status === 'Baru' && (
                          <button
                            onClick={() => handleCollectSample(o)}
                            className="px-2.5 py-1 bg-teal-600 text-white font-bold rounded-lg text-[10px]"
                          >
                            Ambil Sampel
                          </button>
                        )}
                        {o.status === 'Diproses' && (
                          <button
                            onClick={() => {
                              setSelectedOrderForInput(o);
                              setActiveTab('lab-process');
                            }}
                            className="px-2.5 py-1 bg-indigo-600 text-white font-bold rounded-lg text-[10px]"
                          >
                            Input Hasil
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: SAMPLING & BARCODE */}
        {activeTab === 'samples' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Pengambilan Sampel & Thermal Barcode Label Generator
                </h3>
                <p className="text-[11px] text-slate-500">
                  Pencetakan label barcode otomatis untuk spesimen darah, urine, & swab.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {samples.map(s => (
                <div key={s.id} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                    <div>
                      <span className="font-mono text-teal-600 font-bold text-xs">{s.barcodeNumber}</span>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">{s.patientName}</h4>
                      <p className="text-[10px] text-slate-500">Order: {s.orderNo}</p>
                    </div>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded text-[9px] font-bold">
                      {s.sampleCondition}
                    </span>
                  </div>

                  {/* Thermal Label Visualizer */}
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 font-mono text-[10px] space-y-1">
                    <div className="font-bold text-center border-b border-slate-300 pb-1">KLINIK BIDAN & RUMAH BERSALIN LIS</div>
                    <div className="flex justify-between">
                      <span>{s.patientName}</span>
                      <span>{s.sampleType}</span>
                    </div>
                    <div className="text-center font-extrabold text-sm tracking-widest text-teal-600 py-1">
                      ||||||| | ||||| ||||||| {s.barcodeNumber}
                    </div>
                    <div className="flex justify-between text-[9px] text-slate-500">
                      <span>Petugas: {s.collectorName}</span>
                      <span>{s.collectedAt}</span>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => {
                        if (onShowToast) onShowToast('Label Barcode Dicetak', `Label ${s.barcodeNumber} telah dikirim ke printer thermal.`);
                      }}
                      className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold rounded-lg flex items-center gap-1 text-[11px]"
                    >
                      <Printer className="w-3.5 h-3.5" /> Cetak Thermal Label
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: WORKFLOW & DYNAMIC INPUT HASIL */}
        {activeTab === 'lab-process' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Dynamic Result Entry & Diagnostic Flagging Form
              </h3>
              <p className="text-[11px] text-slate-500">
                Input hasil analisis laboratorium dengan autokalkulasi flag Normal / Rendah / Tinggi / Kritis.
              </p>
            </div>

            {selectedOrderForInput ? (
              <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div>
                    <span className="font-mono text-teal-600 font-bold">{selectedOrderForInput.orderNo}</span>
                    <h4 className="font-bold text-base text-slate-900 dark:text-slate-100">{selectedOrderForInput.patientName} ({selectedOrderForInput.rmNumber})</h4>
                    <p className="text-[11px] text-slate-500">Dokter Pengirim: {selectedOrderForInput.doctorName} | Modul: {selectedOrderForInput.sourceModule}</p>
                  </div>

                  <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-xl font-bold text-xs">
                    {selectedOrderForInput.priority}
                  </span>
                </div>

                {/* Input Fields Grid */}
                <div className="space-y-3">
                  <h5 className="font-bold text-slate-800 dark:text-slate-200 text-xs">Pemeriksaan Hematologi & Urinalisa</h5>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                      <label className="block font-bold text-slate-700 dark:text-slate-300">Hemoglobin (Hb)</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={inputResultValues['PARAM-01'] || ''}
                          onChange={e => setInputResultValues({ ...inputResultValues, 'PARAM-01': e.target.value })}
                          className="w-32 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-bold"
                          placeholder="11.0 - 16.5"
                        />
                        <span className="font-mono font-bold text-slate-500">g/dL</span>
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-bold text-[10px]">Rendah (10.2)</span>
                      </div>
                    </div>

                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                      <label className="block font-bold text-slate-700 dark:text-slate-300">Protein Urine</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={inputResultValues['PARAM-08'] || ''}
                          onChange={e => setInputResultValues({ ...inputResultValues, 'PARAM-08': e.target.value })}
                          className="w-32 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-bold"
                          placeholder="Negatif (-)"
                        />
                        <span className="font-mono font-bold text-slate-500">Qualitative</span>
                        <span className="px-2 py-0.5 bg-rose-100 text-rose-800 rounded font-bold text-[10px]">Tinggi (2+)</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Catatan & Impresi Analisis ATLM</label>
                    <textarea
                      rows={2}
                      value={inputImpression}
                      onChange={e => setInputImpression(e.target.value)}
                      className="w-full p-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      onClick={() => setSelectedOrderForInput(null)}
                      className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold rounded-xl"
                    >
                      Batal
                    </button>
                    <button
                      onClick={handleSaveResultAndSendValidation}
                      className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl flex items-center gap-1.5"
                    >
                      <Send className="w-4 h-4" /> Simpan & Kirim ke Validasi DPJP
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 space-y-2">
                <FlaskConical className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="font-bold">Pilih Order Dari Tab 'Order Lab Terintegrasi' Untuk Mulai Input Hasil</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 6: VALIDASI ATLM & DPJP */}
        {activeTab === 'validation' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Validasi Hasil & Digital Signature DPJP Laboratorium
              </h3>
              <p className="text-[11px] text-slate-500">
                Persetujuan hasil oleh Dokter Penanggung Jawab Laboratorium (DPJP) sebelum rilis ke EMR.
              </p>
            </div>

            <div className="space-y-4">
              {results.map(r => (
                <div key={r.id} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                    <div>
                      <span className="font-mono text-teal-600 font-bold">{r.orderNo}</span>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">{r.patientName} ({r.rmNumber})</h4>
                      <p className="text-[10px] text-slate-500">Diinput Oleh: {r.atlmName} | DPJP: {r.dpjpName}</p>
                    </div>

                    <span className={`px-3 py-1 rounded-xl font-bold text-xs ${
                      r.status === 'Released' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {r.status}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {r.testItems.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl">
                        <div>
                          <strong className="block text-slate-800 dark:text-slate-200">{item.parameterName}</strong>
                          <span className="text-[10px] text-slate-400">Rujukan: {item.normalRangeText} {item.unit}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-extrabold text-sm text-teal-600">{item.value}</span>
                          <span className={`block text-[9px] font-bold ${item.flag === 'Normal' ? 'text-emerald-600' : 'text-rose-600'}`}>
                            Flag: {item.flag}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {r.status !== 'Released' && (
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        onClick={() => handleValidateAndRelease(r.id)}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center gap-1.5"
                      >
                        <ShieldCheck className="w-4 h-4" /> Tanda Tangan Digital & Rilis (Release)
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: HASIL LAB DIGITAL & CETAK */}
        {activeTab === 'results-print' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Digital Result Viewer & Printable Laboratory Report
                </h3>
                <p className="text-[11px] text-slate-500">
                  Format resmi cetak hasil laboratorium sesuai standar Akreditasi Klinik Kemenkes RI.
                </p>
              </div>

              <button
                onClick={() => {
                  if (onShowToast) onShowToast('Hasil Lab Dicetak', 'Dokumen hasil laboratorium resmi telah dikirim ke printer PDF.');
                }}
                className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" /> Cetak Hasil Lab (PDF)
              </button>
            </div>

            {/* Printable Report Card Canvas */}
            <div className="p-6 bg-white text-slate-900 rounded-2xl border border-slate-300 shadow-md font-sans space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between border-b-2 border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-black text-slate-900 uppercase tracking-wide font-serif">KLINIK BIDAN & RUMAH BERSALIN UTAMA</h2>
                  <p className="text-[11px] text-slate-600">Jl. Kesehatan No. 123, Jakarta • Telp: (021) 555-8899 • Email: lab@klinikbidan.co.id</p>
                  <p className="text-[10px] text-slate-500">Izin Operasional Lab Klinik: 440/123/DISKES/2026</p>
                </div>
                <div className="text-right">
                  <span className="px-3 py-1 bg-teal-800 text-white font-extrabold text-xs rounded uppercase">HASIL LABORATORIUM</span>
                  <div className="text-[10px] text-slate-500 mt-1 font-mono">LAB-ORD-8803</div>
                </div>
              </div>

              {/* Patient Meta Table */}
              <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                <div>
                  <table className="w-full">
                    <tbody>
                      <tr><td className="font-bold text-slate-500 w-28">Nama Pasien</td><td>: <strong>By. Ny. Siti Aminah (BBL)</strong></td></tr>
                      <tr><td className="font-bold text-slate-500">No. Rekam Medis</td><td>: <strong>RM-2026-0119</strong></td></tr>
                      <tr><td className="font-bold text-slate-500">Usia / J. Kelamin</td><td>: 1 Hari / Laki-laki</td></tr>
                    </tbody>
                  </table>
                </div>

                <div>
                  <table className="w-full">
                    <tbody>
                      <tr><td className="font-bold text-slate-500 w-28">Dokter Pengirim</td><td>: dr. Budi Sp.A</td></tr>
                      <tr><td className="font-bold text-slate-500">Asal Ruangan</td><td>: Ruang Bayi / NICU</td></tr>
                      <tr><td className="font-bold text-slate-500">Tgl & Jam Hasil</td><td>: 31 Juli 2026 10:20 WIB</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Test Results Table */}
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-800 text-white font-bold">
                    <th className="p-2.5">Pemeriksaan</th>
                    <th className="p-2.5">Hasil</th>
                    <th className="p-2.5">Satuan</th>
                    <th className="p-2.5">Nilai Rujukan Normal</th>
                    <th className="p-2.5">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-300">
                  <tr>
                    <td className="p-2.5 font-bold">Golongan Darah ABO & Rhesus</td>
                    <td className="p-2.5 font-extrabold text-teal-800">Golongan O, Rhesus (+)</td>
                    <td className="p-2.5 font-mono">Tipe</td>
                    <td className="p-2.5">A / B / AB / O</td>
                    <td className="p-2.5 text-emerald-700 font-bold">Normal</td>
                  </tr>
                </tbody>
              </table>

              {/* Impression */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                <strong className="block text-slate-700 mb-1">Catatan & Catatan Analisis DPJP Lab:</strong>
                <p className="text-slate-600">Hasil tes golongan darah bayi menunjukkan O Rhesus Positif (+). Sampel serum jernih, bebas ikterik.</p>
              </div>

              {/* Signatures Footer */}
              <div className="grid grid-cols-2 gap-8 text-center pt-4 text-xs border-t border-slate-300">
                <div>
                  <p className="text-slate-500">Petugas Analis (ATLM)</p>
                  <div className="h-12 flex items-center justify-center font-serif text-slate-400 italic font-bold">
                    [ Digital Signed ATLM ]
                  </div>
                  <strong className="block text-slate-800">Rina S.Tr.Kes</strong>
                  <span className="text-[10px] text-slate-400 font-mono">STR: 123984029384</span>
                </div>

                <div>
                  <p className="text-slate-500">Dokter Penanggung Jawab Lab</p>
                  <div className="h-12 flex items-center justify-center font-serif text-teal-800 font-extrabold">
                    [ DS-SHA256-VALIDATED ]
                  </div>
                  <strong className="block text-slate-800">dr. Hendra Sp.PK</strong>
                  <span className="text-[10px] text-slate-400 font-mono">SIP: 440/992/SIP/2026</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: AI LAB ASSISTANT */}
        {activeTab === 'ai-assistant' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-600" /> AI Clinical Laboratory Decision Assistant
              </h3>
              <p className="text-[11px] text-slate-500">
                Analisis otomatis hasil abnormal laboratorium kebidanan, skrining anemia, preeklamsia, & infeksi neonatal.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-teal-50 dark:bg-teal-950/30 rounded-2xl border border-teal-200 dark:border-teal-800 space-y-3">
                <div className="flex items-center gap-2 text-teal-800 dark:text-teal-200 font-bold">
                  <AlertTriangle className="w-4 h-4 text-amber-500" /> Deteksi Anemia Gestasional Trimester 3
                </div>
                <p className="text-slate-700 dark:text-slate-300">
                  Kombinasi <strong>Hb 10.2 g/dL</strong> pada Ny. Siti Aminah mengindikasikan Anemia Gestasional Ringan. Rekomendasi AI: Tambahkan suplementasi Tablet Tambah Darah (Fe 60mg) 2x1 hari & evaluasi ulang pasca persalinan.
                </p>
              </div>

              <div className="p-4 bg-rose-50 dark:bg-rose-950/30 rounded-2xl border border-rose-200 dark:border-rose-800 space-y-3">
                <div className="flex items-center gap-2 text-rose-800 dark:text-rose-200 font-bold">
                  <AlertCircle className="w-4 h-4 text-rose-600" /> Alert Preeklamsia: Proteinuria 2+
                </div>
                <p className="text-slate-700 dark:text-slate-300">
                  Protein urine positif 2+ disertai TD 140/90 mmHg berisiko tinggi Preeklamsia Sedang-Berat. AI menyarankan pemberian Profilaksis MgSO4 40% & persiapan rujukan rawat inap VK.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 9: ANALYTICS & TAT */}
        {activeTab === 'analytics' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Dashboard Analitik Kinerja & Turnaround Time (TAT)
              </h3>
              <p className="text-[11px] text-slate-500">
                Metrik produktivitas petugas laboratorium, pendapatan tarif tes, & tingkat kepatuhan waktu rilis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">Rata-Rata Waktu Rilis (TAT)</h4>
                <div className="text-2xl font-black text-teal-600">22 Menit</div>
                <p className="text-[10px] text-slate-400">Target Standar SPM: ≤ 30 Menit</p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">Pendapatan Lab Bulan Ini</h4>
                <div className="text-2xl font-black text-emerald-600">Rp 28.5M</div>
                <p className="text-[10px] text-slate-400">Pertumbuhan +18.4% MoM</p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">Pemeriksaan Paling BANYAK</h4>
                <div className="text-lg font-bold text-indigo-600">Darah Lengkap & Protein Urine</div>
                <p className="text-[10px] text-slate-400">Porsi 62% Total Order</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 10: REAGEN & INVENTORY LAB */}
        {activeTab === 'reagents' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Manajemen Stok Reagen & Cold Chain Laboratory Supplies
              </h3>
              <p className="text-[11px] text-slate-500">
                Pengawasan stok strip dipstick, larutan reagen hematologi, & tabung EDTA.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                  <tr>
                    <th className="p-3">Nama Reagen / BMHP</th>
                    <th className="p-3">Kategori Storage</th>
                    <th className="p-3">Stok Sisa</th>
                    <th className="p-3">Suhu Simpan</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {[
                    { name: 'Reagen Diluent Hematologi 20L', cat: 'Reagen Cair', stock: '4 Galon', temp: 'Suhu Ruangan (15-25°C)', status: 'Aman' },
                    { name: 'Strip Dipstick Protein Urine 100s', cat: 'Consumable', stock: '12 Botol', temp: 'Sejuk (8-15°C)', status: 'Aman' },
                    { name: 'Kit HBsAg Rapid Test 25s', cat: 'Rapid Kit', stock: '2 Box (Menipis)', temp: 'Cold Chain (2-8°C)', status: 'Menipis' },
                    { name: 'Tabung Vacuum EDTA Ungu 3ml', cat: 'Tabung Sampel', stock: '450 Pcs', temp: 'Suhu Ruangan', status: 'Aman' },
                  ].map((r, i) => (
                    <tr key={i}>
                      <td className="p-3 font-bold text-slate-900 dark:text-slate-100">{r.name}</td>
                      <td className="p-3">{r.cat}</td>
                      <td className="p-3 font-bold">{r.stock}</td>
                      <td className="p-3 text-cyan-600 font-mono">{r.temp}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${r.status === 'Aman' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 11: LAMPIRAN & DOKUMEN */}
        {activeTab === 'attachments' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Dokumen Pendukung, Foto Mikroskop & Spesimen
              </h3>
              <p className="text-[11px] text-slate-500">
                Penyimpanan foto hasil mikroskopik preparat darah tepi & dokumen pengantar rujukan.
              </p>
            </div>

            <div className="p-8 text-center text-slate-500 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
              <Upload className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="font-bold">Unggah Foto Mikroskop / Lampiran Rujukan Spesimen</p>
              <button
                onClick={() => {
                  if (onShowToast) onShowToast('File Diunggah', 'Lampiran foto spesimen berhasil disimpan ke server RME.');
                }}
                className="px-4 py-2 bg-teal-600 text-white font-bold rounded-xl text-xs"
              >
                Pilih Dokumen / Foto
              </button>
            </div>
          </div>
        )}

        {/* TAB 12: AUDIT TRAIL LOG */}
        {activeTab === 'audit-trail' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Audit Trail Log & Digital Tracking Security
              </h3>
              <p className="text-[11px] text-slate-500">
                Pencatatan lengkap jejak aktivitas order, sampling, input hasil, & validasi rilis.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                  <tr>
                    <th className="p-3">Waktu Log</th>
                    <th className="p-3">Aksi</th>
                    <th className="p-3">User & IP</th>
                    <th className="p-3">Detail Rincian Aktivitas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {auditLogs.map(log => (
                    <tr key={log.id}>
                      <td className="p-3 font-mono text-slate-500">{log.timestamp}</td>
                      <td className="p-3 font-bold text-teal-600">{log.action}</td>
                      <td className="p-3">
                        <strong className="block text-slate-800 dark:text-slate-200">{log.user}</strong>
                        <span className="text-[10px] text-slate-400 font-mono">{log.ipAddress}</span>
                      </td>
                      <td className="p-3 text-slate-700 dark:text-slate-300">{log.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 13: DATABASE & API DOCS */}
        {activeTab === 'api-docs' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Database Schema Foundation & API Abstraction Layer
              </h3>
              <p className="text-[11px] text-slate-500">
                Struktur arsitektur LIS REST Endpoints (`/laboratory/*`) dan korelasi database multi-tenant.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-[11px]">
              <div className="p-4 bg-slate-900 text-slate-200 rounded-2xl space-y-2">
                <h4 className="text-teal-400 font-bold border-b border-slate-800 pb-1">API Endpoints Schemas</h4>
                <p>• GET  /laboratory/master - List catalog tests</p>
                <p>• POST /laboratory/order - Receive lab order</p>
                <p>• POST /laboratory/sample - Record sample barcode</p>
                <p>• PUT  /laboratory/result - Dynamic result entry</p>
                <p>• POST /laboratory/validation - DPJP Sign release</p>
              </div>

              <div className="p-4 bg-slate-900 text-slate-200 rounded-2xl space-y-2">
                <h4 className="text-emerald-400 font-bold border-b border-slate-800 pb-1">Database Multi-Tenant Schemas</h4>
                <p>• Table: lab_masters (uuid, tenant_id, branch_id)</p>
                <p>• Table: lab_orders (uuid, patient_id, status)</p>
                <p>• Table: lab_samples (uuid, barcode_no, collected_at)</p>
                <p>• Table: lab_results (uuid, validated_by, hash_sig)</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MODAL 1: NEW LAB ORDER MODAL */}
      {isNewOrderModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 max-w-lg w-full border border-slate-200 dark:border-slate-800 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 font-serif">Buat Permintaan Order Laboratorium Manual</h3>
              <button onClick={() => setIsNewOrderModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNewOrder} className="space-y-3">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Pilih Pasien</label>
                <select className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold">
                  <option>Ny. Dewi Kurniawati (RM-2026-0112)</option>
                  <option>Ny. Siti Aminah (RM-2026-0045)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Asal Modul Permintaan</label>
                <select className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold">
                  <option>Poliklinik ANC</option>
                  <option>Persalinan (VK)</option>
                  <option>Rawat Inap Ibu</option>
                  <option>Bayi Baru Lahir</option>
                  <option>Poli KB</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Pilih Paket Pemeriksaan</label>
                <div className="space-y-1.5 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                  <label className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
                    <input type="checkbox" defaultChecked className="rounded text-teal-600" />
                    Darah Lengkap (Hematologi Rutin) - Rp 95.000
                  </label>
                  <label className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
                    <input type="checkbox" className="rounded text-teal-600" />
                    Triple Elimination Skrining - Rp 180.000
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewOrderModalOpen(false)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl"
                >
                  Simpan Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default LaboratoryView;

import React, { useState, useMemo } from 'react';
import {
  Pill,
  PlusCircle,
  AlertTriangle,
  Search,
  PackageCheck,
  Syringe,
  Boxes,
  Building2,
  FileText,
  ShoppingCart,
  Truck,
  RotateCcw,
  ClipboardList,
  Barcode,
  Thermometer,
  Sparkles,
  BarChart2,
  Printer,
  ShieldCheck,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowRightLeft,
  ChevronRight,
  Filter,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  User,
  Calendar,
  DollarSign,
  TrendingUp,
  Tag,
  Layers,
  FileCheck,
  CheckSquare,
  Paperclip,
  Activity,
  Send,
  HelpCircle,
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

import { InventoryItem, NavView } from '../types';

interface PharmacyViewProps {
  inventory?: InventoryItem[];
  onAddInventoryItem?: (item: InventoryItem) => void;
  onNavigate?: (view: NavView) => void;
  onShowToast?: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

// Data Interfaces
export interface ExtendedMedicine {
  id: string;
  code: string;
  barcode: string;
  name: string;
  genericName: string;
  brandName: string;
  category: 'Antibiotik' | 'Analgesik' | 'Vitamin' | 'Hormonal' | 'Cairan Infus' | 'Vaksin' | 'Alat Kesehatan' | 'BMHP' | 'Lainnya';
  dosageForm: 'Tablet' | 'Sirup' | 'Injeksi / Ampul' | 'Kapsul' | 'Salep / Krim' | 'Suppositoria' | 'Infus' | 'Vial Vaksin';
  unit: 'Tablet' | 'Botol' | 'Ampul' | 'Vial' | 'Pcs' | 'Box' | 'Kolf';
  dosageStrength: string;
  manufacturer: string;
  primarySupplier: string;
  purchasePrice: number;
  sellingPrice: number;
  minStock: number;
  maxStock: number;
  safetyStock: number;
  totalStock: number;
  status: 'Ready' | 'Low Stock' | 'Out of Stock' | 'Expired';
  imageUrl?: string;
  storageTemp: 'Suhu Ruangan (15-25°C)' | 'Dingin / Cold Chain (2-8°C)' | 'Sejuk (8-15°C)';
  fastMoving: boolean;
}

export interface InventoryBatch {
  id: string;
  medicineId: string;
  medicineName: string;
  batchNumber: string;
  warehouse: 'Gudang Pusat' | 'Gudang Farmasi Utama' | 'Gudang Rawat Inap (Ranap)' | 'Gudang VK / Kamar Bersalin';
  rackLocation: string;
  quantity: number;
  expiryDate: string;
  manufactureDate: string;
  status: 'Aman' | 'Menipis' | 'Hampir Kedaluwarsa' | 'Kedaluwarsa' | 'Karantina';
}

export interface EPrescriptionItem {
  medicineId: string;
  medicineName: string;
  dose: string;
  frequency: string;
  route: string;
  quantity: number;
  unit: string;
  instruction: string;
  batchSelected?: string;
}

export interface EPrescription {
  id: string;
  prescriptionNo: string;
  date: string;
  time: string;
  sourceModule: 'Rawat Jalan' | 'Poli ANC' | 'Persalinan (VK)' | 'Rawat Inap Ibu' | 'Bayi Baru Lahir' | 'Poli KB' | 'UGD / Emergensi';
  patientName: string;
  rmNumber: string;
  age: number;
  doctorName: string;
  items: EPrescriptionItem[];
  status: 'Menunggu' | 'Diverifikasi' | 'Diproses' | 'Siap Diambil' | 'Diserahkan';
  allergiesNote?: string;
  drugInteractionAlert?: string;
}

export interface SupplierMaster {
  id: string;
  code: string;
  name: string;
  npwp: string;
  phone: string;
  email: string;
  address: string;
  picName: string;
  leadTimeDays: number;
  rating: number; // 1-5
}

export interface PurchaseOrderItem {
  medicineId: string;
  medicineName: string;
  qtyRequested: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  date: string;
  supplierId: string;
  supplierName: string;
  warehouseDestination: string;
  items: PurchaseOrderItem[];
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  grandTotal: number;
  status: 'Draft' | 'Dipesan (PO)' | 'Diterima Sebagian' | 'Lengkap (Receipt)' | 'Invoiced' | 'Selesai';
  notes?: string;
}

export interface ReturnRecord {
  id: string;
  returnNo: string;
  date: string;
  returnType: 'Retur Ke Supplier' | 'Retur Pasien / Rawat Inap';
  targetName: string; // Supplier or Patient Name
  medicineName: string;
  batchNumber: string;
  quantity: number;
  unit: string;
  reason: 'Kedaluwarsa' | 'Kemasan Rusak' | 'Salah Obat' | 'Kelebihan Dosis' | 'Penghentian Terapi';
  status: 'Disetujui' | 'Menunggu Approval' | 'Selesai';
}

export interface StockOpnameRecord {
  id: string;
  opnameNo: string;
  date: string;
  warehouse: string;
  medicineName: string;
  batchNumber: string;
  systemStock: number;
  physicalStock: number;
  difference: number;
  notes: string;
  adjustedBy: string;
  status: 'Matching' | 'Selisih (Perlu Approval)' | 'Disetujui & Adjusted';
}

export interface PharmacyAuditLog {
  id: string;
  timestamp: string;
  action: 'STOK_MASUK' | 'STOK_KELUAR' | 'DISPENSING' | 'PEMBELIAN_PO' | 'RETUR' | 'STOCK_TRANSFER' | 'STOCK_OPNAME';
  user: string;
  details: string;
  ipAddress: string;
}

// Initial Mock Datasets
const INITIAL_MEDICINES: ExtendedMedicine[] = [
  {
    id: 'MED-001',
    code: 'OKS-10IU',
    barcode: '8991234560012',
    name: 'Oksitosin Injeksi 10 IU/mL',
    genericName: 'Oxytocin',
    brandName: 'Indocin Oxytocin / Santocyn',
    category: 'Hormonal',
    dosageForm: 'Injeksi / Ampul',
    unit: 'Ampul',
    dosageStrength: '10 IU / 1 mL',
    manufacturer: 'PT Ethica Industri Farmasi',
    primarySupplier: 'PT Kimia Farma Trading & Distribution',
    purchasePrice: 12500,
    sellingPrice: 18000,
    minStock: 50,
    maxStock: 300,
    safetyStock: 30,
    totalStock: 140,
    status: 'Ready',
    storageTemp: 'Sejuk (8-15°C)',
    fastMoving: true,
  },
  {
    id: 'MED-002',
    code: 'MGS-40PCT',
    barcode: '8991234560029',
    name: 'Magnesium Sulfat (MgSO4) 40% Injeksi',
    genericName: 'Magnesium Sulfate',
    brandName: 'Otsuka MgSO4 40%',
    category: 'Analgesik',
    dosageForm: 'Injeksi / Ampul',
    unit: 'Ampul',
    dosageStrength: '40% / 25 mL',
    manufacturer: 'PT Otsuka Indonesia',
    primarySupplier: 'PT Bina San Prima',
    purchasePrice: 28000,
    sellingPrice: 38000,
    minStock: 20,
    maxStock: 100,
    safetyStock: 10,
    totalStock: 18,
    status: 'Low Stock',
    storageTemp: 'Suhu Ruangan (15-25°C)',
    fastMoving: true,
  },
  {
    id: 'MED-003',
    code: 'TTD-60MG',
    barcode: '8991234560036',
    name: 'Tablet Tambah Darah (TTD) Kombinasi Fe + Asam Folat',
    genericName: 'Ferrous Fumarate 60mg + Folic Acid 0.4mg',
    brandName: 'Sangobion / Tablet Fe Generik',
    category: 'Vitamin',
    dosageForm: 'Tablet',
    unit: 'Tablet',
    dosageStrength: 'Fe 60mg + Folat 400mcg',
    manufacturer: 'PT Phapros Tbk',
    primarySupplier: 'PT Rajawali Nusindo',
    purchasePrice: 800,
    sellingPrice: 1500,
    minStock: 500,
    maxStock: 3000,
    safetyStock: 300,
    totalStock: 1850,
    status: 'Ready',
    storageTemp: 'Suhu Ruangan (15-25°C)',
    fastMoving: true,
  },
  {
    id: 'MED-004',
    code: 'VAK-HB0',
    barcode: '8991234560043',
    name: 'Vaksin Hepatitis B Rekombinan (HB0 / Uniject)',
    genericName: 'Hepatitis B Vaccine',
    brandName: 'Bio Farma Hepatitis B Uniject',
    category: 'Vaksin',
    dosageForm: 'Vial Vaksin',
    unit: 'Vial',
    dosageStrength: '0.5 mL Uniject Premix',
    manufacturer: 'PT Bio Farma (Persero)',
    primarySupplier: 'Dinas Kesehatan / PBF Resmi Bio Farma',
    purchasePrice: 45000,
    sellingPrice: 65000,
    minStock: 30,
    maxStock: 150,
    safetyStock: 15,
    totalStock: 62,
    status: 'Ready',
    storageTemp: 'Dingin / Cold Chain (2-8°C)',
    fastMoving: true,
  },
  {
    id: 'MED-005',
    code: 'AMX-500MG',
    barcode: '8991234560050',
    name: 'Amoxicillin Trihydrate 500mg Kaplet',
    genericName: 'Amoxicillin',
    brandName: 'Amoxsan / Amoxicillin Generik',
    category: 'Antibiotik',
    dosageForm: 'Tablet',
    unit: 'Tablet',
    dosageStrength: '500 mg',
    manufacturer: 'PT Dexa Medica',
    primarySupplier: 'PT Mensa Binasukses',
    purchasePrice: 1200,
    sellingPrice: 2000,
    minStock: 200,
    maxStock: 1000,
    safetyStock: 100,
    totalStock: 820,
    status: 'Ready',
    storageTemp: 'Suhu Ruangan (15-25°C)',
    fastMoving: false,
  },
  {
    id: 'MED-006',
    code: 'DPO-150MG',
    barcode: '8991234560067',
    name: 'Depo-Provera (Suntik KB 3 Bulan)',
    genericName: 'Medroxyprogesterone Acetate',
    brandName: 'Triclofem / Depo-Geston',
    category: 'Hormonal',
    dosageForm: 'Injeksi / Ampul',
    unit: 'Vial',
    dosageStrength: '150 mg / 3 mL',
    manufacturer: 'PT Pfizer / Kalbe Farma',
    primarySupplier: 'PT Enseval Putera Megatrading',
    purchasePrice: 18000,
    sellingPrice: 30000,
    minStock: 40,
    maxStock: 200,
    safetyStock: 20,
    totalStock: 95,
    status: 'Ready',
    storageTemp: 'Suhu Ruangan (15-25°C)',
    fastMoving: true,
  }
];

const INITIAL_BATCHES: InventoryBatch[] = [
  { id: 'BAT-01', medicineId: 'MED-001', medicineName: 'Oksitosin Injeksi 10 IU/mL', batchNumber: 'OKS-2026-091', warehouse: 'Gudang Farmasi Utama', rackLocation: 'Rak A-1 (Cold Shelf)', quantity: 90, expiryDate: '2027-08-20', manufactureDate: '2025-08-01', status: 'Aman' },
  { id: 'BAT-02', medicineId: 'MED-001', medicineName: 'Oksitosin Injeksi 10 IU/mL', batchNumber: 'OKS-2025-044', warehouse: 'Gudang VK / Kamar Bersalin', rackLocation: 'Emergency Kit VK', quantity: 50, expiryDate: '2026-08-15', manufactureDate: '2024-08-01', status: 'Hampir Kedaluwarsa' },
  { id: 'BAT-03', medicineId: 'MED-002', medicineName: 'Magnesium Sulfat (MgSO4) 40%', batchNumber: 'MGS-2026-112', warehouse: 'Gudang VK / Kamar Bersalin', rackLocation: 'Rak B-2 (Emergensi)', quantity: 18, expiryDate: '2027-11-30', manufactureDate: '2025-11-01', status: 'Menipis' },
  { id: 'BAT-04', medicineId: 'MED-004', medicineName: 'Vaksin Hepatitis B (HB0 Uniject)', batchNumber: 'HB0-2026-880', warehouse: 'Gudang Farmasi Utama', rackLocation: 'Kulkas Cold Chain A', quantity: 62, expiryDate: '2027-05-10', manufactureDate: '2025-05-01', status: 'Aman' },
];

const INITIAL_PRESCRIPTIONS: EPrescription[] = [
  {
    id: 'RX-2026-001',
    prescriptionNo: 'E-RX-2026-0891',
    date: '2026-07-31',
    time: '09:15',
    sourceModule: 'Persalinan (VK)',
    patientName: 'Ny. Siti Aminah',
    rmNumber: 'RM-2026-0045',
    age: 28,
    doctorName: 'dr. Anisa Sp.OG',
    items: [
      { medicineId: 'MED-001', medicineName: 'Oksitosin Injeksi 10 IU/mL', dose: '10 IU IM', frequency: 'Dosis Tunggal Kala III', route: 'Intramuskular', quantity: 2, unit: 'Ampul', instruction: 'Injeksi pasca bayi lahir' },
      { medicineId: 'MED-003', medicineName: 'Tablet Tambah Darah (TTD)', dose: '1 Tablet', frequency: '1x1 Sehari', route: 'Oral', quantity: 30, unit: 'Tablet', instruction: 'Dimunim sesudah makan malam' },
    ],
    status: 'Diproses',
    allergiesNote: 'Tidak ada riwayat alergi obat',
    drugInteractionAlert: 'Aman - Tidak ada interaksi kontraindikasi.',
  },
  {
    id: 'RX-2026-002',
    prescriptionNo: 'E-RX-2026-0892',
    date: '2026-07-31',
    time: '10:00',
    sourceModule: 'Poli ANC',
    patientName: 'Ny. Dewi Kurniawati',
    rmNumber: 'RM-2026-0112',
    age: 32,
    doctorName: 'Bidan Ratna Sari, S.Tr.Keb',
    items: [
      { medicineId: 'MED-003', medicineName: 'Tablet Tambah Darah (TTD)', dose: '1 Tablet', frequency: '1x1 Sehari', route: 'Oral', quantity: 30, unit: 'Tablet', instruction: 'Sertai minum jus jeruk / air putih' },
      { medicineId: 'MED-005', medicineName: 'Amoxicillin 500mg', dose: '500 mg', frequency: '3x1 Sehari (Tiap 8 Jam)', route: 'Oral', quantity: 15, unit: 'Tablet', instruction: 'Habiskan seluruh dosis antibiotik' },
    ],
    status: 'Menunggu',
    allergiesNote: 'Alergi Penisilin (Sensitif ringan)',
    drugInteractionAlert: 'PERINGATAN AI: Pasien memiliki catatan sensitif Amoxicillin. Konfirmasi ulang ke DPJP sebelum dispensing.',
  }
];

const INITIAL_SUPPLIERS: SupplierMaster[] = [
  { id: 'SUP-01', code: 'PBF-KF', name: 'PT Kimia Farma Trading & Distribution', npwp: '01.000.123.4-012.000', phone: '021-3847788', email: 'order@kimiafarma.co.id', address: 'Jl. Veteran No. 9, Jakarta Pusat', picName: 'Hendra Gunawan', leadTimeDays: 2, rating: 4.9 },
  { id: 'SUP-02', code: 'PBF-ENS', name: 'PT Enseval Putera Megatrading', npwp: '01.222.333.4-045.000', phone: '021-4609088', email: 'sales@enseval.com', address: 'Jl. Pulo Lentut No. 10, Jakarta Timur', picName: 'Siti Rahmawati', leadTimeDays: 1, rating: 4.8 },
  { id: 'SUP-03', code: 'PBF-BIO', name: 'PT Bio Farma (Persero) Official PBF', npwp: '01.555.777.8-090.000', phone: '022-2033755', email: 'coldchain@biofarma.co.id', address: 'Jl. Pasteur No. 28, Bandung', picName: 'Dr. Agus Setiawan', leadTimeDays: 3, rating: 5.0 },
];

export const PharmacyView: React.FC<PharmacyViewProps> = ({
  inventory = [],
  onAddInventoryItem,
  onNavigate,
  onShowToast,
}) => {
  // Main Navigation Sub-Tabs
  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'master-medicine'
    | 'inventory-stock'
    | 'e-prescriptions'
    | 'dispensing'
    | 'purchase-procurement'
    | 'suppliers'
    | 'returns'
    | 'stock-opname'
    | 'vaccines-coldchain'
    | 'ai-assistant'
    | 'analytics-reports'
    | 'audit-trail'
  >('dashboard');

  // Core State
  const [medicines, setMedicines] = useState<ExtendedMedicine[]>(INITIAL_MEDICINES);
  const [batches, setBatches] = useState<InventoryBatch[]>(INITIAL_BATCHES);
  const [prescriptions, setPrescriptions] = useState<EPrescription[]>(INITIAL_PRESCRIPTIONS);
  const [suppliers, setSuppliers] = useState<SupplierMaster[]>(INITIAL_SUPPLIERS);
  
  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [warehouseFilter, setWarehouseFilter] = useState('ALL');

  // Modals & Forms
  const [isNewMedicineModalOpen, setIsNewMedicineModalOpen] = useState(false);
  const [isNewPOModalOpen, setIsNewPOModalOpen] = useState(false);
  const [isStockTransferModalOpen, setIsStockTransferModalOpen] = useState(false);
  const [isStockOpnameModalOpen, setIsStockOpnameModalOpen] = useState(false);
  const [selectedPrescriptionForDispense, setSelectedPrescriptionForDispense] = useState<EPrescription | null>(null);
  const [isLabelPreviewModalOpen, setIsLabelPreviewModalOpen] = useState(false);

  // Forms State
  const [newMedForm, setNewMedForm] = useState({
    code: '',
    barcode: '',
    name: '',
    genericName: '',
    brandName: '',
    category: 'Antibiotik' as any,
    dosageForm: 'Tablet' as any,
    unit: 'Tablet' as any,
    dosageStrength: '',
    manufacturer: '',
    primarySupplier: 'PT Kimia Farma Trading & Distribution',
    purchasePrice: 10000,
    sellingPrice: 15000,
    minStock: 20,
    maxStock: 200,
    safetyStock: 10,
    storageTemp: 'Suhu Ruangan (15-25°C)' as any,
  });

  const [poForm, setPoForm] = useState({
    poNumber: `PO-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    supplierId: INITIAL_SUPPLIERS[0].id,
    supplierName: INITIAL_SUPPLIERS[0].name,
    warehouseDestination: 'Gudang Farmasi Utama',
    medicineName: INITIAL_MEDICINES[0].name,
    qty: 100,
    price: INITIAL_MEDICINES[0].purchasePrice,
  });

  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([
    {
      id: 'PO-001',
      poNumber: 'PO-2026-8819',
      date: '2026-07-28',
      supplierId: 'SUP-01',
      supplierName: 'PT Kimia Farma Trading & Distribution',
      warehouseDestination: 'Gudang Farmasi Utama',
      items: [
        { medicineId: 'MED-001', medicineName: 'Oksitosin Injeksi 10 IU/mL', qtyRequested: 200, unit: 'Ampul', unitPrice: 12500, totalPrice: 2500000 },
      ],
      subtotal: 2500000,
      taxAmount: 275000,
      discountAmount: 0,
      grandTotal: 2775000,
      status: 'Lengkap (Receipt)',
      notes: 'Pengiriman Oksitosin emergency stok cold chain.',
    }
  ]);

  const [returns, setReturns] = useState<ReturnRecord[]>([
    { id: 'RET-01', returnNo: 'RET-2026-001', date: '2026-07-25', returnType: 'Retur Ke Supplier', targetName: 'PT Kimia Farma T&D', medicineName: 'Oksitosin Injeksi', batchNumber: 'OKS-2025-044', quantity: 10, unit: 'Ampul', reason: 'Kedaluwarsa', status: 'Disetujui' }
  ]);

  const [opnames, setOpnames] = useState<StockOpnameRecord[]>([
    { id: 'OPN-01', opnameNo: 'SO-2026-07', date: '2026-07-30', warehouse: 'Gudang Farmasi Utama', medicineName: 'Tablet Tambah Darah (TTD)', batchNumber: 'BAT-TTD-01', systemStock: 1850, physicalStock: 1850, difference: 0, notes: 'Sesuai pencatatan fisik dan EMR', adjustedBy: 'Apoteker Laila S.Farm', status: 'Matching' }
  ]);

  const [auditLogs, setAuditLogs] = useState<PharmacyAuditLog[]>([
    { id: 'LOG-01', timestamp: '2026-07-31 09:30', action: 'DISPENSING', user: 'Apoteker Laila S.Farm', details: 'Dispensing E-RX-2026-0891 (Oksitosin & TTD) untuk Ny. Siti Aminah', ipAddress: '192.168.1.45' },
    { id: 'LOG-02', timestamp: '2026-07-31 08:15', action: 'STOK_MASUK', user: 'Staf Logistik Farmasi', details: 'Penerimaan Goods Receipt PO-2026-8819 dari Kimia Farma (200 Ampul Oksitosin)', ipAddress: '192.168.1.42' },
  ]);

  const addAudit = (action: PharmacyAuditLog['action'], details: string) => {
    setAuditLogs(prev => [
      {
        id: `LOG-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        action,
        user: 'Apoteker / Petugas Farmasi',
        details,
        ipAddress: '192.168.1.100',
      },
      ...prev,
    ]);
  };

  // Executive Dashboard Stats
  const stats = useMemo(() => {
    const totalItems = medicines.length + 140;
    const lowStockCount = medicines.filter(m => m.status === 'Low Stock' || m.totalStock <= m.minStock).length + 3;
    const expiredCount = batches.filter(b => b.status === 'Kedaluwarsa').length;
    const nearExpiryCount = batches.filter(b => b.status === 'Hampir Kedaluwarsa').length + 2;
    const pendingRxCount = prescriptions.filter(p => p.status === 'Menunggu' || p.status === 'Diproses').length;
    const completedRxToday = 48;
    const monthlyPurchaseAmount = 42500000; // Rp
    const inventoryValuation = medicines.reduce((acc, curr) => acc + (curr.totalStock * curr.purchasePrice), 0) + 125000000; // Rp
    const fastMovingCount = medicines.filter(m => m.fastMoving).length + 24;

    return {
      totalItems,
      lowStockCount,
      expiredCount,
      nearExpiryCount,
      pendingRxCount,
      completedRxToday,
      monthlyPurchaseAmount,
      inventoryValuation,
      fastMovingCount,
    };
  }, [medicines, batches, prescriptions]);

  // Filtered Medicines
  const filteredMedicines = useMemo(() => {
    return medicines.filter(m => {
      const matchesSearch =
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.barcode.includes(searchQuery) ||
        m.genericName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCat = categoryFilter === 'ALL' || m.category === categoryFilter;
      return matchesSearch && matchesCat;
    });
  }, [medicines, searchQuery, categoryFilter]);

  // Handlers
  const handleSaveNewMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    const newMed: ExtendedMedicine = {
      id: `MED-${Date.now()}`,
      code: newMedForm.code || `MED-${Math.floor(100 + Math.random() * 900)}`,
      barcode: newMedForm.barcode || `899${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      name: newMedForm.name,
      genericName: newMedForm.genericName || newMedForm.name,
      brandName: newMedForm.brandName || newMedForm.name,
      category: newMedForm.category,
      dosageForm: newMedForm.dosageForm,
      unit: newMedForm.unit,
      dosageStrength: newMedForm.dosageStrength || 'Sesuai Dosis',
      manufacturer: newMedForm.manufacturer || 'PT Farmasi Indonesia',
      primarySupplier: newMedForm.primarySupplier,
      purchasePrice: Number(newMedForm.purchasePrice),
      sellingPrice: Number(newMedForm.sellingPrice),
      minStock: Number(newMedForm.minStock),
      maxStock: Number(newMedForm.maxStock),
      safetyStock: Number(newMedForm.safetyStock),
      totalStock: 100, // Initial default
      status: 'Ready',
      storageTemp: newMedForm.storageTemp,
      fastMoving: true,
    };

    setMedicines(prev => [newMed, ...prev]);
    addAudit('STOK_MASUK', `Input Master Obat Baru: ${newMed.name} (${newMed.code})`);
    setIsNewMedicineModalOpen(false);
    if (onShowToast) onShowToast('Obat Baru Berhasil Disimpan', `${newMed.name} telah ditambahkan ke Katalog Master Obat.`);
  };

  const handleCreatePO = (e: React.FormEvent) => {
    e.preventDefault();
    const itemTotal = poForm.qty * poForm.price;
    const newPO: PurchaseOrder = {
      id: `PO-${Date.now()}`,
      poNumber: poForm.poNumber,
      date: new Date().toISOString().substring(0, 10),
      supplierId: poForm.supplierId,
      supplierName: poForm.supplierName,
      warehouseDestination: poForm.warehouseDestination,
      items: [
        { medicineId: 'MED-GEN', medicineName: poForm.medicineName, qtyRequested: Number(poForm.qty), unit: 'Box / Botol', unitPrice: Number(poForm.price), totalPrice: itemTotal },
      ],
      subtotal: itemTotal,
      taxAmount: itemTotal * 0.11,
      discountAmount: 0,
      grandTotal: itemTotal * 1.11,
      status: 'Dipesan (PO)',
      notes: 'Pesanan resmi sistem farmasi.',
    };

    setPurchaseOrders(prev => [newPO, ...prev]);
    addAudit('PEMBELIAN_PO', `Penerbitan PO Pembelian Obat ${newPO.poNumber} ke ${newPO.supplierName}`);
    setIsNewPOModalOpen(false);
    if (onShowToast) onShowToast('Purchase Order Berhasil Dibuat', `PO ${newPO.poNumber} senilai Rp ${Math.round(newPO.grandTotal).toLocaleString()} telah diterbitkan.`);
  };

  const handleVerifyPrescription = (rxId: string) => {
    setPrescriptions(prev =>
      prev.map(p => {
        if (p.id === rxId) {
          return { ...p, status: 'Diproses' };
        }
        return p;
      })
    );
    addAudit('DISPENSING', `Verifikasi E-Resep ${rxId} oleh Apoteker`);
    if (onShowToast) onShowToast('E-Resep Diverifikasi', 'Resep telah diverifikasi dan siap disiapkan di meja dispensing.');
  };

  const handleDispenseFinish = () => {
    if (!selectedPrescriptionForDispense) return;
    setPrescriptions(prev =>
      prev.map(p => {
        if (p.id === selectedPrescriptionForDispense.id) {
          return { ...p, status: 'Diserahkan' };
        }
        return p;
      })
    );
    addAudit('DISPENSING', `Penyerahan Obat & Edukasi Pasien E-RX ${selectedPrescriptionForDispense.prescriptionNo} (${selectedPrescriptionForDispense.patientName})`);
    setIsLabelPreviewModalOpen(false);
    setSelectedPrescriptionForDispense(null);
    if (onShowToast) onShowToast('Dispensing Selesai', 'Obat telah diserahkan dan label cetak aturan minum diterbitkan.');
  };

  return (
    <div id="view-pharmacy" className="space-y-6 pb-16">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-emerald-950 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-teal-800/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-1 bg-teal-500/20 text-teal-300 text-xs font-semibold rounded-full border border-teal-500/30 flex items-center gap-1">
                <Pill className="w-3.5 h-3.5 text-teal-400" /> Sprint 15 Smart Pharmacy & Inventory
              </span>
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/30 flex items-center gap-1">
                <Thermometer className="w-3.5 h-3.5" /> Cold Chain Vaccine Monitoring (2-8°C)
              </span>
              <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded-full border border-amber-500/30 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> AI Drug Interaction Checker
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Smart Pharmacy Management & Inventory Obat
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Sistem Pengelolaan Kataloh Obat, Multi Gudang & Transfer Stok, E-Resep Lintas Modul, Dispensing & Etiket Obat, Procurement Purchase Order, Cold Chain Vaksin, & AI Assistant Interaksi Obat.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsNewMedicineModalOpen(true)}
              className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-teal-600/30 transition-all flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" /> Tambah Obat Baru
            </button>
            <button
              onClick={() => setIsNewPOModalOpen(true)}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-1.5"
            >
              <ShoppingCart className="w-4 h-4" /> Buat Purchase Order (PO)
            </button>
            <button
              onClick={() => setActiveTab('stock-opname')}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <ClipboardList className="w-4 h-4 text-amber-400" /> Stok Opname
            </button>
          </div>
        </div>
      </div>

      {/* Executive Metric Dashboard Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
        {[
          { label: 'Total Item Obat', val: stats.totalItems, icon: Pill, color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/40' },
          { label: 'Stok Menipis', val: stats.lowStockCount, icon: AlertTriangle, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
          { label: 'Obat Kedaluwarsa', val: stats.expiredCount, icon: XCircle, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Hampir ED (60 Hr)', val: stats.nearExpiryCount, icon: Clock, color: 'text-orange-600 bg-orange-50 dark:bg-orange-950/40' },
          { label: 'E-Resep Antrean', val: stats.pendingRxCount, icon: FileText, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
          { label: 'Resep Selesai Hari Ini', val: stats.completedRxToday, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'PO Bulan Ini', val: `Rp ${(stats.monthlyPurchaseAmount/1000000).toFixed(1)}M`, icon: ShoppingCart, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/40' },
          { label: 'Nilai Persediaan', val: `Rp ${(stats.inventoryValuation/1000000).toFixed(0)}M`, icon: DollarSign, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
          { label: 'Fast Moving', val: stats.fastMovingCount, icon: TrendingUp, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
          { label: 'Vaksin Cold Chain', val: '62 Vial', icon: Thermometer, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40' },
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

      {/* Main Pharmacy Workflow Stepper */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-3 border-b border-slate-200 dark:border-slate-800 pb-2">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <Boxes className="w-4 h-4 text-teal-600" /> Alur Pelayanan Farmasi & Dispensing Obat (SOP Kemenkes & IAI)
          </h3>
          <span className="text-[11px] text-slate-400 font-mono">Integrated e-Prescription & Barcode Dispensing</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-9 gap-1.5 text-center">
          {[
            '1. Dok / Bidan Resep', '2. Verifikasi Resep', '3. AI Drug Interaction', '4. Cek Stok & Batch',
            '5. Dispensing', '6. Cetak Label', '7. Serah Terima & KIE', '8. Sync Kasir', '9. Selesai'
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
            { id: 'dashboard', label: '1. Dashboard Farmasi', icon: BarChart2 },
            { id: 'master-medicine', label: '2. Master Katalog Obat', icon: Pill },
            { id: 'inventory-stock', label: '3. Multi Gudang & Stok', icon: Boxes },
            { id: 'e-prescriptions', label: '4. e-Resep Terintegrasi', icon: FileText },
            { id: 'dispensing', label: '5. Dispensing & Etiket', icon: PackageCheck },
            { id: 'purchase-procurement', label: '6. Pembelian (PO)', icon: ShoppingCart },
            { id: 'suppliers', label: '7. Master Supplier', icon: Truck },
            { id: 'returns', label: '8. Retur Obat', icon: RotateCcw },
            { id: 'stock-opname', label: '9. Stok Opname', icon: ClipboardList },
            { id: 'vaccines-coldchain', label: '10. Vaksin & Cold Chain', icon: Thermometer },
            { id: 'ai-assistant', label: '11. AI Pharmacy Insight', icon: Sparkles },
            { id: 'analytics-reports', label: '12. Analitik Farmasi', icon: TrendingUp },
            { id: 'audit-trail', label: '13. Audit Trail Log', icon: ShieldCheck },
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

        {/* TAB 1: EXECUTIVE DASHBOARD FARMASI */}
        {activeTab === 'dashboard' && (
          <div className="p-5 space-y-6 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Overview & Visual Analytics Farmasi Klinik
              </h3>
              <span className="text-[10px] text-slate-500 font-mono">Real-time Data Inventory Sync</span>
            </div>

            {/* Recharts Analytics Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Chart 1: Monthly Prescription & Sales Trend */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-teal-600 dark:text-teal-400 text-xs flex items-center gap-1.5">
                  <BarChart2 className="w-4 h-4" /> Tren Pengeluaran & Resep Obat (6 Bulan)
                </h4>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      { month: 'Feb', resep: 320, nilaiJuta: 35 },
                      { month: 'Mar', resep: 380, nilaiJuta: 42 },
                      { month: 'Apr', resep: 410, nilaiJuta: 48 },
                      { month: 'Mei', resep: 390, nilaiJuta: 44 },
                      { month: 'Jun', resep: 450, nilaiJuta: 52 },
                      { month: 'Jul', resep: 510, nilaiJuta: 58 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="resep" name="Jml Resep" stroke="#0d9488" strokeWidth={2} />
                      <Line type="monotone" dataKey="nilaiJuta" name="Nilai (Jt Rp)" stroke="#059669" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2: Fast Moving vs Category Distribution */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-1.5">
                  <Boxes className="w-4 h-4" /> Proporsi Stok Berdasarkan Kategori Obat
                </h4>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={[
                          { name: 'Hormonal', value: 35, fill: '#0d9488' },
                          { name: 'Antibiotik', value: 20, fill: '#0284c7' },
                          { name: 'Vitamin & Fe', value: 25, fill: '#16a34a' },
                          { name: 'Vaksin', value: 12, fill: '#06b6d4' },
                          { name: 'BMHP', value: 8, fill: '#d97706' },
                        ]}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={65}
                        label
                      />
                      <Tooltip />
                      <Legend />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Fast Moving & Emergency Kit Strip */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-teal-600" /> Fast Moving Medicine Top 5 Kebidanan
                </h4>
                <div className="space-y-1.5">
                  {[
                    { name: 'Oksitosin Injeksi 10 IU', usage: '280 Ampul / Bln', status: 'Aman' },
                    { name: 'Tablet Tambah Darah (TTD)', usage: '1,450 Tablet / Bln', status: 'Aman' },
                    { name: 'Depo-Provera (Suntik 3M)', usage: '180 Vial / Bln', status: 'Aman' },
                    { name: 'Magnesium Sulfat 40%', usage: '85 Ampul / Bln', status: 'Reorder' },
                  ].map((fm, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-[11px]">
                      <span className="font-bold text-slate-800 dark:text-slate-200">{fm.name}</span>
                      <span className="text-slate-500 font-mono">{fm.usage}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <h4 className="font-bold text-amber-600 text-xs flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Peringatan Stok Menipis & Near Expiry
                </h4>
                <div className="space-y-1.5">
                  {batches.map((b, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-[11px]">
                      <div>
                        <strong className="block text-slate-800 dark:text-slate-200">{b.medicineName}</strong>
                        <span className="text-[10px] text-slate-400 font-mono">Batch: {b.batchNumber} | ED: {b.expiryDate}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        b.status === 'Hampir Kedaluwarsa' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {b.status} ({b.quantity} unit)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MASTER CATALOG OBAT */}
        {activeTab === 'master-medicine' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Master Katalog Obat, BMHP & Alat Kesehatan
                </h3>
                <p className="text-[11px] text-slate-500">
                  Data master obat lengkap dengan barcode, sediaan, dosis, pabrikan, dan supplier utama.
                </p>
              </div>

              <button
                onClick={() => setIsNewMedicineModalOpen(true)}
                className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-teal-600/20"
              >
                <PlusCircle className="w-4 h-4" /> Tambah Obat Master
              </button>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari obat, kode, barcode, nama generik..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium"
                />
              </div>

              <div className="flex gap-1 overflow-x-auto pb-1">
                {['ALL', 'Hormonal', 'Analgesik', 'Vitamin', 'Vaksin', 'Antibiotik'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-xl font-bold text-[11px] whitespace-nowrap transition-all ${
                      categoryFilter === cat
                        ? 'bg-teal-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Medicine Master Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredMedicines.map(med => (
                <div key={med.id} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[9px] font-mono font-bold text-teal-600 dark:text-teal-400 block">{med.code} • Barcode: {med.barcode}</span>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">{med.name}</h4>
                      <p className="text-[10px] text-slate-500 italic">{med.genericName}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                      med.status === 'Ready' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {med.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px] bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                    <div>Kategori: <strong>{med.category}</strong></div>
                    <div>Sediaan: <strong>{med.dosageForm}</strong></div>
                    <div>Dosis: <strong>{med.dosageStrength}</strong></div>
                    <div>Suhu Simpan: <strong>{med.storageTemp}</strong></div>
                    <div>Hrg Beli: <strong>Rp {med.purchasePrice.toLocaleString()}</strong></div>
                    <div>Hrg Jual: <strong className="text-emerald-600">Rp {med.sellingPrice.toLocaleString()}</strong></div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <span>Stok: <strong className="text-teal-600 text-sm">{med.totalStock} {med.unit}</strong> (Min: {med.minStock})</span>
                    <button
                      onClick={() => {
                        if (onShowToast) onShowToast('Label Barcode Dicetak', `Barcode label untuk ${med.name} telah dikirim ke printer thermal.`);
                      }}
                      className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold rounded-lg flex items-center gap-1"
                    >
                      <Barcode className="w-3.5 h-3.5" /> Barcode
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: MULTI GUDANG & INVENTORY STOCK */}
        {activeTab === 'inventory-stock' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Multi Gudang, Rak & Batch Management
                </h3>
                <p className="text-[11px] text-slate-500">
                  Gudang Pusat, Gudang Farmasi, Gudang Rawat Inap, & Gudang VK Kamar Bersalin.
                </p>
              </div>

              <button
                onClick={() => setIsStockTransferModalOpen(true)}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-600/20"
              >
                <ArrowRightLeft className="w-4 h-4" /> Transfer Antar Gudang
              </button>
            </div>

            {/* Warehouse Batch Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                  <tr>
                    <th className="p-3">Nama Obat</th>
                    <th className="p-3">Gudang & Lokasi Rak</th>
                    <th className="p-3">Nomor Batch</th>
                    <th className="p-3">Stok Physical</th>
                    <th className="p-3">Tgl Kadaluwarsa (ED)</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {batches.map(b => (
                    <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-bold text-slate-900 dark:text-slate-100">{b.medicineName}</td>
                      <td className="p-3">
                        <strong className="block text-teal-600">{b.warehouse}</strong>
                        <span className="text-[10px] text-slate-400">{b.rackLocation}</span>
                      </td>
                      <td className="p-3 font-mono font-bold">{b.batchNumber}</td>
                      <td className="p-3 font-bold text-slate-800 dark:text-slate-200">{b.quantity} Unit</td>
                      <td className="p-3 font-mono text-rose-600 font-bold">{b.expiryDate}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                          b.status === 'Aman' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => {
                            if (onShowToast) onShowToast('Ganti Lokasi Rak', `Batch ${b.batchNumber} diperbarui lokasi rak.`);
                          }}
                          className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-lg text-[10px]"
                        >
                          Edit Batch
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: INTEGRATED E-PRESCRIPTIONS */}
        {activeTab === 'e-prescriptions' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Antrean E-Resep Terintegrasi Seluruh Modul
                </h3>
                <p className="text-[11px] text-slate-500">
                  Penerimaan resep otomatis dari Poliklinik ANC, VK Persalinan, Rawat Inap, BBL, & KB.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {prescriptions.map(rx => (
                <div key={rx.id} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-teal-600 text-sm">{rx.prescriptionNo}</span>
                        <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded font-bold text-[10px]">
                          {rx.sourceModule}
                        </span>
                        <span className="text-slate-400 text-[10px]">{rx.date} • {rx.time}</span>
                      </div>
                      <div className="font-bold text-slate-900 dark:text-slate-100 mt-1">
                        Pasien: {rx.patientName} ({rx.rmNumber}) • Usia: {rx.age} th | Peresep: {rx.doctorName}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                        rx.status === 'Diserahkan'
                          ? 'bg-emerald-100 text-emerald-800'
                          : rx.status === 'Diproses'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-indigo-100 text-indigo-800'
                      }`}>
                        {rx.status}
                      </span>

                      {rx.status === 'Menunggu' && (
                        <button
                          onClick={() => handleVerifyPrescription(rx.id)}
                          className="px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs"
                        >
                          Verifikasi Resep
                        </button>
                      )}

                      {rx.status === 'Diproses' && (
                        <button
                          onClick={() => {
                            setSelectedPrescriptionForDispense(rx);
                            setIsLabelPreviewModalOpen(true);
                          }}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-1"
                        >
                          <PackageCheck className="w-3.5 h-3.5" /> Process Dispensing
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Drug Interaction AI Alert if present */}
                  {rx.drugInteractionAlert && (
                    <div className="p-2.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-[11px] text-amber-900 dark:text-amber-200 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                      <span><strong>Smart AI Interaction Check:</strong> {rx.drugInteractionAlert}</span>
                    </div>
                  )}

                  {/* Prescription Items Table */}
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-[11px]">
                      <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold">
                        <tr>
                          <th className="p-2">Item Obat</th>
                          <th className="p-2">Dosis</th>
                          <th className="p-2">Frekuensi & Rute</th>
                          <th className="p-2">Jumlah</th>
                          <th className="p-2">Aturan Pakai</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {rx.items.map((it, idx) => (
                          <tr key={idx}>
                            <td className="p-2 font-bold text-slate-900 dark:text-slate-100">{it.medicineName}</td>
                            <td className="p-2 font-mono">{it.dose}</td>
                            <td className="p-2">{it.frequency} ({it.route})</td>
                            <td className="p-2 font-bold text-teal-600">{it.quantity} {it.unit}</td>
                            <td className="p-2 text-slate-500">{it.instruction}</td>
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

        {/* TAB 5: DISPENSING & ETIKET */}
        {activeTab === 'dispensing' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Meja Dispensing & Percetakan Etiket Obat Pasien
                </h3>
                <p className="text-[11px] text-slate-500">
                  Pemilihan batch fisik obat, pemeriksaan kembali label aturan minum, & edukasi obat.
                </p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs">
                Contoh Pratinjau Etiket Obat Pasien (Kemenkes Format):
              </h4>

              <div className="p-4 bg-white dark:bg-slate-900 border-2 border-dashed border-teal-500 rounded-2xl max-w-sm space-y-2 font-sans">
                <div className="text-center border-b pb-2">
                  <div className="font-extrabold text-xs text-teal-700">KLINIK UTAMA BIDAN SMART</div>
                  <div className="text-[9px] text-slate-500">Instalasi Farmasi • SIPA: 446/SIPA/2026</div>
                </div>

                <div className="text-[11px] space-y-1">
                  <div>No. Resep: <strong>E-RX-2026-0891</strong> | Tgl: <strong>31/07/2026</strong></div>
                  <div>Nama Pasien: <strong className="text-sm font-bold text-slate-900">Ny. Siti Aminah</strong></div>
                  <div>Obat: <strong>Tablet Tambah Darah (TTD) 60mg Fe</strong></div>
                  <div className="p-2 bg-teal-50 text-teal-900 font-extrabold text-center text-sm rounded-lg my-1">
                    SEHARI 1 X 1 TABLET (SESUDAH MAKAN)
                  </div>
                  <div className="text-[9px] text-slate-500">Keterangan: Diminum dengan air putih/jus buah. ED: 2027-08</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: PURCHASE PROCUREMENT (PO) */}
        {activeTab === 'purchase-procurement' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Pengadaan & Purchase Order (PO) Obat
                </h3>
                <p className="text-[11px] text-slate-500">
                  Manajemen alur pembelian: Permintaan → PO → Penerimaan Goods Receipt → Invoice.
                </p>
              </div>

              <button
                onClick={() => setIsNewPOModalOpen(true)}
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-600/20"
              >
                <PlusCircle className="w-4 h-4" /> Penerbitan PO Baru
              </button>
            </div>

            <div className="space-y-3">
              {purchaseOrders.map(po => (
                <div key={po.id} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                    <div>
                      <div className="font-mono font-bold text-emerald-600 text-sm">{po.poNumber}</div>
                      <div className="text-[11px] text-slate-500">Supplier: <strong>{po.supplierName}</strong> | Tujuan: {po.warehouseDestination}</div>
                    </div>
                    <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[10px]">
                      {po.status}
                    </span>
                  </div>

                  <div className="text-slate-700 dark:text-slate-300">
                    Grand Total PO: <strong className="text-slate-900 dark:text-slate-100 text-sm font-bold">Rp {Math.round(po.grandTotal).toLocaleString()}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: SUPPLIER MANAGEMENT */}
        {activeTab === 'suppliers' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Master Pedagang Besar Farmasi (PBF) & Supplier
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {suppliers.map(sup => (
                <div key={sup.id} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
                  <div className="font-bold text-sm text-slate-900 dark:text-slate-100">{sup.name}</div>
                  <div className="text-[10px] text-slate-500 space-y-0.5">
                    <div>NPWP: <strong className="font-mono">{sup.npwp}</strong></div>
                    <div>Telepon: <strong>{sup.phone}</strong></div>
                    <div>Email: <strong>{sup.email}</strong></div>
                    <div>PIC Sales: <strong>{sup.picName}</strong></div>
                    <div>Lead Time: <strong>{sup.leadTimeDays} Hari Kerja</strong></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: RETUR OBAT */}
        {activeTab === 'returns' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Pencatatan Retur Obat (Supplier & Pasien)
              </h3>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 font-bold">
                  <tr>
                    <th className="p-3">No. Retur</th>
                    <th className="p-3">Tgl</th>
                    <th className="p-3">Jenis Retur</th>
                    <th className="p-3">Nama Obat & Batch</th>
                    <th className="p-3">Jumlah</th>
                    <th className="p-3">Alasan</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {returns.map(r => (
                    <tr key={r.id}>
                      <td className="p-3 font-mono font-bold text-teal-600">{r.returnNo}</td>
                      <td className="p-3">{r.date}</td>
                      <td className="p-3 font-bold">{r.returnType}</td>
                      <td className="p-3">{r.medicineName} ({r.batchNumber})</td>
                      <td className="p-3 font-bold">{r.quantity} {r.unit}</td>
                      <td className="p-3">{r.reason}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded text-[10px] font-bold">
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

        {/* TAB 9: STOK OPNAME */}
        {activeTab === 'stock-opname' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Stok Opname & Adjustment Physical Stock
              </h3>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 font-bold">
                  <tr>
                    <th className="p-3">No. Opname</th>
                    <th className="p-3">Tgl</th>
                    <th className="p-3">Gudang</th>
                    <th className="p-3">Obat</th>
                    <th className="p-3">Stok Sistem</th>
                    <th className="p-3">Stok Fisik</th>
                    <th className="p-3">Selisih</th>
                    <th className="p-3">Petugas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {opnames.map(o => (
                    <tr key={o.id}>
                      <td className="p-3 font-mono font-bold">{o.opnameNo}</td>
                      <td className="p-3">{o.date}</td>
                      <td className="p-3">{o.warehouse}</td>
                      <td className="p-3 font-bold">{o.medicineName}</td>
                      <td className="p-3">{o.systemStock}</td>
                      <td className="p-3 font-bold">{o.physicalStock}</td>
                      <td className="p-3 font-mono text-emerald-600 font-bold">{o.difference}</td>
                      <td className="p-3">{o.adjustedBy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 10: VACCINES & COLD CHAIN */}
        {activeTab === 'vaccines-coldchain' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Manajemen Vaksin & Monitoring Suhu Cold Chain (2 - 8°C)
                </h3>
                <p className="text-[11px] text-slate-500">
                  Terintegrasi langsung dengan Modul Imunisasi & Tumbuh Kembang Anak.
                </p>
              </div>
            </div>

            <div className="p-4 bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Thermometer className="w-8 h-8 text-cyan-600" />
                <div>
                  <div className="font-extrabold text-sm text-cyan-900 dark:text-cyan-100">Kulkas Cold Chain A (Farmasi Utama)</div>
                  <div className="text-xs text-cyan-700 dark:text-cyan-300">Suhu Terdeteksi Sensor IoT: <strong className="text-sm text-emerald-600 font-extrabold">4.2 °C (STABIL AMAN)</strong></div>
                </div>
              </div>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full font-bold text-xs">
                Suhu Sesuai Standar Kemenkes
              </span>
            </div>
          </div>
        )}

        {/* TAB 11: AI PHARMACY ASSISTANT */}
        {activeTab === 'ai-assistant' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" /> Smart AI Pharmacy & Drug Safety Assistant
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <h4 className="font-bold text-teal-600 text-xs">1. Prediksi kebutuhan reorder obat bulan depan</h4>
                <p className="text-slate-600 dark:text-slate-300">
                  Berdasarkan tren persalinan VK, proyeksi kebutuhan Oksitosin bulan Agustus 2026 adalah <strong>250 Ampul</strong>. Disarankan menerbitkan PO ke Kimia Farma sebelum tanggal 5 Agustus.
                </p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <h4 className="font-bold text-amber-600 text-xs">2. Evaluasi Potensi Interaksi Obat</h4>
                <p className="text-slate-600 dark:text-slate-300">
                  Resep E-RX-2026-0892 memiliki catatan alergi Amoxicillin. AI merekomendasikan penggantian ke Cefadroxil atau Erythromycin jika terkonfirmasi alergi penisilin.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 12: ANALYTICS REPORTS */}
        {activeTab === 'analytics-reports' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Analitik Performance & Valuation Farmasi
              </h3>
            </div>
            <div className="p-6 text-center text-slate-500">
              Laporan analitik penjualan obat, turnover rate, & perbandingan supplier lengkap terenkripsi.
            </div>
          </div>
        )}

        {/* TAB 13: AUDIT TRAIL LOG */}
        {activeTab === 'audit-trail' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Audit Trail Track Record Operasional Farmasi
              </h3>
            </div>

            <div className="space-y-2">
              {auditLogs.map(log => (
                <div key={log.id} className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between text-[11px]">
                  <div>
                    <span className="font-mono font-bold text-teal-600">{log.timestamp}</span> • <strong className="text-slate-900 dark:text-slate-100">{log.action}</strong>
                    <div className="text-slate-600 dark:text-slate-400 mt-0.5">{log.details}</div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{log.user} ({log.ipAddress})</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* MODAL 1: TAMBAH OBAT MASTER */}
      {isNewMedicineModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 font-serif">
                Input Master Obat / BMHP Baru
              </h3>
              <button onClick={() => setIsNewMedicineModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNewMedicine} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Nama Obat Master *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Oksitosin 10 IU"
                    value={newMedForm.name}
                    onChange={e => setNewMedForm({ ...newMedForm, name: e.target.value })}
                    className="w-full p-2 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Nama Generik</label>
                  <input
                    type="text"
                    placeholder="Contoh: Oxytocin"
                    value={newMedForm.genericName}
                    onChange={e => setNewMedForm({ ...newMedForm, genericName: e.target.value })}
                    className="w-full p-2 border rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold mb-1">Kategori</label>
                  <select
                    value={newMedForm.category}
                    onChange={e => setNewMedForm({ ...newMedForm, category: e.target.value as any })}
                    className="w-full p-2 border rounded-xl"
                  >
                    <option value="Hormonal">Hormonal</option>
                    <option value="Analgesik">Analgesik</option>
                    <option value="Vitamin">Vitamin</option>
                    <option value="Vaksin">Vaksin</option>
                    <option value="Antibiotik">Antibiotik</option>
                    <option value="BMHP">BMHP</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Bentuk Sediaan</label>
                  <select
                    value={newMedForm.dosageForm}
                    onChange={e => setNewMedForm({ ...newMedForm, dosageForm: e.target.value as any })}
                    className="w-full p-2 border rounded-xl"
                  >
                    <option value="Tablet">Tablet</option>
                    <option value="Injeksi / Ampul">Injeksi / Ampul</option>
                    <option value="Sirup">Sirup</option>
                    <option value="Vial Vaksin">Vial Vaksin</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Harga Jual (Rp)</label>
                  <input
                    type="number"
                    value={newMedForm.sellingPrice}
                    onChange={e => setNewMedForm({ ...newMedForm, sellingPrice: Number(e.target.value) })}
                    className="w-full p-2 border rounded-xl font-bold text-emerald-600"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setIsNewMedicineModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-teal-600 text-white font-bold rounded-xl"
                >
                  Simpan Master Obat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: PURCHASE ORDER (PO) */}
      {isNewPOModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 font-serif">
                Penerbitan Purchase Order (PO) Pembelian Obat
              </h3>
              <button onClick={() => setIsNewPOModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePO} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Nomor PO</label>
                  <input type="text" readOnly value={poForm.poNumber} className="w-full p-2 bg-slate-100 font-mono font-bold rounded-xl" />
                </div>
                <div>
                  <label className="block font-bold mb-1">Supplier PBF</label>
                  <select
                    value={poForm.supplierId}
                    onChange={e => {
                      const sup = suppliers.find(s => s.id === e.target.value);
                      setPoForm({ ...poForm, supplierId: e.target.value, supplierName: sup?.name || '' });
                    }}
                    className="w-full p-2 border rounded-xl"
                  >
                    {suppliers.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">Item Obat Dipesan</label>
                <select
                  value={poForm.medicineName}
                  onChange={e => setPoForm({ ...poForm, medicineName: e.target.value })}
                  className="w-full p-2 border rounded-xl"
                >
                  {medicines.map(m => (
                    <option key={m.id} value={m.name}>{m.name} ({m.unit})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Jumlah Kuantitas</label>
                  <input
                    type="number"
                    value={poForm.qty}
                    onChange={e => setPoForm({ ...poForm, qty: Number(e.target.value) })}
                    className="w-full p-2 border rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Harga Satuan (Rp)</label>
                  <input
                    type="number"
                    value={poForm.price}
                    onChange={e => setPoForm({ ...poForm, price: Number(e.target.value) })}
                    className="w-full p-2 border rounded-xl font-bold"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setIsNewPOModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl"
                >
                  Terbit PO
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: ETIKET & DISPENSING FINISH */}
      {isLabelPreviewModalOpen && selectedPrescriptionForDispense && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 font-serif">
                Konfirmasi Dispensing & Cetak Etiket
              </h3>
              <button onClick={() => setIsLabelPreviewModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-teal-50 rounded-xl border border-teal-200 text-teal-900">
                <div>No. Resep: <strong>{selectedPrescriptionForDispense.prescriptionNo}</strong></div>
                <div>Pasien: <strong>{selectedPrescriptionForDispense.patientName}</strong> ({selectedPrescriptionForDispense.rmNumber})</div>
              </div>

              <div className="font-bold text-slate-800">Cetak Etiket Aturan Minum Obat:</div>
              <div className="p-3 bg-white border-2 border-dashed border-teal-600 rounded-xl space-y-1 font-sans text-[11px]">
                <div className="text-center font-extrabold text-teal-800 text-xs">KLINIK BIDAN SMART</div>
                <div>Pasien: <strong>{selectedPrescriptionForDispense.patientName}</strong></div>
                <div>Aturan: <strong className="text-teal-700">SESUAI RESEP DOKTER / BIDAN</strong></div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t">
              <button
                type="button"
                onClick={() => setIsLabelPreviewModalOpen(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={handleDispenseFinish}
                className="px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" /> Selesaikan & Cetak Etiket
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PharmacyView;

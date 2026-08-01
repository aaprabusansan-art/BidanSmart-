import React, { useState, useMemo } from 'react';
import {
  CreditCard,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Receipt,
  FileText,
  PieChart as PieChartIcon,
  BarChart3,
  PlusCircle,
  Search,
  Filter,
  Printer,
  Download,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  ShieldCheck,
  Sparkles,
  Building2,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  FileCheck,
  Landmark,
  Scale,
  BookOpen,
  Layers,
  Database,
  Lock,
  Eye,
  Edit,
  Trash2,
  ChevronRight,
  ChevronDown,
  UserCheck,
  Share2,
  Paperclip,
  HelpCircle,
  ArrowRightLeft,
  Boxes,
  Calendar,
  Users,
  Briefcase,
  Calculator,
  Check,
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
  AreaChart,
  Area,
} from 'recharts';

import { BillingItem, Patient, NavView } from '../types';

interface BillingViewProps {
  billings?: BillingItem[];
  patients?: Patient[];
  onAddBilling?: (billing: BillingItem) => void;
  onNavigate?: (view: NavView) => void;
  onShowToast?: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

// Data Interfaces for Finance Engine
export interface FinanceInvoiceItem {
  id: string;
  itemCode: string;
  sourceModule: 'Registrasi' | 'Poli ANC' | 'Persalinan (VK)' | 'Rawat Inap' | 'Farmasi' | 'Laboratorium' | 'Imunisasi' | 'Poli KB';
  description: string;
  qty: number;
  unitPrice: number;
  discountAmount: number;
  taxAmount: number;
  subtotal: number;
}

export interface FinanceInvoice {
  id: string;
  invoiceNo: string;
  rmNumber: string;
  patientName: string;
  branchName: string;
  date: string;
  dueDate: string;
  guarantorType: 'Umum' | 'BPJS Kesehatan' | 'Asuransi Swasta' | 'Perusahaan';
  guarantorName?: string;
  items: FinanceInvoiceItem[];
  subtotal: number;
  totalDiscount: number;
  totalTax: number;
  grandTotal: number;
  paidAmount: number;
  remainingAmount: number;
  status: 'Draft' | 'Belum Dibayar' | 'Sebagian' | 'Lunas' | 'Dibatalkan';
  cashierName: string;
  notes?: string;
}

export interface PaymentRecord {
  id: string;
  paymentNo: string;
  invoiceNo: string;
  patientName: string;
  paymentDate: string;
  paymentTime: string;
  amount: number;
  paymentMethod: 'Tunai' | 'Debit' | 'Kredit' | 'Transfer' | 'QRIS' | 'E-Wallet';
  bankName?: string;
  referenceNo?: string;
  cashierName: string;
  notes?: string;
}

export interface RefundRecord {
  id: string;
  refundNo: string;
  invoiceNo: string;
  patientName: string;
  requestDate: string;
  amount: number;
  reason: string;
  requestedBy: string;
  approvedBy?: string;
  status: 'Permintaan' | 'Disetujui' | 'Diproses' | 'Selesai' | 'Ditolak';
}

export interface GuarantorInfo {
  id: string;
  name: string;
  category: 'BPJS' | 'Asuransi Swasta' | 'Perusahaan';
  memberCount: number;
  outstandingClaim: number;
  claimStatus: 'Lancar' | 'Verifikasi Pending' | 'Klaim Cair';
  coveragePercent: number;
}

export interface AccountsReceivableItem {
  id: string;
  invoiceNo: string;
  patientName: string;
  guarantorName: string;
  invoiceDate: string;
  dueDate: string;
  totalAmount: number;
  outstandingAmount: number;
  agingDays: number;
  agingGroup: '0-30 Hari' | '31-60 Hari' | '61-90 Hari' | '> 90 Hari';
  status: 'Belum Jatuh Tempo' | 'Terlambat' | 'Peringatan Sent';
}

export interface CashRegisterSession {
  id: string;
  sessionNo: string;
  branchName: string;
  cashierName: string;
  openedAt: string;
  closedAt?: string;
  initialCash: number;
  totalCashReceived: number;
  totalCashDisbursed: number;
  expectedEndingCash: number;
  actualEndingCash?: number;
  discrepancy?: number;
  status: 'Terbuka' | 'Ditutup' | 'Audit Selisih';
}

export interface ExpenseRecord {
  id: string;
  expenseNo: string;
  category: 'Operasional' | 'Gaji' | 'Pembelian' | 'Maintenance' | 'Utilitas' | 'Marketing' | 'Lainnya';
  title: string;
  amount: number;
  date: string;
  paymentMethod: string;
  vendorName?: string;
  recordedBy: string;
  status: 'Disetujui' | 'Pending';
  receiptAttachment?: string;
}

export interface AccountCOA {
  code: string;
  name: string;
  category: 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense';
  normalBalance: 'Debit' | 'Credit';
  balance: number;
  isHeader?: boolean;
}

export interface GeneralJournalEntry {
  id: string;
  journalNo: string;
  date: string;
  refNo: string;
  description: string;
  details: {
    accountCode: string;
    accountName: string;
    debit: number;
    credit: number;
  }[];
  createdBy: string;
}

export interface BudgetItem {
  id: string;
  categoryName: string;
  annualBudget: number;
  monthlyBudget: number;
  actualRealization: number;
  varianceAmount: number;
  variancePercent: number;
}

export interface FinanceAuditLog {
  id: string;
  timestamp: string;
  action: 'INVOICE_CREATED' | 'PAYMENT_RECEIVED' | 'REFUND_APPROVED' | 'JOURNAL_POSTED' | 'CASH_SESSION_CLOSED' | 'EXPENSE_ADDED';
  user: string;
  details: string;
  amount?: number;
}

// Initial Initial Dataset
const INITIAL_COA: AccountCOA[] = [
  { code: '100-00', name: 'ASET LANCAR', category: 'Asset', normalBalance: 'Debit', balance: 485000000, isHeader: true },
  { code: '101-01', name: 'Kas Utama (Kas Besar)', category: 'Asset', normalBalance: 'Debit', balance: 125000000 },
  { code: '101-02', name: 'Kas Kecil (Petty Cash Kasir)', category: 'Asset', normalBalance: 'Debit', balance: 15000000 },
  { code: '102-01', name: 'Bank BCA Utama Klinik', category: 'Asset', normalBalance: 'Debit', balance: 245000000 },
  { code: '103-01', name: 'Piutang Pasien & Klaim BPJS', category: 'Asset', normalBalance: 'Debit', balance: 100000000 },
  { code: '200-00', name: 'KEWAJIBAN & HUTANG', category: 'Liability', normalBalance: 'Credit', balance: 65000000, isHeader: true },
  { code: '201-01', name: 'Hutang Obat & BMHP Supplier', category: 'Liability', normalBalance: 'Credit', balance: 45000000 },
  { code: '202-01', name: 'Hutang Pajak PPN & PPh', category: 'Liability', normalBalance: 'Credit', balance: 20000000 },
  { code: '300-00', name: 'EKUITAS & MODAL', category: 'Equity', normalBalance: 'Credit', balance: 420000000, isHeader: true },
  { code: '301-01', name: 'Modal Disetor Pemilik Klinik', category: 'Equity', normalBalance: 'Credit', balance: 350000000 },
  { code: '302-01', name: 'Laba Ditahan (Retained Earnings)', category: 'Equity', normalBalance: 'Credit', balance: 70000000 },
  { code: '400-00', name: 'PENDAPATAN LAYANAN', category: 'Revenue', normalBalance: 'Credit', balance: 385000000, isHeader: true },
  { code: '401-01', name: 'Pendapatan Paket Persalinan Normal', category: 'Revenue', normalBalance: 'Credit', balance: 180000000 },
  { code: '401-02', name: 'Pendapatan Poliklinik ANC & USG', category: 'Revenue', normalBalance: 'Credit', balance: 85000000 },
  { code: '401-03', name: 'Pendapatan Farmasi & Obat Kebidanan', category: 'Revenue', normalBalance: 'Credit', balance: 70000000 },
  { code: '401-04', name: 'Pendapatan Laboratorium Klinik', category: 'Revenue', normalBalance: 'Credit', balance: 50000000 },
  { code: '500-00', name: 'BEBAN OPERASIONAL', category: 'Expense', normalBalance: 'Debit', balance: 145000000, isHeader: true },
  { code: '501-01', name: 'Beban Gaji Dokter, Bidan & Staf', category: 'Expense', normalBalance: 'Debit', balance: 85000000 },
  { code: '501-02', name: 'Beban Obat, BMHP & Alat Steril', category: 'Expense', normalBalance: 'Debit', balance: 35000000 },
  { code: '501-03', name: 'Beban Operasional, Listrik & Air', category: 'Expense', normalBalance: 'Debit', balance: 25000000 },
];

const INITIAL_INVOICES: FinanceInvoice[] = [
  {
    id: 'INV-2026-001',
    invoiceNo: 'INV/202607/8801',
    rmNumber: 'RM-2026-0045',
    patientName: 'Ny. Siti Aminah',
    branchName: 'Cabang Pusat Matraman',
    date: '2026-07-31',
    dueDate: '2026-08-05',
    guarantorType: 'Umum',
    items: [
      { id: 'ITM-1', itemCode: 'SRV-DEL-01', sourceModule: 'Persalinan (VK)', description: 'Paket Persalinan Normal VIP (Bidan + Kit Steril)', qty: 1, unitPrice: 3500000, discountAmount: 200000, taxAmount: 0, subtotal: 3300000 },
      { id: 'ITM-2', itemCode: 'FAR-OBT-02', sourceModule: 'Farmasi', description: 'Oxytocin Inj 10 IU, Fe Sulfat & Analgesik', qty: 1, unitPrice: 250000, discountAmount: 0, taxAmount: 0, subtotal: 250000 },
      { id: 'ITM-3', itemCode: 'LAB-HEM-01', sourceModule: 'Laboratorium', description: 'Laboratorium Darah Lengkap & Protein Urine', qty: 1, unitPrice: 155000, discountAmount: 0, taxAmount: 0, subtotal: 155000 },
    ],
    subtotal: 3905000,
    totalDiscount: 200000,
    totalTax: 0,
    grandTotal: 3705000,
    paidAmount: 3705000,
    remainingAmount: 0,
    status: 'Lunas',
    cashierName: 'Ahmad S.Ak (Kasir)',
    notes: 'Pembayaran Lunas via Transfer BCA & QRIS',
  },
  {
    id: 'INV-2026-002',
    invoiceNo: 'INV/202607/8802',
    rmNumber: 'RM-2026-0082',
    patientName: 'Ny. Rahma Yulia',
    branchName: 'Cabang Pusat Matraman',
    date: '2026-07-31',
    dueDate: '2026-08-15',
    guarantorType: 'BPJS Kesehatan',
    guarantorName: 'BPJS Kesehatan KCP Jakarta',
    items: [
      { id: 'ITM-4', itemCode: 'SRV-ANC-01', sourceModule: 'Poli ANC', description: 'Pemeriksaan ANC Trimester 3 + USG 4D', qty: 1, unitPrice: 450000, discountAmount: 0, taxAmount: 0, subtotal: 450000 },
      { id: 'ITM-5', itemCode: 'FAR-OBT-05', sourceModule: 'Farmasi', description: 'Vaksin TT & Vitamin Prenatal 30 Tablet', qty: 1, unitPrice: 180000, discountAmount: 0, taxAmount: 0, subtotal: 180000 },
    ],
    subtotal: 630000,
    totalDiscount: 0,
    totalTax: 0,
    grandTotal: 630000,
    paidAmount: 0,
    remainingAmount: 630000,
    status: 'Belum Dibayar',
    cashierName: 'Ahmad S.Ak (Kasir)',
    notes: 'Klaim BPJS Kebidanan dalam proses verifikasi',
  },
  {
    id: 'INV-2026-003',
    invoiceNo: 'INV/202607/8803',
    rmNumber: 'RM-2026-0112',
    patientName: 'Ny. Dewi Kurniawati',
    branchName: 'Cabang Tebet Raya',
    date: '2026-07-30',
    dueDate: '2026-08-10',
    guarantorType: 'Asuransi Swasta',
    guarantorName: 'Asuransi Prudential Health',
    items: [
      { id: 'ITM-6', itemCode: 'SRV-INP-01', sourceModule: 'Rawat Inap', description: 'Kamar Rawat Nifas VIP (3 Hari 2 Malam)', qty: 3, unitPrice: 800000, discountAmount: 0, taxAmount: 0, subtotal: 2400000 },
      { id: 'ITM-7', itemCode: 'SRV-BABY-01', sourceModule: 'Poli ANC', description: 'Perawatan Bayi Baru Lahir & Periksa BBL', qty: 1, unitPrice: 600000, discountAmount: 0, taxAmount: 0, subtotal: 600000 },
    ],
    subtotal: 3000000,
    totalDiscount: 0,
    totalTax: 0,
    grandTotal: 3000000,
    paidAmount: 1000000,
    remainingAmount: 2000000,
    status: 'Sebagian',
    cashierName: 'Lina Finance',
    notes: 'DP Rp 1.000.000 tunai, sisa Rp 2.000.000 ditagih ke Asuransi',
  }
];

const INITIAL_EXPENSES: ExpenseRecord[] = [
  { id: 'EXP-01', expenseNo: 'EXP-2026-041', category: 'Operasional', title: 'Listrik, Air & Wi-Fi Fiber Optic Klinik Bulan Juli', amount: 8500000, date: '2026-07-28', paymentMethod: 'Transfer BCA', vendorName: 'PLN & Telkom Indonesia', recordedBy: 'Lina Finance', status: 'Disetujui' },
  { id: 'EXP-02', expenseNo: 'EXP-2026-042', category: 'Pembelian', title: 'Restock Oxytocin, Fe Sulfat & Kassa Steril Kebidanan', amount: 18200000, date: '2026-07-29', paymentMethod: 'Transfer Mandiri', vendorName: 'PT Kimia Farma Trading', recordedBy: 'Lina Finance', status: 'Disetujui' },
];

const INITIAL_AR: AccountsReceivableItem[] = [
  { id: 'AR-01', invoiceNo: 'INV/202607/8802', patientName: 'Ny. Rahma Yulia', guarantorName: 'BPJS Kesehatan KCP Jakarta', invoiceDate: '2026-07-31', dueDate: '2026-08-15', totalAmount: 630000, outstandingAmount: 630000, agingDays: 0, agingGroup: '0-30 Hari', status: 'Belum Jatuh Tempo' },
  { id: 'AR-02', invoiceNo: 'INV/202606/7120', patientName: 'Ny. Indah Permata', guarantorName: 'Asuransi Mandiri Inhealth', invoiceDate: '2026-06-15', dueDate: '2026-07-15', totalAmount: 4200000, outstandingAmount: 4200000, agingDays: 46, agingGroup: '31-60 Hari', status: 'Terlambat' },
];

export const BillingView: React.FC<BillingViewProps> = ({
  billings = [],
  patients = [],
  onAddBilling,
  onNavigate,
  onShowToast,
}) => {
  // Navigation Sub-Tabs
  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'billing-engine'
    | 'invoices'
    | 'cashier'
    | 'refunds'
    | 'guarantors'
    | 'accounts-receivable'
    | 'cash-management'
    | 'expenses'
    | 'chart-of-accounts'
    | 'general-journal'
    | 'general-ledger'
    | 'trial-balance'
    | 'financial-reports'
    | 'budgeting'
    | 'ai-finance-assistant'
    | 'audit-trail'
    | 'api-db-docs'
  >('dashboard');

  // Core Finance State
  const [invoices, setInvoices] = useState<FinanceInvoice[]>(INITIAL_INVOICES);
  const [coaList, setCoaList] = useState<AccountCOA[]>(INITIAL_COA);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(INITIAL_EXPENSES);
  const [arList, setArList] = useState<AccountsReceivableItem[]>(INITIAL_AR);
  const [selectedInvoice, setSelectedInvoice] = useState<FinanceInvoice | null>(invoices[0] || null);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [branchFilter, setBranchFilter] = useState('ALL');

  // Cashier Modal State
  const [isCashierModalOpen, setIsCashierModalOpen] = useState(false);
  const [isNewExpenseModalOpen, setIsNewExpenseModalOpen] = useState(false);
  const [isNewCoaModalOpen, setIsNewCoaModalOpen] = useState(false);

  // Cashier Payment Form State
  const [paymentAmount, setPaymentAmount] = useState<number>(3705000);
  const [paymentMethod, setPaymentMethod] = useState<'Tunai' | 'Debit' | 'Kredit' | 'Transfer' | 'QRIS' | 'E-Wallet'>('Tunai');
  const [paymentSplitSecondary, setPaymentSplitSecondary] = useState<boolean>(false);
  const [secondaryAmount, setSecondaryAmount] = useState<number>(0);
  const [secondaryMethod, setSecondaryMethod] = useState<'Tunai' | 'Debit' | 'Kredit' | 'Transfer' | 'QRIS' | 'E-Wallet'>('QRIS');

  // Audit Logs
  const [auditLogs, setAuditLogs] = useState<FinanceAuditLog[]>([
    { id: 'LOG-F1', timestamp: '2026-07-31 08:30', action: 'INVOICE_CREATED', user: 'Ahmad S.Ak', details: 'Pembuatan Invoice INV/202607/8801 Ny. Siti Aminah Rp 3.705.000', amount: 3705000 },
    { id: 'LOG-F2', timestamp: '2026-07-31 08:45', action: 'PAYMENT_RECEIVED', user: 'Ahmad S.Ak', details: 'Penerimaan Pembayaran Lunas INV/202607/8801 via Transfer BCA', amount: 3705000 },
    { id: 'LOG-F3', timestamp: '2026-07-29 14:10', action: 'EXPENSE_ADDED', user: 'Lina Finance', details: 'Pengeluaran Pembelian Obat PT Kimia Farma Rp 18.200.000', amount: 18200000 },
  ]);

  const addAudit = (action: FinanceAuditLog['action'], details: string, amount?: number) => {
    setAuditLogs(prev => [
      {
        id: `LOG-F-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        action,
        user: 'Ahmad S.Ak (Kasir Utama)',
        details,
        amount,
      },
      ...prev,
    ]);
  };

  // Executive Dashboard Stats Calculation
  const stats = useMemo(() => {
    const todayIncome = 12850000;
    const monthIncome = 385000000;
    const unpaidInvoices = invoices.filter(i => i.status === 'Belum Dibayar' || i.status === 'Sebagian').length;
    const paidInvoices = invoices.filter(i => i.status === 'Lunas').length;
    const totalAR = arList.reduce((acc, curr) => acc + curr.outstandingAmount, 0);
    const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0) + 126800000;
    const cashFlowNet = monthIncome - totalExpenses;
    const netProfitMonth = cashFlowNet * 0.88;

    return {
      todayIncome,
      monthIncome,
      unpaidInvoices,
      paidInvoices,
      totalAR,
      totalExpenses,
      cashFlowNet,
      netProfitMonth,
    };
  }, [invoices, expenses, arList]);

  // Handlers
  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoice) return;

    const totalPaidNow = paymentAmount + (paymentSplitSecondary ? secondaryAmount : 0);
    const updatedPaid = selectedInvoice.paidAmount + totalPaidNow;
    const remaining = Math.max(0, selectedInvoice.grandTotal - updatedPaid);
    const newStatus = remaining === 0 ? 'Lunas' : 'Sebagian';

    setInvoices(prev =>
      prev.map(i => {
        if (i.id === selectedInvoice.id) {
          return {
            ...i,
            paidAmount: updatedPaid,
            remainingAmount: remaining,
            status: newStatus,
          };
        }
        return i;
      })
    );

    addAudit('PAYMENT_RECEIVED', `Pembayaran Invoice ${selectedInvoice.invoiceNo} Sebesar Rp ${totalPaidNow.toLocaleString()} (${paymentMethod})`, totalPaidNow);
    setIsCashierModalOpen(false);

    if (onShowToast) {
      onShowToast('Pembayaran Berhasil Diproses', `Invoice ${selectedInvoice.invoiceNo} telah diperbarui dengan status: ${newStatus}.`);
    }
  };

  return (
    <div id="view-billing" className="space-y-6 pb-16">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-950 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-rose-900/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-1 bg-rose-500/20 text-rose-300 text-xs font-semibold rounded-full border border-rose-500/30 flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5 text-rose-400" /> Sprint 17 Financial Grade Accounting ERP
              </span>
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Double-Entry General Ledger Engine
              </span>
              <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/30 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> AI Financial Advisor
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Smart Cashier, Billing, Finance & Accounting Management
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Sistem Otomasi Tagihan Pelayanan, Kasir Multi-Metode, Piutang Penjamin, Pengelolaan Kas & Pengeluaran, Chart of Accounts, Auto-Journaling, Buku Besar, Neraca, Laba Rugi, & AI Financial Insight.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsCashierModalOpen(true)}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-600/30 transition-all flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" /> Buka Sesi Kasir & Bayar
            </button>
            <button
              onClick={() => setActiveTab('financial-reports')}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <BarChart3 className="w-4 h-4 text-emerald-400" /> Laporan Laba Rugi & Neraca
            </button>
          </div>
        </div>
      </div>

      {/* Executive Metric Dashboard Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
        {[
          { label: 'Pendapatan Hari Ini', val: `Rp ${(stats.todayIncome / 1000000).toFixed(1)}Jt`, icon: DollarSign, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Pendapatan Bulan Ini', val: `Rp ${(stats.monthIncome / 1000000).toFixed(0)}Jt`, icon: TrendingUp, color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/40' },
          { label: 'Invoice Belum Lunas', val: stats.unpaidInvoices, icon: Clock, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
          { label: 'Invoice Lunas', val: stats.paidInvoices, icon: CheckCircle2, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40' },
          { label: 'Total Piutang (AR)', val: `Rp ${(stats.totalAR / 1000000).toFixed(1)}Jt`, icon: Landmark, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
          { label: 'Pengeluaran Operasional', val: `Rp ${(stats.totalExpenses / 1000000).toFixed(0)}Jt`, icon: TrendingDown, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Cash Flow Net', val: `Rp ${(stats.cashFlowNet / 1000000).toFixed(0)}Jt`, icon: RefreshCw, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40' },
          { label: 'Estimasi Laba Bersih', val: `Rp ${(stats.netProfitMonth / 1000000).toFixed(0)}Jt`, icon: Scale, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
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
              <div className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100">{w.val}</div>
            </div>
          );
        })}
      </div>

      {/* Main Navigation Sub-Tabs Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-800/50 p-1.5 scrollbar-none gap-1">
          {[
            { id: 'dashboard', label: '1. Dashboard Finance', icon: BarChart3 },
            { id: 'billing-engine', label: '2. Billing Engine', icon: Calculator },
            { id: 'invoices', label: '3. Invoice Management', icon: FileText },
            { id: 'cashier', label: '4. Kasir & Multi-Payment', icon: Wallet },
            { id: 'refunds', label: '5. Refund Management', icon: RefreshCw },
            { id: 'guarantors', label: '6. Penjamin & BPJS', icon: Building2 },
            { id: 'accounts-receivable', label: '7. Piutang (AR) & Aging', icon: Landmark },
            { id: 'cash-management', label: '8. Kas & Cash Management', icon: DollarSign },
            { id: 'expenses', label: '9. Pengeluaran (Expenses)', icon: TrendingDown },
            { id: 'chart-of-accounts', label: '10. Chart of Accounts (COA)', icon: BookOpen },
            { id: 'general-journal', label: '11. Jurnal Umum', icon: Layers },
            { id: 'general-ledger', label: '12. Buku Besar', icon: FileCheck },
            { id: 'trial-balance', label: '13. Neraca Saldo', icon: Scale },
            { id: 'financial-reports', label: '14. Laporan Keuangan', icon: PieChartIcon },
            { id: 'budgeting', label: '15. Anggaran (Budget)', icon: Calendar },
            { id: 'ai-finance-assistant', label: '16. AI Financial Advisor', icon: Sparkles },
            { id: 'audit-trail', label: '17. Audit Trail Log', icon: ShieldCheck },
            { id: 'api-db-docs', label: '18. API & Database Docs', icon: Database },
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

        {/* TAB 1: DASHBOARD FINANCE */}
        {activeTab === 'dashboard' && (
          <div className="p-5 space-y-6 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Overview Pendapatan, Cash Flow & Financial Health
              </h3>
              <span className="text-[10px] text-slate-500 font-mono">Real-time LIS & ERP Integration</span>
            </div>

            {/* Visual Recharts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Chart 1: Monthly Revenue vs Expense */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-rose-600 dark:text-rose-400 text-xs flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4" /> Tren Pendapatan vs Pengeluaran (6 Bulan Terakhir)
                </h4>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[
                      { month: 'Feb', Revenue: 290, Expense: 180 },
                      { month: 'Mar', Revenue: 320, Expense: 200 },
                      { month: 'Apr', Revenue: 310, Expense: 195 },
                      { month: 'Mei', Revenue: 350, Expense: 210 },
                      { month: 'Jun', Revenue: 370, Expense: 220 },
                      { month: 'Jul', Revenue: 385, Expense: 230 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Legend />
                      <Area type="monotone" dataKey="Revenue" name="Pendapatan (Juta)" stroke="#e11d48" fill="#ffe4e6" />
                      <Area type="monotone" dataKey="Expense" name="Pengeluaran (Juta)" stroke="#64748b" fill="#f1f5f9" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2: Revenue Distribution by Service */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-1.5">
                  <PieChartIcon className="w-4 h-4" /> Komposisi Pendapatan Layanan Klinik
                </h4>
                <div className="h-48 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={[
                          { name: 'Persalinan Normal', value: 180 },
                          { name: 'Poli ANC & USG', value: 85 },
                          { name: 'Farmasi Kebidanan', value: 70 },
                          { name: 'Laboratorium', value: 50 },
                        ]}
                        cx="50%"
                        cy="50%"
                        outerRadius={65}
                        dataKey="value"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      >
                        <Cell fill="#e11d48" />
                        <Cell fill="#0d9488" />
                        <Cell fill="#0284c7" />
                        <Cell fill="#16a34a" />
                      </Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Quick Unpaid Invoices Strip */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-500" /> Invoice Aktif Membutuhkan Pembayaran / Pelunasan
              </h4>
              <div className="space-y-2">
                {invoices.map(inv => (
                  <div key={inv.id} className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-rose-600">{inv.invoiceNo}</span>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold ${
                          inv.status === 'Lunas' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {inv.status}
                        </span>
                        <span className="text-[10px] text-slate-400">Penjamin: {inv.guarantorType}</span>
                      </div>
                      <h5 className="font-bold text-slate-800 dark:text-slate-200 text-xs">{inv.patientName} ({inv.rmNumber})</h5>
                      <p className="text-[10px] text-slate-500">Cabang: {inv.branchName} | Jatuh Tempo: {inv.dueDate}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-slate-900 dark:text-slate-100 font-extrabold text-sm">
                        Rp {inv.grandTotal.toLocaleString()}
                      </span>
                      {inv.status !== 'Lunas' && (
                        <button
                          onClick={() => {
                            setSelectedInvoice(inv);
                            setIsCashierModalOpen(true);
                          }}
                          className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg text-[10px]"
                        >
                          Bayar
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AUTOMATED BILLING ENGINE */}
        {activeTab === 'billing-engine' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Automated Billing Engine & Aggregator
              </h3>
              <p className="text-[11px] text-slate-500">
                Sistem otomatis mengumpulkan item tagihan dari Registrasi, Poli ANC, Persalinan VK, Ranap, Farmasi, & Laboratorium.
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="font-bold text-rose-600 text-xs flex items-center gap-1.5">
                <Calculator className="w-4 h-4" /> Alur Integrasi Tagihan Otomatis
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center">
                {[
                  '1. Registrasi & Pendaftaran',
                  '2. Dokter & Bidan Order',
                  '3. Dispensasi Farmasi',
                  '4. Hasil Lab Dirilis',
                  '5. Auto Billing Consolidation',
                  '6. Invoice & Kasir',
                ].map((step, idx) => (
                  <div key={idx} className="p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 font-bold text-[10px] text-slate-700 dark:text-slate-300">
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: INVOICE MANAGEMENT */}
        {activeTab === 'invoices' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Daftar Invoice Tagihan Layanan Pasien
                </h3>
                <p className="text-[11px] text-slate-500">
                  Pengelolaan invoice tagihan pasien umum, BPJS Kesehatan, dan Asuransi Swasta.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                  <tr>
                    <th className="p-3">No Invoice & Tgl</th>
                    <th className="p-3">Pasien & No RM</th>
                    <th className="p-3">Penjamin</th>
                    <th className="p-3 text-right">Total Tagihan</th>
                    <th className="p-3 text-right">Sisa Tagihan</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {invoices.map(inv => (
                    <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-mono font-bold text-rose-600">
                        {inv.invoiceNo}
                        <span className="block text-[10px] text-slate-400 font-normal">{inv.date}</span>
                      </td>
                      <td className="p-3 font-bold text-slate-900 dark:text-slate-100">
                        {inv.patientName}
                        <span className="block text-[10px] text-slate-500">{inv.rmNumber}</span>
                      </td>
                      <td className="p-3 font-medium text-slate-700 dark:text-slate-300">{inv.guarantorType}</td>
                      <td className="p-3 text-right font-extrabold text-slate-900 dark:text-slate-100">
                        Rp {inv.grandTotal.toLocaleString()}
                      </td>
                      <td className="p-3 text-right font-bold text-rose-600">
                        Rp {inv.remainingAmount.toLocaleString()}
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                          inv.status === 'Lunas' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {inv.status}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1">
                        <button
                          onClick={() => {
                            setSelectedInvoice(inv);
                            setIsCashierModalOpen(true);
                          }}
                          className="px-2.5 py-1 bg-rose-600 text-white font-bold rounded-lg text-[10px]"
                        >
                          Bayar / Kwitansi
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 10: CHART OF ACCOUNTS (COA) */}
        {activeTab === 'chart-of-accounts' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Master Chart of Accounts (COA) Standar Akuntansi Klinik
                </h3>
                <p className="text-[11px] text-slate-500">
                  Struktur akun Aset, Kewajiban, Ekuitas, Pendapatan, dan Beban Operasional.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                  <tr>
                    <th className="p-3">Kode Akun</th>
                    <th className="p-3">Nama Akun COA</th>
                    <th className="p-3">Kategori</th>
                    <th className="p-3">Saldo Normal</th>
                    <th className="p-3 text-right">Saldo Terkini (Rp)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {coaList.map(coa => (
                    <tr key={coa.code} className={coa.isHeader ? 'bg-slate-50 dark:bg-slate-800/80 font-bold' : ''}>
                      <td className="p-3 font-mono font-bold text-slate-900 dark:text-slate-100">{coa.code}</td>
                      <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">{coa.name}</td>
                      <td className="p-3">{coa.category}</td>
                      <td className="p-3 font-mono text-[10px]">{coa.normalBalance}</td>
                      <td className="p-3 text-right font-extrabold text-emerald-600">
                        Rp {coa.balance.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 14: LAPORAN KEUANGAN */}
        {activeTab === 'financial-reports' && (
          <div className="p-5 space-y-6 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Laporan Laba Rugi (Income Statement) & Neraca (Balance Sheet)
              </h3>
              <p className="text-[11px] text-slate-500">
                Laporan Keuangan Standar Akuntansi Keuangan (SAK) Kebidanan & Rumah Bersalin.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Laba Rugi Card */}
              <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 border-b pb-2 flex items-center justify-between">
                  <span>Laporan Laba Rugi (Juli 2026)</span>
                  <Printer className="w-4 h-4 text-slate-400 cursor-pointer" />
                </h4>
                <div className="space-y-1.5 font-mono">
                  <div className="flex justify-between font-bold text-emerald-600">
                    <span>Total Pendapatan Layanan:</span>
                    <span>Rp 385.000.000</span>
                  </div>
                  <div className="flex justify-between text-slate-500 pl-3">
                    <span>- Pendapatan Persalinan Normal</span>
                    <span>Rp 180.000.000</span>
                  </div>
                  <div className="flex justify-between text-slate-500 pl-3">
                    <span>- Pendapatan Poliklinik ANC</span>
                    <span>Rp 85.000.000</span>
                  </div>
                  <div className="flex justify-between text-slate-500 pl-3">
                    <span>- Pendapatan Farmasi Kebidanan</span>
                    <span>Rp 70.000.000</span>
                  </div>
                  <div className="flex justify-between text-slate-500 pl-3">
                    <span>- Pendapatan Laboratorium Klinik</span>
                    <span>Rp 50.000.000</span>
                  </div>

                  <div className="border-t pt-2 flex justify-between font-bold text-rose-600">
                    <span>Total Beban Operasional:</span>
                    <span>(Rp 145.000.000)</span>
                  </div>

                  <div className="border-t-2 border-slate-900 dark:border-slate-100 pt-2 flex justify-between font-extrabold text-base text-slate-900 dark:text-slate-100">
                    <span>LABA BERSIH (NET PROFIT):</span>
                    <span>Rp 240.000.000</span>
                  </div>
                </div>
              </div>

              {/* Neraca Card */}
              <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 border-b pb-2 flex items-center justify-between">
                  <span>Laporan Neraca Keseimbangan (Balance Sheet)</span>
                  <Printer className="w-4 h-4 text-slate-400 cursor-pointer" />
                </h4>
                <div className="space-y-1.5 font-mono">
                  <div className="flex justify-between font-bold text-teal-600">
                    <span>TOTAL ASET (ASSETS):</span>
                    <span>Rp 485.000.000</span>
                  </div>
                  <div className="flex justify-between text-slate-500 pl-3">
                    <span>- Kas & Bank Utama</span>
                    <span>Rp 385.000.000</span>
                  </div>
                  <div className="flex justify-between text-slate-500 pl-3">
                    <span>- Piutang Pasien & BPJS</span>
                    <span>Rp 100.000.000</span>
                  </div>

                  <div className="border-t pt-2 flex justify-between font-bold text-amber-600">
                    <span>TOTAL KEWAJIBAN (LIABILITIES):</span>
                    <span>Rp 65.000.000</span>
                  </div>

                  <div className="flex justify-between font-bold text-purple-600">
                    <span>TOTAL EKUITAS (EQUITY):</span>
                    <span>Rp 420.000.000</span>
                  </div>

                  <div className="border-t-2 border-slate-900 dark:border-slate-100 pt-2 flex justify-between font-extrabold text-base text-slate-900 dark:text-slate-100">
                    <span>PASIVA (HUTANG + EKUITAS):</span>
                    <span>Rp 485.000.000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 16: AI FINANCIAL ADVISOR */}
        {activeTab === 'ai-finance-assistant' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-rose-600" /> Smart AI Financial Advisor & Analytics
              </h3>
              <p className="text-[11px] text-slate-500">
                Rekomendasi AI untuk optimasi margin kebidanan, deteksi piutang tertahan, & analisis cash flow.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { title: 'Optimasi Margin Persalinan', desc: 'Paket persalinan normal menyumbang 46.7% dari total pendapatan klinik. Pertimbangkan penambahan fasilitas VIP untuk margin +15%.', color: 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20' },
                { title: 'Peringatan Aging Piutang', desc: 'Terdapat Rp 4.200.000 piutang klaim Asuransi yang melewati 45 hari. Disarankan pengiriman surat reminder penagihan.', color: 'border-amber-500 bg-amber-50 dark:bg-amber-950/20' },
                { title: 'Prediksi Omzet Bulan Depan', desc: 'Proyeksi omzet bulan Agustus diperkirakan mencapai Rp 410.000.000 berdasarkan tren reservasi ANC trimester 3.', color: 'border-teal-500 bg-teal-50 dark:bg-teal-950/20' },
              ].map((card, idx) => (
                <div key={idx} className={`p-4 rounded-xl border-l-4 ${card.color} space-y-2`}>
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs">{card.title}</h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 18: API & DATABASE DOCS */}
        {activeTab === 'api-db-docs' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                API Endpoint Schemas & Finance Database Model
              </h3>
              <p className="text-[11px] text-slate-500">
                Spesifikasi REST API Abstraction Layer & skema relasional tabel keuangan enterprise.
              </p>
            </div>

            <div className="p-4 bg-slate-900 text-slate-200 rounded-xl font-mono text-[11px] space-y-2">
              <div className="text-teal-400 font-bold">// Available Finance REST API Endpoints:</div>
              <div>GET  /api/v1/finance/invoices?status=unpaid</div>
              <div>POST /api/v1/finance/invoices/create</div>
              <div>POST /api/v1/finance/payments/process</div>
              <div>GET  /api/v1/finance/coa-tree</div>
              <div>GET  /api/v1/finance/reports/income-statement</div>
              <div>GET  /api/v1/finance/reports/balance-sheet</div>
            </div>
          </div>
        )}
      </div>

      {/* Cashier Payment Modal */}
      {isCashierModalOpen && selectedInvoice && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Kasir & Processing Pembayaran Invoice
                </h3>
                <span className="text-[10px] text-rose-600 font-mono font-bold">{selectedInvoice.invoiceNo}</span>
              </div>
              <button
                onClick={() => setIsCashierModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleProcessPayment} className="space-y-4 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Pasien:</span>
                  <strong className="text-slate-900 dark:text-slate-100">{selectedInvoice.patientName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Tagihan:</span>
                  <strong className="text-slate-900 dark:text-slate-100 font-mono">Rp {selectedInvoice.grandTotal.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between text-rose-600 font-bold">
                  <span>Sisa Wajib Dibayar:</span>
                  <span className="font-mono">Rp {selectedInvoice.remainingAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">Nominal Pembayaran (Rp)</label>
                <input
                  type="number"
                  value={paymentAmount}
                  onChange={e => setPaymentAmount(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold font-mono text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">Metode Pembayaran</label>
                <select
                  value={paymentMethod}
                  onChange={e => setPaymentMethod(e.target.value as any)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
                >
                  <option value="Tunai">Tunai (Cash)</option>
                  <option value="Transfer">Transfer Bank BCA</option>
                  <option value="QRIS">QRIS / E-Wallet</option>
                  <option value="Debit">Kartu Debit</option>
                  <option value="Kredit">Kartu Kredit</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCashierModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl shadow-md shadow-rose-600/20"
                >
                  Proses Pembayaran & Cetak Kwitansi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

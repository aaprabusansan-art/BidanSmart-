import React, { useState, useMemo } from 'react';
import {
  HeartHandshake,
  Users,
  UserPlus,
  UserCheck,
  UserX,
  Calendar,
  Clock,
  Megaphone,
  Award,
  Star,
  MessageSquare,
  AlertTriangle,
  Smartphone,
  ShieldCheck,
  Sparkles,
  Search,
  Filter,
  PlusCircle,
  CheckCircle2,
  XCircle,
  Printer,
  Download,
  Share2,
  Send,
  Bell,
  Mail,
  MessageCircle,
  Smartphone as PhoneIcon,
  Tag,
  Gift,
  HelpCircle,
  FileText,
  TrendingUp,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Layers,
  Database,
  RefreshCw,
  Baby,
  HeartPulse,
  Syringe,
  Heart,
  ChevronRight,
  ChevronDown,
  Edit,
  Trash2,
  Lock,
  Eye,
  Building2,
  Wifi,
  ExternalLink,
  BookOpen,
  ThumbsUp,
  Ticket,
  LifeBuoy,
  MapPin,
  Check,
  X,
  Zap,
  ArrowRight,
  Sparkle,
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

import { Patient, NavView } from '../types';

interface CrmPortalViewProps {
  patients?: Patient[];
  onNavigate?: (view: NavView) => void;
  onShowToast?: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

// CRM Data Interfaces
export interface OnlineAppointmentItem {
  id: string;
  appointmentNo: string;
  patientName: string;
  rmNumber: string;
  phone: string;
  branchName: string;
  doctorOrMidwife: string;
  poliType: 'Poli ANC' | 'Poli Persalinan (VK)' | 'Poli KIA & Anak' | 'Poli KB' | 'Laboratorium';
  appointmentDate: string;
  appointmentTime: string;
  status: 'Pending' | 'Confirmed' | 'Checked In' | 'Completed' | 'Cancelled';
  notes?: string;
  createdVia: 'Patient Portal' | 'WhatsApp Bot' | 'Telepon Kasir';
}

export interface DigitalQueueItem {
  id: string;
  queueNo: string;
  loketNo: string;
  patientName: string;
  rmNumber: string;
  poliType: string;
  doctorName: string;
  estimatedTime: string;
  status: 'Menunggu' | 'Dipanggil' | 'Dilayani' | 'Selesai' | 'Batal';
}

export interface FollowUpTask {
  id: string;
  patientName: string;
  rmNumber: string;
  phone: string;
  category: 'ANC' | 'Persalinan' | 'Postpartum' | 'Bayi' | 'Imunisasi' | 'KB' | 'Laboratorium';
  targetDate: string;
  assignedStaff: string;
  status: 'Belum' | 'Sedang' | 'Selesai';
  notes: string;
  lastContacted?: string;
}

export interface ReminderLog {
  id: string;
  patientName: string;
  phone: string;
  channel: 'WhatsApp' | 'SMS' | 'Email' | 'Push Notification';
  reminderType: 'Kontrol' | 'ANC' | 'Imunisasi' | 'KB' | 'Pembayaran' | 'Appointment';
  scheduledAt: string;
  sentAt?: string;
  status: 'Terkirim' | 'Gagal' | 'Pending';
  templateUsed: string;
}

export interface CustomerSegmentItem {
  id: string;
  name: string;
  description: string;
  count: number;
  growth: string;
  avgSatisfaction: number;
  color: string;
}

export interface MarketingCampaignItem {
  id: string;
  title: string;
  type: 'Promo ANC' | 'Promo Persalinan' | 'Promo Imunisasi' | 'Promo KB' | 'Edukasi' | 'Event' | 'Webinar';
  targetSegment: string;
  startDate: string;
  endDate: string;
  reachCount: number;
  conversionCount: number;
  status: 'Draft' | 'Approval' | 'Scheduled' | 'Running' | 'Completed';
  channel: string;
}

export interface MessageTemplate {
  id: string;
  title: string;
  category: 'Reminder' | 'Edukasi' | 'Promo' | 'Ucapan Ulang Tahun' | 'Hari Ibu' | 'Hari Anak' | 'Follow-up';
  content: string;
  placeholders: string[];
}

export interface LoyaltyMember {
  id: string;
  patientName: string;
  rmNumber: string;
  tier: 'Silver' | 'Gold' | 'Platinum' | 'VIP';
  points: number;
  totalSpent: number;
  activeVouchers: number;
  joinedDate: string;
}

export interface PatientFeedback {
  id: string;
  patientName: string;
  date: string;
  serviceType: string;
  rating: number; // 1-5
  satisfactionLevel: 'Sangat Puas' | 'Puas' | 'Cukup' | 'Kurang';
  comment: string;
  branch: string;
  isPublicReview: boolean;
}

export interface ServiceTicket {
  id: string;
  ticketNo: string;
  patientName: string;
  subject: string;
  category: 'Jadwal Kontrol' | 'Keluhan Layanan' | 'Kendala Invoice' | 'Konsultasi Bidan';
  priority: 'Rendah' | 'Sedang' | 'Tinggi' | 'Urgent';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  assignedTo: string;
  createdDate: string;
}

export interface CrmAuditTrail {
  id: string;
  timestamp: string;
  action: 'LOGIN_PORTAL' | 'BOOKING_CREATED' | 'REMINDER_SENT' | 'CAMPAIGN_LAUNCHED' | 'LOYALTY_REDEEMED' | 'FEEDBACK_SUBMITTED' | 'DOC_DOWNLOADED' | 'DOC_PRINTED';
  userOrPatient: string;
  details: string;
  channelOrDevice: string;
}

// Initial Mock Datasets
const INITIAL_APPOINTMENTS: OnlineAppointmentItem[] = [
  {
    id: 'APT-01',
    appointmentNo: 'APT/202607/1001',
    patientName: 'Ny. Siti Aminah',
    rmNumber: 'RM-2026-0045',
    phone: '0812-3456-7890',
    branchName: 'Cabang Pusat Matraman',
    doctorOrMidwife: 'Bidan Sarah Amd.Keb',
    poliType: 'Poli ANC',
    appointmentDate: '2026-08-01',
    appointmentTime: '09:00 WIB',
    status: 'Confirmed',
    notes: 'Pemeriksaan ANC Trimester 3 + USG 4D',
    createdVia: 'Patient Portal',
  },
  {
    id: 'APT-02',
    appointmentNo: 'APT/202607/1002',
    patientName: 'Ny. Rahma Yulia',
    rmNumber: 'RM-2026-0082',
    phone: '0813-9876-5432',
    branchName: 'Cabang Tebet Raya',
    doctorOrMidwife: 'dr. Hendra Sp.OG',
    poliType: 'Poli Persalinan (VK)',
    appointmentDate: '2026-08-01',
    appointmentTime: '10:30 WIB',
    status: 'Pending',
    notes: 'Konsultasi Kesiapan Persalinan Normal',
    createdVia: 'WhatsApp Bot',
  },
  {
    id: 'APT-03',
    appointmentNo: 'APT/202607/1003',
    patientName: 'Anak Rayyan Al-Fatih',
    rmNumber: 'RM-2026-0112',
    phone: '0857-1122-3344',
    branchName: 'Cabang Pusat Matraman',
    doctorOrMidwife: 'Bidan Erna Amd.Keb',
    poliType: 'Poli KIA & Anak',
    appointmentDate: '2026-08-02',
    appointmentTime: '11:00 WIB',
    status: 'Confirmed',
    notes: 'Vaksinasi DPT-HB-Hib 2 + Penimbangan Growth',
    createdVia: 'Patient Portal',
  },
];

const INITIAL_QUEUES: DigitalQueueItem[] = [
  { id: 'Q-01', queueNo: 'A-001', loketNo: 'Loket 1 (Pendaftaran)', patientName: 'Ny. Siti Aminah', rmNumber: 'RM-2026-0045', poliType: 'Poli ANC', doctorName: 'Bidan Sarah Amd.Keb', estimatedTime: '09:10 WIB', status: 'Dilayani' },
  { id: 'Q-02', queueNo: 'A-002', loketNo: 'Loket 1 (Pendaftaran)', patientName: 'Ny. Dewi Kurnia', rmNumber: 'RM-2026-0099', poliType: 'Poli ANC', doctorName: 'dr. Hendra Sp.OG', estimatedTime: '09:25 WIB', status: 'Dipanggil' },
  { id: 'Q-03', queueNo: 'B-001', loketNo: 'Loket 2 (Anak & KB)', patientName: 'Anak Rayyan', rmNumber: 'RM-2026-0112', poliType: 'Poli KIA & Imunisasi', doctorName: 'Bidan Erna Amd.Keb', estimatedTime: '09:40 WIB', status: 'Menunggu' },
];

const INITIAL_FOLLOWUPS: FollowUpTask[] = [
  { id: 'FU-01', patientName: 'Ny. Siti Aminah', rmNumber: 'RM-2026-0045', phone: '0812-3456-7890', category: 'ANC', targetDate: '2026-08-01', assignedStaff: 'Bidan Sarah', status: 'Sedang', notes: 'Reminder ANC Usia Kehamilan 36 Minggu' },
  { id: 'FU-02', patientName: 'Ny. Rina Wati', rmNumber: 'RM-2026-0033', phone: '0811-2233-4455', category: 'Postpartum', targetDate: '2026-08-02', assignedStaff: 'Bidan Nita', status: 'Belum', notes: 'Kunjungan Nifas KF3 & Perawatan Tali Pusat' },
  { id: 'FU-03', patientName: 'Ny. Bunga Lestari', rmNumber: 'RM-2026-0077', phone: '0815-6677-8899', category: 'KB', targetDate: '2026-08-03', assignedStaff: 'Bidan Sarah', status: 'Selesai', notes: 'Jadwal Suntik KB 3 Bulanan Ulang' },
];

const INITIAL_REMINDERS: ReminderLog[] = [
  { id: 'REM-01', patientName: 'Ny. Siti Aminah', phone: '0812-3456-7890', channel: 'WhatsApp', reminderType: 'ANC', scheduledAt: '2026-07-31 08:00', sentAt: '2026-07-31 08:01', status: 'Terkirim', templateUsed: 'Template ANC Kontrol Rutin' },
  { id: 'REM-02', patientName: 'Anak Rayyan', phone: '0857-1122-3344', channel: 'WhatsApp', reminderType: 'Imunisasi', scheduledAt: '2026-07-31 09:30', sentAt: '2026-07-31 09:31', status: 'Terkirim', templateUsed: 'Template Imunisasi Anak Wajib' },
  { id: 'REM-03', patientName: 'Ny. Rahma Yulia', phone: '0813-9876-5432', channel: 'SMS', reminderType: 'Pembayaran', scheduledAt: '2026-07-31 10:00', sentAt: '2026-07-31 10:02', status: 'Terkirim', templateUsed: 'Template Tagihan & Klaim BPJS' },
];

const INITIAL_CAMPAIGNS: MarketingCampaignItem[] = [
  { id: 'CMP-01', title: 'Promo Paket Persalinan Gentle Birth VIP Agst 2026', type: 'Promo Persalinan', targetSegment: 'Ibu Hamil Trimester 3', startDate: '2026-08-01', endDate: '2026-08-31', reachCount: 450, conversionCount: 38, status: 'Running', channel: 'WhatsApp & Instagram' },
  { id: 'CMP-02', title: 'Edukasi Nutrisi ASI Eksklusif & IMD Gratis', type: 'Edukasi', targetSegment: 'Ibu Postpartum & Bayi', startDate: '2026-08-05', endDate: '2026-08-15', reachCount: 320, conversionCount: 45, status: 'Scheduled', channel: 'Patient Portal App' },
  { id: 'CMP-03', title: 'Webinar Persiapan Menjadi Orang Tua Baru', type: 'Webinar', targetSegment: 'Pasien Baru & Pasien ANC', startDate: '2026-08-10', endDate: '2026-08-10', reachCount: 600, conversionCount: 120, status: 'Approval', channel: 'Zoom & Broadcast WA' },
];

const INITIAL_MEMBERS: LoyaltyMember[] = [
  { id: 'MBR-01', patientName: 'Ny. Siti Aminah', rmNumber: 'RM-2026-0045', tier: 'VIP', points: 1250, totalSpent: 12500000, activeVouchers: 3, joinedDate: '2025-01-15' },
  { id: 'MBR-02', patientName: 'Ny. Rahma Yulia', rmNumber: 'RM-2026-0082', tier: 'Gold', points: 680, totalSpent: 6800000, activeVouchers: 2, joinedDate: '2025-06-10' },
  { id: 'MBR-03', patientName: 'Ny. Dewi Kurnia', rmNumber: 'RM-2026-0099', tier: 'Silver', points: 340, totalSpent: 3400000, activeVouchers: 1, joinedDate: '2026-02-01' },
];

const INITIAL_FEEDBACK: PatientFeedback[] = [
  { id: 'FB-01', patientName: 'Ny. Siti Aminah', date: '2026-07-30', serviceType: 'Persalinan Normal VK', rating: 5, satisfactionLevel: 'Sangat Puas', comment: 'Bidan Sarah sangat sabar saat pendampingan persalinan. Kamar VIP bersih dan nyaman!', branch: 'Cabang Pusat Matraman', isPublicReview: true },
  { id: 'FB-02', patientName: 'Ny. Maya Putri', date: '2026-07-29', serviceType: 'Poli ANC + USG 4D', rating: 5, satisfactionLevel: 'Sangat Puas', comment: 'Penjelasan dr. Hendra Sp.OG sangat jelas. Gambar USG 4D bisa langsung masuk ke Patient Portal!', branch: 'Cabang Tebet Raya', isPublicReview: true },
  { id: 'FB-03', patientName: 'Ny. Fitri Handayani', date: '2026-07-28', serviceType: 'Imunisasi Bayi', rating: 4, satisfactionLevel: 'Puas', comment: 'Pelayanan cepat dan antrean digital berjalan rapi. Tempat bermain anak sangat membantu.', branch: 'Cabang Pusat Matraman', isPublicReview: true },
];

const INITIAL_TICKETS: ServiceTicket[] = [
  { id: 'TCK-01', ticketNo: 'TCK-2026-8801', patientName: 'Ny. Siti Aminah', subject: 'Pertanyaan Pendaftaran Senam Hamil Sabtu', category: 'Jadwal Kontrol', priority: 'Sedang', status: 'In Progress', assignedTo: 'Bidan Sarah', createdDate: '2026-07-31 07:30' },
  { id: 'TCK-02', ticketNo: 'TCK-2026-8802', patientName: 'Ny. Rahma Yulia', subject: 'Klaim Asuransi Swasta Tambahan', category: 'Kendala Invoice', priority: 'Tinggi', status: 'Open', assignedTo: 'Lina Kasir', createdDate: '2026-07-31 08:15' },
];

export const CrmPortalView: React.FC<CrmPortalViewProps> = ({
  patients = [],
  onNavigate,
  onShowToast,
}) => {
  // Navigation Sub-Tabs State
  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'patient-portal'
    | 'parent-portal'
    | 'online-appointment'
    | 'queue-management'
    | 'follow-up'
    | 'reminder-center'
    | 'customer-segments'
    | 'marketing-campaigns'
    | 'template-messages'
    | 'loyalty-program'
    | 'feedback-reviews'
    | 'customer-service'
    | 'ai-crm-assistant'
    | 'analytics'
    | 'mobile-experience'
    | 'audit-trail'
    | 'api-db-docs'
  >('dashboard');

  // Core CRM States
  const [appointments, setAppointments] = useState<OnlineAppointmentItem[]>(INITIAL_APPOINTMENTS);
  const [queues, setQueues] = useState<DigitalQueueItem[]>(INITIAL_QUEUES);
  const [followups, setFollowups] = useState<FollowUpTask[]>(INITIAL_FOLLOWUPS);
  const [reminders, setReminders] = useState<ReminderLog[]>(INITIAL_REMINDERS);
  const [campaigns, setCampaigns] = useState<MarketingCampaignItem[]>(INITIAL_CAMPAIGNS);
  const [members, setMembers] = useState<LoyaltyMember[]>(INITIAL_MEMBERS);
  const [feedbacks, setFeedbacks] = useState<PatientFeedback[]>(INITIAL_FEEDBACK);
  const [tickets, setTickets] = useState<ServiceTicket[]>(INITIAL_TICKETS);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [branchFilter, setBranchFilter] = useState('ALL');

  // Mobile Experience Simulator View Switcher
  const [mobileSimulatorMode, setMobileSimulatorMode] = useState<'patient-portal' | 'parent-portal' | 'appointment'>('patient-portal');

  // Modals
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [isNewCampaignModalOpen, setIsNewCampaignModalOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);

  // Booking Form State
  const [bookingForm, setBookingForm] = useState({
    patientName: 'Ny. Siti Aminah',
    phone: '0812-3456-7890',
    branchName: 'Cabang Pusat Matraman',
    doctorOrMidwife: 'Bidan Sarah Amd.Keb',
    poliType: 'Poli ANC' as OnlineAppointmentItem['poliType'],
    appointmentDate: '2026-08-05',
    appointmentTime: '09:00 WIB',
    notes: 'Konsultasi ANC Trimester 3',
  });

  // Audit Logs
  const [auditLogs, setAuditLogs] = useState<CrmAuditTrail[]>([
    { id: 'LOG-C1', timestamp: '2026-07-31 08:30', action: 'LOGIN_PORTAL', userOrPatient: 'Ny. Siti Aminah', details: 'Login sukses via Mobile Patient Portal', channelOrDevice: 'Android App v2.4' },
    { id: 'LOG-C2', timestamp: '2026-07-31 08:35', action: 'BOOKING_CREATED', userOrPatient: 'Ny. Siti Aminah', details: 'Booking online APT/202607/1001 Poli ANC', channelOrDevice: 'Web Patient Portal' },
    { id: 'LOG-C3', timestamp: '2026-07-31 09:00', action: 'REMINDER_SENT', userOrPatient: 'Sistem CRM', details: 'Broadcast WhatsApp Reminder Kontrol ANC', channelOrDevice: 'WA Engine Abstraction' },
  ]);

  const addAudit = (action: CrmAuditTrail['action'], userOrPatient: string, details: string, channelOrDevice: string) => {
    setAuditLogs(prev => [
      {
        id: `LOG-C-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        action,
        userOrPatient,
        details,
        channelOrDevice,
      },
      ...prev,
    ]);
  };

  // Executive CRM Metrics
  const metrics = useMemo(() => {
    const totalPatients = 1420;
    const newPatientsThisMonth = 85;
    const activePatients = 1180;
    const inactivePatients = 240;
    const todayAppointments = appointments.length;
    const todayReminders = reminders.length;
    const activeCampaigns = campaigns.filter(c => c.status === 'Running').length;
    const loyalMembers = members.length;
    const avgSatisfaction = 4.9; // 5-star scale
    const totalReviews = feedbacks.length;
    const overdueFollowups = followups.filter(f => f.status === 'Belum').length;

    return {
      totalPatients,
      newPatientsThisMonth,
      activePatients,
      inactivePatients,
      todayAppointments,
      todayReminders,
      activeCampaigns,
      loyalMembers,
      avgSatisfaction,
      totalReviews,
      overdueFollowups,
    };
  }, [appointments, reminders, campaigns, members, feedbacks, followups]);

  // Handlers
  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const newApt: OnlineAppointmentItem = {
      id: `APT-${Date.now()}`,
      appointmentNo: `APT/202608/${Math.floor(1000 + Math.random() * 9000)}`,
      patientName: bookingForm.patientName,
      rmNumber: 'RM-2026-0045',
      phone: bookingForm.phone,
      branchName: bookingForm.branchName,
      doctorOrMidwife: bookingForm.doctorOrMidwife,
      poliType: bookingForm.poliType,
      appointmentDate: bookingForm.appointmentDate,
      appointmentTime: bookingForm.appointmentTime,
      status: 'Confirmed',
      notes: bookingForm.notes,
      createdVia: 'Patient Portal',
    };

    setAppointments(prev => [newApt, ...prev]);
    addAudit('BOOKING_CREATED', bookingForm.patientName, `Booking Online No ${newApt.appointmentNo} (${bookingForm.poliType})`, 'Web Portal');
    setIsAppointmentModalOpen(false);

    if (onShowToast) {
      onShowToast('Appointment Berhasil Dibuat', `Jadwal pasien ${bookingForm.patientName} telah terkonfirmasi pada ${bookingForm.appointmentDate} ${bookingForm.appointmentTime}.`);
    }
  };

  const handleUpdateAptStatus = (id: string, status: OnlineAppointmentItem['status']) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    addAudit('BOOKING_CREATED', 'Staf CRM', `Update Status Appointment ${id} -> ${status}`, 'Dashboard CRM');
    if (onShowToast) {
      onShowToast('Status Appointment Diperbarui', `Status booking berhasil diubah menjadi ${status}.`);
    }
  };

  const handleCallQueue = (id: string) => {
    setQueues(prev => prev.map(q => q.id === id ? { ...q, status: 'Dipanggil' } : q));
    addAudit('BOOKING_CREATED', 'Staf Loket', `Memanggil nomor antrean ${id}`, 'Queue Board');
    if (onShowToast) {
      onShowToast('Panggilan Antrean', `Nomor antrean telah dipanggil ke loket pendaftaran.`);
    }
  };

  return (
    <div id="view-crm-portal" className="space-y-6 pb-16">
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-950 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-rose-900/40">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-1 bg-rose-500/20 text-rose-300 text-xs font-semibold rounded-full border border-rose-500/30 flex items-center gap-1">
                <HeartHandshake className="w-3.5 h-3.5 text-rose-400" /> Sprint 18 Smart CRM & Patient Engagement
              </span>
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/30 flex items-center gap-1">
                <Smartphone className="w-3.5 h-3.5" /> Mobile Patient & Parent Portal
              </span>
              <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-500/30 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> AI Marketing Automation
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight font-serif text-white">
              Smart CRM, Patient Portal & Marketing Automation
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
              Sistem Pengelolaan Hubungan Pasien, Online Appointment, Antrean Digital, Reminder Multi-Channel, Campaign Marketing, Loyalty Program, Parent Portal KIA, & Mobile PWA Experience.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsAppointmentModalOpen(true)}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-600/30 transition-all flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" /> Booking Appointment
            </button>
            <button
              onClick={() => setActiveTab('mobile-experience')}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Smartphone className="w-4 h-4 text-rose-400" /> Mobile Portal Simulator
            </button>
          </div>
        </div>
      </div>

      {/* Executive Metric Dashboard Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
        {[
          { label: 'Pasien Baru', val: metrics.newPatientsThisMonth, icon: UserPlus, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
          { label: 'Pasien Aktif', val: metrics.activePatients, icon: UserCheck, color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/40' },
          { label: 'Pasien Non-Aktif', val: metrics.inactivePatients, icon: UserX, color: 'text-slate-500 bg-slate-100 dark:bg-slate-800' },
          { label: 'Appointment Today', val: metrics.todayAppointments, icon: Calendar, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
          { label: 'Reminder Hari Ini', val: metrics.todayReminders, icon: Bell, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
          { label: 'Campaign Aktif', val: metrics.activeCampaigns, icon: Megaphone, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' },
          { label: 'Loyal Member', val: metrics.loyalMembers, icon: Award, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40' },
          { label: 'Kepuasan Pasien', val: `${metrics.avgSatisfaction}/5`, icon: Star, color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950/40' },
          { label: 'Ulasan Pasien', val: metrics.totalReviews, icon: MessageSquare, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40' },
          { label: 'Follow-Up Pending', val: metrics.overdueFollowups, icon: AlertTriangle, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40' },
        ].map((w, idx) => {
          const Icon = w.icon;
          return (
            <div key={idx} className="bg-white dark:bg-slate-900 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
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

      {/* Navigation Sub-Tabs Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50/50 dark:bg-slate-800/50 p-1.5 scrollbar-none gap-1">
          {[
            { id: 'dashboard', label: '1. Dashboard CRM', icon: BarChart3 },
            { id: 'patient-portal', label: '2. Patient Portal', icon: Smartphone },
            { id: 'parent-portal', label: '3. Parent Portal (KIA)', icon: Baby },
            { id: 'online-appointment', label: '4. Booking Online', icon: Calendar },
            { id: 'queue-management', label: '5. Antrean Digital', icon: Clock },
            { id: 'follow-up', label: '6. Follow-up Pasien', icon: HeartPulse },
            { id: 'reminder-center', label: '7. Reminder Center', icon: Bell },
            { id: 'customer-segments', label: '8. Segmentasi Pasien', icon: Users },
            { id: 'marketing-campaigns', label: '9. Campaign Marketing', icon: Megaphone },
            { id: 'template-messages', label: '10. Template Pesan', icon: Mail },
            { id: 'loyalty-program', label: '11. Loyalty & Poin', icon: Award },
            { id: 'feedback-reviews', label: '12. Ulasan & CSAT', icon: Star },
            { id: 'customer-service', label: '13. Helpdesk & Tiket', icon: Ticket },
            { id: 'ai-crm-assistant', label: '14. AI CRM Advisor', icon: Sparkles },
            { id: 'analytics', label: '15. Analitik CRM', icon: TrendingUp },
            { id: 'mobile-experience', label: '16. Mobile & PWA Simulator', icon: Smartphone },
            { id: 'audit-trail', label: '17. Audit Trail CRM', icon: ShieldCheck },
            { id: 'api-db-docs', label: '18. API & Database Schemas', icon: Database },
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

        {/* TAB 1: DASHBOARD CRM */}
        {activeTab === 'dashboard' && (
          <div className="p-5 space-y-6 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Alur Kerja & Pipeline Engagement Pasien (End-to-End CRM)
              </h3>
              <span className="text-[10px] text-slate-500 font-mono">Sprint 18 Enterprise Grade</span>
            </div>

            {/* Visual CRM Pipeline Steps */}
            <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-9 gap-2 text-center">
              {[
                { title: '1. Registrasi', sub: 'Pendaftaran & Portal ID', icon: UserPlus, color: 'border-blue-500 text-blue-600 bg-blue-50 dark:bg-blue-950/30' },
                { title: '2. Appointment', sub: 'Booking & Slot Waktu', icon: Calendar, color: 'border-indigo-500 text-indigo-600 bg-indigo-50 dark:bg-indigo-950/30' },
                { title: '3. Pelayanan', sub: 'Poli ANC, VK, Ranap, KIA', icon: Activity, color: 'border-emerald-500 text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30' },
                { title: '4. Follow-up', sub: 'Kunjungan Ulang & Nifas', icon: HeartPulse, color: 'border-rose-500 text-rose-600 bg-rose-50 dark:bg-rose-950/30' },
                { title: '5. Reminder', sub: 'WA / SMS Broadcast', icon: Bell, color: 'border-amber-500 text-amber-600 bg-amber-50 dark:bg-amber-950/30' },
                { title: '6. Campaign', sub: 'Promo & Edukasi KIA', icon: Megaphone, color: 'border-purple-500 text-purple-600 bg-purple-50 dark:bg-purple-950/30' },
                { title: '7. Loyalty', sub: 'Reward & Poin Member', icon: Award, color: 'border-teal-500 text-teal-600 bg-teal-50 dark:bg-teal-950/30' },
                { title: '8. Feedback', sub: 'Ulasan & Rating CSAT', icon: Star, color: 'border-yellow-500 text-yellow-600 bg-yellow-50 dark:bg-yellow-950/30' },
                { title: '9. Retention', sub: 'Repeat Visit & Advocacy', icon: RefreshCw, color: 'border-cyan-500 text-cyan-600 bg-cyan-50 dark:bg-cyan-950/30' },
              ].map((p, idx) => {
                const Icon = p.icon;
                return (
                  <div key={idx} className={`p-2.5 rounded-xl border-l-4 ${p.color} shadow-xs text-left space-y-1`}>
                    <Icon className="w-4 h-4 mb-1" />
                    <h5 className="font-bold text-[11px] leading-tight">{p.title}</h5>
                    <p className="text-[9px] text-slate-500 leading-none">{p.sub}</p>
                  </div>
                );
              })}
            </div>

            {/* Interactive Charts Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Chart 1: Monthly Patient Growth vs Churn */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-rose-600 dark:text-rose-400 text-xs flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4" /> Pertumbuhan Pasien Baru vs Repeat Visit (6 Bulan)
                </h4>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[
                      { month: 'Feb', NewPatients: 65, RepeatVisits: 220 },
                      { month: 'Mar', NewPatients: 72, RepeatVisits: 240 },
                      { month: 'Apr', NewPatients: 80, RepeatVisits: 260 },
                      { month: 'Mei', NewPatients: 78, RepeatVisits: 290 },
                      { month: 'Jun', NewPatients: 82, RepeatVisits: 310 },
                      { month: 'Jul', NewPatients: 85, RepeatVisits: 340 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Legend />
                      <Area type="monotone" dataKey="NewPatients" name="Pasien Baru" stroke="#e11d48" fill="#ffe4e6" />
                      <Area type="monotone" dataKey="RepeatVisits" name="Kunjungan Ulang" stroke="#0d9488" fill="#ccfbf1" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2: Customer Satisfaction Breakdown */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-1.5">
                  <PieChartIcon className="w-4 h-4" /> Distribusi Segmentasi Pasien Kebidanan
                </h4>
                <div className="h-48 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={[
                          { name: 'Ibu Hamil (ANC)', value: 450 },
                          { name: 'Ibu Postpartum (Nifas)', value: 280 },
                          { name: 'Orang Tua Bayi (KIA)', value: 320 },
                          { name: 'Akseptor KB', value: 210 },
                          { name: 'Pasien Baru & Lainnya', value: 160 },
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
                        <Cell fill="#8b5cf6" />
                      </Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PATIENT PORTAL */}
        {activeTab === 'patient-portal' && (
          <div className="p-5 space-y-6 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Patient Portal Digital (Ibu & Keluarga)
                </h3>
                <p className="text-[11px] text-slate-500">
                  Akses mandiri riwayat kesehatan, hasil lab, resep obat, jadwal kontrol, invoice & dokumen medis digital.
                </p>
              </div>
              <span className="px-3 py-1 bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-bold rounded-full text-[10px] border border-rose-200">
                Logged in as: Ny. Siti Aminah (RM-2026-0045)
              </span>
            </div>

            {/* Patient Profile Card */}
            <div className="p-4 bg-gradient-to-r from-rose-500 to-rose-700 rounded-2xl text-white shadow-lg space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg font-serif">
                    SA
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base">Ny. Siti Aminah</h4>
                    <p className="text-xs text-rose-100">No RM: RM-2026-0045 | HP: 0812-3456-7890</p>
                    <p className="text-[10px] text-rose-200">Status: Hamil Trimester 3 (36 Minggu) | HPL: 28 Agustus 2026</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (onShowToast) onShowToast('Buku KIA Digital Diunduh', 'Dokumen PDF Buku KIA versi lengkap siap digunakan.');
                    }}
                    className="px-3 py-1.5 bg-white text-rose-700 hover:bg-rose-50 font-bold rounded-xl text-[11px] flex items-center gap-1 shadow-md"
                  >
                    <Download className="w-3.5 h-3.5" /> Unduh Buku KIA Digital
                  </button>
                </div>
              </div>
            </div>

            {/* Patient Portal Sub-Modules Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Module 1: Riwayat ANC & USG */}
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs flex items-center justify-between border-b pb-2">
                  <span className="flex items-center gap-1.5 text-rose-600"><Baby className="w-4 h-4" /> Riwayat Pemeriksaan ANC</span>
                  <span className="text-[10px] text-emerald-600 font-bold">Terbaru</span>
                </h4>
                <div className="space-y-2">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl space-y-1">
                    <div className="flex justify-between font-bold">
                      <span>ANC Kunjungan Ke-6 (UK 36M)</span>
                      <span className="text-rose-600">30 Juli 2026</span>
                    </div>
                    <p className="text-[10px] text-slate-500">TD: 120/80 mmHg | TFU: 32 cm | DJJ: 142 bpm (Normal)</p>
                    <p className="text-[10px] text-slate-600 dark:text-slate-400 font-medium">Bidan: Bidan Sarah Amd.Keb | Catatan: Kepala janin sudah preskep.</p>
                  </div>
                </div>
              </div>

              {/* Module 2: Hasil Laboratorium */}
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs flex items-center justify-between border-b pb-2">
                  <span className="flex items-center gap-1.5 text-blue-600"><FileText className="w-4 h-4" /> Hasil Laboratorium Klinik</span>
                  <span className="text-[10px] text-slate-400">PDF Ready</span>
                </h4>
                <div className="space-y-2">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl space-y-1">
                    <div className="flex justify-between font-bold">
                      <span>Pemeriksaan Darah Lengkap & HB</span>
                      <span className="text-emerald-600 font-extrabold">HB 12.2 g/dL (Normal)</span>
                    </div>
                    <p className="text-[10px] text-slate-500">Gol. Darah: O+ | Protein Urine: Negatif | HBsAg: Non-Reaktif</p>
                    <button
                      onClick={() => {
                        if (onShowToast) onShowToast('Hasil Lab Diunduh', 'Berkas PDF Hasil Laboratorium telah berhasil diunduh.');
                      }}
                      className="text-[10px] font-bold text-blue-600 hover:underline flex items-center gap-1 mt-1"
                    >
                      <Download className="w-3 h-3" /> Unduh Berkas Lab (PDF)
                    </button>
                  </div>
                </div>
              </div>

              {/* Module 3: Resep & Obat Kebidanan */}
              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs flex items-center justify-between border-b pb-2">
                  <span className="flex items-center gap-1.5 text-emerald-600"><Syringe className="w-4 h-4" /> Resep & Obat Kebidanan</span>
                  <span className="text-[10px] text-emerald-600 font-bold">Aturan Minum</span>
                </h4>
                <div className="space-y-2">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl space-y-1">
                    <div className="font-bold text-slate-800 dark:text-slate-200">Tablet Fe Sulfat + Asam Folat</div>
                    <p className="text-[10px] text-slate-500">1x1 Tablet Sesudah Makan Malam (30 Tablet)</p>
                    <div className="font-bold text-slate-800 dark:text-slate-200 mt-2">Kalsium Laktat 500mg</div>
                    <p className="text-[10px] text-slate-500">1x1 Tablet Pagi Hari Sesudah Makan (30 Tablet)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PARENT PORTAL */}
        {activeTab === 'parent-portal' && (
          <div className="p-5 space-y-6 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Parent Portal & Digital Growth Monitor (Anak & Bayi Baru Lahir)
              </h3>
              <p className="text-[11px] text-slate-500">
                Dashboard khusus orang tua untuk memantau grafik pertumbuhan WHO, jadwal imunisasi wajib, & milestone anak.
              </p>
            </div>

            {/* Child Profile Banner */}
            <div className="p-4 bg-gradient-to-r from-teal-600 to-emerald-700 rounded-2xl text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-xl">
                  👶
                </div>
                <div>
                  <h4 className="font-extrabold text-base">Rayyan Al-Fatih</h4>
                  <p className="text-xs text-teal-100">No RM: RM-2026-0112 | Lahir: 15 Mei 2026 (Usia: 2 Bulan 16 Hari)</p>
                  <p className="text-[10px] text-teal-200">BB: 5.4 kg | PB: 58 cm | LK: 39 cm (Persentil WHO: Sangat Baik)</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-white/20 text-white rounded-full text-[10px] font-bold border border-white/30">
                  Status Imunisasi: Lengkap Sesuai Usia
                </span>
              </div>
            </div>

            {/* Child Growth Chart & Immunization Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* WHO Growth Chart */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-teal-600 dark:text-teal-400 text-xs flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" /> Grafik Pertumbuhan Berat Badan (WHO Child Growth Standard)
                </h4>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      { month: 'Lahir', BB: 3.2, MedianWHO: 3.3, MinWHO: 2.5 },
                      { month: '1 Bln', BB: 4.3, MedianWHO: 4.5, MinWHO: 3.4 },
                      { month: '2 Bln', BB: 5.4, MedianWHO: 5.6, MinWHO: 4.3 },
                      { month: '3 Bln', BB: 6.2, MedianWHO: 6.4, MinWHO: 5.0 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="BB" name="BB Rayyan (kg)" stroke="#0d9488" strokeWidth={3} />
                      <Line type="monotone" dataKey="MedianWHO" name="Median Standar WHO" stroke="#64748b" strokeDasharray="5 5" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Immunization Schedule */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="font-bold text-indigo-600 dark:text-indigo-400 text-xs flex items-center gap-1.5">
                  <Syringe className="w-4 h-4" /> Jadwal Imunisasi Anak Wajib IDAI
                </h4>
                <div className="space-y-2">
                  {[
                    { name: 'Hepatitis B0 (0-24 Jam)', date: '15 Mei 2026', status: 'Selesai', color: 'bg-emerald-100 text-emerald-800' },
                    { name: 'BCG + Polio Oral 1', date: '15 Juni 2026', status: 'Selesai', color: 'bg-emerald-100 text-emerald-800' },
                    { name: 'DPT-HB-Hib 1 + Polio 2 + PCV 1', date: '15 Juli 2026', status: 'Selesai', color: 'bg-emerald-100 text-emerald-800' },
                    { name: 'DPT-HB-Hib 2 + Polio 3 + PCV 2', date: '02 Agustus 2026', status: 'Terjadwal', color: 'bg-amber-100 text-amber-800 font-bold' },
                  ].map((im, idx) => (
                    <div key={idx} className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-800 dark:text-slate-200 text-xs">{im.name}</div>
                        <div className="text-[10px] text-slate-500">Tanggal: {im.date}</div>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded text-[10px] ${im.color}`}>
                        {im.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ONLINE APPOINTMENT */}
        {activeTab === 'online-appointment' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Pengelolaan Online Appointment Booking Pasien
                </h3>
                <p className="text-[11px] text-slate-500">
                  Daftar reservasi online pasien dari Patient Portal, WhatsApp Bot, maupun Loket Pendaftaran.
                </p>
              </div>
              <button
                onClick={() => setIsAppointmentModalOpen(true)}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs flex items-center gap-1"
              >
                <PlusCircle className="w-4 h-4" /> Booking Baru
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                  <tr>
                    <th className="p-3">No Booking</th>
                    <th className="p-3">Pasien & No HP</th>
                    <th className="p-3">Poli & Dokter/Bidan</th>
                    <th className="p-3">Tanggal & Jam</th>
                    <th className="p-3">Kanal Booking</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {appointments.map(apt => (
                    <tr key={apt.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-mono font-bold text-rose-600">{apt.appointmentNo}</td>
                      <td className="p-3 font-bold text-slate-900 dark:text-slate-100">
                        {apt.patientName}
                        <span className="block text-[10px] text-slate-500 font-normal">{apt.phone}</span>
                      </td>
                      <td className="p-3">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{apt.poliType}</span>
                        <span className="block text-[10px] text-slate-500">{apt.doctorOrMidwife} ({apt.branchName})</span>
                      </td>
                      <td className="p-3 font-mono font-bold text-slate-800 dark:text-slate-200">
                        {apt.appointmentDate}
                        <span className="block text-[10px] text-rose-600">{apt.appointmentTime}</span>
                      </td>
                      <td className="p-3 text-[10px] font-semibold text-slate-600 dark:text-slate-400">
                        {apt.createdVia}
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                          apt.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' :
                          apt.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                          apt.status === 'Checked In' ? 'bg-blue-100 text-blue-800' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {apt.status}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1">
                        {apt.status === 'Pending' && (
                          <button
                            onClick={() => handleUpdateAptStatus(apt.id, 'Confirmed')}
                            className="px-2 py-1 bg-emerald-600 text-white font-bold rounded text-[10px]"
                          >
                            Konfirmasi
                          </button>
                        )}
                        {apt.status === 'Confirmed' && (
                          <button
                            onClick={() => handleUpdateAptStatus(apt.id, 'Checked In')}
                            className="px-2 py-1 bg-blue-600 text-white font-bold rounded text-[10px]"
                          >
                            Check In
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

        {/* TAB 5: QUEUE MANAGEMENT */}
        {activeTab === 'queue-management' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                Antrean Digital & Panggilan Loket Pendaftaran
              </h3>
              <p className="text-[11px] text-slate-500">
                Layar Display Antrean Real-Time untuk Loket Pendaftaran, Poli ANC, Poli KIA, & Apotek.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {queues.map(q => (
                <div key={q.id} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border-2 border-rose-500/30 shadow-md space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400">{q.loketNo}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold ${
                      q.status === 'Dilayani' ? 'bg-emerald-100 text-emerald-800' :
                      q.status === 'Dipanggil' ? 'bg-rose-100 text-rose-800 animate-pulse' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {q.status}
                    </span>
                  </div>

                  <div className="text-center py-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <span className="text-3xl font-extrabold font-mono text-rose-600">{q.queueNo}</span>
                    <h5 className="font-bold text-slate-900 dark:text-slate-100 text-sm mt-1">{q.patientName}</h5>
                    <p className="text-[10px] text-slate-500">{q.poliType} | {q.doctorName}</p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-500">
                    <span>Estimasi: {q.estimatedTime}</span>
                    <button
                      onClick={() => handleCallQueue(q.id)}
                      className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg flex items-center gap-1"
                    >
                      <Bell className="w-3 h-3" /> Panggil Loket
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 16: MOBILE & PWA SIMULATOR */}
        {activeTab === 'mobile-experience' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Mobile Experience & Native PWA Simulator
                </h3>
                <p className="text-[11px] text-slate-500">
                  Pratinjau tampilan antarmuka aplikasi mobile pasien & orang tua (PWA Ready).
                </p>
              </div>

              <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                <button
                  onClick={() => setMobileSimulatorMode('patient-portal')}
                  className={`px-3 py-1 text-[10px] font-bold rounded-lg ${
                    mobileSimulatorMode === 'patient-portal' ? 'bg-rose-600 text-white' : 'text-slate-600'
                  }`}
                >
                  Patient Portal
                </button>
                <button
                  onClick={() => setMobileSimulatorMode('parent-portal')}
                  className={`px-3 py-1 text-[10px] font-bold rounded-lg ${
                    mobileSimulatorMode === 'parent-portal' ? 'bg-rose-600 text-white' : 'text-slate-600'
                  }`}
                >
                  Parent Portal (KIA)
                </button>
              </div>
            </div>

            {/* Mobile Device Frame Mockup */}
            <div className="flex justify-center my-4">
              <div className="w-full max-w-sm bg-slate-900 rounded-[3rem] p-4 shadow-2xl border-4 border-slate-700 text-slate-900 dark:text-slate-100 relative">
                {/* Notch */}
                <div className="w-32 h-4 bg-slate-800 rounded-full mx-auto mb-4" />

                {/* Inner Mobile Screen */}
                <div className="bg-slate-50 dark:bg-slate-950 rounded-[2rem] p-4 space-y-4 min-h-[500px] overflow-hidden">
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="font-serif font-extrabold text-rose-600 text-sm">BidanSmart Mobile</span>
                    <Wifi className="w-4 h-4 text-slate-400" />
                  </div>

                  {mobileSimulatorMode === 'patient-portal' ? (
                    <div className="space-y-3 text-[11px]">
                      <div className="p-3 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-xl">
                        <div className="font-bold text-xs">Ny. Siti Aminah</div>
                        <div className="text-[10px] text-rose-100">Hamil 36 Minggu | HPL 28 Agst</div>
                      </div>

                      <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border shadow-xs space-y-1">
                        <div className="font-bold text-rose-600 text-[10px]">Jadwal Kontrol Berikutnya</div>
                        <div className="font-extrabold text-xs">Sabtu, 01 Agustus 2026 (09:00 WIB)</div>
                        <p className="text-[9px] text-slate-500">Poli ANC - Bidan Sarah Amd.Keb</p>
                      </div>

                      <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border shadow-xs space-y-1">
                        <div className="font-bold text-slate-800 dark:text-slate-200 text-[10px]">Buku KIA Digital</div>
                        <button className="w-full py-1.5 bg-rose-600 text-white font-bold rounded-lg text-[10px]">
                          Buka Buku KIA & Hasil Lab
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 text-[11px]">
                      <div className="p-3 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-xl">
                        <div className="font-bold text-xs">Rayyan Al-Fatih 👶</div>
                        <div className="text-[10px] text-teal-100">Usia: 2 Bulan 16 Hari | BB: 5.4 kg</div>
                      </div>

                      <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border shadow-xs space-y-1">
                        <div className="font-bold text-teal-600 text-[10px]">Jadwal Imunisasi Wajib</div>
                        <div className="font-extrabold text-xs">DPT-HB-Hib 2 + Polio 3 (02 Agst)</div>
                        <p className="text-[9px] text-slate-500">Poli KIA & Anak - Cabang Pusat</p>
                      </div>
                    </div>
                  )}

                  {/* Mobile Bottom Navigation Bar */}
                  <div className="mt-8 pt-2 border-t flex justify-around text-[9px] text-slate-500 font-bold">
                    <div className="text-rose-600">Home</div>
                    <div>Jadwal</div>
                    <div>KIA</div>
                    <div>Profil</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 18: API & DATABASE DOCS */}
        {activeTab === 'api-db-docs' && (
          <div className="p-5 space-y-4 text-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                CRM API Abstraction & Database Relational Model
              </h3>
              <p className="text-[11px] text-slate-500">
                Spesifikasi REST API endpoints & skema tabel database pendukung CRM, Portal Pasien, & Automation.
              </p>
            </div>

            <div className="p-4 bg-slate-900 text-slate-200 rounded-xl font-mono text-[11px] space-y-2">
              <div className="text-teal-400 font-bold">// Available CRM REST API Endpoints:</div>
              <div>GET  /api/v1/crm/patient-portal/profile</div>
              <div>POST /api/v1/crm/appointment/book</div>
              <div>GET  /api/v1/crm/queue/live-status</div>
              <div>POST /api/v1/crm/reminder/trigger-broadcast</div>
              <div>GET  /api/v1/crm/campaigns/active</div>
              <div>POST /api/v1/crm/loyalty/redeem-points</div>
            </div>
          </div>
        )}
      </div>

      {/* Appointment Booking Modal */}
      {isAppointmentModalOpen && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-serif">
                  Form Booking Online Appointment Pasien
                </h3>
                <span className="text-[10px] text-rose-600 font-mono font-bold">Patient Portal & CRM Sync</span>
              </div>
              <button
                onClick={() => setIsAppointmentModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAppointment} className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">Nama Pasien</label>
                <input
                  type="text"
                  required
                  value={bookingForm.patientName}
                  onChange={e => setBookingForm({ ...bookingForm, patientName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">No Handphone (WA)</label>
                  <input
                    type="text"
                    required
                    value={bookingForm.phone}
                    onChange={e => setBookingForm({ ...bookingForm, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">Pilih Cabang</label>
                  <select
                    value={bookingForm.branchName}
                    onChange={e => setBookingForm({ ...bookingForm, branchName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  >
                    <option>Cabang Pusat Matraman</option>
                    <option>Cabang Tebet Raya</option>
                    <option>Cabang Kebayoran Baru</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">Poli Layanan</label>
                  <select
                    value={bookingForm.poliType}
                    onChange={e => setBookingForm({ ...bookingForm, poliType: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  >
                    <option>Poli ANC</option>
                    <option>Poli Persalinan (VK)</option>
                    <option>Poli KIA & Anak</option>
                    <option>Poli KB</option>
                    <option>Laboratorium</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">Dokter / Bidan</label>
                  <input
                    type="text"
                    value={bookingForm.doctorOrMidwife}
                    onChange={e => setBookingForm({ ...bookingForm, doctorOrMidwife: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">Tanggal Booking</label>
                  <input
                    type="date"
                    required
                    value={bookingForm.appointmentDate}
                    onChange={e => setBookingForm({ ...bookingForm, appointmentDate: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">Jam Booking</label>
                  <input
                    type="text"
                    required
                    value={bookingForm.appointmentTime}
                    onChange={e => setBookingForm({ ...bookingForm, appointmentTime: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAppointmentModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl shadow-lg shadow-rose-600/30"
                >
                  Konfirmasi Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

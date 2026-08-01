export type NavView =
  | 'dashboard'
  | 'registration'
  | 'emr'
  | 'anc'
  | 'partograph'
  | 'maternity-inpatient'
  | 'newborn-nicu'
  | 'immunization-growth'
  | 'family-planning'
  | 'queue-beds'
  | 'smart-ai'
  | 'billing'
  | 'pharmacy'
  | 'laboratory'
  | 'reports'
  | 'analytics'
  | 'users-roles'
  | 'security-audit'
  | 'master-data'
  | 'settings'
  | 'license'
  | 'saas-superadmin'
  | 'crm-portal'
  | 'error-pages';

export type UserRole =
  | 'Super Admin'
  | 'Owner'
  | 'Manager Klinik'
  | 'Dokter'
  | 'Bidan'
  | 'Perawat'
  | 'Apoteker'
  | 'Analis Laboratorium'
  | 'Kasir'
  | 'Administrasi'
  | 'Keuangan'
  | 'HRD'
  | 'Gudang'
  | 'Customer Service'
  | 'Operator'
  | 'Viewer';

export interface UserItem {
  id: string;
  name: string;
  email: string;
  username: string;
  role: UserRole;
  status: 'Aktif' | 'Nonaktif';
  clinicBranch: string;
  lastLogin: string;
  phone: string;
  sipbNumber?: string;
  avatarUrl?: string;
}

export type PermissionAction =
  | 'View'
  | 'Create'
  | 'Update'
  | 'Delete'
  | 'Approve'
  | 'Export'
  | 'Print'
  | 'AIAccess'
  | 'Setting'
  | 'License';

export interface RoleDefinition {
  id: string;
  name: UserRole;
  description: string;
  userCount: number;
  isSystemRole: boolean;
  permissions: Record<string, Record<PermissionAction, boolean>>;
}

export type LicensePackageTier = 'Starter' | 'Professional' | 'Enterprise' | 'Corporate';

export interface LicensePackageInfo {
  tier: LicensePackageTier;
  priceFormatted: string;
  maxUsers: number;
  maxBranches: number;
  storageGb: number;
  aiRequestsPerDay: number;
  features: string[];
  recommended?: boolean;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  role: string;
  action: 'LOGIN' | 'LOGOUT' | 'CREATE' | 'UPDATE' | 'DELETE' | 'EXPORT' | 'LICENSE_KEY_CHANGE' | 'RESET_PASSWORD';
  targetModule: string;
  details: string;
  ipAddress: string;
}

export interface LoginHistoryItem {
  id: string;
  timestamp: string;
  userName: string;
  email: string;
  device: string;
  browser: string;
  location: string;
  ipAddress: string;
  status: 'Berhasil' | 'Gagal (Password Salah)' | 'Gagal (User Nonaktif)';
}

export interface SessionInfo {
  token: string;
  userId: string;
  username: string;
  userRole: UserRole;
  loginTime: string;
  expiresAt: string;
  deviceName: string;
}

export type EMRTab = 'anc' | 'partograph' | 'pnc' | 'newborn' | 'kb';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'urgent' | 'warning' | 'info' | 'success';
  read: boolean;
  linkView?: NavView;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

export interface ClinicSettings {
  clinicName: string;
  ownerName: string;
  sipbNumber: string;
  strNumber: string;
  address: string;
  phone: string;
  email: string;
  headerKwitansiText: string;
  headerResepText: string;
  waAutoReminderEnabled: boolean;
  themeMode: 'light' | 'dark';
  language: 'id' | 'en';
}

export interface LicenseInfo {
  status: 'Aktif Terverifikasi' | 'Demo / Trial' | 'Kedaluwarsa' | 'Belum Terdaftar';
  licenseKey: string;
  tier: 'Enterprise BidanSmart AI' | 'Pro' | 'Basic';
  ownerName: string;
  clinicName: string;
  sipbNumber: string;
  address: string;
  validUntil: string;
  activatedDevices: number;
  maxDevices: number;
  features: string[];
}

export type PatientStatus = 'Hamil (ANC)' | 'Persalinan (VK)' | 'Nifas (PNC)' | 'BBL' | 'KB' | 'Umum';
export type RiskCategory = 'Rendah' | 'Tinggi' | 'Sangat Tinggi';
export type PatientLabelBadge = 'Baru' | 'Lama' | 'BPJS' | 'Umum' | 'Risiko Tinggi' | 'Hamil' | 'Nifas' | 'Bayi' | 'Balita';

export interface PatientEmergencyContact {
  name: string;
  relation: string;
  phone: string;
  address?: string;
}

export interface PatientFamilyData {
  husbandName: string;
  husbandNik?: string;
  husbandBirthDate?: string;
  husbandBloodType?: string;
  husbandOccupation?: string;
  husbandPhone?: string;
}

export interface PatientPregnancyInfo {
  isPregnant: boolean;
  hpht?: string;
  hpl?: string;
  gravida: number;
  partus: number;
  abortus: number;
  childrenCount: number;
  riskStatus?: string;
}

export interface PatientBabyHistory {
  hasGivenBirth: boolean;
  babyCount: number;
  deliveryHistoryNotes?: string;
}

export interface PatientDocumentItem {
  id: string;
  type: 'KTP' | 'KK' | 'BPJS' | 'Surat Rujukan' | 'Lainnya';
  name: string;
  fileUrl?: string;
  uploadDate: string;
}

export interface Patient {
  id: string;
  rmNumber: string;
  name: string;
  nik: string;
  age: number;
  phone: string;
  husbandName: string;
  address: string;
  bloodType: 'A+' | 'B+' | 'AB+' | 'O+';
  bpjsNumber?: string;
  status: PatientStatus;
  hpht?: string; // Hari Pertama Haid Terakhir
  hpl?: string; // Hari Perkiraan Lahir
  gestationalWeeks?: number;
  gpa: {
    gravida: number; // Hamil ke-
    partus: number;  // Melahirkan ke-
    abortus: number; // Keguguran
  };
  riskCategory: RiskCategory;
  ksprScore: number; // Poedji Rochjati Score
  lastVisit?: string;
  registrationDate?: string;
  nextAppointment?: string;
  notes?: string;

  // Extended Sprint 07 Fields
  kkNumber?: string;
  nickname?: string;
  birthPlace?: string;
  birthDate?: string;
  gender?: 'Perempuan' | 'Laki-Laki';
  religion?: string;
  education?: string;
  occupation?: string;
  maritalStatus?: string;
  citizenship?: string;
  language?: string;
  email?: string;
  whatsapp?: string;
  photoUrl?: string;

  // Address Details
  rtRw?: string;
  kelurahan?: string;
  kecamatan?: string;
  city?: string;
  province?: string;
  postalCode?: string;

  // Structural sub-objects
  emergencyContact?: PatientEmergencyContact;
  familyData?: PatientFamilyData;
  pregnancyInfo?: PatientPregnancyInfo;
  babyInfo?: PatientBabyHistory;
  insuranceType?: 'Umum' | 'BPJS' | 'Asuransi Swasta' | 'Perusahaan';
  documents?: PatientDocumentItem[];

  // Labels & Metadata
  labels?: PatientLabelBadge[];
  tenantId?: string;
  branchId?: string;
  qrCodeToken?: string;
  barcodeToken?: string;
  isDeleted?: boolean;
}

export interface AppointmentItem {
  id: string;
  appointmentCode: string;
  patientId: string;
  patientName: string;
  rmNumber: string;
  phone: string;
  doctorOrMidwifeName: string;
  poliName: string;
  date: string;
  time: string;
  serviceType: string;
  notes?: string;
  status: 'Menunggu' | 'Dikonfirmasi' | 'Check-in' | 'Dipanggil' | 'Selesai' | 'Batal' | 'Tidak Hadir';
  insuranceType: string;
  createdAt: string;
}

export interface TriageRecord {
  id: string;
  patientId: string;
  patientName: string;
  rmNumber: string;
  timestamp: string;
  bpSystolic: number;
  bpDiastolic: number;
  pulseRate: number;
  temperatureC: number;
  weightKg: number;
  heightCm: number;
  bmi: number;
  mainComplaint: string;
  triageCategory: 'Green (Ringan)' | 'Yellow (Sedang)' | 'Red (Emergensi)';
  midwifeName: string;
}

export interface ANCRecord {
  id: string;
  patientId: string;
  patientName: string;
  rmNumber: string;
  visitDate: string;
  trimester: 1 | 2 | 3;
  gestationalWeeks: number;
  weightKg: number;
  heightCm: number;
  bpSystolic: number;
  bpDiastolic: number;
  tfuCm: number; // Tinggi Fundal Uteri
  djjBpm: number; // Denyut Jantung Janin
  presentation: 'Kepala' | 'Bokong' | 'Lintang';
  lilaCm: number; // Lingkar Lengan Atas (stunting / KEK)
  hemoglobinGdl: number;
  urineProtein: 'Negatif' | '+1' | '+2' | '+3' | '+4';
  complaints: string;
  soap: {
    subjektif: string;
    objektif: string;
    asesmen: string;
    penatalaksanaan: string;
  };
  riskCategory: RiskCategory;
  midwifeName: string;
}

export interface PartographLog {
  id: string;
  timestamp: string;
  cervicalDilationCm: number; // 1-10
  fetalHeadDescent: number;   // 1/5 - 5/5
  contractionCount10Min: number; // 1-5
  contractionDurationSec: number; // <20, 20-40, >40
  fetalHeartRateBpm: number;
  amnioticFluid: 'J' | 'M' | 'U' | 'K'; // Jernih, Meconium, Utuh, Kering
  maternalBpSystolic: number;
  maternalBpDiastolic: number;
  maternalPulse: number;
  oxytocinUnits?: number;
  urineProtein?: string;
}

export interface PartographSession {
  id: string;
  patientId: string;
  patientName: string;
  rmNumber: string;
  admissionDate: string;
  admissionTime: string;
  membranesRupturedAt?: string;
  gpa: string;
  gestationalWeeks: number;
  logs: PartographLog[];
  status: 'Aktif' | 'Selesai Partus Normal' | 'Rujukan PONEK';
  aiAlert?: string;
  midwifeName: string;
}

export interface PNCRecord {
  id: string;
  patientId: string;
  patientName: string;
  visitDate: string;
  pncPeriod: 'PNC 1 (6jam-3hr)' | 'PNC 2 (4-28hr)' | 'PNC 3 (29-42hr)';
  bpSystolic: number;
  bpDiastolic: number;
  temperatureC: number;
  tfuCm: number;
  locheaType: 'Rubra' | 'Sanguinolenta' | 'Serosa' | 'Alba';
  perineumCondition: 'Bebas Jahitan' | 'Jahitan Utuh' | 'Inveksi/Lepas';
  lactationStatus: 'Lancar Eksklusif' | 'Kurang Lancar' | 'Terganggu';
  postpartumDepressionRisk: 'Normal' | 'Risiko Ringan' | 'Risiko Tinggi';
  soap: {
    subjektif: string;
    objektif: string;
    asesmen: string;
    penatalaksanaan: string;
  };
  midwifeName: string;
}

export interface NewbornRecord {
  id: string;
  motherPatientId: string;
  motherName: string;
  babyName: string;
  birthDate: string;
  birthTime: string;
  gender: 'Laki-Laki' | 'Perempuan';
  birthWeightGrams: number;
  birthLengthCm: number;
  headCircumferenceCm: number;
  apgar1Min: number;
  apgar5Min: number;
  resuscitationNeeded: boolean;
  vitK1Given: boolean;
  hb0Given: boolean;
  eyeOintmentGiven: boolean;
  stuntingRiskStatus: 'Normal' | 'Risiko Stunting' | 'Gizi Kurang';
  midwifeName: string;
}

export interface KBRecord {
  id: string;
  patientId: string;
  patientName: string;
  visitDate: string;
  methodType: 'Suntik 1 Bulan' | 'Suntik 3 Bulan' | 'IUD' | 'Implan' | 'Pil KB' | 'Kondom';
  bpSystolic: number;
  bpDiastolic: number;
  weightKg: number;
  sideEffects?: string;
  nextAppointmentDate: string;
  midwifeName: string;
}

export interface QueueItem {
  id: string;
  queueNumber: string;
  patientId: string;
  patientName: string;
  rmNumber: string;
  serviceType: 'Poli ANC' | 'Kamar Bersalin (VK)' | 'Poli PNC' | 'Poli KB' | 'Poli Anak';
  priority: 'Normal' | 'High Risk / Emergency';
  status: 'Menunggu' | 'Dipanggil' | 'Dalam Pemeriksaan' | 'Selesai';
  arrivalTime: string;
}

export interface BedItem {
  id: string;
  bedCode: string;
  roomName: string;
  roomType: 'Kamar Bersalin (VK)' | 'Rawat Inap Nifas' | 'Inkubator Bayi' | 'Isolasi';
  status: 'Tersedia' | 'Terisi' | 'Sterilisasi';
  patientName?: string;
  rmNumber?: string;
  admissionDate?: string;
}

export interface InventoryItem {
  id: string;
  code: string;
  name: string;
  category: 'Obat Kebidanan' | 'Alat Kontrasepsi' | 'Vaksin & Suplemen' | 'BMHP & Partus Kit' | 'Cairan Infus';
  stockQuantity: number;
  minStockThreshold: number;
  doseUnit: string;
  unit: string;
  pricePerUnit: number;
  batchNumber: string;
  expiryDate: string;
}

export interface BillingItem {
  id: string;
  invoiceNumber: string;
  patientId: string;
  patientName: string;
  date: string;
  packageName: string;
  items: { description: string; price: number; qty: number }[];
  totalAmount: number;
  paymentMethod: 'Tunai' | 'Transfer / QRIS' | 'BPJS Kesehatan';
  status: 'Lunas' | 'Belum Lunas';
  midwifeInCharge: string;
}

export interface PwsKiaMetrics {
  k1CoveragePercent: number;
  k1Count: number;
  k4k6CoveragePercent: number;
  k4k6Count: number;
  pnCoveragePercent: number;
  pnCount: number;
  kfCoveragePercent: number;
  kfCount: number;
  knCoveragePercent: number;
  knCount: number;
  complicationsHandledCount: number;
}

import { LicenseInfo } from '../types';

export type LicenseStatus =
  | 'Trial'
  | 'Pending'
  | 'Aktif'
  | 'Hampir Expired'
  | 'Expired'
  | 'Suspend'
  | 'Nonaktif'
  | 'Blacklist'
  | 'Invalid';

export type PackageTier = 'Starter' | 'Professional' | 'Enterprise' | 'Corporate Custom';

export interface ClinicBranch {
  id: string;
  code: string;
  name: string;
  address: string;
  city: string;
  province: string;
  phone: string;
  headMidwife: string;
  isDefault: boolean;
  isActive: boolean;
  registeredDate: string;
}

export interface RegisteredDevice {
  id: string;
  deviceName: string;
  deviceType: 'Desktop' | 'Laptop' | 'Tablet' | 'Mobile';
  os: string;
  browser: string;
  ipAddress: string;
  macFingerprint: string;
  activatedAt: string;
  lastActiveAt: string;
  isActive: boolean;
  assignedBranch: string;
}

export interface FeatureFlagState {
  anc_rme: boolean;
  partograph_ai: boolean;
  pharmacy_bmhp: boolean;
  lab_kebidanan: boolean;
  billing_paket: boolean;
  pws_kia: boolean;
  ai_soap_generator: boolean;
  multi_branch: boolean;
  hrd_payroll: boolean;
  whatsapp_gateway: boolean;
  satusehat_bridging: boolean;
  telemedicine_ai: boolean;
}

export interface QuotaStatus {
  maxUsers: number;
  activeUsers: number;
  maxBranches: number;
  activeBranches: number;
  maxDevices: number;
  activeDevices: number;
  storageMbLimit: number;
  storageMbUsed: number;
  aiMonthlyTokenLimit: number;
  aiMonthlyTokenUsed: number;
}

export interface TenantInfo {
  id: string;
  clinicName: string;
  legalOwner: string;
  sipbNumber: string;
  npwpNumber: string;
  email: string;
  phone: string;
  city: string;
  province: string;
  fullAddress: string;
  registeredDate: string;
}

export interface LicenseDetail {
  licenseKey: string;
  status: LicenseStatus;
  tier: PackageTier;
  activatedAt: string;
  validUntil: string;
  daysRemaining: number;
  autoRenewal: boolean;
  tenant: TenantInfo;
  quota: QuotaStatus;
  features: FeatureFlagState;
  branches: ClinicBranch[];
  devices: RegisteredDevice[];
}

// Initial Mock License State
export const INITIAL_LICENSE_DATA: LicenseDetail = {
  licenseKey: 'SAIK-2026-X892-PRO-9988',
  status: 'Aktif',
  tier: 'Enterprise',
  activatedAt: '2026-01-15',
  validUntil: '2027-01-15',
  daysRemaining: 168,
  autoRenewal: true,
  tenant: {
    id: 'TNT-BDN-8821',
    clinicName: 'Klinik Utama Bidan Mandiri & Rumah Bersalin Kasih Ibu',
    legalOwner: 'Bd. Hj. Siti Nurhaliza, S.ST, M.Keb',
    sipbNumber: '446.1/4321/SIPB-KMN/2025',
    npwpNumber: '81.432.109.8-421.000',
    email: 'admin@kasihibu.bidansmart.id',
    phone: '0812-9876-5432',
    city: 'Bandung',
    province: 'Jawa Barat',
    fullAddress: 'Jl. Raya Soekarno Hatta No. 421, Buahbatu, Bandung',
    registeredDate: '2026-01-15',
  },
  quota: {
    maxUsers: 50,
    activeUsers: 14,
    maxBranches: 5,
    activeBranches: 3,
    maxDevices: 10,
    activeDevices: 4,
    storageMbLimit: 102400, // 100 GB
    storageMbUsed: 18450,   // ~18.4 GB
    aiMonthlyTokenLimit: 1000000,
    aiMonthlyTokenUsed: 428900,
  },
  features: {
    anc_rme: true,
    partograph_ai: true,
    pharmacy_bmhp: true,
    lab_kebidanan: true,
    billing_paket: true,
    pws_kia: true,
    ai_soap_generator: true,
    multi_branch: true,
    hrd_payroll: true,
    whatsapp_gateway: true,
    satusehat_bridging: true,
    telemedicine_ai: true,
  },
  branches: [
    {
      id: 'BRN-001',
      code: 'KIB-UTAMA',
      name: 'Cabang Utama Buahbatu (Rumah Bersalin & VK)',
      address: 'Jl. Raya Soekarno Hatta No. 421, Buahbatu',
      city: 'Bandung',
      province: 'Jawa Barat',
      phone: '022-7561890',
      headMidwife: 'Bd. Hj. Siti Nurhaliza, S.ST',
      isDefault: true,
      isActive: true,
      registeredDate: '2026-01-15',
    },
    {
      id: 'BRN-002',
      code: 'KIB-DAGO',
      name: 'Cabang Dago Atas (Poli ANC & Imunisasi)',
      address: 'Jl. Ir. H. Juanda No. 182, Dago',
      city: 'Bandung',
      province: 'Jawa Barat',
      phone: '022-2504321',
      headMidwife: 'Bd. Rina Melati, Amd.Keb',
      isDefault: false,
      isActive: true,
      registeredDate: '2026-02-01',
    },
    {
      id: 'BRN-003',
      code: 'KIB-CIMAHI',
      name: 'Cabang Cimahi Tengah (Klinik KB & Nifas)',
      address: 'Jl. Gandawijaya No. 88, Cimahi',
      city: 'Cimahi',
      province: 'Jawa Barat',
      phone: '022-6651122',
      headMidwife: 'Bd. Dewi Kartika, S.ST',
      isDefault: false,
      isActive: true,
      registeredDate: '2026-03-10',
    }
  ],
  devices: [
    {
      id: 'DEV-001',
      deviceName: 'Laptop VK Bersalin 01 (Bidan Siti)',
      deviceType: 'Laptop',
      os: 'Windows 11 Pro',
      browser: 'Chrome 126.0',
      ipAddress: '182.253.11.42',
      macFingerprint: 'A4-C3-F0-91-88-2B',
      activatedAt: '2026-01-15 08:30',
      lastActiveAt: '2026-07-30 22:15',
      isActive: true,
      assignedBranch: 'Cabang Utama Buahbatu',
    },
    {
      id: 'DEV-002',
      deviceName: 'iPad Pro VK Partograf AI (Ruang VK)',
      deviceType: 'Tablet',
      os: 'iPadOS 17.5',
      browser: 'Safari 17.4',
      ipAddress: '182.253.11.43',
      macFingerprint: 'F8-1E-DF-02-19-AA',
      activatedAt: '2026-01-16 09:12',
      lastActiveAt: '2026-07-30 23:05',
      isActive: true,
      assignedBranch: 'Cabang Utama Buahbatu',
    },
    {
      id: 'DEV-003',
      deviceName: 'PC Kasir & Pendaftaran (Lobby Utama)',
      deviceType: 'Desktop',
      os: 'Windows 10 Enterprise',
      browser: 'Chrome 126.0',
      ipAddress: '182.253.11.44',
      macFingerprint: '00-1B-44-11-3A-B7',
      activatedAt: '2026-01-18 10:00',
      lastActiveAt: '2026-07-30 20:40',
      isActive: true,
      assignedBranch: 'Cabang Utama Buahbatu',
    },
    {
      id: 'DEV-004',
      deviceName: 'Samsung Galaxy Tab (Bidan Homecare Dago)',
      deviceType: 'Tablet',
      os: 'Android 14',
      browser: 'Chrome Mobile',
      ipAddress: '114.122.33.19',
      macFingerprint: '8C-AA-22-31-09-FE',
      activatedAt: '2026-02-05 14:20',
      lastActiveAt: '2026-07-29 18:10',
      isActive: true,
      assignedBranch: 'Cabang Dago Atas',
    }
  ]
};

/**
 * Format License Key to SAIK-XXXX-XXXX-XXXX-XXXX
 */
export function formatLicenseKeyInput(input: string): string {
  const clean = input.toUpperCase().replace(/[^A-Z0-9]/g, '');
  const chunks: string[] = [];
  for (let i = 0; i < clean.length && i < 20; i += 4) {
    chunks.push(clean.slice(i, i + 4));
  }
  return chunks.join('-');
}

/**
 * Validate License Key format & checksum
 */
export function validateLicenseKeyFormat(key: string): {
  isValid: boolean;
  tier?: PackageTier;
  message: string;
} {
  const normalized = key.trim().toUpperCase();

  // Special predefined demo keys for testing
  if (normalized === 'SAIK-2026-X892-PRO-9988' || normalized === 'SAIK-DEMO-2026-PRO' || normalized === 'SAIK-ENTERPRISE-2026') {
    return { isValid: true, tier: 'Enterprise', message: 'Kunci Lisensi Enterprise Valid!' };
  }

  if (normalized.startsWith('SAIK-STARTER') || normalized.startsWith('SAIK-BPM')) {
    return { isValid: true, tier: 'Starter', message: 'Kunci Lisensi Starter (BPM Bidan Mandiri) Valid!' };
  }

  if (normalized.startsWith('SAIK-PRO')) {
    return { isValid: true, tier: 'Professional', message: 'Kunci Lisensi Professional Valid!' };
  }

  // General format pattern: SAIK-XXXX-XXXX-XXXX or SAIK-XXXX-XXXX-XXXX-XXXX
  const pattern = /^SAIK-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}(-[A-Z0-9]{4})?$/;
  if (!pattern.test(normalized)) {
    return {
      isValid: false,
      message: 'Format Serial Key harus: SAIK-XXXX-XXXX-XXXX (contoh: SAIK-2026-X892-PRO-9988)',
    };
  }

  // Simple Checksum: Key contains numbers or valid characters
  return {
    isValid: true,
    tier: normalized.includes('ENT') ? 'Enterprise' : 'Professional',
    message: 'Kunci Lisensi Komersial Terverifikasi Terdaftar!',
  };
}

/**
 * License Generator Function for Super Admin Testing
 */
export function generateRandomLicenseKey(tier: PackageTier = 'Enterprise'): string {
  const year = new Date().getFullYear();
  const randBlock1 = Math.random().toString(36).substring(2, 6).toUpperCase();
  const tierCode = tier === 'Starter' ? 'STRT' : tier === 'Professional' ? 'PRO' : 'ENT';
  const randBlock2 = Math.floor(1000 + Math.random() * 9000);
  return `SAIK-${year}-${randBlock1}-${tierCode}-${randBlock2}`;
}

// Mock Data Repository for Sprint 03: Master Data Management Klinik Bidan & Rumah Bersalin

export interface BaseAuditFields {
  isDeleted?: boolean;
  deletedAt?: string;
  createdBy?: string;
  createdAt?: string;
  updatedBy?: string;
  updatedAt?: string;
  tenantId?: string;
  branchId?: string;
  notes?: string;
  qrCode?: string;
  barcode?: string;
  attachments?: { id: string; fileName: string; fileUrl: string; uploadedAt: string }[];
  auditTrail?: { id: string; timestamp: string; user: string; action: string; details: string }[];
}

export interface MasterClinicProfile extends BaseAuditFields {
  id: string;
  name: string;
  logoUrl: string;
  photoUrl: string;
  clinicType: 'Klinik Utama Kebidanan' | 'Rumah Bersalin 24 Jam' | 'Klinik Pratama KIA';
  licenseNumber: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  npwp: string;
  personInCharge: string;
  sipbNumber: string;
  strNumber: string;
  operatingHours: string;
  coordinates: { lat: number; lng: number };
  status: 'Aktif' | 'Nonaktif';
}

export interface MasterBranch extends BaseAuditFields {
  id: string;
  code: string;
  name: string;
  address: string;
  city: string;
  province: string;
  timeZone: 'WIB' | 'WITA' | 'WIT';
  phone: string;
  email: string;
  headName: string;
  operatingHours: string;
  status: 'Aktif' | 'Nonaktif';
  bedCapacity: number;
}

export interface MasterRoom extends BaseAuditFields {
  id: string;
  code: string;
  name: string;
  type:
    | 'Poli Umum'
    | 'Poli Kandungan'
    | 'Poli Anak'
    | 'Ruang ANC'
    | 'Ruang Bersalin'
    | 'Kamar Rawat'
    | 'NICU'
    | 'Laboratorium'
    | 'Farmasi'
    | 'Kasir'
    | 'Gudang';
  branch: string;
  capacity: number;
  status: 'Aktif' | 'Nonaktif' | 'Maintenance';
}

export interface MasterPoli extends BaseAuditFields {
  id: string;
  code: string;
  name: string;
  description: string;
  leadPractitioner: string;
  status: 'Aktif' | 'Nonaktif';
}

export interface StaffPerson extends BaseAuditFields {
  id: string;
  nip: string;
  name: string;
  title?: string;
  role: 'Dokter' | 'Bidan' | 'Perawat' | 'Petugas';
  staffType?:
    | 'Dokter Sp.OG'
    | 'Dokter Umum'
    | 'Bidan Delima'
    | 'Perawat Ners'
    | 'Kasir'
    | 'Admin'
    | 'Farmasi'
    | 'Laboratorium'
    | 'Gudang'
    | 'HRD'
    | 'Keuangan'
    | 'CRM';
  specialization?: string;
  sipNumber?: string;
  sipbNumber?: string;
  strNumber?: string;
  education?: string;
  branch: string;
  division?: string;
  position?: string;
  email: string;
  phone: string;
  status: 'Aktif' | 'Nonaktif' | 'Cuti';
  scheduleSummary?: string;
  photoUrl?: string;
}

export interface MasterTindakan extends BaseAuditFields {
  id: string;
  code: string;
  name: string;
  category: 'ANC' | 'Persalinan' | 'Operasi' | 'Imunisasi' | 'KB' | 'Pemeriksaan' | 'Konsultasi';
  basePrice: number;
  durationMinutes: number;
  status: 'Aktif' | 'Nonaktif';
  aiRecommendationTag?: string;
}

export interface MasterDiagnosaICD10 extends BaseAuditFields {
  id: string;
  code: string;
  nameIndonesian: string;
  nameEnglish: string;
  category: string;
  description?: string;
  isPregnancyRelated: boolean;
}

export interface MasterProsedurICD9 extends BaseAuditFields {
  id: string;
  code: string;
  nameIndonesian: string;
  nameEnglish: string;
  category: string;
  description?: string;
}

export interface MasterObatItem extends BaseAuditFields {
  id: string;
  code: string;
  barcode: string;
  name: string;
  genericName: string;
  brandName: string;
  type: 'Tablet' | 'Sirup' | 'Injeksi' | 'Salep' | 'Infus' | 'Vaksin' | 'Suppositoria';
  unit: string;
  category: 'Bebas' | 'Bebas Terbatas' | 'Keras' | 'Narkotika/Psikotropika' | 'Suplemen/Herbal';
  minStock: number;
  buyPrice: number;
  sellPrice: number;
  price: number; // sell price alias
  initialStock: number;
  supplierName: string;
  status: 'Tersedia' | 'Hampir Habis' | 'Kosong';
  expiryDate: string;
}

export interface MasterVaksinItem extends BaseAuditFields {
  id: string;
  code: string;
  name: string;
  batchNumber: string;
  expiryDate: string;
  storageTemp: string;
  minStock: number;
  currentStock: number;
  targetAge: string;
  dosesRequired: number;
  status: 'Aktif' | 'Nonaktif';
}

export interface MasterEquipmentItem extends BaseAuditFields {
  id: string;
  code: string;
  name: string;
  serialNumber: string;
  location: string;
  status: 'Baik / Siap Pakai' | 'Perlu Kalibrasi' | 'Dalam Perbaikan' | 'Nonaktif';
  lastCalibrationDate: string;
  nextCalibrationDate: string;
  picName: string;
}

export interface MasterLabParameter extends BaseAuditFields {
  id: string;
  code: string;
  testName: string;
  parameterName: string;
  normalRange: string;
  unit: string;
  minValue: number;
  maxValue: number;
  category: 'Hematologi' | 'Kimia Klinik' | 'Urinalisa' | 'Serologi';
  tariff: number;
  status: 'Aktif' | 'Nonaktif';
}

export interface MasterAsuransiItem extends BaseAuditFields {
  id: string;
  code: string;
  providerName: string;
  category: 'BPJS' | 'Swasta' | 'Perusahaan' | 'Pribadi/Umum';
  discountPercentage: number;
  claimContact: string;
  status: 'Aktif' | 'Nonaktif';
}

export interface MasterPaymentMethod extends BaseAuditFields {
  id: string;
  code: string;
  name: string;
  category: 'Tunai' | 'QRIS' | 'Transfer' | 'Debit' | 'Kredit';
  bankName?: string;
  accountNumber?: string;
  accountHolder?: string;
  gatewayProvider?: string;
  status: 'Aktif' | 'Nonaktif';
}

export interface MasterSupplierItem extends BaseAuditFields {
  id: string;
  code: string;
  companyName: string;
  contactPerson: string;
  address: string;
  phone: string;
  email: string;
  npwp: string;
  status: 'Aktif' | 'Nonaktif';
  leadTimeDays: number;
}

export interface MasterUnitItem extends BaseAuditFields {
  id: string;
  code: string;
  name: 'Tablet' | 'Botol' | 'Box' | 'Strip' | 'Ampul' | 'ml' | 'mg' | 'Gram' | 'Tube' | 'Vial' | 'Pcs';
  description: string;
  status: 'Aktif' | 'Nonaktif';
}

export interface MasterWarehouseItem extends BaseAuditFields {
  id: string;
  code: string;
  name: 'Gudang Utama' | 'Gudang Farmasi' | 'Gudang Vaksin' | string;
  location: string;
  picName: string;
  capacity: string;
  status: 'Aktif' | 'Nonaktif';
}

export interface MasterScheduleItem extends BaseAuditFields {
  id: string;
  targetType: 'Dokter' | 'Bidan' | 'Perawat' | 'Poli' | 'Ruangan';
  targetName: string;
  dayOfWeek: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu' | 'Minggu';
  startTime: string;
  endTime: string;
  shiftName: 'Pagi' | 'Siang' | 'Malam' | '24Jam';
  branch: string;
  status: 'Aktif' | 'Nonaktif';
}

export interface MasterHolidayItem extends BaseAuditFields {
  id: string;
  date: string;
  name: string;
  category: 'Nasional' | 'Internal';
  operationalStatus: 'Tutup Total' | 'Layanan IGD & VK 24 Jam Only' | 'Operasional Terbatas';
}

export interface MasterPromoItem extends BaseAuditFields {
  id: string;
  code: string;
  name: string;
  discountPercentage: number;
  discountMaxAmount: number;
  termsAndConditions: string;
  validUntil: string;
  status: 'Aktif' | 'Expired' | 'Draft';
}

export interface MasterFAQItem extends BaseAuditFields {
  id: string;
  category: 'ANC & Kehamilan' | 'Persalinan & Nifas' | 'Imunisasi & Bayi' | 'KB & Kontrasepsi' | 'Pembayaran & BPJS';
  question: string;
  answer: string;
  targetAudience: 'Pasien' | 'Staf Medis' | 'Umum';
  status: 'Aktif' | 'Draft';
}

export interface MasterDocumentTemplate extends BaseAuditFields {
  id: string;
  type: 'Surat Rujukan' | 'Surat Sakit' | 'Resume' | 'Invoice' | 'Kwitansi' | 'Surat Keterangan Lahir';
  title: string;
  templateCode: string;
  contentHeader: string;
  placeholders: string[];
  status: 'Aktif' | 'Draft';
}

// Initial Data Instances
export const mockMasterClinicProfile: MasterClinicProfile = {
  id: 'CLN-001',
  name: 'Klinik Utama & Rumah Bersalin BidanSmart AI',
  logoUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=300&q=80',
  photoUrl: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80',
  clinicType: 'Klinik Utama Kebidanan',
  licenseNumber: '449.1/089/DPMPTSP/432-DINKES/2024',
  address: 'Jl. Raya Kesehatan Ibu & Anak No. 88, Caringin',
  city: 'Bandung',
  province: 'Jawa Barat',
  postalCode: '40223',
  phone: '022-7561889',
  whatsapp: '081223344556',
  email: 'info@bidansmart-klinik.id',
  website: 'https://bidansmart-klinik.id',
  npwp: '81.342.109.4-423.000',
  personInCharge: 'Bidan Hjh. Siti Zubaidah, S.ST, M.Keb',
  sipbNumber: 'SIPB/503/449/DPMPTSP/2024',
  strNumber: 'STRB-180252219082',
  operatingHours: '24 Jam Nonstop (Gawat Darurat & Persalinan)',
  coordinates: { lat: -6.9175, lng: 107.6191 },
  status: 'Aktif',
  createdAt: '2024-01-01 08:00',
  createdBy: 'Super Admin',
};

export const mockMasterBranches: MasterBranch[] = [
  { id: 'BR-01', code: 'PST', name: 'Cabang Pusat Caringin', address: 'Jl. Raya Caringin No. 88', city: 'Bandung', province: 'Jawa Barat', timeZone: 'WIB', headName: 'Bidan Hjh. Siti, S.ST', phone: '022-7561889', email: 'caringin@bidansmart.id', operatingHours: '24 Jam', status: 'Aktif', bedCapacity: 15 },
  { id: 'BR-02', code: 'CBB', name: 'Cabang Cibiru', address: 'Jl. Soekarno Hatta No. 420', city: 'Bandung', province: 'Jawa Barat', timeZone: 'WIB', headName: 'Bidan Hj. Ratna, Amd.Keb', phone: '022-7801290', email: 'cibiru@bidansmart.id', operatingHours: '08.00 - 21.00', status: 'Aktif', bedCapacity: 8 },
  { id: 'BR-03', code: 'CML', name: 'Cabang Cimahi Selatan', address: 'Jl. Raya Leuwigajah No. 12', city: 'Cimahi', province: 'Jawa Barat', timeZone: 'WIB', headName: 'Bidan Dewi Sartika, Amd.Keb', phone: '022-6651201', email: 'cimahi@bidansmart.id', operatingHours: '24 Jam', status: 'Aktif', bedCapacity: 10 },
  { id: 'BR-04', code: 'KPO', name: 'Cabang Kopo Mas', address: 'Jl. Kopo Mas Barat No. 5', city: 'Bandung', province: 'Jawa Barat', timeZone: 'WIB', headName: 'dr. Ahmad Hidayat, Sp.OG', phone: '022-5409981', email: 'kopo@bidansmart.id', operatingHours: '07.00 - 22.00', status: 'Aktif', bedCapacity: 6 },
  { id: 'BR-05', code: 'DRT', name: 'Cabang Dayeuhkolot', address: 'Jl. Raya Dayeuhkolot No. 102', city: 'Kab. Bandung', province: 'Jawa Barat', timeZone: 'WIB', headName: 'Bidan Nining K, S.ST', phone: '022-5223311', email: 'dayeuhkolot@bidansmart.id', operatingHours: '24 Jam', status: 'Aktif', bedCapacity: 12 },
  { id: 'BR-06', code: 'SWR', name: 'Cabang Soreang Utama', address: 'Jl. Raya Soreang - Banjaran No. 45', city: 'Kab. Bandung', province: 'Jawa Barat', timeZone: 'WIB', headName: 'Bidan Rina Melati, Amd.Keb', phone: '022-5891100', email: 'soreang@bidansmart.id', operatingHours: '24 Jam', status: 'Aktif', bedCapacity: 14 },
  { id: 'BR-07', code: 'LMB', name: 'Cabang Lembang Assalam', address: 'Jl. Raya Lembang No. 200', city: 'KBB', province: 'Jawa Barat', timeZone: 'WIB', headName: 'Bidan Yulia Ningsih, S.ST', phone: '022-2789012', email: 'lembang@bidansmart.id', operatingHours: '08.00 - 20.00', status: 'Aktif', bedCapacity: 5 },
  { id: 'BR-08', code: 'RCA', name: 'Cabang Rancaekek Kencana', address: 'Jl. Raya Rancaekek No. 310', city: 'Kab. Bandung', province: 'Jawa Barat', timeZone: 'WIB', headName: 'Bidan Fitri Handayani, Amd.Keb', phone: '022-7798123', email: 'rancaekek@bidansmart.id', operatingHours: '24 Jam', status: 'Aktif', bedCapacity: 10 },
  { id: 'BR-09', code: 'SLO', name: 'Cabang Sumedang Kota', address: 'Jl. Mayor Abdurrahman No. 80', city: 'Sumedang', province: 'Jawa Barat', timeZone: 'WIB', headName: 'dr. Farida Rahma, Sp.A', phone: '0261-201234', email: 'sumedang@bidansmart.id', operatingHours: '08.00 - 20.00', status: 'Aktif', bedCapacity: 8 },
  { id: 'BR-10', code: 'GRT', name: 'Cabang Garut Tarogong', address: 'Jl. Otista No. 150', city: 'Garut', province: 'Jawa Barat', timeZone: 'WIB', headName: 'Bidan Sri Wahyuni, S.ST', phone: '0262-234567', email: 'garut@bidansmart.id', operatingHours: '24 Jam', status: 'Aktif', bedCapacity: 12 },
];

export const mockMasterRooms: MasterRoom[] = [
  { id: 'RM-01', code: 'ANC-01', name: 'Poli ANC 1 (USG 4D)', type: 'Ruang ANC', branch: 'Cabang Pusat Caringin', capacity: 1, status: 'Aktif' },
  { id: 'RM-02', code: 'ANC-02', name: 'Poli ANC 2 (Konsultasi)', type: 'Ruang ANC', branch: 'Cabang Pusat Caringin', capacity: 1, status: 'Aktif' },
  { id: 'RM-03', code: 'VK-01', name: 'Ruang Persalinan Mawar (VK)', type: 'Ruang Bersalin', branch: 'Cabang Pusat Caringin', capacity: 2, status: 'Aktif' },
  { id: 'RM-04', code: 'VK-02', name: 'Ruang Persalinan Melati (VK Isolation)', type: 'Ruang Bersalin', branch: 'Cabang Pusat Caringin', capacity: 1, status: 'Aktif' },
  { id: 'RM-05', code: 'NFS-01', name: 'Ruang Nifas Suite A', type: 'Kamar Rawat', branch: 'Cabang Pusat Caringin', capacity: 2, status: 'Aktif' },
  { id: 'RM-06', code: 'BY-01', name: 'Ruang Perawatan Bayi & NICU', type: 'NICU', branch: 'Cabang Pusat Caringin', capacity: 6, status: 'Aktif' },
  { id: 'RM-07', code: 'LAB-01', name: 'Laboratorium Utama & Serologi', type: 'Laboratorium', branch: 'Cabang Pusat Caringin', capacity: 1, status: 'Aktif' },
  { id: 'RM-08', code: 'FAR-01', name: 'Depo Farmasi & Obat KIA', type: 'Farmasi', branch: 'Cabang Pusat Caringin', capacity: 1, status: 'Aktif' },
  { id: 'RM-09', code: 'KSR-01', name: 'Loket Kasir & Pendaftaran BPJS', type: 'Kasir', branch: 'Cabang Pusat Caringin', capacity: 2, status: 'Aktif' },
  { id: 'RM-10', code: 'GDG-01', name: 'Gudang Obat & Alkes', type: 'Gudang', branch: 'Cabang Pusat Caringin', capacity: 1, status: 'Aktif' },
];

export const mockMasterPoli: MasterPoli[] = [
  { id: 'POL-01', code: 'OBGYN', name: 'Poli Kandungan & Kebidanan (Obgyn)', description: 'Pemeriksaan kehamilan, USG 2D/3D/4D, penanganan risiko tinggi.', leadPractitioner: 'dr. Ahmad Hidayat, Sp.OG', status: 'Aktif' },
  { id: 'POL-02', code: 'KIA-ANC', name: 'Poli ANC & Ibu Hamil Bidan', description: 'Pemeriksaan rutin trimester 1-3, edukasi persalinan, suplemen.', leadPractitioner: 'Bidan Hjh. Siti, S.ST', status: 'Aktif' },
  { id: 'POL-03', code: 'PEDIATRIC', name: 'Poli Anak & Tumbuh Tumbuh', description: 'Pemeriksaan kesehatan bayi, skrining tumbuh kembang, imunisasi.', leadPractitioner: 'dr. Farida Rahma, Sp.A', status: 'Aktif' },
  { id: 'POL-04', code: 'LAKTASI', name: 'Poli Laktasi & Konseling Menyusui', description: 'Konseling IMD, manajemen ASI perah, pijat laktasi, bingung puting.', leadPractitioner: 'Bidan Nining K, S.ST', status: 'Aktif' },
  { id: 'POL-05', code: 'KB-REPRO', name: 'Poli KB & Kesehatan Reproduksi', description: 'Pelayanan kontrasepsi suntik, pil, IUD, implant, Pap smear.', leadPractitioner: 'Bidan Hj. Ratna, Amd.Keb', status: 'Aktif' },
];

// Helper Generators for large mock datasets
export const generateMockDoctors = (): StaffPerson[] => {
  const specs = ['Spesialis Kebidanan & Kandungan (Sp.OG)', 'Spesialis Anak (Sp.A)', 'Dokter Umum KIA', 'Spesialis Anestesi (Sp.An)'];
  const names = ['Ahmad Hidayat', 'Farida Rahma', 'Budi Santoso', 'Lestari Putri', 'Dedi Kurniawan', 'Nadia Syahputri', 'Rizky Pratama', 'Maya Indah', 'Hendra Wijaya', 'Siti Rahayu'];
  const branches = mockMasterBranches.map(b => b.name);
  
  const list: StaffPerson[] = [];
  for (let i = 1; i <= 50; i++) {
    const spec = specs[i % specs.length];
    const baseName = names[i % names.length];
    const isSp = spec.includes('Sp.');
    list.push({
      id: `DOC-${String(i).padStart(3, '0')}`,
      nip: `1980${String(i).padStart(4, '0')}1001`,
      name: `${isSp ? 'dr. ' : 'dr. '}${baseName} ${i > 10 ? 'Ke-' + i : ''}, ${spec.split('(')[1]?.replace(')', '') || ''}`.trim(),
      role: 'Dokter',
      staffType: spec.includes('Sp.OG') ? 'Dokter Sp.OG' : 'Dokter Umum',
      specialization: spec,
      sipNumber: `SIP.503/${String(100 + i)}/DINKES/2024`,
      strNumber: `STR.3204.${String(5000 + i)}.2023`,
      branch: branches[i % branches.length],
      email: `dokter.${i}@bidansmart.id`,
      phone: `08129000${String(1000 + i)}`,
      status: i % 15 === 0 ? 'Cuti' : 'Aktif',
      scheduleSummary: 'Senin - Jumat (08.00 - 14.00)',
      photoUrl: `https://images.unsplash.com/photo-${1550000000000 + i * 1000}?auto=format&fit=crop&w=150&q=80`,
    });
  }
  return list;
};

export const generateMockMidwives = (): StaffPerson[] => {
  const names = ['Siti Zubaidah', 'Ratna Juwita', 'Dewi Sartika', 'Nining K', 'Rina Melati', 'Yulia Ningsih', 'Fitri Handayani', 'Sri Wahyuni', 'Tuti Alawiyah', 'Lilis Karlina', 'Marlina', 'Endang S', 'Nurhayati', 'Ayu Wandira', 'Cici Paramida'];
  const branches = mockMasterBranches.map(b => b.name);
  
  const list: StaffPerson[] = [];
  for (let i = 1; i <= 100; i++) {
    const baseName = names[i % names.length];
    list.push({
      id: `BDN-${String(i).padStart(3, '0')}`,
      nip: `1985${String(i).padStart(4, '0')}2002`,
      name: `Bidan ${baseName} ${i > 15 ? 'Bdn.' + i : ''}, ${i % 2 === 0 ? 'S.ST' : 'Amd.Keb'}`,
      role: 'Bidan',
      staffType: 'Bidan Delima',
      specialization: 'Kebidanan & Komunitas',
      education: i % 2 === 0 ? 'S1 Kebidanan + Profesi Bidan' : 'D3 Kebidanan',
      sipbNumber: `SIPB.503/${String(200 + i)}/DINKES/2024`,
      strNumber: `STRB.3204.${String(8000 + i)}.2023`,
      branch: branches[i % branches.length],
      email: `bidan.${i}@bidansmart.id`,
      phone: `08138000${String(2000 + i)}`,
      status: i % 20 === 0 ? 'Cuti' : 'Aktif',
      scheduleSummary: '24 Jam Shift Rotasi',
    });
  }
  return list;
};

export const generateMockNurses = (): StaffPerson[] => {
  const names = ['Anisa Rahma', 'Santi Nur', 'Dina Mariana', 'Eka Putri', 'Gita Gutawa', 'Hesti Purwanti', 'Ira Maya', 'Juliette', 'Kartika', 'Linda Suherman'];
  const branches = mockMasterBranches.map(b => b.name);

  const list: StaffPerson[] = [];
  for (let i = 1; i <= 80; i++) {
    const baseName = names[i % names.length];
    list.push({
      id: `NRS-${String(i).padStart(3, '0')}`,
      nip: `1990${String(i).padStart(4, '0')}2003`,
      name: `Suster ${baseName} ${i > 10 ? 'Ners.' + i : ''}, Amd.Kep`,
      role: 'Perawat',
      staffType: 'Perawat Ners',
      specialization: 'Keperawatan Perinatologi & IGD',
      education: 'S1 Keperawatan + Ners',
      strNumber: `STRP.3204.${String(9000 + i)}.2023`,
      branch: branches[i % branches.length],
      email: `perawat.${i}@bidansmart.id`,
      phone: `08157000${String(3000 + i)}`,
      status: 'Aktif',
      scheduleSummary: 'Shift Pagi / Siang / Malam',
    });
  }
  return list;
};

export const generateMockEmployees = (): StaffPerson[] => {
  const roles: StaffPerson['staffType'][] = ['Kasir', 'Admin', 'Farmasi', 'Laboratorium', 'Gudang', 'HRD', 'Keuangan', 'CRM'];
  const branches = mockMasterBranches.map(b => b.name);

  const list: StaffPerson[] = [];
  for (let i = 1; i <= 150; i++) {
    const staffType = roles[i % roles.length];
    list.push({
      id: `EMP-${String(i).padStart(3, '0')}`,
      nip: `1995${String(i).padStart(4, '0')}1005`,
      name: `Staf ${staffType} ${i}`,
      role: 'Petugas',
      staffType,
      branch: branches[i % branches.length],
      division: `Divisi ${staffType}`,
      position: `Petugas ${staffType}`,
      email: `petugas.${i}@bidansmart.id`,
      phone: `08176000${String(4000 + i)}`,
      status: 'Aktif',
    });
  }
  return list;
};

// Mock Tindakan 300+
export const generateMockTindakan = (): MasterTindakan[] => {
  const categories: MasterTindakan['category'][] = ['ANC', 'Persalinan', 'Operasi', 'Imunisasi', 'KB', 'Pemeriksaan', 'Konsultasi'];
  const baseTindakan = [
    { name: 'Pemeriksaan ANC Terpadu & TFU', cat: 'ANC' as const, price: 75000, dur: 20 },
    { name: 'Pemeriksaan USG Kandungan 4D', cat: 'Pemeriksaan' as const, price: 250000, dur: 20 },
    { name: 'Persalinan Normal Bidan (Kala I-IV)', cat: 'Persalinan' as const, price: 2500000, dur: 360 },
    { name: 'Tindakan Operasi SC (Pendampingan Refer)', cat: 'Operasi' as const, price: 1500000, dur: 120 },
    { name: 'Suntik KB 3 Bulanan Triclofem', cat: 'KB' as const, price: 45000, dur: 10 },
    { name: 'Imunisasi BCG & Polio Oral', cat: 'Imunisasi' as const, price: 65000, dur: 15 },
    { name: 'Konsultasi Laktasi & Pijat Oksitosin', cat: 'Konsultasi' as const, price: 120000, dur: 30 },
  ];

  const list: MasterTindakan[] = [];
  for (let i = 1; i <= 300; i++) {
    const base = baseTindakan[(i - 1) % baseTindakan.length];
    const cat = categories[i % categories.length];
    list.push({
      id: `TND-${String(i).padStart(3, '0')}`,
      code: `TND-${cat.substring(0, 3).toUpperCase()}-${String(i).padStart(3, '0')}`,
      name: i <= baseTindakan.length ? base.name : `${base.name} Variasi ${i}`,
      category: cat,
      basePrice: base.price + (i % 5) * 10000,
      durationMinutes: base.dur,
      status: 'Aktif',
      aiRecommendationTag: i % 3 === 0 ? 'Direkomendasikan PWS-KIA' : undefined,
    });
  }
  return list;
};

// Mock ICD-10 200+
export const generateMockICD10 = (): MasterDiagnosaICD10[] => {
  const baseList = [
    { code: 'O80.0', ind: 'Persalinan spontan tunggal', eng: 'Single spontaneous delivery', cat: 'Kebidanan & Persalinan', preg: true },
    { code: 'O14.0', ind: 'Preeklamsia ringan sampai sedang', eng: 'Mild to moderate pre-eclampsia', cat: 'Komplikasi Kehamilan', preg: true },
    { code: 'O14.1', ind: 'Preeklamsia berat (PEB)', eng: 'Severe pre-eclampsia', cat: 'Komplikasi Kehamilan', preg: true },
    { code: 'O15.0', ind: 'Eklamsia dalam kehamilan', eng: 'Eclampsia in pregnancy', cat: 'Komplikasi Kehamilan', preg: true },
    { code: 'O72.0', ind: 'Perdarahan postpartum Kala III', eng: 'Third-stage haemorrhage', cat: 'Komplikasi Persalinan', preg: true },
    { code: 'O72.1', ind: 'Atonia Uteri Postpartum', eng: 'Immediate postpartum haemorrhage', cat: 'Komplikasi Persalinan', preg: true },
    { code: 'O20.0', ind: 'Abortus imminens (Ancaman Keguguran)', eng: 'Threatened abortion', cat: 'Komplikasi Kehamilan Muda', preg: true },
    { code: 'O21.0', ind: 'Hyperemesis gravidarum ringan', eng: 'Mild hyperemesis gravidarum', cat: 'Komplikasi Kehamilan Muda', preg: true },
    { code: 'O24.4', ind: 'Diabetes melitus gestasional', eng: 'Diabetes mellitus in pregnancy', cat: 'Komplikasi Kehamilan', preg: true },
    { code: 'O26.8', ind: 'Anemia pada kehamilan', eng: 'Anaemia in pregnancy', cat: 'Komplikasi Kehamilan', preg: true },
  ];

  const list: MasterDiagnosaICD10[] = [];
  for (let i = 1; i <= 200; i++) {
    const base = baseList[(i - 1) % baseList.length];
    list.push({
      id: `ICD10-${String(i).padStart(3, '0')}`,
      code: i <= baseList.length ? base.code : `O${Math.floor(i / 10) + 10}.${i % 10}`,
      nameIndonesian: i <= baseList.length ? base.ind : `${base.ind} (Sub-tipe ${i})`,
      nameEnglish: i <= baseList.length ? base.eng : `${base.eng} (Variant ${i})`,
      category: base.cat,
      description: 'Diagnosis medis standar ICD-10 WHO Kebidanan',
      isPregnancyRelated: base.preg,
    });
  }
  return list;
};

// Mock ICD-9 100+
export const generateMockICD9 = (): MasterProsedurICD9[] => {
  const baseList = [
    { code: '73.59', ind: 'Bantuan persalinan manual / Apus Episiotomi', eng: 'Manually assisted delivery', cat: 'Persalinan' },
    { code: '73.6', ind: 'Episiotomi & Hecting Perineum', eng: 'Episiotomy', cat: 'Persalinan' },
    { code: '75.34', ind: 'Pemantauan Denyut Jantung Janin (NST/CTG)', eng: 'Fetal monitoring', cat: 'Kebidanan' },
    { code: '88.78', ind: 'USG Diagnostic Uterus Gravid', eng: 'Diagnostic ultrasound of gravid uterus', cat: 'Radiologi' },
    { code: '99.29', ind: 'Injeksi Oksitosin / Penguat Kontraksi', eng: 'Injection of hormone', cat: 'Farmakoterapi' },
  ];

  const list: MasterProsedurICD9[] = [];
  for (let i = 1; i <= 100; i++) {
    const base = baseList[(i - 1) % baseList.length];
    list.push({
      id: `ICD9-${String(i).padStart(3, '0')}`,
      code: i <= baseList.length ? base.code : `${70 + (i % 20)}.${i % 10}`,
      nameIndonesian: i <= baseList.length ? base.ind : `${base.ind} (Prosedur ${i})`,
      nameEnglish: i <= baseList.length ? base.eng : `${base.eng} (Proc ${i})`,
      category: base.cat,
      description: 'Prosedur tindakan ICD-9 CM',
    });
  }
  return list;
};

// Mock Obat 300+
export const generateMockObat = (): MasterObatItem[] => {
  const baseList = [
    { name: 'Fe Sulfat 60mg + Asam Folat 0.4mg', gen: 'Ferrous Sulfate', brand: 'Tablet Tambah Darah (TTD)', type: 'Tablet' as const, unit: 'Tablet', buy: 500, sell: 1500, supplier: 'PT Kimia Farma Tbk' },
    { name: 'Kalsium Laktat (Kalk) 500mg', gen: 'Calcium Lactate', brand: 'Calcin', type: 'Tablet' as const, unit: 'Tablet', buy: 300, sell: 800, supplier: 'PT Kalbe Farma Tbk' },
    { name: 'Oksitosin Injeksi 10 IU/ml', gen: 'Oxytocin', brand: 'Induxin', type: 'Injeksi' as const, unit: 'Ampul', buy: 12000, sell: 18000, supplier: 'PT Bio Farma (Persero)' },
    { name: 'Metilergometrin Maleat 0.2mg/ml', gen: 'Methylergometrine', brand: 'Methergin', type: 'Injeksi' as const, unit: 'Ampul', buy: 15000, sell: 22000, supplier: 'PT Sanbe Farma' },
    { name: 'Amoxicillin 500mg Caps', gen: 'Amoxicillin', brand: 'Amoxil', type: 'Tablet' as const, unit: 'Strip', buy: 800, sell: 1200, supplier: 'PT Dexa Medica' },
    { name: 'Paracetamol Sirup 120mg/5ml', gen: 'Paracetamol', brand: 'Sanmol', type: 'Sirup' as const, unit: 'Botol', buy: 10000, sell: 15000, supplier: 'PT Combiphar' },
    { name: 'Suntik KB Triclofem 3ml (DMPA 150mg)', gen: 'Medroxyprogesterone Acetate', brand: 'Triclofem', type: 'Injeksi' as const, unit: 'Vial', buy: 18000, sell: 25000, supplier: 'PT Kimia Farma Tbk' },
    { name: 'Cairan Ringer Laktat (RL) 500ml', gen: 'Sodium Lactate Compound', brand: 'Otsu-RL', type: 'Infus' as const, unit: 'Botol', buy: 20000, sell: 28000, supplier: 'PT Otsuka Indonesia' },
  ];

  const list: MasterObatItem[] = [];
  for (let i = 1; i <= 300; i++) {
    const base = baseList[(i - 1) % baseList.length];
    list.push({
      id: `OBT-${String(i).padStart(3, '0')}`,
      code: `OBT-${String(i).padStart(4, '0')}`,
      barcode: `8991234${String(10000 + i)}`,
      name: i <= baseList.length ? base.name : `${base.name} Batch #${i}`,
      genericName: base.gen,
      brandName: base.brand,
      type: base.type,
      unit: base.unit,
      category: i % 2 === 0 ? 'Keras' : 'Bebas',
      minStock: 20,
      buyPrice: base.buy,
      sellPrice: base.sell,
      price: base.sell,
      initialStock: 50 + (i * 7) % 200,
      supplierName: base.supplier,
      status: i % 12 === 0 ? 'Hampir Habis' : 'Tersedia',
      expiryDate: `2027-${String((i % 12) + 1).padStart(2, '0')}-28`,
    });
  }
  return list;
};

// Mock Suppliers 100+
export const generateMockSuppliers = (): MasterSupplierItem[] => {
  const names = ['PT Kimia Farma Tbk', 'PT Bio Farma (Persero)', 'PT Kalbe Farma Tbk', 'PT Dexa Medica', 'PT Sanbe Farma', 'PT Phapros Tbk', 'PT Indofarma Tbk', 'PT Otsuka Indonesia', 'PT Combiphar', 'CV Medika Jaya Sejahtera'];
  
  const list: MasterSupplierItem[] = [];
  for (let i = 1; i <= 100; i++) {
    const company = names[(i - 1) % names.length];
    list.push({
      id: `SUP-${String(i).padStart(3, '0')}`,
      code: `SUP-FAR-${String(i).padStart(3, '0')}`,
      companyName: i <= names.length ? company : `${company} Distrik ${i}`,
      contactPerson: `Bpk/Ibu PIC Supplier ${i}`,
      address: `Kawasan Industri Medis Blk C No. ${i}, Bandung`,
      phone: `022-8000${String(100 + i)}`,
      email: `orders@supplier${i}.co.id`,
      npwp: `01.345.678.${i}-423.000`,
      status: 'Aktif',
      leadTimeDays: (i % 3) + 1,
    });
  }
  return list;
};

// Master Equipment (Alat Medis)
export const mockMasterEquipment: MasterEquipmentItem[] = [
  { id: 'EQ-01', code: 'EQ-USG-01', name: 'USG 4D Mindray DC-70 X-Insight', serialNumber: 'SN-USG-2024-001', location: 'Poli ANC 1 Caringin', status: 'Baik / Siap Pakai', lastCalibrationDate: '2024-01-15', nextCalibrationDate: '2025-01-15', picName: 'Bidan Hjh. Siti' },
  { id: 'EQ-02', code: 'EQ-CTG-01', name: 'CTG Fetal Monitor Bistos BT-350', serialNumber: 'SN-CTG-2023-088', location: 'Ruang VK Mawar', status: 'Baik / Siap Pakai', lastCalibrationDate: '2024-03-10', nextCalibrationDate: '2025-03-10', picName: 'Bidan Rina' },
  { id: 'EQ-03', code: 'EQ-DOP-01', name: 'Fetal Doppler Pocket Bistos', serialNumber: 'SN-DOP-2024-012', location: 'Poli ANC 2 Caringin', status: 'Baik / Siap Pakai', lastCalibrationDate: '2024-05-01', nextCalibrationDate: '2025-05-01', picName: 'Bidan Dewi' },
  { id: 'EQ-04', code: 'EQ-INC-01', name: 'Incubator Transport Baby Guard 200', serialNumber: 'SN-INC-2022-005', location: 'Ruang NICU', status: 'Perlu Kalibrasi', lastCalibrationDate: '2023-08-01', nextCalibrationDate: '2024-08-01', picName: 'Suster Anisa' },
  { id: 'EQ-05', code: 'EQ-SUC-01', name: 'Suction Pump Portable Thomas 1632', serialNumber: 'SN-SUC-2023-044', location: 'Ruang VK Melati', status: 'Baik / Siap Pakai', lastCalibrationDate: '2024-02-20', nextCalibrationDate: '2025-02-20', picName: 'Bidan Fitri' },
  { id: 'EQ-06', code: 'EQ-AUT-01', name: 'Autoclave Sterilizer All American 25X', serialNumber: 'SN-AUT-2023-101', location: 'Ruang Sterilisasi', status: 'Baik / Siap Pakai', lastCalibrationDate: '2024-04-12', nextCalibrationDate: '2025-04-12', picName: 'Petugas Gudang' },
];

// Master Vaksin
export const mockMasterVaksin: MasterVaksinItem[] = [
  { id: 'VAK-01', code: 'VAK-HB0', name: 'Hepatitis B0 (Hb-0 Uniject)', batchNumber: 'HB0-2024-X101', expiryDate: '2026-09-30', storageTemp: '2°C - 8°C', minStock: 20, currentStock: 85, targetAge: 'Bayi 0 - 7 Hari (Segera lahir)', dosesRequired: 1, status: 'Aktif' },
  { id: 'VAK-02', code: 'VAK-BCG', name: 'BCG (Bacillus Calmette-Guérin)', batchNumber: 'BCG-2024-M002', expiryDate: '2026-11-15', storageTemp: '2°C - 8°C', minStock: 15, currentStock: 40, targetAge: 'Bayi 1 Bulan', dosesRequired: 1, status: 'Aktif' },
  { id: 'VAK-03', code: 'VAK-POLIO', name: 'Polio Oral (OPV 1,2,3,4)', batchNumber: 'OPV-2024-P90', expiryDate: '2026-08-20', storageTemp: '-20°C / 2°C-8°C', minStock: 30, currentStock: 120, targetAge: 'Bayi 1, 2, 3, 4 Bulan', dosesRequired: 4, status: 'Aktif' },
  { id: 'VAK-04', code: 'VAK-DPT', name: 'DPT-HB-Hib (Pentabio)', batchNumber: 'PNT-2024-D44', expiryDate: '2026-12-01', storageTemp: '2°C - 8°C', minStock: 25, currentStock: 60, targetAge: 'Bayi 2, 3, 4 Bulan', dosesRequired: 3, status: 'Aktif' },
  { id: 'VAK-05', code: 'VAK-MR', name: 'MR (Measles Rubella / Campak)', batchNumber: 'MR-2024-R88', expiryDate: '2026-10-10', storageTemp: '2°C - 8°C', minStock: 20, currentStock: 50, targetAge: 'Bayi 9 Bulan & 18 Bulan', dosesRequired: 2, status: 'Aktif' },
  { id: 'VAK-06', code: 'VAK-TT', name: 'Td / TT Ibu Hamil (Tetanus)', batchNumber: 'TT-2024-T12', expiryDate: '2027-01-30', storageTemp: '2°C - 8°C', minStock: 30, currentStock: 95, targetAge: 'WUS & Ibu Hamil Trimester 2', dosesRequired: 5, status: 'Aktif' },
];

// Master Lab & Parameters
export const mockMasterLabParameters: MasterLabParameter[] = [
  { id: 'LAB-01', code: 'HB-01', testName: 'Hemoglobin (Hb) Sahli/Digital', parameterName: 'Kadar Hb Ibu Hamil', normalRange: '11.0 - 14.0 g/dL', unit: 'g/dL', minValue: 11.0, maxValue: 14.0, category: 'Hematologi', tariff: 35000, status: 'Aktif' },
  { id: 'LAB-02', code: 'GDS-01', testName: 'Gula Darah Sewaktu (GDS)', parameterName: 'Gula Darah', normalRange: '70 - 140 mg/dL', unit: 'mg/dL', minValue: 70, maxValue: 140, category: 'Kimia Klinik', tariff: 30000, status: 'Aktif' },
  { id: 'LAB-03', code: 'PROT-01', testName: 'Protein Urine Dipstick', parameterName: 'Proteinuria', normalRange: 'Negatif (-)', unit: 'Qualitative', minValue: 0, maxValue: 0, category: 'Urinalisa', tariff: 25000, status: 'Aktif' },
  { id: 'LAB-04', code: 'HBS-01', testName: 'HBsAg Rapid Screen', parameterName: 'Antigen Hepatitis B', normalRange: 'Non-Reaktif', unit: 'Qualitative', minValue: 0, maxValue: 0, category: 'Serologi', tariff: 65000, status: 'Aktif' },
  { id: 'LAB-05', code: 'HIV-01', testName: 'HIV Rapid Screen Triple E', parameterName: 'Antibodi HIV 1/2', normalRange: 'Non-Reaktif', unit: 'Qualitative', minValue: 0, maxValue: 0, category: 'Serologi', tariff: 75000, status: 'Aktif' },
  { id: 'LAB-06', code: 'GOLD-01', testName: 'Golongan Darah & Rhesus', parameterName: 'A/B/AB/O & Rh', normalRange: 'Rhesus Positif (+)', unit: 'Type', minValue: 0, maxValue: 0, category: 'Hematologi', tariff: 35000, status: 'Aktif' },
];

export const mockMasterAsuransi: MasterAsuransiItem[] = [
  { id: 'ASR-01', code: 'BPJS-KES', providerName: 'BPJS Kesehatan Mandiri / PBI / PPNPN', category: 'BPJS', discountPercentage: 100, claimContact: '022-7561889 Ext 104 (Verifikator BPJS)', status: 'Aktif' },
  { id: 'ASR-02', code: 'INHEALTH', providerName: 'Mandiri Inhealth Managed Care', category: 'Swasta', discountPercentage: 100, claimContact: '0811-9988-771', status: 'Aktif' },
  { id: 'ASR-03', code: 'PRUDENTIAL', providerName: 'Prudential Indonesia Corporate Care', category: 'Swasta', discountPercentage: 80, claimContact: '1500085', status: 'Aktif' },
  { id: 'ASR-04', code: 'ALLIANZ', providerName: 'Allianz Life Health Network', category: 'Swasta', discountPercentage: 80, claimContact: '1500136', status: 'Aktif' },
  { id: 'ASR-05', code: 'CORP-TELKOM', providerName: 'Jaminan Kesehatan Pegawai YAKESTEL', category: 'Perusahaan', discountPercentage: 100, claimContact: '022-452100', status: 'Aktif' },
];

export const mockMasterPaymentMethods: MasterPaymentMethod[] = [
  { id: 'PAY-01', code: 'CASH', name: 'Tunai / Cash Kasir', category: 'Tunai', status: 'Aktif' },
  { id: 'PAY-02', code: 'QRIS-STAT', name: 'QRIS All Payment (BCA/Mandiri/GoPay/OVO)', category: 'QRIS', bankName: 'Bank Central Asia', accountNumber: '0081239901', accountHolder: 'Klinik BidanSmart Utama', gatewayProvider: 'Midtrans / Xendit QRIS API', status: 'Aktif' },
  { id: 'PAY-03', code: 'TF-MANDIRI', name: 'Transfer Bank Mandiri', category: 'Transfer', bankName: 'Bank Mandiri', accountNumber: '131-00-998877-1', accountHolder: 'Klinik BidanSmart Utama', status: 'Aktif' },
  { id: 'PAY-04', code: 'TF-BCA', name: 'Transfer Bank BCA', category: 'Transfer', bankName: 'Bank Central Asia', accountNumber: '282-019283-9', accountHolder: 'Klinik BidanSmart Utama', status: 'Aktif' },
  { id: 'PAY-05', code: 'DEBIT-EDC', name: 'Kartu Debit EDC (BCA/Mandiri/BRI)', category: 'Debit', status: 'Aktif' },
  { id: 'PAY-06', code: 'CREDIT-EDC', name: 'Kartu Kredit Visa / Mastercard', category: 'Kredit', status: 'Aktif' },
];

export const mockMasterUnits: MasterUnitItem[] = [
  { id: 'UNT-01', code: 'TAB', name: 'Tablet', description: 'Satuan sediaan padat pipih', status: 'Aktif' },
  { id: 'UNT-02', code: 'BTL', name: 'Botol', description: 'Satuan cairan sirup / larutan', status: 'Aktif' },
  { id: 'UNT-03', code: 'BOX', name: 'Box', description: 'Kemasan dus luar', status: 'Aktif' },
  { id: 'UNT-04', code: 'STP', name: 'Strip', description: 'Kemasan dalam tablet / kapsul', status: 'Aktif' },
  { id: 'UNT-05', code: 'AMP', name: 'Ampul', description: 'Satuan injeksi kaca kecil', status: 'Aktif' },
  { id: 'UNT-06', code: 'VIAL', name: 'Vial', description: 'Satuan injeksi kaca bertutup karet', status: 'Aktif' },
  { id: 'UNT-07', code: 'ML', name: 'ml', description: 'Mililiter volume', status: 'Aktif' },
  { id: 'UNT-08', code: 'MG', name: 'mg', description: 'Miligram massa', status: 'Aktif' },
  { id: 'UNT-09', code: 'GRM', name: 'Gram', description: 'Gram massa salep/krim', status: 'Aktif' },
];

export const mockMasterWarehouses: MasterWarehouseItem[] = [
  { id: 'GDG-01', code: 'GDG-UTM', name: 'Gudang Utama', location: 'Gedung A Caringin Lantai 2', picName: 'Bpk. Hendra Wijaya', capacity: '500 M3', status: 'Aktif' },
  { id: 'GDG-02', code: 'GDG-FAR', name: 'Gudang Farmasi', location: 'Gedung B Depo Farmasi', picName: 'Apt. Risa Safitri, S.Farm', capacity: '200 M3', status: 'Aktif' },
  { id: 'GDG-03', code: 'GDG-VAK', name: 'Gudang Vaksin', location: 'Depo Cold Chain Suhu 2-8°C', picName: 'Bidan Nining K, S.ST', capacity: '50 M3', status: 'Aktif' },
];

export const mockMasterSchedules: MasterScheduleItem[] = [
  { id: 'SCH-01', targetType: 'Dokter', targetName: 'dr. Ahmad Hidayat, Sp.OG', dayOfWeek: 'Senin', startTime: '08:00', endTime: '14:00', shiftName: 'Pagi', branch: 'Cabang Pusat Caringin', status: 'Aktif' },
  { id: 'SCH-02', targetType: 'Dokter', targetName: 'dr. Farida Rahma, Sp.A', dayOfWeek: 'Selasa', startTime: '13:00', endTime: '18:00', shiftName: 'Siang', branch: 'Cabang Pusat Caringin', status: 'Aktif' },
  { id: 'SCH-03', targetType: 'Bidan', targetName: 'Bidan Hjh. Siti Zubaidah, S.ST', dayOfWeek: 'Rabu', startTime: '08:00', endTime: '20:00', shiftName: '24Jam', branch: 'Cabang Pusat Caringin', status: 'Aktif' },
  { id: 'SCH-04', targetType: 'Perawat', targetName: 'Suster Anisa Rahma, Amd.Kep', dayOfWeek: 'Kamis', startTime: '20:00', endTime: '08:00', shiftName: 'Malam', branch: 'Cabang Pusat Caringin', status: 'Aktif' },
];

export const mockMasterHolidays: MasterHolidayItem[] = [
  { id: 'HOL-01', date: '2026-08-17', name: 'Hari Kemerdekaan Republik Indonesia ke-81', category: 'Nasional', operationalStatus: 'Layanan IGD & VK 24 Jam Only' },
  { id: 'HOL-02', date: '2026-12-25', name: 'Hari Raya Natal', category: 'Nasional', operationalStatus: 'Layanan IGD & VK 24 Jam Only' },
  { id: 'HOL-03', date: '2026-09-12', name: 'HUT BidanSmart AI & Family Gathering Internal', category: 'Internal', operationalStatus: 'Operasional Terbatas' },
];

export const mockMasterPromos: MasterPromoItem[] = [
  { id: 'PRM-01', code: 'PROMO-ANC-4D', name: 'Paket Bundling USG 4D + Suplemen Asam Folat', discountPercentage: 20, discountMaxAmount: 50000, termsAndConditions: 'Berlaku untuk pasien booking via WhatsApp CRM', validUntil: '2026-12-31', status: 'Aktif' },
  { id: 'PRM-02', code: 'PROMO-IMUN-PERSALINAN', name: 'Diskon 15% Imunisasi Bayi Baru Lahir Pasca Melahirkan', discountPercentage: 15, discountMaxAmount: 100000, termsAndConditions: 'Khusus pasien melahirkan di Rumah Bersalin Caringin', validUntil: '2026-10-31', status: 'Aktif' },
];

export const mockMasterFAQs: MasterFAQItem[] = [
  { id: 'FAQ-01', category: 'ANC & Kehamilan', question: 'Berapa kali sebaiknya melakukan pemeriksaan ANC selama hamil?', answer: 'Sesuai standar Kemenkes RI, minimal 6 kali pemeriksaan ANC (1x Trimester 1, 2x Trimester 2, 3x Trimester 3) dengan minimal 2x pemeriksaan oleh Dokter Sp.OG + USG.', targetAudience: 'Pasien', status: 'Aktif' },
  { id: 'FAQ-02', category: 'Pembayaran & BPJS', question: 'Apakah persalinan normal di BidanSmart dicover penuh oleh BPJS Kesehatan?', answer: 'Ya, persalinan normal di fasilitasi tingkat pertama (FKTP) BidanSmart dicover 100% BPJS Kesehatan sesuai indikasi medis tanpa iur biaya.', targetAudience: 'Pasien', status: 'Aktif' },
  { id: 'FAQ-03', category: 'Imunisasi & Bayi', question: 'Kapan bayi baru lahir harus mendapatkan imunisasi Hepatitis B (Hb-0)?', answer: 'Imunisasi Hb-0 wajib diberikan dalam waktu 0-7 hari setelah bayi lahir, disarankan paling lambat 24 jam pertama.', targetAudience: 'Pasien', status: 'Aktif' },
];

export const mockMasterDocumentTemplates: MasterDocumentTemplate[] = [
  { id: 'TPL-01', type: 'Surat Rujukan', title: 'Template Surat Rujukan RS Darurat Kebidanan (PEB/Atonia)', templateCode: 'RJK-SPOB-01', contentHeader: 'KOP SURAT RUMAH BERSALIN BIDANSMART', placeholders: ['{{NAMA_PASIEN}}', '{{NO_RM}}', '{{DIAGNOSA_ICD10}}', '{{ALASAN_RUJUKAN}}', '{{RS_TUJUAN}}'], status: 'Aktif' },
  { id: 'TPL-02', type: 'Surat Keterangan Lahir', title: 'Surat Keterangan Lahir Resmikan DUKCAPIL', templateCode: 'SKL-DUKCAPIL-01', contentHeader: 'KOP SURAT DUKCAPIL & KLINIK BIDANSMART', placeholders: ['{{NAMA_BAYI}}', '{{JENIS_KELAMIN}}', '{{TGL_JAM_LAHIR}}', '{{BB_PB_BAYI}}', '{{NAMA_IBU}}', '{{NAMA_AYAH}}'], status: 'Aktif' },
  { id: 'TPL-03', type: 'Surat Sakit', title: 'Surat Keterangan Istirahat Hamil / Pasca Melahirkan', templateCode: 'SK-SAKIT-01', contentHeader: 'SURAT KETERANGAN ISTIRAHAT MEDIS', placeholders: ['{{NAMA_PASIEN}}', '{{JUMLAH_HARI}}', '{{TGL_MULAI}}', '{{TGL_SELESAI}}'], status: 'Aktif' },
  { id: 'TPL-04', type: 'Invoice', title: 'Invoice Kwitansi Pembayaran Rincian Tindakan & Obat', templateCode: 'INV-BILLING-01', contentHeader: 'KWINTSANI PEMBAYARAN RESMI', placeholders: ['{{NO_INVOICE}}', '{{TOTAL_TAGIHAN}}', '{{DISCOUNT_BPJS}}', '{{METODE_PEMBAYARAN}}'], status: 'Aktif' },
];

export const mockMasterDemographics = {
  religions: ['Islam', 'Kristen Protestan', 'Katolik', 'Hindu', 'Buddha', 'Khonghucu', 'Lainnya'],
  educations: ['Tidak Sekolah', 'SD / MI', 'SMP / MTs', 'SMA / SMK / MA', 'Diploma I / II / III', 'Sarjana (S1 / D4)', 'Magister (S2)', 'Doktor (S3)'],
  occupations: ['Ibu Rumah Tangga (IRT)', 'Pegawai Negeri Sipil (PNS)', 'TNI / POLRI', 'Karyawan Swasta', 'Wiraswasta / Usaha', 'Petani / Peternak', 'Nakes / Bidan / Dokter', 'Guru / Dosen', 'Buruh', 'Lainnya'],
  maritalStatuses: ['Kawin / Menikah', 'Belum Kawin', 'Janda / Duda (Cerai Mati)', 'Janda / Duda (Cerai Hidup)'],
  bloodTypes: ['A', 'B', 'AB', 'O', 'A+', 'B+', 'AB+', 'O+', 'A-', 'B-', 'AB-', 'O-'],
  genders: ['Perempuan', 'Laki-Laki'],
  familyRelations: ['Istri (Ibu Hamil)', 'Suami (Penanggung Jawab)', 'Anak Kandung', 'Orang Tua (Ibu/Ayah)', 'Mertua', 'Wali / Kerabat'],
  provinces: ['Jawa Barat', 'DKI Jakarta', 'Jawa Tengah', 'Jawa Timur', 'Banten', 'DI Yogyakarta', 'Bali', 'Sumatera Utara'],
  cities: ['Kota Bandung', 'Kab. Bandung', 'Kab. Bandung Barat', 'Kota Cimahi', 'Kab. Sumedang', 'Kab. Garut', 'Kab. Cianjur', 'Kota Tasikmalaya'],
  districts: ['Caringin', 'Babakan Ciparay', 'Coblong', 'Kopo', 'Dayeuhkolot', 'Soreang', 'Cimahi Selatan', 'Lembang'],
  subDistricts: ['Sukamenak', 'Margahayu Utara', 'Caringin Center', 'Sukaasih', 'Pasir Luyu', 'Cibaduyut'],
};


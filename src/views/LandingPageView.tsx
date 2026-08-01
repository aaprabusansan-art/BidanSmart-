import React, { useState } from 'react';
import {
  Stethoscope,
  Sparkles,
  ShieldCheck,
  Cpu,
  Activity,
  FileText,
  CheckCircle2,
  ArrowRight,
  HeartPulse,
  Building2,
  Users,
  Key,
  Star,
  Calculator,
  Smartphone,
  Zap,
  Award,
  ChevronRight,
  ChevronDown,
  HelpCircle,
  Play,
  Clock,
  Layers,
  Database,
  Lock,
  Globe,
  UserCheck,
  MessageSquare,
  Bot,
  Shield,
  BarChart3,
  Pill,
  Baby,
  Syringe,
  Bed,
  Receipt,
  FileCheck,
  Server
} from 'lucide-react';

interface LandingPageViewProps {
  onGoToLogin: () => void;
  onOpenFirstActivation: () => void;
  onQuickDemoLogin: () => void;
}

export const LandingPageView: React.FC<LandingPageViewProps> = ({
  onGoToLogin,
  onOpenFirstActivation,
  onQuickDemoLogin,
}) => {
  const [patientVolume, setPatientVolume] = useState(250);
  const [moduleCategory, setModuleCategory] = useState<'pelayanan' | 'penunjang' | 'administrasi' | 'manajemen'>('pelayanan');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: '', phone: '', clinicName: '', city: '' });
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // ROI Calculator math
  const hoursSavedPerMonth = Math.round((patientVolume * 25) / 60); // ~25 mins saved per patient
  const costSavedPerMonth = (hoursSavedPerMonth * 85000).toLocaleString('id-ID'); // Rp 85.000 / hour

  const faqList = [
    {
      q: 'Apakah BidanSmart AI sudah terintegrasi dengan Standar Permenkes No. 24 Tahun 2022 & SATUSEHAT Kemenkes RI?',
      a: 'Ya, seluruh modul Rekam Medis Elektronik (RME) BidanSmart AI telah dirancang sesuai standar ICD-10, Kemenkes RI, dan mendukung integrasi API Bridging SATUSEHAT untuk pengiriman data kesehatan ibu & anak secara resmi.'
    },
    {
      q: 'Bagaimana sistem aktivasi Serial License Key bekerja?',
      a: 'Setiap klinik atau BPM yang berlangganan akan menerima 16-digit Serial Key resmi (contoh: BDS-2026-X892-PRO). Pengguna memasukkan kunci tersebut melalui menu Aktivasi Lisensi di halaman login untuk mengaktifkan seluruh modul sesuai masa berlaku.'
    },
    {
      q: 'Apakah sistem dapat diakses melalui HP Android, iPhone, Tablet, maupun Laptop/PC?',
      a: 'Sangat bisa. BidanSmart AI menggunakan Native Responsive Design & PWA (Progressive Web App). Tampilan secara otomatis menyesuaikan ukuran layar iPad/Tablet di ruang VK bersalin maupun Smartphone Bidan saat melakukan perawatan homecare.'
    },
    {
      q: 'Bagaimana Asisten Smart AI membantu operasional Bidan di klinik?',
      a: 'Smart AI bertindak sebagai asisten klinis cerdas yang membantu pengisian otomatis resume SOAP, menghitung HPL & Usia Kehamilan, menganalisis Skor Risiko Poedji Rochjati (K3), serta memberikan rekomendasi tindakan medis & rujukan cepat.'
    },
    {
      q: 'Apakah Partograf WHO Digital AI dapat mendeteksi risiko penyulit persalinan?',
      a: 'Ya. Partograf digital mencatat kurva pembukaan serviks, DJJ janin, kontraksi uterus, & TTV ibu secara realtime. Jika grafik melewati Garis Waspada (Alert Line), AI akan memberikan notifikasi peringatan dini penyulit persalinan.'
    },
    {
      q: 'Apakah BidanSmart AI dapat digunakan untuk Klinik Bidan Multi-Cabang?',
      a: 'Sangat bisa. Versi Enterprise mendukung pengelolaan banyak cabang klinik (Multi-Branch) dalam 1 akun terpusat, lengkap dengan pemisahan laporan keuangan, stok obat per cabang, dan audit log pengguna.'
    },
    {
      q: 'Bagaimana jika koneksi internet di klinik terputus saat pelayanan berlangsung?',
      a: 'Aplikasi dilengkapi fitur PWA Local Cache Sync. Bidan tetap dapat mengisi draf RME dan Partograf secara lokal saat offline. Begitu internet kembali terhubung, data disinkronkan otomatis ke cloud.'
    },
    {
      q: 'Bagaimana dengan kerahasiaan & keamanan data medis pasien (Keamanan Data)?',
      a: 'Seluruh data pasien dienkripsi dengan standar AES-256 dan HTTPS TLS 1.3. Akses data dibatasi ketat berdasarkan Role & Permission Bidan, Dokter, Kasir, atau Admin dengan Jejak Audit (Audit Trail) yang dapat dipantau.'
    },
    {
      q: 'Apakah aplikasi menyediakan Laporan PWS-KIA untuk Puskesmas & Dinas Kesehatan?',
      a: 'Ya! BidanSmart AI menyediakan modul PWS-KIA otomatis yang menghasilkan rekapitulasi bulanan K1, K4, K6, Fe1, Fe3, Persalinan Nakes, Penanganan Komplikasi, PNC, KB Aktif, & Imunisasi Siap Ekspor PDF/Excel.'
    },
    {
      q: 'Apakah ada modul Kasir, Billing Paket Persalinan, dan Stok Obat BMHP?',
      a: 'Lengkap. Tersedia modul Kasir Billing yang mencatat pembayaran cash/transfer/QRIS/BPJS, pencetakan kwitansi resmi, serta pemotongan otomatis stok obat & BMHP (Bahan Medis Habis Pakai) saat resep diberikan.'
    },
    {
      q: 'Berapa biaya berlangganan BidanSmart AI?',
      a: 'Tersedia pilihan paket Starter BPM (Rp 299rb/bln) untuk Bidan Mandiri, Pro Rumah Bersalin (Rp 599rb/bln) untuk Klinik Bersalin lengkap, dan Enterprise Custom untuk jaringan multi-cabang.'
    },
    {
      q: 'Apakah disediakan bantuan pelatihan dan pendampingan migrasi data awal?',
      a: 'Tim Support BidanSmart AI menyediakan panduan video interaktif, dokumentasi lengkap, serta pendampingan langsung melalui WhatsApp / Zoom untuk bantuan import master data pasien awal.'
    },
    {
      q: 'Apakah dokter spesialis Obgyn & Anak bisa mengakses aplikasi bersama Bidan?',
      a: 'Bisa. Sistem mendukung Multi-User dengan hak akses khusus untuk Dokter Sp.OG / Sp.A, Bidan Pelaksana, Perawat, Petugas Kasir, dan Pemilik Klinik (Owner Dashboard).'
    },
    {
      q: 'Bagaimana cara mencoba uji coba (Demo Live) aplikasi secara gratis?',
      a: 'Klik tombol "Coba Demo Live Sekarang" di halaman ini. Anda akan langsung masuk ke akun demo dengan data simulasi klinik rumah bersalin lengkap tanpa perlu mendaftar terlebih dahulu.'
    },
    {
      q: 'Apakah dapat dicetak Kartu Pasien, Buku KIA digital, atau Cetak Surat Keterangan Lahir?',
      a: 'Ya, aplikasi menyediakan fitur cetak resmi Kartu Berobat Barcode, Surat Keterangan Lahir berstempel digital, Surat Rujukan, dan Resume Medis Pasien.'
    }
  ];

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.phone) return;
    setLeadSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-rose-500 selection:text-white relative">
      
      {/* Schema.org Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            'name': 'BidanSmart AI - Enterprise HealthTech Klinik Bidan & Rumah Bersalin',
            'operatingSystem': 'Web, Android, iOS, Windows, macOS',
            'applicationCategory': 'HealthApplication',
            'aggregateRating': {
              '@type': 'AggregateRating',
              'ratingValue': '4.9',
              'ratingCount': '380'
            },
            'offers': {
              '@type': 'Offer',
              'price': '299000',
              'priceCurrency': 'IDR'
            }
          })
        }}
      />

      {/* Top Header Navbar */}
      <header className="sticky top-0 z-50 bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-600 via-rose-500 to-pink-400 flex items-center justify-center text-white shadow-lg shadow-rose-950/50 border border-rose-400/30">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl sm:text-2xl font-serif tracking-tight text-white">
                  BidanSmart <span className="text-rose-400">AI</span>
                </span>
                <span className="hidden sm:inline-block bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  SATUSEHAT Ready
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">SaaS Rekam Medis & Smart AI Kebidanan #1 Indonesia</p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-slate-300">
            <a href="#workflow" className="hover:text-rose-400 transition-colors">Alur Sistem</a>
            <a href="#features" className="hover:text-rose-400 transition-colors">Modul Lengkap</a>
            <a href="#ai-capabilities" className="hover:text-rose-400 transition-colors flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" /> Smart AI
            </a>
            <a href="#pricing" className="hover:text-rose-400 transition-colors">Paket Lisensi</a>
            <a href="#calculator" className="hover:text-rose-400 transition-colors">Kalkulator Hemat</a>
            <a href="#faq" className="hover:text-rose-400 transition-colors">FAQ</a>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={onOpenFirstActivation}
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2.5 rounded-xl border border-rose-500/40 text-rose-300 hover:bg-rose-950/40 transition-all"
            >
              <Key className="w-3.5 h-3.5 text-rose-400" /> Aktivasi Key
            </button>
            <button
              onClick={onGoToLogin}
              className="flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white shadow-lg shadow-rose-950/60 transition-all transform active:scale-95"
            >
              <UserCheck className="w-4 h-4" /> Login Portal
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        
        {/* Glow background effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[380px] h-[380px] bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Banner Tag */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium shadow-xl">
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Sistem Operasional Klinik Bidan & Rumah Bersalin Berbasis Smart AI #1 Indonesia</span>
              <ChevronRight className="w-4 h-4 opacity-70" />
            </div>
          </div>

          {/* Hero Headline */}
          <div className="mt-8 text-center max-w-4xl mx-auto space-y-6">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold font-serif leading-tight tracking-tight text-white">
              Kelola Klinik Rumah Bersalin Lebih Cerdas dengan <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-300 to-amber-300">Asisten Smart AI Kebidanan</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-3xl mx-auto">
              Solusi komersial terpadu: Rekam Medis Elektronik (RME), Partograf WHO Digital AI, Pemantauan Risiko Ibu Hamil (ANC/K3), Kasir Billing, Stok Obat BMHP, & Laporan PWS-KIA Kemenkes.
            </p>

            {/* CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onQuickDemoLogin}
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-600 via-rose-500 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-base shadow-2xl shadow-rose-950/80 transition-all transform hover:-translate-y-0.5 active:scale-95"
              >
                <Play className="w-5 h-5 fill-current" /> Coba Demo Live Sekarang
              </button>
              <button
                onClick={onGoToLogin}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-100 font-semibold text-base border border-slate-700 transition-all"
              >
                <Lock className="w-5 h-5 text-rose-400" /> Masuk Portal Klinik
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Standards Permenkes No. 24 / 2022
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Siap Lisensi Komersial Enterprise
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-cyan-400" /> Cloud High-Availability & Multi-Branch
              </div>
            </div>
          </div>

          {/* Hero App Mockup Display */}
          <div className="mt-14 relative mx-auto max-w-5xl rounded-3xl border border-slate-800 bg-slate-900/90 shadow-2xl p-3 sm:p-5 overflow-hidden">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 px-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-[11px] text-slate-500">app.bidansmart.ai/portal</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded text-[10px] font-bold">● System Online</span>
                <span className="bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded text-[10px] font-bold">Lisensi Terverifikasi</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-rose-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Asisten AI Kebidanan
                  </span>
                  <span className="text-[10px] bg-rose-950 text-rose-300 px-1.5 py-0.5 rounded">Respon Realtime</span>
                </div>
                <p className="text-xs text-slate-300 font-mono bg-slate-900 p-2.5 rounded-xl border border-slate-800 leading-relaxed">
                  "Deteksi Skor Poedji Rochjati 12 (Resiko Tinggi). Disarankan rujukan laboratorium lanjutan untuk HB dan USG trimester 3."
                </p>
              </div>

              <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5" /> Partograf Digital WHO
                  </span>
                  <span className="text-[10px] bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded">Fase Aktif Persalinan</span>
                </div>
                <div className="space-y-1.5 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">DJJ Janin:</span>
                    <span className="font-semibold text-emerald-400">142 bpm (Normal)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Pembukaan Serviks:</span>
                    <span className="font-semibold text-amber-300">6 cm (Garis Waspada)</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" /> Dashboard Operasional
                  </span>
                  <span className="text-[10px] bg-amber-950 text-amber-300 px-1.5 py-0.5 rounded">Real-time</span>
                </div>
                <div className="space-y-1.5 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Antrean Aktif:</span>
                    <span className="font-bold text-slate-100">14 Pasien</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Bed VK Bersalin:</span>
                    <span className="font-bold text-rose-400">2 Terisi / 1 Kosong</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Application Workflow Section */}
      <section id="workflow" className="py-20 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-rose-400">Alur Kerja Terintegrasi</h2>
            <p className="text-2xl sm:text-4xl font-bold font-serif text-white">
              Arsitektur Aplikasi Sederhana, Cepat, dan Sangat Aman
            </p>
            <p className="text-slate-400 text-xs sm:text-sm">
              Sistem terhubung langsung dari halaman Landing Page ke portal Login, Aktivasi Lisensi, hingga Operasional Klinik.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 text-center space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto font-bold text-sm">1</div>
              <h3 className="text-sm font-bold text-white">Landing Page</h3>
              <p className="text-[11px] text-slate-400">Informasi paket, fitur komersial, & edukasi produk.</p>
            </div>

            <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 text-center space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto font-bold text-sm">2</div>
              <h3 className="text-sm font-bold text-white">Portal Login</h3>
              <p className="text-[11px] text-slate-400">Otentikasi aman Bidan, Dokter, Kasir & Admin.</p>
            </div>

            <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 text-center space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto font-bold text-sm">3</div>
              <h3 className="text-sm font-bold text-white">Validasi License</h3>
              <p className="text-[11px] text-slate-400">Aktivasi Serial Key 16-digit untuk cabang klinik.</p>
            </div>

            <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 text-center space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto font-bold text-sm">4</div>
              <h3 className="text-sm font-bold text-white">Dashboard Operasional</h3>
              <p className="text-[11px] text-slate-400">Pantau antrean, Bed VK bersalin, & statistik.</p>
            </div>

            <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 text-center space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mx-auto font-bold text-sm">5</div>
              <h3 className="text-sm font-bold text-white">Smart AI Assistant</h3>
              <p className="text-[11px] text-slate-400">Otomatisasi SOAP, Partograf, & Laporan PWS-KIA.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categorized Modules Showcase */}
      <section id="features" className="py-20 bg-slate-900/60 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-rose-400">Modul Lengkap Terintegrasi</h2>
            <p className="text-2xl sm:text-4xl font-bold font-serif text-white">
              Semua Fitur Kebidanan, Penunjang, & Finansial dalam Satu Sistem
            </p>
            <p className="text-slate-400 text-sm sm:text-base">
              Pilih kategori modul di bawah ini untuk melihat detail fitur komprehensif BidanSmart AI.
            </p>
          </div>

          {/* Module Category Selector Tabs */}
          <div className="mt-10 flex justify-center">
            <div className="inline-flex p-1.5 rounded-2xl bg-slate-950 border border-slate-800 gap-1.5">
              <button
                onClick={() => setModuleCategory('pelayanan')}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                  moduleCategory === 'pelayanan'
                    ? 'bg-rose-600 text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <HeartPulse className="w-4 h-4" /> Pelayanan Medis
              </button>
              <button
                onClick={() => setModuleCategory('penunjang')}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                  moduleCategory === 'penunjang'
                    ? 'bg-rose-600 text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Pill className="w-4 h-4" /> Penunjang & BMHP
              </button>
              <button
                onClick={() => setModuleCategory('administrasi')}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                  moduleCategory === 'administrasi'
                    ? 'bg-rose-600 text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Receipt className="w-4 h-4" /> Kasir & Billing
              </button>
              <button
                onClick={() => setModuleCategory('manajemen')}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                  moduleCategory === 'manajemen'
                    ? 'bg-rose-600 text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <BarChart3 className="w-4 h-4" /> PWS-KIA & Executive
              </button>
            </div>
          </div>

          {/* Modules Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {moduleCategory === 'pelayanan' && (
              <>
                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center font-bold">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">RME ANC Ibu Hamil</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Pemeriksaan Trimester 1, 2, 3, HPHT, Usia Kehamilan, Skor Poedji Rochjati, USG & Laboratorium dasar.
                  </p>
                </div>

                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Partograf WHO Digital AI</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Pemantauan fase aktif persalinan (kala 1, 2, 3, 4), kurva pembukaan serviks, DJJ janin, & alert garis waspada.
                  </p>
                </div>

                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
                    <Bed className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Bed Management VK & Nifas</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Manajemen status ketersediaan Kamar Bersalin (VK), Bed Rawat Inap Nifas, & triase gawat darurat.
                  </p>
                </div>

                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                    <Baby className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">PNC Nifas & Bayi Baru Lahir</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Pemeriksaan Apgar Score BBL, Inisiasi Menyusu Dini (IMD), perawatan tali pusat, TTV nifas & evaluasi involusi.
                  </p>
                </div>

                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold">
                    <Syringe className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Pelayanan Imunisasi & KB</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Jadwal imunisasi dasar lengkap anak (Hepatitis, BCG, Polio, DPT) & konseling KB (Suntik, IUD, Implan, PIL).
                  </p>
                </div>

                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center font-bold">
                    <Bot className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Smart AI SOAP Auto-Generator</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Penyusunan ringkasan Subjektif, Objektif, Asesmen, & Penatalaksanaan medis secara otomatis dengan AI.
                  </p>
                </div>
              </>
            )}

            {moduleCategory === 'penunjang' && (
              <>
                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold">
                    <Pill className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Farmasi & Resep Digital</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    E-Resep dari Bidan/Dokter langsung terhubung ke bagian Farmasi dengan aturan pakai & pemotongan stok otomatis.
                  </p>
                </div>

                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Stok Obat & BMHP Persalinan</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Monitoring stok Bahan Medis Habis Pakai (kassa, spuit, oksitosin, infus) dengan alert stok hampir habis & expired date.
                  </p>
                </div>

                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Laboratorium Kebidanan</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Pencatatan tes HB, Golongan Darah, Protein Urine, Sifilis, HIV, Hepatitis B (Triple Eleminasi) & Glukosa.
                  </p>
                </div>
              </>
            )}

            {moduleCategory === 'administrasi' && (
              <>
                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                    <Receipt className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Kasir & Billing Paket Bersalin</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Pencatatan pembayaran paket persalinan normal/tindakan, rawat inap, obat-obatan, serta cetak kwitansi stempel resmi.
                  </p>
                </div>

                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Antrean Pendaftaran & CRM Pasien</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Manajemen antrean per Bidan/Jadwal Dokter, pengiriman pengingat kontrol ANC via WhatsApp otomatis.
                  </p>
                </div>

                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center font-bold">
                    <Shield className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Multi-User & Hak Akses Peranan</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Keamanan bertingkat untuk Super Admin, Bidan Penanggung Jawab, Dokter Sp.OG, Bidan Pelaksana, Kasir & Petugas Obat.
                  </p>
                </div>
              </>
            )}

            {moduleCategory === 'manajemen' && (
              <>
                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center font-bold">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Laporan Bulanan PWS-KIA Kemenkes</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Generasi rekap Laporan PWS-KIA (K1, K4, K6, Fe, Persalinan Nakes, Komplikasi, KB) siap ekspor ke Puskesmas/Dinkes.
                  </p>
                </div>

                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Executive Dashboard & Pendapatan</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Grafik tren kunjungan pasien, omzet bulanan, persebaran risiko kehamilan, & performa layanan Bidan.
                  </p>
                </div>

                <div className="bg-slate-950/90 p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold">
                    <Key className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Manajemen Lisensi Key Komersial</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Monitoring status aktif lisensi serial key, perpanjangan paket, dan manajemen cabang klinik terpusat.
                  </p>
                </div>
              </>
            )}

          </div>
        </div>
      </section>

      {/* ROI / Efficiency Calculator */}
      <section id="calculator" className="py-20 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-gradient-to-br from-rose-950/40 via-slate-900 to-slate-950 p-8 sm:p-12 rounded-3xl border border-rose-500/30 shadow-2xl">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 flex items-center justify-center gap-1.5">
                <Calculator className="w-4 h-4" /> Simulasi Hemat Operasional
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                Berapa Banyak Waktu & Biaya yang Bisa Dihemat Klinik Anda?
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm">
                Geser estimasi jumlah pasien bulanan klinik Anda untuk melihat potensi penghematan waktu administrasi dengan BidanSmart AI.
              </p>
            </div>

            {/* Range Slider */}
            <div className="mt-8 max-w-xl mx-auto space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-300 font-semibold">Volume Pasien per Bulan:</span>
                <span className="text-rose-400 font-extrabold text-xl font-mono">{patientVolume} Pasien</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="25"
                value={patientVolume}
                onChange={(e) => setPatientVolume(Number(e.target.value))}
                className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>50 Pasien</span>
                <span>500 Pasien</span>
                <span>1.000 Pasien</span>
              </div>
            </div>

            {/* Results Grid */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-800/80">
              <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 text-center">
                <Clock className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                <span className="text-xs text-slate-400">Estimasi Waktu Bidan Hemat / Bulan</span>
                <p className="text-3xl font-extrabold text-cyan-300 font-serif mt-1">{hoursSavedPerMonth} Jam</p>
                <p className="text-[11px] text-slate-500 mt-1">Pengisian RME & Laporan PWS-KIA lebih cepat</p>
              </div>

              <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 text-center">
                <Award className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                <span className="text-xs text-slate-400">Nilai Efisiensi Bidan / Bulan</span>
                <p className="text-3xl font-extrabold text-amber-300 font-serif mt-1">Rp {costSavedPerMonth}</p>
                <p className="text-[11px] text-slate-500 mt-1">Berpotensi digunakan untuk pelayanan medis lanjutan</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Pricing / License Key Tiers */}
      <section id="pricing" className="py-20 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-rose-400">Sistem Lisensi Komersial</h2>
            <p className="text-2xl sm:text-4xl font-bold font-serif text-white">
              Pilihan Paket Lisensi Serial Key untuk Setiap Skala Klinik
            </p>
            <p className="text-slate-400 text-sm sm:text-base">
              Aplikasi dapat diaktifkan menggunakan Serial License Key resmi. Tersedia untuk Praktik Mandiri hingga Rumah Bersalin Multi-Cabang.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Starter Tier */}
            <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-800 px-3 py-1 rounded-full">
                  Bidan Mandiri (BPM)
                </span>
                <h3 className="text-2xl font-bold font-serif text-white mt-4">Starter BPM</h3>
                <p className="text-xs text-slate-400 mt-2">Cocok untuk Bidan Praktik Mandiri tunggal dengan kebutuhan RME dasar & AI Assistant.</p>
                
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-white font-serif">Rp 299.000</span>
                  <span className="text-xs text-slate-400">/ bulan</span>
                </div>

                <ul className="mt-8 space-y-3 text-xs text-slate-300">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" /> 1 Cabang Klinik / BPM
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" /> Rekam Medis (ANC, PNC, BBL, KB)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" /> Asisten AI Kebidanan (SOAP Generator)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" /> Partograf WHO Digital Standard
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" /> Cetak Kwitansi Kasir & BMHP
                  </li>
                </ul>
              </div>

              <button
                onClick={onOpenFirstActivation}
                className="mt-8 w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-all flex items-center justify-center gap-2"
              >
                <Key className="w-4 h-4 text-rose-400" /> Masukkan Serial Key BPM
              </button>
            </div>

            {/* Pro Enterprise Tier (Highlighted) */}
            <div className="bg-gradient-to-b from-rose-950/60 via-slate-900 to-slate-950 p-8 rounded-3xl border-2 border-rose-500/80 flex flex-col justify-between shadow-2xl relative transform lg:-translate-y-2">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-600 to-amber-500 text-white font-bold text-[10px] px-3.5 py-1 rounded-full uppercase tracking-widest shadow-md">
                Paling Populer untuk Rumah Bersalin
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-300 bg-rose-950/80 border border-rose-500/30 px-3 py-1 rounded-full">
                  Rumah Bersalin Pro
                </span>
                <h3 className="text-2xl font-bold font-serif text-white mt-4">Pro Rumah Bersalin</h3>
                <p className="text-xs text-rose-200/80 mt-2">Lengkap dengan Manajemen VK Bersalin, PWS-KIA, dan Asisten AI Komplikasi 24/7.</p>
                
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-white font-serif">Rp 599.000</span>
                  <span className="text-xs text-slate-400">/ bulan</span>
                </div>

                <ul className="mt-8 space-y-3 text-xs text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Semua Fitur Starter BPM
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Smart AI Analisis Resiko K3 & Komplikasi
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Monitoring Bed VK Kamar Bersalin Realtime
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Laporan PWS-KIA Format Dinkes Siap Ekspor
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Multi-User Bidan, Dokter, & Kasir
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Terintegrasi Bridging SATUSEHAT Kemenkes
                  </li>
                </ul>
              </div>

              <button
                onClick={onQuickDemoLogin}
                className="mt-8 w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-bold text-xs shadow-xl shadow-rose-950/80 transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" /> Coba Demo Pro Sekarang
              </button>
            </div>

            {/* Enterprise Multi-Branch Tier */}
            <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-800 px-3 py-1 rounded-full">
                  Multi-Cabang & Holding
                </span>
                <h3 className="text-2xl font-bold font-serif text-white mt-4">Enterprise Custom</h3>
                <p className="text-xs text-slate-400 mt-2">Untuk jaringan klinik rumah bersalin multi-cabang dengan integrasi custom.</p>
                
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-white font-serif">Hubungi Tim</span>
                </div>

                <ul className="mt-8 space-y-3 text-xs text-slate-300">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" /> Multi-Cabang Tanpa Batas
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" /> Dedicated Database & Cloud Server
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" /> Custom Role & Custom Audit Trail
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" /> Support SLA 24/7 Prioritas
                  </li>
                </ul>
              </div>

              <button
                onClick={() => setIsLeadModalOpen(true)}
                className="mt-8 w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-amber-400" /> Konsultasi Sales Enterprise
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-slate-900/40 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-rose-400">Pengalaman Pengguna</h2>
            <p className="text-2xl sm:text-4xl font-bold font-serif text-white">
              Dipercaya oleh Bidan & Pengelola Rumah Bersalin di Seluruh Indonesia
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-4">
              <div className="flex gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed italic">
                "Asisten Smart AI-nya sangat membantu saat pengisian resume medis SOAP dan analisis risiko ANC. Pengisian Partograf digital di ruang VK bersalin juga jauh lebih cepat tanpa perlu rekap kertas!"
              </p>
              <div className="pt-2 flex items-center gap-3 border-t border-slate-800/80">
                <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-300 font-bold text-xs">
                  SN
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Bidan Hjh. Siti Nurhaliza, S.ST</h4>
                  <p className="text-[10px] text-slate-400">Pemilik Klinik Rumah Bersalin Kebayoran</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-4">
              <div className="flex gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed italic">
                "Generasi Laporan PWS-KIA bulanan untuk Puskesmas/Dinkes sekarang tinggal sekali klik! Kasir Billing dan ketersediaan stok obat BMHP juga selalu terpantau akurat."
              </p>
              <div className="pt-2 flex items-center gap-3 border-t border-slate-800/80">
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-300 font-bold text-xs">
                  RA
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Bidan Hj. Rahmawati, M.Keb</h4>
                  <p className="text-[10px] text-slate-400">BPM Bidan Rahma Bersalin, Bandung</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-4">
              <div className="flex gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed italic">
                "Sistem aktivasi Serial Key-nya sangat mudah dan aman. Responsif sekali dibuka dari tablet iPad Bidan di ruang bersalin maupun smartphone!"
              </p>
              <div className="pt-2 flex items-center gap-3 border-t border-slate-800/80">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-300 font-bold text-xs">
                  dr
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">dr. Sp.OG Bambang S.</h4>
                  <p className="text-[10px] text-slate-400">Dokter Penanggung Jawab Medis Rumah Bersalin Kasih</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ Section (Accordion) */}
      <section id="faq" className="py-20 bg-slate-950 border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 mb-12">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-rose-400 flex items-center justify-center gap-1.5">
              <HelpCircle className="w-4 h-4" /> Pertanyaan Sering Diajukan (FAQ)
            </h2>
            <p className="text-2xl sm:text-4xl font-bold font-serif text-white">
              Segala Hal tentang BidanSmart AI
            </p>
            <p className="text-slate-400 text-xs sm:text-sm">
              Temukan jawaban mendalam seputar RME Kemenkes, Partograf AI, Lisensi Key, & Keamanan Data.
            </p>
          </div>

          <div className="space-y-3">
            {faqList.map((faq, idx) => (
              <div
                key={idx}
                className="bg-slate-900/80 rounded-2xl border border-slate-800 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                  className="w-full p-5 text-left font-semibold text-xs sm:text-sm text-white flex items-center justify-between gap-4 hover:bg-slate-800/50 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-300 text-[11px] font-mono flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                      openFaqIndex === idx ? 'rotate-180 text-rose-400' : ''
                    }`}
                  />
                </button>

                {openFaqIndex === idx && (
                  <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3 bg-slate-950/40">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Large Final CTA Banner */}
      <section className="py-20 bg-gradient-to-br from-rose-950/80 via-slate-900 to-slate-950 border-t border-slate-800 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
            Transformasi Digital Klinik Bidan 2026
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-serif text-white">
            Siap Meningkatkan Pelayanan & Efisiensi Klinik Bersalin Anda?
          </h2>
          <p className="text-slate-300 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed">
            Bergabunglah dengan ratusan Bidan Praktik Mandiri dan Rumah Bersalin di Indonesia yang telah beralih ke rekam medis digital berbasis Smart AI.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onQuickDemoLogin}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-sm shadow-2xl shadow-rose-950 transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5 fill-current" /> Masuk Demo Live Sekarang
            </button>
            <button
              onClick={() => setIsLeadModalOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-sm border border-slate-700 transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5 text-amber-400" /> Hubungi Tim Konsultan Medis
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-slate-800/80 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-rose-600 flex items-center justify-center text-white font-bold">
              <Stethoscope className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white font-serif text-sm block">BidanSmart AI Enterprise</span>
              <span className="text-[10px] text-slate-500">v2.4.0 (Commercial Production Build)</span>
            </div>
          </div>

          <p className="text-slate-500 text-center md:text-left text-[11px]">
            © 2026 BidanSmart AI Indonesia. Platform SaaS Rekam Medis Kebidanan & Rumah Bersalin Standar Kemenkes RI.
          </p>

          <div className="flex items-center gap-4 text-slate-400 text-xs">
            <button onClick={onOpenFirstActivation} className="hover:text-rose-400 transition-colors">Aktivasi Serial Key</button>
            <button onClick={onGoToLogin} className="hover:text-rose-400 transition-colors">Portal Login Bidan</button>
          </div>
        </div>
      </footer>

      {/* Lead Form Modal */}
      {isLeadModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full relative space-y-4 shadow-2xl">
            <button
              onClick={() => { setIsLeadModalOpen(false); setLeadSubmitted(false); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-lg font-bold"
            >
              ✕
            </button>

            {!leadSubmitted ? (
              <>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold font-serif text-white flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-rose-400" /> Konsultasi Tim Sales & Demo
                  </h3>
                  <p className="text-xs text-slate-400">
                    Isi formulir singkat di bawah ini. Tim konsultan BidanSmart AI akan menghubungi Anda via WhatsApp dalam 15 menit.
                  </p>
                </div>

                <form onSubmit={handleLeadSubmit} className="space-y-3 pt-2">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Nama Lengkap Bidan / Pemilik:</label>
                    <input
                      type="text"
                      required
                      placeholder="contoh: Bd. Hj. Siti Nurhaliza, S.ST"
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-rose-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Nomor WhatsApp Aktif:</label>
                    <input
                      type="tel"
                      required
                      placeholder="0812xxxxxxx"
                      value={leadForm.phone}
                      onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-rose-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Nama Klinik / BPM:</label>
                    <input
                      type="text"
                      placeholder="contoh: Klinik Bersalin Kasih Ibu"
                      value={leadForm.clinicName}
                      onChange={(e) => setLeadForm({ ...leadForm, clinicName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-rose-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-300 block mb-1">Kota / Kabupaten:</label>
                    <input
                      type="text"
                      placeholder="contoh: Bandung / Jakarta Selatan"
                      value={leadForm.city}
                      onChange={(e) => setLeadForm({ ...leadForm, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-rose-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-bold text-xs shadow-lg transition-all mt-2"
                  >
                    Kirim Permintaan Demo & Penawaran
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white">Permintaan Terkirim!</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Terima kasih Bidan <span className="font-semibold text-rose-400">{leadForm.name}</span>. Tim spesialis kami akan segera mengontak WhatsApp Anda di <span className="font-mono text-cyan-300">{leadForm.phone}</span>.
                </p>
                <button
                  onClick={() => { setIsLeadModalOpen(false); setLeadSubmitted(false); }}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold"
                >
                  Tutup Halaman
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};


import React, { useState } from 'react';
import {
  Users,
  BedDouble,
  Volume2,
  PlusCircle,
  CheckCircle2,
  Clock,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import { QueueItem, BedItem, Patient } from '../types';

interface QueueAndBedViewProps {
  queues: QueueItem[];
  beds: BedItem[];
  patients: Patient[];
  onUpdateQueueStatus: (id: string, newStatus: QueueItem['status']) => void;
  onUpdateBedStatus: (id: string, newStatus: BedItem['status'], patientName?: string, rmNumber?: string) => void;
  onAddQueueItem: (item: QueueItem) => void;
}

export const QueueAndBedView: React.FC<QueueAndBedViewProps> = ({
  queues,
  beds,
  patients,
  onUpdateQueueStatus,
  onUpdateBedStatus,
  onAddQueueItem,
}) => {
  const [activeTab, setActiveTab] = useState<'queue' | 'beds'>('queue');
  const [callingId, setCallingId] = useState<string | null>(null);

  // Modal State
  const [isAddQueueModalOpen, setIsAddQueueModalOpen] = useState(false);
  const [newQueueForm, setNewQueueForm] = useState({
    patientId: patients[0]?.id || '',
    serviceType: 'Poli ANC' as QueueItem['serviceType'],
    priority: 'Normal' as QueueItem['priority'],
  });

  const handleCallQueue = (q: QueueItem) => {
    setCallingId(q.id);
    onUpdateQueueStatus(q.id, 'Dipanggil');

    // Simulate audio bell call
    const msg = `Nomor Antrean ${q.queueNumber}, ${q.patientName}, silakan menuju ke ${q.serviceType}`;
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(msg);
      utterance.lang = 'id-ID';
      window.speechSynthesis.speak(utterance);
    }

    setTimeout(() => {
      setCallingId(null);
    }, 2000);
  };

  const handleCreateQueue = (e: React.FormEvent) => {
    e.preventDefault();
    const selPatient = patients.find((p) => p.id === newQueueForm.patientId) || patients[0];
    const prefix = newQueueForm.serviceType === 'Poli ANC' ? 'A' : newQueueForm.serviceType === 'Kamar Bersalin (VK)' ? 'VK' : 'B';
    const queueNum = `${prefix}-00${queues.length + 1}`;

    const newItem: QueueItem = {
      id: `Q-${Date.now()}`,
      queueNumber: queueNum,
      patientId: selPatient.id,
      patientName: selPatient.name,
      rmNumber: selPatient.rmNumber,
      serviceType: newQueueForm.serviceType,
      priority: newQueueForm.priority,
      status: 'Menunggu',
      arrivalTime: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };

    onAddQueueItem(newItem);
    setIsAddQueueModalOpen(false);
  };

  return (
    <div id="view-queue-beds" className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-rose-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-extrabold uppercase">
            <Users className="w-3.5 h-3.5" /> Sistem Antrean & Bed Occupancy Rate (BOR)
          </div>
          <h1 className="text-xl sm:text-2xl font-bold font-serif text-slate-900 mt-1">
            Manajemen Antrean Poliklinik & Bed Inap / VK
          </h1>
          <p className="text-xs text-slate-500">
            Pemanggilan antrean suara otomatis & sterilisasi kamar rawat inap kebidanan.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddQueueModalOpen(true)}
            className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md shadow-rose-200 transition-all flex items-center gap-1.5"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Tambah Antrean Baru</span>
          </button>
        </div>
      </div>

      {/* Main Selector Tabs */}
      <div className="flex border-b border-slate-200 gap-4">
        <button
          onClick={() => setActiveTab('queue')}
          className={`px-6 py-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all ${
            activeTab === 'queue'
              ? 'border-rose-600 text-rose-600 bg-white rounded-t-xl'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Daftar Antrean Poli ({queues.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('beds')}
          className={`px-6 py-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all ${
            activeTab === 'beds'
              ? 'border-rose-600 text-rose-600 bg-white rounded-t-xl'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <BedDouble className="w-4 h-4" />
          <span>Status Bed VK & Nifas ({beds.length})</span>
        </button>
      </div>

      {/* Tab 1: Queue Manager */}
      {activeTab === 'queue' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Active Call Highlight Display (4 Cols) */}
          <div className="lg:col-span-4 bg-gradient-to-br from-rose-700 via-rose-600 to-rose-800 text-white p-6 rounded-2xl shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-white/20 text-white uppercase tracking-wider">
                Pemanggil Antrean Suara
              </span>
              <Volume2 className="w-5 h-5 text-white/80 animate-bounce" />
            </div>

            <div className="text-center py-6 bg-white/10 rounded-2xl backdrop-blur-xs border border-white/20">
              <span className="text-xs text-rose-200 block">Nomor Antrean Sedang Dipanggil</span>
              <h2 className="text-4xl font-extrabold text-white font-serif mt-1">
                {queues.find((q) => q.status === 'Dipanggil' || q.status === 'Dalam Pemeriksaan')?.queueNumber || '---'}
              </h2>
              <p className="text-sm font-bold text-rose-100 mt-1">
                {queues.find((q) => q.status === 'Dipanggil' || q.status === 'Dalam Pemeriksaan')?.patientName || 'Belum Ada Pasien'}
              </p>
            </div>

            <p className="text-xs text-rose-100/80 leading-relaxed text-center">
              Sistem akan memanggil suara otomatis <em>&quot;Nomor Antrean A-001, Ibu Dewi...&quot;</em> melalui speaker poliklinik.
            </p>
          </div>

          {/* Queue List Table (8 Cols) */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-100 shadow-xs p-5 space-y-4">
            <h3 className="font-bold text-slate-900 text-sm font-serif">Daftar Antrean Hari Ini</h3>

            <div className="space-y-3">
              {queues.map((q) => (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
                    q.status === 'Dipanggil'
                      ? 'bg-rose-50 border-rose-300'
                      : q.status === 'Dalam Pemeriksaan'
                      ? 'bg-emerald-50/50 border-emerald-200'
                      : 'bg-white border-slate-100 hover:border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-12 h-12 rounded-xl bg-slate-900 text-white font-bold text-base flex items-center justify-center font-serif">
                      {q.queueNumber}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 text-sm">{q.patientName}</h4>
                        <span className="text-[10px] text-slate-400 font-mono">({q.rmNumber})</span>
                      </div>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        Layanan: <strong>{q.serviceType}</strong> | Jam Datang: {q.arrivalTime} WIB
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    {q.status === 'Menunggu' && (
                      <button
                        onClick={() => handleCallQueue(q)}
                        disabled={callingId === q.id}
                        className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs transition-all shadow-xs flex items-center gap-1.5"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{callingId === q.id ? 'Memanggil...' : 'Panggil'}</span>
                      </button>
                    )}

                    {q.status === 'Dipanggil' && (
                      <button
                        onClick={() => onUpdateQueueStatus(q.id, 'Dalam Pemeriksaan')}
                        className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-all shadow-xs"
                      >
                        Masuk Pemeriksaan
                      </button>
                    )}

                    {q.status === 'Dalam Pemeriksaan' && (
                      <button
                        onClick={() => onUpdateQueueStatus(q.id, 'Selesai')}
                        className="px-3.5 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl text-xs transition-all shadow-xs"
                      >
                        Selesai
                      </button>
                    )}

                    {q.status === 'Selesai' && (
                      <span className="px-3 py-1 bg-slate-100 text-slate-500 font-bold rounded-lg text-xs">
                        Selesai
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Tab 2: Bed VK & Nifas Occupancy */}
      {activeTab === 'beds' && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base font-serif">Ketersediaan Bed Kamar Bersalin (VK) & Nifas</h3>
              <p className="text-xs text-slate-500">Monitor status penggunaan bed, pasien inap, dan sterilisasi ruangan.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {beds.map((bed) => (
              <div
                key={bed.id}
                className={`p-5 rounded-2xl border transition-all space-y-3 ${
                  bed.status === 'Terisi'
                    ? 'bg-rose-50/40 border-rose-200'
                    : bed.status === 'Sterilisasi'
                    ? 'bg-amber-50/40 border-amber-200'
                    : 'bg-emerald-50/40 border-emerald-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900 font-mono bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                    {bed.bedCode}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      bed.status === 'Terisi'
                        ? 'bg-rose-100 text-rose-800'
                        : bed.status === 'Sterilisasi'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {bed.status}
                  </span>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{bed.roomName}</h4>
                  <p className="text-xs text-slate-500">{bed.roomType}</p>
                </div>

                {bed.status === 'Terisi' ? (
                  <div className="p-3 bg-white rounded-xl border border-rose-100 text-xs space-y-1">
                    <p className="font-bold text-slate-800">{bed.patientName}</p>
                    <p className="text-slate-500 text-[11px]">RM: {bed.rmNumber} | Masuk: {bed.admissionDate}</p>
                  </div>
                ) : (
                  <div className="p-3 bg-white/60 rounded-xl border border-slate-200 text-xs text-slate-400 italic">
                    {bed.status === 'Sterilisasi' ? 'Dalam Proses Desinfeksi UV / Sterilisasi' : 'Bed Kosong Siap Pakai'}
                  </div>
                )}

                {/* Status Switch Controls */}
                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-end gap-2 text-xs">
                  {bed.status === 'Terisi' && (
                    <button
                      onClick={() => onUpdateBedStatus(bed.id, 'Sterilisasi')}
                      className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg text-[11px]"
                    >
                      Check-out ke Sterilisasi
                    </button>
                  )}
                  {bed.status === 'Sterilisasi' && (
                    <button
                      onClick={() => onUpdateBedStatus(bed.id, 'Tersedia')}
                      className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-[11px]"
                    >
                      Tandai Siap Pakai
                    </button>
                  )}
                  {bed.status === 'Tersedia' && (
                    <button
                      onClick={() => onUpdateBedStatus(bed.id, 'Terisi', 'Ibu Dewi Rahmawati', 'RM-2026-0101')}
                      className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-[11px]"
                    >
                      Terima Pasien Baru
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal Add Queue */}
      {isAddQueueModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4">
            <h3 className="font-bold text-lg font-serif text-slate-900">Tambah Antrean Poliklinik</h3>

            <form onSubmit={handleCreateQueue} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Pilih Pasien</label>
                <select
                  value={newQueueForm.patientId}
                  onChange={(e) => setNewQueueForm({ ...newQueueForm, patientId: e.target.value })}
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs"
                >
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.rmNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Poli Tujuan</label>
                <select
                  value={newQueueForm.serviceType}
                  onChange={(e) => setNewQueueForm({ ...newQueueForm, serviceType: e.target.value as any })}
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs"
                >
                  <option value="Poli ANC">Poli ANC (Pemeriksaan Hamil)</option>
                  <option value="Kamar Bersalin (VK)">Kamar Bersalin (VK)</option>
                  <option value="Poli PNC">Poli PNC & Masa Nifas</option>
                  <option value="Poli KB">Poli KB & Kontrasepsi</option>
                  <option value="Poli Anak">Poli Anak & Imunisasi</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Tingkat Prioritas</label>
                <select
                  value={newQueueForm.priority}
                  onChange={(e) => setNewQueueForm({ ...newQueueForm, priority: e.target.value as any })}
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs"
                >
                  <option value="Normal">Normal</option>
                  <option value="High Risk / Emergency">High Risk / Emergency</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button type="button" onClick={() => setIsAddQueueModalOpen(false)} className="px-4 py-2 bg-slate-200 text-slate-700 font-bold rounded-xl">Batal</button>
                <button type="submit" className="px-5 py-2 bg-rose-600 text-white font-bold rounded-xl">Tambah ke Antrean</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

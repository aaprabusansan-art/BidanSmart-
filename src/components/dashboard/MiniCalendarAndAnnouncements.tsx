import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Megaphone,
  CheckSquare,
  Clock,
  ChevronLeft,
  ChevronRight,
  Plus,
  BellRing
} from 'lucide-react';

export const MiniCalendarAndAnnouncements: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<number>(15);

  const announcements = [
    {
      id: 'ANN-01',
      title: 'Pelatihan Alur Partograf Digital WHO & Kemenkes 2026',
      date: 'Jumat, 15 Juli 2026',
      author: 'Bidan Hjh. Siti Nurhaliza',
      content: 'Wajib diikuti oleh seluruh Bidan Jaga VK & Perawat Nifas jam 14:00 WIB di Aula Klinik.',
      badge: 'Internal Training',
    },
    {
      id: 'ANN-02',
      title: 'Kalibrasi Alat USG Kebidanan & Dopler Digital',
      date: 'Rabu, 20 Juli 2026',
      author: 'Teknisi Medis Dinkes',
      content: 'Pemeriksaan rutin kelayakan alat USG Poli 1 dan Poli 2. Layanan USG sore disesuaikan.',
      badge: 'Maintenance',
    },
  ];

  const tasks = [
    { id: 'TSK-01', title: 'Follow-up WA Pasien KSPR Tinggi (Ny. Maria Ulfa)', done: false, priority: 'Tinggi' },
    { id: 'TSK-02', title: 'Otorisasi Tagihan Pembelian MgSO4 ke Supplier', done: true, priority: 'Sedang' },
    { id: 'TSK-03', title: 'Ekspor Laporan PWS-KIA Bulan Ini ke Puskesmas', done: false, priority: 'Tinggi' },
    { id: 'TSK-04', title: 'Verifikasi Berkas Klaim BPJS Persalinan', done: false, priority: 'Rendah' },
  ];

  const [taskList, setTaskList] = useState(tasks);

  const toggleTask = (id: string) => {
    setTaskList((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Mini Calendar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">
              Jadwal & Kalender Klinik
            </h3>
          </div>

          <div className="flex items-center gap-1 text-slate-500">
            <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"><ChevronLeft className="w-4 h-4" /></button>
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Juli 2026</span>
            <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>

        {/* Days Header */}
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400">
          <span>Min</span><span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold">
          {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
            const isToday = day === 15;
            const hasEvent = [5, 12, 15, 20, 28].includes(day);

            return (
              <button
                key={day}
                onClick={() => setSelectedDate(day)}
                className={`py-2 rounded-xl relative transition-all ${
                  selectedDate === day
                    ? 'bg-rose-600 text-white font-bold'
                    : isToday
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200 font-bold'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span>{day}</span>
                {hasEvent && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-amber-400" />
                )}
              </button>
            );
          })}
        </div>

        <div className="p-3 rounded-2xl bg-rose-50/60 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/50 text-xs space-y-1">
          <p className="font-bold text-rose-900 dark:text-rose-200">Agenda {selectedDate} Juli 2026:</p>
          <p className="text-[11px] text-slate-600 dark:text-slate-300">• 4 Jadwal Kontrol Ulang ANC</p>
          <p className="text-[11px] text-slate-600 dark:text-slate-300">• 2 Estimasi Persalinan HPL</p>
        </div>
      </div>

      {/* Internal Clinic Announcement */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">
              Pengumuman Internal Klinik
            </h3>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200">
            Broadcasting
          </span>
        </div>

        <div className="space-y-3">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                  {ann.badge}
                </span>
                <span className="text-[10px] text-slate-400">{ann.date}</span>
              </div>

              <h4 className="font-bold text-slate-900 dark:text-white text-xs">{ann.title}</h4>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">{ann.content}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tasks & Reminder Checklist */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">
              Task & Reminder Kebidanan
            </h3>
          </div>
          <button
            onClick={() => {
              const taskTitle = prompt('Tambah tugas baru:');
              if (taskTitle) {
                setTaskList([
                  ...taskList,
                  { id: `TSK-${Date.now()}`, title: taskTitle, done: false, priority: 'Sedang' }
                ]);
              }
            }}
            className="p-1 bg-rose-100 hover:bg-rose-200 text-rose-700 dark:bg-rose-950 dark:text-rose-300 rounded-lg text-xs font-bold"
            title="Tambah Task"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          {taskList.map((t) => (
            <div
              key={t.id}
              onClick={() => toggleTask(t.id)}
              className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                t.done
                  ? 'bg-slate-50 dark:bg-slate-800/30 border-slate-200 opacity-60'
                  : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:border-rose-300'
              }`}
            >
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTask(t.id)}
                className="w-4 h-4 text-rose-600 rounded focus:ring-rose-500 cursor-pointer"
              />

              <div className="flex-1">
                <p className={`text-xs font-semibold ${t.done ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                  {t.title}
                </p>
              </div>

              <span
                className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                  t.priority === 'Tinggi'
                    ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {t.priority}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

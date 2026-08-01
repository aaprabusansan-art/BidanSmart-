import React from 'react';
import {
  Users,
  Clock,
  CheckCircle2,
  XCircle,
  Volume2,
  CalendarCheck,
  Stethoscope,
  UserCheck
} from 'lucide-react';
import { QueueItem } from '../../types';

interface AppointmentsAndQueuesWidgetProps {
  queues: QueueItem[];
}

export const AppointmentsAndQueuesWidget: React.FC<AppointmentsAndQueuesWidgetProps> = ({ queues }) => {
  const waitingCount = queues.filter((q) => q.status === 'Menunggu').length;
  const inExamCount = queues.filter((q) => q.status === 'Dalam Pemeriksaan').length;
  const completedCount = queues.filter((q) => q.status === 'Selesai').length;

  const staffShifts = [
    { name: 'Bidan Hjh. Siti Nurhaliza, S.ST', role: 'Penanggung Jawab Klinik', shift: 'Pagi (08:00 - 15:00)', status: 'On-Duty' },
    { name: 'Bidan Ani Haryanti, Amd.Keb', role: 'Bidan Jaga VK Kamar Bersalin', shift: '24 Jam Standby', status: 'In VK Room' },
    { name: 'dr. Hendra Wijaya, Sp.OG', role: 'Dokter Spesialis Kebidanan', shift: 'Poli Sore (16:00 - 19:00)', status: 'Scheduled' },
    { name: 'Perawat Maya Indah, S.Kep', role: 'Perawat Poli ANC & BBL', shift: 'Pagi (08:00 - 15:00)', status: 'On-Duty' },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-6">
      
      {/* Queues Header */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">
            Antrian & Appointment Poli Kebidanan
          </h3>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-semibold">
          <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
            {waitingCount} Menunggu
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
            {inExamCount} Diperiksa
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            {completedCount} Selesai
          </span>
        </div>
      </div>

      {/* Queue List */}
      <div className="space-y-2.5">
        {queues.slice(0, 5).map((q) => (
          <div
            key={q.id}
            className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-600 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                {q.queueNumber}
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                  {q.patientName} ({q.rmNumber})
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {q.polyName} | Estimasi: {q.estimatedTime}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${
                  q.status === 'Dalam Pemeriksaan'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                    : q.status === 'Menunggu'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200'
                }`}
              >
                {q.status}
              </span>

              {q.status === 'Menunggu' && (
                <button
                  onClick={() => alert(`Memanggil Antrian ${q.queueNumber} - Pasien ${q.patientName}`)}
                  className="p-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                  title="Panggil Pasien"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Staff Shift Schedule */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-rose-500" />
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Jadwal Petugas On-Duty Hari Ini
            </h4>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {staffShifts.map((st, i) => (
            <div
              key={i}
              className="p-3 rounded-xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{st.name}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">{st.role} • {st.shift}</p>
              </div>

              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                {st.status}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

import React from 'react';
import {
  FileSpreadsheet,
  Download,
  Printer,
  TrendingUp,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { PwsKiaMetrics } from '../types';

interface ReportsViewProps {
  metrics: PwsKiaMetrics;
}

export const ReportsView: React.FC<ReportsViewProps> = ({ metrics }) => {
  return (
    <div id="view-reports" className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-rose-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-extrabold uppercase">
            <FileSpreadsheet className="w-3.5 h-3.5" /> Laporan Resmi Kemenkes RI
          </div>
          <h1 className="text-xl sm:text-2xl font-bold font-serif text-slate-900 mt-1">
            PWS-KIA & Kohort Ibu dan Anak
          </h1>
          <p className="text-xs text-slate-500">
            Pemantauan Wilayah Setempat Kesehatan Ibu dan Anak (Indikator K1, K4, K6, PN, KF, KN).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-md"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak PDF Laporan</span>
          </button>
        </div>
      </div>

      {/* PWS-KIA Core Indicators Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-xs">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-1">
          <span className="text-[10px] text-slate-400 font-bold block">CAKUPAN K1</span>
          <h3 className="text-xl font-extrabold text-slate-900 font-serif">{metrics.k1CoveragePercent}%</h3>
          <p className="text-[10px] text-slate-500">{metrics.k1Count} Ibu Hamil</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-1">
          <span className="text-[10px] text-slate-400 font-bold block">CAKUPAN K4 / K6</span>
          <h3 className="text-xl font-extrabold text-rose-600 font-serif">{metrics.k4k6CoveragePercent}%</h3>
          <p className="text-[10px] text-slate-500">{metrics.k4k6Count} ANC Lengkap</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-1">
          <span className="text-[10px] text-slate-400 font-bold block">PERSALINAN (PN)</span>
          <h3 className="text-xl font-extrabold text-slate-900 font-serif">{metrics.pnCoveragePercent}%</h3>
          <p className="text-[10px] text-slate-500">{metrics.pnCount} Persalinan Nakes</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-1">
          <span className="text-[10px] text-slate-400 font-bold block">PELAYANAN NIFAS (KF)</span>
          <h3 className="text-xl font-extrabold text-slate-900 font-serif">{metrics.kfCoveragePercent}%</h3>
          <p className="text-[10px] text-slate-500">{metrics.kfCount} Ibu Nifas</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-1">
          <span className="text-[10px] text-slate-400 font-bold block">NEONATAL (KN1)</span>
          <h3 className="text-xl font-extrabold text-slate-900 font-serif">{metrics.knCoveragePercent}%</h3>
          <p className="text-[10px] text-slate-500">{metrics.knCount} Bayi Baru Lahir</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-1">
          <span className="text-[10px] text-slate-400 font-bold block">KOMPLIKASI DITANGANI</span>
          <h3 className="text-xl font-extrabold text-emerald-600 font-serif">{metrics.complicationsHandledCount}</h3>
          <p className="text-[10px] text-slate-500">100% Rujukan PONEK</p>
        </div>
      </div>

      {/* Target Achievement Summary Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 space-y-4">
        <h3 className="font-bold text-slate-900 text-sm font-serif">Matriks Pencapaian Target PWS-KIA Bulan Ini</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b">
              <tr>
                <th className="p-3">Indikator Kesehatan Ibu & Anak</th>
                <th className="p-3">Target Nasional (%)</th>
                <th className="p-3">Cakupan Klinik (%)</th>
                <th className="p-3">Status Pencapaian</th>
              </tr>
            </thead>
            <tbody className="divide-y text-slate-800">
              <tr>
                <td className="p-3 font-medium">Kunjungan Pertama Ibu Hamil (K1)</td>
                <td className="p-3 font-mono">100%</td>
                <td className="p-3 font-mono font-bold">{metrics.k1CoveragePercent}%</td>
                <td className="p-3"><span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-[10px]">Tercapai</span></td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Kunjungan ANC Lengkap 6x (K6)</td>
                <td className="p-3 font-mono">95%</td>
                <td className="p-3 font-mono font-bold text-rose-600">{metrics.k4k6CoveragePercent}%</td>
                <td className="p-3"><span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-bold text-[10px]">Mendekati Target</span></td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Pertolongan Persalinan Nakes (PN)</td>
                <td className="p-3 font-mono">100%</td>
                <td className="p-3 font-mono font-bold">{metrics.pnCoveragePercent}%</td>
                <td className="p-3"><span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-[10px]">Tercapai</span></td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Pemeriksaan Nifas Lengkap (KF3)</td>
                <td className="p-3 font-mono">90%</td>
                <td className="p-3 font-mono font-bold">{metrics.kfCoveragePercent}%</td>
                <td className="p-3"><span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-[10px]">Tercapai</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

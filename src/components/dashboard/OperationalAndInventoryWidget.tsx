import React from 'react';
import {
  Building,
  CheckCircle2,
  AlertTriangle,
  Pill,
  Package,
  Layers,
  ShoppingBag,
  Clock
} from 'lucide-react';
import { BedItem } from '../../types';

interface OperationalAndInventoryWidgetProps {
  beds: BedItem[];
}

export const OperationalAndInventoryWidget: React.FC<OperationalAndInventoryWidgetProps> = ({ beds }) => {
  const vkBeds = beds.filter((b) => b.roomType === 'Kamar Bersalin (VK)');
  const nifasBeds = beds.filter((b) => b.roomType === 'Kamar Nifas');

  const lowStockItems = [
    { name: 'Magnesium Sulfat (MgSO4 40%)', category: 'Injeksi Emergensi VK', stock: 12, min: 20, unit: 'vial', status: 'Kritis' },
    { name: 'Oxytocin Injeksi 10 IU', category: 'Uterotonika', stock: 18, min: 25, unit: 'ampul', status: 'Waspada' },
    { name: 'Vaksin Hepatitis B0 (HB-0)', category: 'Vaksinasi BBL', stock: 8, min: 15, unit: 'vial', status: 'Kritis' },
    { name: 'Kasa Steril 10x10cm', category: 'BMHP VK & Partus Set', stock: 45, min: 100, unit: 'pcs', status: 'Waspada' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      {/* Monitoring Bed VK & Nifas */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Building className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">
              Status Kamar Bersalin & Rawat Inap Nifas
            </h3>
          </div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
            BOR: {Math.round((beds.filter((b) => b.status === 'Terisi').length / beds.length) * 100)}%
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3.5 rounded-2xl bg-rose-50/60 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/50">
            <p className="text-[11px] font-bold text-rose-800 dark:text-rose-300 uppercase">VK Kamar Bersalin</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {vkBeds.filter((b) => b.status === 'Terisi').length} / {vkBeds.length}
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
              {vkBeds.filter((b) => b.status === 'Tersedia').length} Bed Steril Tersedia
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50">
            <p className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300 uppercase">Kamar Nifas (PNC)</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {nifasBeds.filter((b) => b.status === 'Terisi').length} / {nifasBeds.length}
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
              {nifasBeds.filter((b) => b.status === 'Tersedia').length} Bed Tersedia
            </p>
          </div>
        </div>

        {/* Detailed Bed Status Chips */}
        <div className="space-y-2">
          {beds.slice(0, 4).map((b) => (
            <div
              key={b.id}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs"
            >
              <div>
                <span className="font-bold text-slate-800 dark:text-slate-200">{b.roomName} ({b.bedNumber})</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">{b.roomType}</span>
              </div>

              <span
                className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                  b.status === 'Terisi'
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                }`}
              >
                {b.status === 'Terisi' ? `Terisi: ${b.patientName || 'Pasien'}` : 'Tersedia'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Monitoring Inventory & BMHP Minimal */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Pill className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">
              Apotek & Peringatan Stok Obat Kritis
            </h3>
          </div>
          <span className="text-xs font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950 px-2 py-0.5 rounded-full">
            3 Item Kritis
          </span>
        </div>

        <div className="space-y-2.5">
          {lowStockItems.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs">{item.name}</h4>
                  <span
                    className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded ${
                      item.status === 'Kritis'
                        ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {item.category} • Stok minimal: {item.min} {item.unit}
                </p>
              </div>

              <div className="text-right">
                <span className="text-sm font-bold text-red-600 dark:text-red-400 font-serif">
                  {item.stock} {item.unit}
                </span>
                <span className="text-[9px] text-slate-400 block">Sisa Stok</span>
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-900/50 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-amber-900 dark:text-amber-200 font-semibold">
            <ShoppingBag className="w-4 h-4 text-amber-600" />
            <span>Draft PO Pembelian Otomatis Siap Kirim</span>
          </div>
          <button
            onClick={() => alert('PO Pembelian Obat & BMHP otomatis diteruskan ke Supplier Farmasi.')}
            className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-[11px] font-bold"
          >
            Approve PO
          </button>
        </div>
      </div>

    </div>
  );
};

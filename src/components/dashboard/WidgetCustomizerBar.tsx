import React from 'react';
import {
  Sliders,
  RotateCcw,
  RefreshCw,
  Eye,
  EyeOff,
  Download,
  Check,
  ChevronDown
} from 'lucide-react';

export interface WidgetVisibilityState {
  kpi: boolean;
  aiInsight: boolean;
  analytics: boolean;
  quickAccess: boolean;
  timeline: boolean;
  queues: boolean;
  inventory: boolean;
  aiForecast: boolean;
  calendar: boolean;
}

interface WidgetCustomizerBarProps {
  visibility: WidgetVisibilityState;
  onToggleWidget: (key: keyof WidgetVisibilityState) => void;
  onResetLayout: () => void;
  onRefreshData: () => void;
}

export const WidgetCustomizerBar: React.FC<WidgetCustomizerBarProps> = ({
  visibility,
  onToggleWidget,
  onResetLayout,
  onRefreshData,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const widgetLabels: { key: keyof WidgetVisibilityState; label: string }[] = [
    { key: 'kpi', label: 'Kartu Executive KPI' },
    { key: 'aiInsight', label: 'Smart AI Insights' },
    { key: 'analytics', label: 'Grafik Analytics & Revenue' },
    { key: 'quickAccess', label: 'Quick Access Shortcuts' },
    { key: 'timeline', label: 'Timeline Aktivitas Today' },
    { key: 'queues', label: 'Antrian & Shift Petugas' },
    { key: 'inventory', label: 'Monitoring Kamar & Stok' },
    { key: 'aiForecast', label: 'Smart AI Forecast' },
    { key: 'calendar', label: 'Kalender & Checklist' },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-3 px-4 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
      
      <div className="flex items-center gap-2">
        <Sliders className="w-4 h-4 text-rose-600 dark:text-rose-400" />
        <span className="text-slate-900 dark:text-white font-bold">Pengaturan & Kustomisasi Widget Dashboard</span>
      </div>

      <div className="flex items-center gap-2">
        {/* Toggle Panel Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl flex items-center gap-1.5 transition-all border border-slate-200 dark:border-slate-700"
          >
            <Eye className="w-3.5 h-3.5 text-rose-500" />
            <span>Kustomisasi Tampilan</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl z-30 p-3 space-y-2">
              <div className="text-[10px] uppercase font-bold text-slate-400 border-b pb-1">Tampilkan / Sembunyikan Widget</div>
              {widgetLabels.map((item) => {
                const isVisible = visibility[item.key];
                return (
                  <button
                    key={item.key}
                    onClick={() => onToggleWidget(item.key)}
                    className="w-full flex items-center justify-between p-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <span>{item.label}</span>
                    {isVisible ? (
                      <Eye className="w-4 h-4 text-rose-500" />
                    ) : (
                      <EyeOff className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Refresh Button */}
        <button
          onClick={onRefreshData}
          className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl transition-all"
          title="Refresh Data Dashboard"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>

        {/* Reset Layout */}
        <button
          onClick={onResetLayout}
          className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl transition-all"
          title="Reset Layout Semula"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        {/* Export Executive Summary */}
        <button
          onClick={() => alert('Mengunduh Laporan Executive Dashboard (PDF/Excel)...')}
          className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl flex items-center gap-1.5 transition-all shadow-xs"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Ekspor Laporan</span>
        </button>
      </div>

    </div>
  );
};

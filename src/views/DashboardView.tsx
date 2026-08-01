import React, { useState } from 'react';
import { Patient, PartographSession, QueueItem, BedItem, NavView, LicenseInfo, ClinicSettings, UserItem } from '../types';
import { DashboardHeader } from '../components/dashboard/DashboardHeader';
import { ExecutiveKpiGrid } from '../components/dashboard/ExecutiveKpiGrid';
import { SmartAiInsightPanel } from '../components/dashboard/SmartAiInsightPanel';
import { ExecutiveAnalyticsWidget } from '../components/dashboard/ExecutiveAnalyticsWidget';
import { TodayActivityTimeline } from '../components/dashboard/TodayActivityTimeline';
import { AppointmentsAndQueuesWidget } from '../components/dashboard/AppointmentsAndQueuesWidget';
import { QuickAccessGrid } from '../components/dashboard/QuickAccessGrid';
import { OperationalAndInventoryWidget } from '../components/dashboard/OperationalAndInventoryWidget';
import { AiForecastWidget } from '../components/dashboard/AiForecastWidget';
import { MiniCalendarAndAnnouncements } from '../components/dashboard/MiniCalendarAndAnnouncements';
import { WidgetCustomizerBar, WidgetVisibilityState } from '../components/dashboard/WidgetCustomizerBar';
import { FloatingAiButton } from '../components/dashboard/FloatingAiButton';
import { GlobalSearchModal } from '../components/dashboard/GlobalSearchModal';

interface DashboardViewProps {
  patients: Patient[];
  partographs: PartographSession[];
  queues: QueueItem[];
  beds: BedItem[];
  onNavigate: (view: NavView) => void;
  onOpenNewPatientModal: () => void;
  onSendWhatsAppReminder?: (patient: Patient) => void;
  licenseInfo?: LicenseInfo;
  clinicSettings?: ClinicSettings;
  currentUser?: UserItem;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  patients,
  partographs,
  queues,
  beds,
  onNavigate,
  onOpenNewPatientModal,
  onSendWhatsAppReminder,
  licenseInfo,
  clinicSettings,
  currentUser,
}) => {
  // State for Branch Selector
  const [activeBranch, setActiveBranch] = useState<string>('Cabang Utama Buahbatu');
  const branches = ['Cabang Utama Buahbatu', 'Cabang Dago Atas', 'Cabang Cimahi Sekeper', 'Semua Cabang'];

  // State for Role Simulator
  const [activeRole, setActiveRole] = useState<string>(currentUser?.role || 'Bidan');
  const roles = [
    'Owner / Komisaris',
    'Direktur / Kepala Klinik',
    'Bidan',
    'Dokter Sp.OG',
    'Perawat',
    'Kasir & Admin',
    'Apoteker / Farmasi',
    'Petugas Gudang',
    'Analis Laboratorium',
  ];

  // State for Date/Time Filter
  const [timeFilter, setTimeFilter] = useState<string>('Hari Ini');

  // State for Global Search Modal
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState<boolean>(false);

  // Widget Visibility Preference State
  const [widgetVisibility, setWidgetVisibility] = useState<WidgetVisibilityState>({
    kpi: true,
    aiInsight: true,
    analytics: true,
    quickAccess: true,
    timeline: true,
    queues: true,
    inventory: true,
    aiForecast: true,
    calendar: true,
  });

  const handleToggleWidget = (key: keyof WidgetVisibilityState) => {
    setWidgetVisibility((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleResetLayout = () => {
    setWidgetVisibility({
      kpi: true,
      aiInsight: true,
      analytics: true,
      quickAccess: true,
      timeline: true,
      queues: true,
      inventory: true,
      aiForecast: true,
      calendar: true,
    });
  };

  const handleRefreshData = () => {
    // Refresh simulation trigger
    const toast = document.createElement('div');
    toast.className = 'fixed top-4 right-4 z-50 bg-slate-900 text-white px-4 py-2 rounded-2xl text-xs font-bold shadow-xl animate-in fade-in';
    toast.innerText = '⚡ Data Dashboard Smart AI Berhasil Disinkronkan';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  };

  return (
    <div id="view-dashboard" className="space-y-6 animate-in fade-in duration-300 pb-12">
      
      {/* 1. Dashboard Header */}
      <DashboardHeader
        currentUser={currentUser}
        clinicName={clinicSettings?.clinicName || 'Klinik Utama Kebidanan Siti Nurhaliza'}
        activeBranch={activeBranch}
        branches={branches}
        onChangeBranch={setActiveBranch}
        activeRole={activeRole}
        roles={roles}
        onChangeRole={setActiveRole}
        licenseStatus={licenseInfo?.status || 'Aktif Terverifikasi'}
        onOpenNewPatient={onOpenNewPatientModal}
        onOpenGlobalSearch={() => setIsGlobalSearchOpen(true)}
        onNavigate={onNavigate}
      />

      {/* Widget Customizer Bar */}
      <WidgetCustomizerBar
        visibility={widgetVisibility}
        onToggleWidget={handleToggleWidget}
        onResetLayout={handleResetLayout}
        onRefreshData={handleRefreshData}
      />

      {/* 2. Executive KPI Cards */}
      {widgetVisibility.kpi && (
        <ExecutiveKpiGrid
          patients={patients}
          partographs={partographs}
          beds={beds}
          queues={queues}
          timeFilter={timeFilter}
        />
      )}

      {/* 3. Smart AI Insight Panel */}
      {widgetVisibility.aiInsight && (
        <SmartAiInsightPanel
          onNavigate={onNavigate}
          onOpenAiAssistant={() => onNavigate('smart-ai')}
        />
      )}

      {/* 4. Quick Access Grid */}
      {widgetVisibility.quickAccess && (
        <QuickAccessGrid
          onNavigate={onNavigate}
          onOpenNewPatient={onOpenNewPatientModal}
        />
      )}

      {/* 5. Executive Analytics Chart Widget */}
      {widgetVisibility.analytics && (
        <ExecutiveAnalyticsWidget
          timeFilter={timeFilter}
          onChangeTimeFilter={setTimeFilter}
        />
      )}

      {/* 6. Timeline & Queues Section Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {widgetVisibility.timeline && <TodayActivityTimeline />}
        {widgetVisibility.queues && <AppointmentsAndQueuesWidget queues={queues} />}
      </div>

      {/* 7. Monitoring Kamar VK & Inventory Stock */}
      {widgetVisibility.inventory && <OperationalAndInventoryWidget beds={beds} />}

      {/* 8. AI Forecast Predictive Analytics */}
      {widgetVisibility.aiForecast && <AiForecastWidget />}

      {/* 9. Mini Calendar & Announcements & Task Checklist */}
      {widgetVisibility.calendar && <MiniCalendarAndAnnouncements />}

      {/* Floating AI Assistant Quick Button */}
      <FloatingAiButton onNavigate={onNavigate} />

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={isGlobalSearchOpen}
        onClose={() => setIsGlobalSearchOpen(false)}
        patients={patients}
        onNavigate={onNavigate}
      />

    </div>
  );
};

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { LicenseManagerModal } from './components/LicenseManagerModal';
import { NewPatientModal } from './components/NewPatientModal';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { NotificationDrawer } from './components/NotificationDrawer';
import { FloatingActionButton } from './components/FloatingActionButton';
import { ToastContainer } from './components/ToastContainer';

import { LoginView } from './views/LoginView';
import { LandingPageView } from './views/LandingPageView';
import { ForgotPasswordModal } from './components/ForgotPasswordModal';
import { FirstActivationModal } from './components/FirstActivationModal';
import { SessionExpiredDialog } from './components/SessionExpiredDialog';
import { UsersAndRolesView } from './views/UsersAndRolesView';
import { SecurityAndAuditView } from './views/SecurityAndAuditView';
import { MasterDataView } from './views/MasterDataView';
import { ErrorPagesView } from './views/ErrorPagesView';

import { DashboardView } from './views/DashboardView';
import { RegistrationView } from './views/RegistrationView';
import { EMRView } from './views/EMRView';
import { ANCView } from './views/ANCView';
import { PartographView } from './views/PartographView';
import { MaternityInpatientView } from './views/MaternityInpatientView';
import { NewbornNicuView } from './views/NewbornNicuView';
import { ImmunizationGrowthView } from './views/ImmunizationGrowthView';
import { FamilyPlanningView } from './views/FamilyPlanningView';
import { QueueAndBedView } from './views/QueueAndBedView';
import { SmartAIAssistantView } from './views/SmartAIAssistantView';
import { BillingView } from './views/BillingView';
import { PharmacyView } from './views/PharmacyView';
import { LaboratoryView } from './views/LaboratoryView';
import { ReportsView } from './views/ReportsView';
import { AnalyticsView } from './views/AnalyticsView';
import { SettingsView } from './views/SettingsView';
import { LicenseView } from './views/LicenseView';
import { SuperAdminView } from './views/SuperAdminView';
import { CrmPortalView } from './views/CrmPortalView';

import { ClinicSetupWizardModal } from './components/ClinicSetupWizardModal';

import {
  NavView,
  Patient,
  ANCRecord,
  PNCRecord,
  NewbornRecord,
  KBRecord,
  PartographSession,
  PartographLog,
  QueueItem,
  BedItem,
  BillingItem,
  InventoryItem,
  LicenseInfo,
  PwsKiaMetrics,
  NotificationItem,
  ToastMessage,
  ClinicSettings,
  UserItem,
} from './types';

import {
  mockPatients,
  mockANCRecords,
  mockPNCRecords,
  mockNewbornRecords,
  mockKBRecords,
  mockPartographSessions,
  mockQueues,
  mockBeds,
  mockBillings,
  mockInventory,
  mockLicenseInfo,
  mockPwsKiaMetrics,
  mockNotifications,
  mockClinicSettings,
  mockUsers,
} from './data/mockData';

export default function App() {
  // Navigation & UI State
  const [activeView, setActiveView] = useState<NavView>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLicenseModalOpen, setIsLicenseModalOpen] = useState(false);
  const [isNewPatientModalOpen, setIsNewPatientModalOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState(false);

  // Sprint 02 Auth & Modals State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [authStage, setAuthStage] = useState<'landing' | 'login' | 'app'>('app');
  const [currentUser, setCurrentUser] = useState<UserItem>(mockUsers[0]);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [isFirstActivationOpen, setIsFirstActivationOpen] = useState(false);
  const [isSetupWizardOpen, setIsSetupWizardOpen] = useState(false);
  const [isSessionExpiredDialogOpen, setIsSessionExpiredDialogOpen] = useState(false);

  // Application Domain State
  const [licenseInfo, setLicenseInfo] = useState<LicenseInfo>(mockLicenseInfo);
  const [clinicSettings, setClinicSettings] = useState<ClinicSettings>(mockClinicSettings);
  const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Auth Handlers
  const handleLoginSuccess = (user: UserItem) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setAuthStage('app');
    setActiveView('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthStage('landing');
    showToast('Logout Berhasil', 'Anda telah keluar dari sesi BidanSmart AI.', 'info');
  };

  const handleFirstActivation = async (key: string, clinicData: any) => {
    if (key.trim().toUpperCase().startsWith('BIDAN-SMART')) {
      const updatedLicense: LicenseInfo = {
        ...licenseInfo,
        status: 'Aktif Terverifikasi',
        licenseKey: key,
        clinicName: clinicData.clinicName || licenseInfo.clinicName,
        ownerName: clinicData.ownerName || licenseInfo.ownerName,
        tier: 'Enterprise BidanSmart AI',
      };
      setLicenseInfo(updatedLicense);
      return { success: true, message: 'Lisensi SaaS Komersial berhasil diaktifkan!' };
    }
    return { success: false, message: 'Serial License Key tidak terdaftar atau tidak valid.' };
  };

  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [ancRecords, setAncRecords] = useState<ANCRecord[]>(mockANCRecords);
  const [pncRecords, setPncRecords] = useState<PNCRecord[]>(mockPNCRecords);
  const [newbornRecords, setNewbornRecords] = useState<NewbornRecord[]>(mockNewbornRecords);
  const [kbRecords, setKbRecords] = useState<KBRecord[]>(mockKBRecords);
  const [partographs, setPartographs] = useState<PartographSession[]>(mockPartographSessions);
  const [queues, setQueues] = useState<QueueItem[]>(mockQueues);
  const [beds, setBeds] = useState<BedItem[]>(mockBeds);
  const [billings, setBillings] = useState<BillingItem[]>(mockBillings);
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory);
  const [pwsMetrics, setPwsMetrics] = useState<PwsKiaMetrics>(mockPwsKiaMetrics);

  // Toast Helper
  const showToast = (title: string, description?: string, type: ToastMessage['type'] = 'success') => {
    const id = 'toast-' + Date.now();
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // --- API Handlers to Backend Express & Gemini AI ---

  const handleVerifyLicenseKey = async (key: string): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await fetch('/api/license/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ licenseKey: key, clinicName: clinicSettings.clinicName }),
      });
      const data = await response.json();
      if (data.success && data.license) {
        setLicenseInfo((prev) => ({
          ...prev,
          status: 'Aktif Terverifikasi',
          licenseKey: data.license.key,
          tier: data.license.tierName || prev.tier,
          ownerName: data.license.ownerName || prev.ownerName,
        }));
        showToast('Lisensi Berhasil Diaktifkan', 'Fitur komersial BidanSmart AI siap digunakan.', 'success');
        return { success: true, message: data.message };
      }
      return { success: false, message: data.message || 'Lisensi tidak valid.' };
    } catch (err) {
      console.error(err);
      return { success: false, message: 'Gagal terhubung ke server lisensi.' };
    }
  };

  const handleGenerateSOAP = async (rawObservations: string, patientData: any) => {
    try {
      const res = await fetch('/api/gemini/soap-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawObservations, patientData, patientType: 'ANC' }),
      });
      const data = await res.json();
      if (data.soap) return data.soap;
      return data;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const handleAnalyzeANCRisk = async (ancRecord: any, patientHistory: any) => {
    try {
      const res = await fetch('/api/gemini/anc-risk-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ancRecord, patientHistory }),
      });
      const data = await res.json();
      return data.analysis || data;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const handleAnalyzePartographAI = async (session: PartographSession) => {
    try {
      const res = await fetch('/api/gemini/partograph-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ partographLogs: session.logs, patientInfo: { name: session.patientName, rm: session.rmNumber, gpa: session.gpa } }),
      });
      const data = await res.json();
      return data.analysis?.summary || JSON.stringify(data.analysis);
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const handleGeneratePatientReminder = async (patientName: string, reminderType: string, appointmentDetails: any) => {
    try {
      const res = await fetch('/api/gemini/patient-reminder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ patientName, reminderType, details: appointmentDetails, clinicName: clinicSettings.clinicName }),
      });
      return await res.json();
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const handleMidwifeConsult = async (query: string, contextData?: any) => {
    try {
      const res = await fetch('/api/gemini/midwife-consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, contextData }),
      });
      return await res.json();
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  // --- Domain Mutators ---

  const handleAddPatient = (newPatient: Patient) => {
    setPatients((prev) => [newPatient, ...prev]);
    showToast('Pasien Berhasil Didaftarkan', `${newPatient.name} (${newPatient.rmNumber}) telah tersimpan di RME.`, 'success');
  };

  const handleAddANCRecord = (record: ANCRecord) => {
    setAncRecords((prev) => [record, ...prev]);
    showToast('Pemeriksaan ANC Tersimpan', `Hasil ANC an. ${record.patientName} berhasil dicatat.`, 'success');
  };

  const handleAddPartographLog = (sessionId: string, log: PartographLog) => {
    setPartographs((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, logs: [...s.logs, log] } : s))
    );
    showToast('Log Partograf Ditambahkan', `Data jam ${log.timestamp} pembukaan ${log.cervicalDilationCm} cm tersimpan.`, 'info');
  };

  const handleUpdateQueueStatus = (id: string, newStatus: QueueItem['status']) => {
    setQueues((prev) =>
      prev.map((q) => (q.id === id ? { ...q, status: newStatus } : q))
    );
    showToast('Status Antrean Diperbarui', `Status kini: ${newStatus}`, 'info');
  };

  const handleUpdateBedStatus = (
    id: string,
    newStatus: BedItem['status'],
    patientName?: string,
    rmNumber?: string
  ) => {
    setBeds((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status: newStatus,
              patientName: patientName || (newStatus === 'Tersedia' ? undefined : b.patientName),
              rmNumber: rmNumber || (newStatus === 'Tersedia' ? undefined : b.rmNumber),
            }
          : b
      )
    );
    showToast('Status Tempat Tidur VK/Nifas Diperbarui', `Bed ${newStatus}`, 'info');
  };

  const handleAddQueueItem = (item: QueueItem) => {
    setQueues((prev) => [...prev, item]);
    showToast('Antrean Baru Dibuat', `Nomor ${item.queueNumber} - ${item.patientName}`, 'success');
  };

  const handleAddBilling = (billing: BillingItem) => {
    setBillings((prev) => [billing, ...prev]);
    showToast('Invoice Kwitansi Berhasil Dibuat', `Invoice ${billing.invoiceNumber} an. ${billing.patientName}`, 'success');
  };

  const handleAddInventoryItem = (item: InventoryItem) => {
    setInventory((prev) => [...prev, item]);
    showToast('Stok Obat/BMHP Ditambahkan', `${item.name} (${item.stockQuantity} ${item.unit})`, 'success');
  };

  if (!isAuthenticated) {
    return (
      <>
        {authStage === 'login' ? (
          <LoginView
            onLoginSuccess={handleLoginSuccess}
            onOpenForgotPassword={() => setIsForgotPasswordOpen(true)}
            onOpenFirstActivation={() => setIsFirstActivationOpen(true)}
            onShowToast={showToast}
            onBackToLanding={() => setAuthStage('landing')}
          />
        ) : (
          <LandingPageView
            onGoToLogin={() => setAuthStage('login')}
            onOpenFirstActivation={() => setIsFirstActivationOpen(true)}
            onQuickDemoLogin={() => handleLoginSuccess(mockUsers[0])}
          />
        )}

        <ForgotPasswordModal
          isOpen={isForgotPasswordOpen}
          onClose={() => setIsForgotPasswordOpen(false)}
          onSuccessToast={(msg) => showToast('Password Direset', msg, 'success')}
        />

        <FirstActivationModal
          isOpen={isFirstActivationOpen}
          onClose={() => setIsFirstActivationOpen(false)}
          onActivate={handleFirstActivation}
          onShowToast={showToast}
        />

        <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 flex flex-col antialiased selection:bg-rose-500 selection:text-white pb-20 lg:pb-0">
      
      {/* Top Application Header */}
      <Header
        activeView={activeView}
        currentUser={currentUser}
        onNavigate={setActiveView}
        licenseInfo={licenseInfo}
        onOpenLicenseModal={() => setIsLicenseModalOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenNotificationDrawer={() => setIsNotificationDrawerOpen(true)}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen((prev) => !prev)}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        notifications={notifications}
      />

      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 gap-6">
        
        {/* Desktop Sidebar Navigation */}
        <Sidebar
          activeView={activeView}
          onNavigate={setActiveView}
          licenseInfo={licenseInfo}
          onOpenLicenseModal={() => setIsLicenseModalOpen(true)}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Main Content View Switcher */}
        <main className="flex-1 min-w-0">
          {activeView === 'dashboard' && (
            <DashboardView
              patients={patients}
              partographs={partographs}
              queues={queues}
              beds={beds}
              onNavigate={setActiveView}
              onOpenNewPatientModal={() => setIsNewPatientModalOpen(true)}
              licenseInfo={licenseInfo}
              clinicSettings={clinicSettings}
              currentUser={currentUser}
            />
          )}

          {activeView === 'registration' && (
            <RegistrationView
              patients={patients}
              queues={queues}
              currentUser={currentUser}
              onAddPatient={(newP) => setPatients((prev) => [newP, ...prev])}
              onUpdatePatient={(updatedP) => setPatients((prev) => prev.map((p) => (p.id === updatedP.id ? updatedP : p)))}
              onAddQueueItem={(newQ) => setQueues((prev) => [newQ, ...prev])}
              onNavigate={setActiveView}
              onShowToast={showToast}
            />
          )}

          {activeView === 'emr' && (
            <EMRView
              patients={patients}
              ancRecords={ancRecords}
              pncRecords={pncRecords}
              newbornRecords={newbornRecords}
              kbRecords={kbRecords}
              queues={queues}
              onNavigate={setActiveView}
              onOpenNewPatientModal={() => setIsNewPatientModalOpen(true)}
              onAddANCRecord={handleAddANCRecord}
              onGenerateSOAP={handleGenerateSOAP}
              onShowToast={showToast}
            />
          )}

          {activeView === 'anc' && (
            <ANCView
              patients={patients}
              ancRecords={ancRecords}
              pncRecords={pncRecords}
              newbornRecords={newbornRecords}
              kbRecords={kbRecords}
              queues={queues}
              onNavigate={setActiveView}
              onOpenNewPatientModal={() => setIsNewPatientModalOpen(true)}
              onAddANCRecord={handleAddANCRecord}
              onShowToast={showToast}
            />
          )}

          {activeView === 'partograph' && (
            <PartographView
              partographs={partographs}
              onAddPartographLog={handleAddPartographLog}
              onAnalyzePartographAI={handleAnalyzePartographAI}
            />
          )}

          {activeView === 'maternity-inpatient' && (
            <MaternityInpatientView
              patients={patients}
              queues={queues}
              onNavigate={setActiveView}
              onShowToast={showToast}
            />
          )}

          {activeView === 'newborn-nicu' && (
            <NewbornNicuView
              patients={patients}
              queues={queues}
              onNavigate={setActiveView}
              onShowToast={showToast}
            />
          )}

          {activeView === 'immunization-growth' && (
            <ImmunizationGrowthView
              patients={patients}
              onNavigate={setActiveView}
              onShowToast={showToast}
            />
          )}

          {activeView === 'family-planning' && (
            <FamilyPlanningView
              patients={patients}
              onNavigate={setActiveView}
              onShowToast={showToast}
            />
          )}

          {activeView === 'queue-beds' && (
            <QueueAndBedView
              queues={queues}
              beds={beds}
              patients={patients}
              onUpdateQueueStatus={handleUpdateQueueStatus}
              onUpdateBedStatus={handleUpdateBedStatus}
              onAddQueueItem={handleAddQueueItem}
            />
          )}

          {activeView === 'smart-ai' && (
            <SmartAIAssistantView
              patients={patients}
              onGenerateSOAP={handleGenerateSOAP}
              onAnalyzeANCRisk={handleAnalyzeANCRisk}
              onGeneratePatientReminder={handleGeneratePatientReminder}
              onMidwifeConsult={handleMidwifeConsult}
            />
          )}

          {activeView === 'billing' && (
            <BillingView
              billings={billings}
              patients={patients}
              onAddBilling={handleAddBilling}
            />
          )}

          {activeView === 'pharmacy' && (
            <PharmacyView
              inventory={inventory}
              onAddInventoryItem={handleAddInventoryItem}
              onNavigate={setActiveView}
              onShowToast={showToast}
            />
          )}

          {activeView === 'laboratory' && (
            <LaboratoryView
              patients={patients}
              onNavigate={setActiveView}
              onShowToast={showToast}
            />
          )}

          {activeView === 'reports' && (
            <ReportsView metrics={pwsMetrics} />
          )}

          {activeView === 'analytics' && (
            <AnalyticsView
              patients={patients}
              partographs={partographs}
              billings={billings}
              pwsMetrics={pwsMetrics}
              onNavigate={setActiveView}
              onShowToast={showToast}
              currentUser={currentUser}
              clinicSettings={clinicSettings}
            />
          )}

          {activeView === 'users-roles' && (
            <UsersAndRolesView
              onShowToast={showToast}
              onOpenLicenseModal={() => setIsLicenseModalOpen(true)}
            />
          )}

          {activeView === 'security-audit' && (
            <SecurityAndAuditView
              currentUser={currentUser}
              onShowToast={showToast}
            />
          )}

          {activeView === 'master-data' && (
            <MasterDataView
              onShowToast={showToast}
              onOpenLicenseModal={() => setIsLicenseModalOpen(true)}
            />
          )}

          {activeView === 'settings' && (
            <SettingsView
              settings={clinicSettings}
              onUpdateSettings={setClinicSettings}
              licenseInfo={licenseInfo}
              onOpenLicenseModal={() => setIsLicenseModalOpen(true)}
              onShowToast={showToast}
            />
          )}

          {activeView === 'license' && (
            <LicenseView
              licenseInfo={licenseInfo}
              onOpenLicenseModal={() => setIsLicenseModalOpen(true)}
              onOpenSetupWizard={() => setIsSetupWizardOpen(true)}
              onShowToast={showToast}
            />
          )}

          {activeView === 'saas-superadmin' && (
            <SuperAdminView
              licenseInfo={licenseInfo}
              onShowToast={showToast}
              currentUser={currentUser}
              clinicSettings={clinicSettings}
            />
          )}

          {activeView === 'crm-portal' && (
            <CrmPortalView
              patients={patients}
              onNavigate={setActiveView}
              onShowToast={showToast}
            />
          )}

          {activeView === 'error-pages' && (
            <ErrorPagesView
              onGoToDashboard={() => setActiveView('dashboard')}
              onShowToast={showToast}
            />
          )}
        </main>

      </div>

      {/* Responsive Mobile Bottom Navigation */}
      <MobileBottomNav activeView={activeView} onNavigate={setActiveView} />

      {/* Quick Action Floating Action Button (FAB) */}
      <FloatingActionButton
        onOpenNewPatientModal={() => setIsNewPatientModalOpen(true)}
        onNavigate={setActiveView}
      />

      {/* Global Modals & Drawers */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={setActiveView}
        patients={patients}
        onOpenNewPatientModal={() => setIsNewPatientModalOpen(true)}
      />

      <NotificationDrawer
        isOpen={isNotificationDrawerOpen}
        onClose={() => setIsNotificationDrawerOpen(false)}
        notifications={notifications}
        onMarkAllRead={handleMarkAllNotificationsRead}
        onNavigate={setActiveView}
      />

      <LicenseManagerModal
        isOpen={isLicenseModalOpen}
        onClose={() => setIsLicenseModalOpen(false)}
        licenseInfo={licenseInfo}
        onVerifyKey={handleVerifyLicenseKey}
      />

      <NewPatientModal
        isOpen={isNewPatientModalOpen}
        onClose={() => setIsNewPatientModalOpen(false)}
        onAddPatient={handleAddPatient}
      />

      <ForgotPasswordModal
        isOpen={isForgotPasswordOpen}
        onClose={() => setIsForgotPasswordOpen(false)}
        onSuccessToast={(msg) => showToast('Password Direset', msg, 'success')}
      />

      <FirstActivationModal
        isOpen={isFirstActivationOpen}
        onClose={() => setIsFirstActivationOpen(false)}
        onActivate={handleFirstActivation}
        onShowToast={showToast}
      />

      <ClinicSetupWizardModal
        isOpen={isSetupWizardOpen}
        onClose={() => setIsSetupWizardOpen(false)}
        onCompleteSetup={(data) => {
          setLicenseInfo((prev) => ({
            ...prev,
            status: 'Aktif Terverifikasi',
            licenseKey: data.licenseKey || prev.licenseKey,
            clinicName: data.profile.clinicName || prev.clinicName,
            ownerName: data.profile.ownerName || prev.ownerName,
          }));
          showToast('Inisialisasi Tenant Berhasil', `Klinik ${data.profile.clinicName} aktif terkonfigurasi.`, 'success');
        }}
        onShowToast={showToast}
      />

      <SessionExpiredDialog
        isOpen={isSessionExpiredDialogOpen}
        onExtendSession={() => setIsSessionExpiredDialogOpen(false)}
        onLogout={handleLogout}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />

    </div>
  );
}


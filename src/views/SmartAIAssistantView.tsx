import React, { useState } from 'react';
import {
  Sparkles,
  FileText,
  AlertTriangle,
  Activity,
  MessageSquare,
  Copy,
  CheckCircle2,
  Send,
  Phone,
  Bot,
  User,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { Patient } from '../types';

interface SmartAIAssistantViewProps {
  patients: Patient[];
  onGenerateSOAP: (raw: string, patientData: any) => Promise<any>;
  onAnalyzeANCRisk: (ancRecord: any, patientHistory: any) => Promise<any>;
  onGeneratePatientReminder: (name: string, type: string, details: any) => Promise<any>;
  onMidwifeConsult: (query: string, contextData?: any) => Promise<any>;
}

export const SmartAIAssistantView: React.FC<SmartAIAssistantViewProps> = ({
  patients,
  onGenerateSOAP,
  onAnalyzeANCRisk,
  onGeneratePatientReminder,
  onMidwifeConsult,
}) => {
  const [activeTool, setActiveTool] = useState<'soap' | 'risk' | 'reminder' | 'chat'>('soap');

  // Tool 1: SOAP State
  const [soapObservations, setSoapObservations] = useState(
    'Pasien Ibu Dewi hamil 39 minggu, mengeluh mules kencang-kencang sejak jam 10 pagi, keluar lendir campur darah dari jalan lahir. Tensi 120/80, DJJ 142x/m, pembukaan 6 cm ketuban utuh.'
  );
  const [generatedSOAP, setGeneratedSOAP] = useState<any>(null);
  const [loadingSOAP, setLoadingSOAP] = useState(false);

  // Tool 2: ANC Risk State
  const [riskPatientId, setRiskPatientId] = useState(patients[0]?.id || '');
  const [riskAnalysisResult, setRiskAnalysisResult] = useState<any>(null);
  const [loadingRisk, setLoadingRisk] = useState(false);

  // Tool 3: WA Reminder State
  const [reminderPatientId, setReminderPatientId] = useState(patients[0]?.id || '');
  const [reminderType, setReminderType] = useState('Kontrol ANC Trimester 3');
  const [reminderDate, setReminderDate] = useState('2026-08-04 Pukul 09.00 WIB');
  const [generatedMessage, setGeneratedMessage] = useState<string>('');
  const [loadingReminder, setLoadingReminder] = useState(false);
  const [copiedWA, setCopiedWA] = useState(false);

  // Tool 4: Chatbot State
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: 'Halo Bidan! Saya BidanSmart AI Clinical Consultant. Ada yang bisa saya bantu mengenai SOP Kemenkes, penanganan preeklamsia, dosis obat kebidanan, atau rujukan PONEK?',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [loadingChat, setLoadingChat] = useState(false);

  // Handlers
  const handleRunSOAP = async () => {
    setLoadingSOAP(true);
    try {
      const result = await onGenerateSOAP(soapObservations, { patientName: 'Ibu Hamil Demo' });
      setGeneratedSOAP(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingSOAP(false);
    }
  };

  const handleRunANCRisk = async () => {
    const selP = patients.find((p) => p.id === riskPatientId) || patients[0];
    setLoadingRisk(true);
    try {
      const result = await onAnalyzeANCRisk(
        { gestationalWeeks: selP.gestationalWeeks, bp: '135/85', hemoglobin: 11.2 },
        { name: selP.name, gpa: selP.gpa, age: selP.age }
      );
      setRiskAnalysisResult(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingRisk(false);
    }
  };

  const handleRunReminder = async () => {
    const selP = patients.find((p) => p.id === reminderPatientId) || patients[0];
    setLoadingReminder(true);
    try {
      const res = await onGeneratePatientReminder(selP.name, reminderType, { date: reminderDate });
      if (res && res.messageText) {
        setGeneratedMessage(res.messageText);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingReminder(false);
    }
  };

  const handleSendChat = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setLoadingChat(true);

    try {
      const res = await onMidwifeConsult(userMsg);
      setChatMessages((prev) => [...prev, { sender: 'ai', text: res.reply || 'Terjadi kendala memproses konsultasi.' }]);
    } catch (err) {
      setChatMessages((prev) => [...prev, { sender: 'ai', text: 'Gagal terhubung dengan server AI.' }]);
    } finally {
      setLoadingChat(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedWA(true);
    setTimeout(() => setCopiedWA(false), 2000);
  };

  return (
    <div id="view-smart-ai" className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-rose-700 via-rose-600 to-rose-800 text-white p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-rose-200" />
            <span>BidanSmart Generative AI Suite</span>
          </div>
          <h1 className="text-2xl font-bold font-serif tracking-tight mt-1">
            Smart AI Asisten Klinis Kebidanan
          </h1>
          <p className="text-xs text-rose-100/90 max-w-xl mt-0.5">
            Otomatisasi pemuatan SOAP Kemenkes RI, prediksi risiko tinggi kehamilan (KSPR), generator pengingat WhatsApp pasien, dan konsultasi protokol kebidanan 24/7.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-bold font-mono">
            Gemini 3.6 Flash Engine
          </span>
        </div>
      </div>

      {/* Tool Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => setActiveTool('soap')}
          className={`p-4 rounded-2xl border text-left transition-all ${
            activeTool === 'soap'
              ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-900/20'
              : 'bg-white text-slate-800 border-slate-200 hover:border-rose-300'
          }`}
        >
          <FileText className={`w-5 h-5 mb-2 ${activeTool === 'soap' ? 'text-white' : 'text-rose-600'}`} />
          <h4 className="font-bold text-xs">Otomatisasi SOAP AI</h4>
          <p className={`text-[10px] ${activeTool === 'soap' ? 'text-rose-100' : 'text-slate-400'}`}>
            Generator Catatan SOAP Standar
          </p>
        </button>

        <button
          onClick={() => setActiveTool('risk')}
          className={`p-4 rounded-2xl border text-left transition-all ${
            activeTool === 'risk'
              ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-900/20'
              : 'bg-white text-slate-800 border-slate-200 hover:border-rose-300'
          }`}
        >
          <AlertTriangle className={`w-5 h-5 mb-2 ${activeTool === 'risk' ? 'text-white' : 'text-amber-500'}`} />
          <h4 className="font-bold text-xs">Prediksi Risiko (KSPR)</h4>
          <p className={`text-[10px] ${activeTool === 'risk' ? 'text-rose-100' : 'text-slate-400'}`}>
            Skrining Preeklamsia & Resti
          </p>
        </button>

        <button
          onClick={() => setActiveTool('reminder')}
          className={`p-4 rounded-2xl border text-left transition-all ${
            activeTool === 'reminder'
              ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-900/20'
              : 'bg-white text-slate-800 border-slate-200 hover:border-rose-300'
          }`}
        >
          <MessageSquare className={`w-5 h-5 mb-2 ${activeTool === 'reminder' ? 'text-white' : 'text-emerald-600'}`} />
          <h4 className="font-bold text-xs">Pengingat WhatsApp</h4>
          <p className={`text-[10px] ${activeTool === 'reminder' ? 'text-rose-100' : 'text-slate-400'}`}>
            Auto Reminder Kontrol / Imunisasi
          </p>
        </button>

        <button
          onClick={() => setActiveTool('chat')}
          className={`p-4 rounded-2xl border text-left transition-all ${
            activeTool === 'chat'
              ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-900/20'
              : 'bg-white text-slate-800 border-slate-200 hover:border-rose-300'
          }`}
        >
          <Bot className={`w-5 h-5 mb-2 ${activeTool === 'chat' ? 'text-white' : 'text-indigo-600'}`} />
          <h4 className="font-bold text-xs">Konsultasi Bidan AI</h4>
          <p className={`text-[10px] ${activeTool === 'chat' ? 'text-rose-100' : 'text-slate-400'}`}>
            Tanya Protokol & SOP Kemenkes
          </p>
        </button>
      </div>

      {/* Tool 1: SOAP Generator */}
      {activeTool === 'soap' && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 space-y-5">
          <div>
            <h3 className="font-bold text-slate-900 text-base font-serif">Otomatisasi SOAP Kebidanan Berbasis AI</h3>
            <p className="text-xs text-slate-500">Masukkan catatan observasi atau suara bidan di bawah untuk dikonversi menjadi SOAP lengkap Kemenkes.</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Catatan Keluhan & Pemeriksaan Fisik Bidan</label>
            <textarea
              rows={4}
              value={soapObservations}
              onChange={(e) => setSoapObservations(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-xl text-xs text-slate-800 focus:border-rose-500 outline-none"
              placeholder="Contoh: Ibu Dewi mengeluh mules kencang-kencang sejak jam 10 pagi..."
            />
          </div>

          <button
            onClick={handleRunSOAP}
            disabled={loadingSOAP}
            className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>{loadingSOAP ? 'Memproses Generasi SOAP...' : 'Hasilkan Catatan SOAP AI'}</span>
          </button>

          {generatedSOAP && (
            <div className="p-5 bg-rose-50/60 border border-rose-200 rounded-2xl space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-rose-200 pb-2">
                <span className="font-bold text-rose-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-rose-600" /> Hasil Catatan SOAP Terstruktur
                </span>
                <button
                  onClick={() => copyToClipboard(JSON.stringify(generatedSOAP.soap, null, 2))}
                  className="px-2.5 py-1 bg-white border border-rose-300 text-rose-700 font-bold rounded-lg text-[11px] hover:bg-rose-100 transition-colors"
                >
                  Salin Teks SOAP
                </button>
              </div>

              <div className="space-y-2 text-slate-800">
                <p><strong>Subjektif (S):</strong> {generatedSOAP.soap?.subjektif}</p>
                <p><strong>Objektif (O):</strong> {generatedSOAP.soap?.objektif}</p>
                <p><strong>Asesmen (A):</strong> {generatedSOAP.soap?.asesmen}</p>
                <p className="whitespace-pre-line"><strong>Penatalaksanaan (P):</strong> {generatedSOAP.soap?.penatalaksanaan}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tool 2: ANC Risk Predictor */}
      {activeTool === 'risk' && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 space-y-5">
          <div>
            <h3 className="font-bold text-slate-900 text-base font-serif">Prediksi Risiko Tinggi Kehamilan (Skala Poedji Rochjati & Preeklamsia)</h3>
            <p className="text-xs text-slate-500">Analisis otomatis riwayat medis pasien untuk menentukan klasifikasi KSPR dan langkah antisipasi rujukan.</p>
          </div>

          <div className="max-w-md">
            <label className="block text-xs font-bold text-slate-700 mb-1">Pilih Pasien Hamil</label>
            <select
              value={riskPatientId}
              onChange={(e) => setRiskPatientId(e.target.value)}
              className="w-full p-2.5 border border-slate-300 rounded-xl text-xs"
            >
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.rmNumber}) - Resti: {p.riskCategory}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleRunANCRisk}
            disabled={loadingRisk}
            className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <AlertTriangle className="w-4 h-4" />
            <span>{loadingRisk ? 'Menganalisis KSPR...' : 'Jalankan Analisis Risiko AI'}</span>
          </button>

          {riskAnalysisResult && (
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-bold text-slate-900">Hasil Skrining Komplikasi Kebidanan:</span>
                <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full font-bold text-xs">
                  Kategori: {riskAnalysisResult.analysis?.riskCategory}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] block font-semibold">Skor Poedji Rochjati</span>
                  <span className="font-bold text-red-600 text-sm">{riskAnalysisResult.analysis?.ksprScore}</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] block font-semibold">Risiko Preeklamsia</span>
                  <span className="font-bold text-amber-600 text-sm">{riskAnalysisResult.analysis?.preeclampsiaRisk}</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] block font-semibold">Status Anemia</span>
                  <span className="font-bold text-slate-800 text-sm">{riskAnalysisResult.analysis?.anemiaStatus}</span>
                </div>
              </div>

              {riskAnalysisResult.analysis?.recommendations && (
                <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                  <strong className="text-slate-900 block">Rekomendasi Bidan:</strong>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-700">
                    {riskAnalysisResult.analysis.recommendations.map((rec: string, i: number) => (
                      <li key={i}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Tool 3: WA Patient Reminder */}
      {activeTool === 'reminder' && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 space-y-5">
          <div>
            <h3 className="font-bold text-slate-900 text-base font-serif">Generator Pesan Pengingat WhatsApp Pasien</h3>
            <p className="text-xs text-slate-500">Buat teks pesan yang ramah, sopan, dan edukatif untuk jadwal kontrol kehamilan atau imunisasi.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Pilih Pasien</label>
              <select
                value={reminderPatientId}
                onChange={(e) => setReminderPatientId(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-xl text-xs"
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Jenis Pengingat</label>
              <select
                value={reminderType}
                onChange={(e) => setReminderType(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-xl text-xs"
              >
                <option value="Kontrol ANC Trimester 3">Kontrol ANC Trimester 3</option>
                <option value="Jadwal Imunisasi Bayi BCG/Polio">Jadwal Imunisasi Bayi</option>
                <option value="Persiapan Hari Perkiraan Lahir (HPL)">Persiapan HPL</option>
                <option value="Kontrol Suntik KB 3 Bulan">Kontrol Suntik KB</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tanggal & Waktu</label>
              <input
                type="text"
                value={reminderDate}
                onChange={(e) => setReminderDate(e.target.value)}
                className="w-full p-2.5 border border-slate-300 rounded-xl text-xs font-mono"
              />
            </div>
          </div>

          <button
            onClick={handleRunReminder}
            disabled={loadingReminder}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{loadingReminder ? 'Membuat Pesan WA...' : 'Generate Teks WhatsApp'}</span>
          </button>

          {generatedMessage && (
            <div className="p-5 bg-emerald-50/60 border border-emerald-200 rounded-2xl space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-emerald-200 pb-2">
                <span className="font-bold text-emerald-900 flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-emerald-600" /> Teks WhatsApp Ready to Send:
                </span>
                <button
                  onClick={() => copyToClipboard(generatedMessage)}
                  className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-[11px] shadow-xs transition-colors flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedWA ? 'Tersalin!' : 'Salin Teks WhatsApp'}</span>
                </button>
              </div>

              <div className="p-4 bg-white rounded-xl border border-emerald-200 text-slate-800 whitespace-pre-line font-sans leading-relaxed">
                {generatedMessage}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tool 4: Midwife AI Clinical Chatbot */}
      {activeTool === 'chat' && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base font-serif">BidanSmart Clinical AI Assistant Chat</h3>
            <p className="text-xs text-slate-500">Tanyakan seputar SOP Kebidanan Kemenkes RI, dosis MgSO4/Oksitosin, atau algoritma penanganan gawat darurat.</p>
          </div>

          {/* Chat Window */}
          <div className="h-80 bg-slate-50 border border-slate-200 rounded-2xl p-4 overflow-y-auto space-y-3">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 text-xs ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`p-3.5 rounded-2xl max-w-lg leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-rose-600 text-white font-medium rounded-tr-none'
                      : 'bg-white text-slate-800 border border-slate-200 shadow-xs rounded-tl-none whitespace-pre-line'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
            {loadingChat && (
              <div className="flex gap-2 text-xs text-slate-400 items-center">
                <Bot className="w-4 h-4 animate-spin text-rose-600" />
                <span>BidanSmart AI sedang berpikir...</span>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className="flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
              placeholder="Tanyakan protokol kebidanan, misalnya: Berapa dosis MgSO4 untuk Preeklamsia Berat?"
              className="flex-1 px-4 py-2.5 border border-slate-300 rounded-xl text-xs outline-none focus:border-rose-500"
            />
            <button
              onClick={handleSendChat}
              disabled={loadingChat}
              className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs transition-all flex items-center gap-1.5 shadow-md shadow-rose-200"
            >
              <Send className="w-4 h-4" />
              <span>Kirim</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

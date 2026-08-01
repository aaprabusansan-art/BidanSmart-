import React, { useState } from 'react';
import { Sparkles, MessageSquare, X, Send, Bot, ArrowRight, Zap } from 'lucide-react';
import { NavView } from '../../types';

interface FloatingAiButtonProps {
  onNavigate: (view: NavView) => void;
}

export const FloatingAiButton: React.FC<FloatingAiButtonProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'ai' | 'user'; text: string }>>([
    { role: 'ai', text: 'Halo! Saya Smart AI Assistant. Ada yang bisa saya bantu terkait risiko klinis, stok obat, atau analisa keuangan klinik hari ini?' }
  ]);

  const promptStarters = [
    'Siapa saja pasien risiko tinggi (KSPR) hari ini?',
    'Berapa estimasi persalinan VK pekan ini?',
    'Apa saja obat yang stoknya di bawah batas minimal?',
    'Kirim pesan WA otomatis ke pasien terlambat ANC',
  ];

  const handleSend = (textToSend?: string) => {
    const q = textToSend || inputQuery;
    if (!q.trim()) return;

    const userMsg = { role: 'user' as const, text: q };
    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');

    // Simulate AI response
    setTimeout(() => {
      let aiResponse = 'Smart AI sedang menganalisis data rekam medis dan operasional klinik... ';
      if (q.toLowerCase().includes('risiko') || q.toLowerCase().includes('kspr')) {
        aiResponse = 'Berdasarkan penapisan KSPR: Terdapat 2 pasien risiko tinggi yaitu Ny. Dewi Rahmawati (TD: 145/95 mmHg, Skor 10) dan Ny. Maria Ulfa (G4P3A0, Skor 10). Direkomendasikan pemeriksaan proteinuria ulang.';
      } else if (q.toLowerCase().includes('persalinan') || q.toLowerCase().includes('vk')) {
        aiResponse = 'Prediksi 5 persalinan murni minggu ini di Kamar Bersalin. 2 Ibu saat ini aktif dalam pemantauan Partograf Digital.';
      } else if (q.toLowerCase().includes('obat') || q.toLowerCase().includes('stok')) {
        aiResponse = 'Stok MgSO4 40% (12 vial) dan HB-0 (8 vial) kritis. PO Pembelian otomatis sudah disiapkan di Modul Farmasi.';
      } else {
        aiResponse = `Menganalisis "${q}": Seluruh indikator operasional terpantau normal. Anda dapat membuka modul lengkap dari menu utama.`;
      }

      setMessages((prev) => [...prev, { role: 'ai', text: aiResponse }]);
    }, 600);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-rose-700 text-white shadow-2xl shadow-rose-600/40 hover:scale-105 transition-all flex items-center gap-2.5 border border-white/20"
        title="Tanya Smart AI Assistant"
      >
        <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
        <span className="font-bold text-xs hidden sm:inline">Smart AI Assistant</span>
      </button>

      {/* Floating AI Assistant Drawer Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300 flex flex-col max-h-[500px]">
          
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-rose-700 to-rose-600 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-amber-300" />
              <div>
                <h4 className="font-bold text-xs">Smart AI Clinic Assistant</h4>
                <p className="text-[10px] text-rose-100">Live Clinical & Operational AI</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/20 rounded-lg transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="p-4 flex-1 overflow-y-auto space-y-3 text-xs bg-slate-50 dark:bg-slate-900/60">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-2xl ${
                  m.role === 'ai'
                    ? 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                    : 'bg-rose-600 text-white ml-auto max-w-[85%]'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* Prompt Starters */}
          <div className="p-2 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1">
            <div className="text-[10px] uppercase font-bold text-slate-400 px-2">Rekomendasi Pertanyaan:</div>
            <div className="flex gap-1 overflow-x-auto pb-1 text-[10px]">
              {promptStarters.map((ps, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(ps)}
                  className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 text-slate-700 dark:text-slate-300 hover:text-rose-600 rounded-lg whitespace-nowrap shrink-0 font-semibold border border-slate-200 dark:border-slate-700"
                >
                  {ps}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Tulis pertanyaan medis / stok..."
              className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs outline-none border border-transparent focus:border-rose-500 text-slate-800 dark:text-slate-100"
            />
            <button
              onClick={() => handleSend()}
              className="p-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Footer Action to Full Assistant */}
          <div className="p-2 bg-slate-50 dark:bg-slate-800/80 text-center border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => {
                setIsOpen(false);
                onNavigate('smart-ai');
              }}
              className="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1"
            >
              <span>Buka Modul Smart AI Assistant Lengkap</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

        </div>
      )}
    </>
  );
};

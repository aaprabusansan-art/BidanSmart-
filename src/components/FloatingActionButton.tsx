import React, { useState } from 'react';
import { Plus, Users, Sparkles, CreditCard, Activity, X } from 'lucide-react';
import { NavView } from '../types';

interface FloatingActionButtonProps {
  onOpenNewPatientModal: () => void;
  onNavigate: (view: NavView) => void;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  onOpenNewPatientModal,
  onNavigate,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    {
      label: 'Registrasi Pasien Baru',
      icon: Users,
      color: 'bg-rose-600 text-white',
      onClick: () => {
        onOpenNewPatientModal();
        setIsOpen(false);
      },
    },
    {
      label: 'Smart AI Consult',
      icon: Sparkles,
      color: 'bg-purple-600 text-white',
      onClick: () => {
        onNavigate('smart-ai');
        setIsOpen(false);
      },
    },
    {
      label: 'Partograf Digital VK',
      icon: Activity,
      color: 'bg-emerald-600 text-white',
      onClick: () => {
        onNavigate('partograph');
        setIsOpen(false);
      },
    },
    {
      label: 'Kasir & Billing',
      icon: CreditCard,
      color: 'bg-blue-600 text-white',
      onClick: () => {
        onNavigate('billing');
        setIsOpen(false);
      },
    },
  ];

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Sub menu items */}
      {isOpen && (
        <div className="flex flex-col items-end gap-2 mb-1 animate-in fade-in slide-in-from-bottom-5 duration-200">
          {actions.map((act, idx) => {
            const Icon = act.icon;
            return (
              <button
                key={idx}
                onClick={act.onClick}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 shadow-xl border border-rose-100 dark:border-slate-700 hover:scale-105 transition-all text-xs font-bold text-slate-800 dark:text-slate-100 group"
              >
                <span className="text-xs font-semibold">{act.label}</span>
                <div className={`p-2 rounded-lg ${act.color} shadow-xs`}>
                  <Icon className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center text-white transition-all transform hover:scale-105 active:scale-95 ${
          isOpen ? 'bg-slate-800 rotate-45' : 'bg-gradient-to-r from-rose-600 to-rose-700 shadow-rose-900/30'
        }`}
        title="Tindakan Cepat Bidan"
      >
        <Plus className="w-7 h-7" />
      </button>
    </div>
  );
};

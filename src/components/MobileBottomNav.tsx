import React from 'react';
import {
  LayoutDashboard,
  FileText,
  Sparkles,
  Users,
  CreditCard,
} from 'lucide-react';
import { NavView } from '../types';

interface MobileBottomNavProps {
  activeView?: NavView;
  currentView?: NavView;
  onNavigate: (view: NavView) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeView,
  currentView,
  onNavigate,
}) => {
  const currentActiveView = activeView || currentView || 'dashboard';

  const items = [
    { id: 'dashboard' as NavView, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'emr' as NavView, label: 'RME Pasien', icon: FileText },
    { id: 'smart-ai' as NavView, label: 'Smart AI', icon: Sparkles, highlight: true },
    { id: 'queue-beds' as NavView, label: 'Antrean', icon: Users },
    { id: 'billing' as NavView, label: 'Kasir', icon: CreditCard },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-rose-100 py-1.5 px-2 lg:hidden shadow-lg">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = currentActiveView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center min-w-[56px] py-1 px-1 rounded-xl transition-all ${
                isActive
                  ? 'text-rose-600 font-bold scale-105'
                  : 'text-slate-500 font-medium hover:text-slate-800'
              }`}
            >
              <div
                className={`p-1.5 rounded-xl ${
                  isActive
                    ? 'bg-rose-100 text-rose-600'
                    : item.highlight
                    ? 'bg-rose-50 text-rose-500 border border-rose-200'
                    : ''
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight truncate max-w-[64px]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

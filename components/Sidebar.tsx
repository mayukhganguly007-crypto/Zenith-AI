
import React from 'react';
import { AppView } from '../types';
import { LayoutDashboard, ShieldPlus, History, BarChart3, Heart } from 'lucide-react';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: AppView.DASHBOARD, icon: LayoutDashboard, label: 'Dashboard' },
    { id: AppView.DIAGNOSTIC, icon: ShieldPlus, label: 'Deep Diagnostic' },
    { id: AppView.HISTORY, icon: History, label: 'Resolution History' },
    { id: AppView.INSIGHTS, icon: BarChart3, label: 'Quantitative Insights' },
  ];

  return (
    <aside className="w-64 bg-white h-screen border-r border-slate-200 flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center text-white">
          <Heart size={24} />
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
          Zenith AI
        </h1>
      </div>
      
      <nav className="flex-1 px-4 mt-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive 
                  ? 'bg-indigo-50 text-indigo-700 font-medium' 
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-4 text-white shadow-lg">
          <p className="text-xs font-semibold opacity-80 uppercase tracking-wider mb-1">Daily Streak</p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold">12 Days</span>
            <div className="p-2 bg-white/20 rounded-lg">🔥</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

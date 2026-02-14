
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import DiagnosticWizard from './components/DiagnosticWizard';
import { AppView, DiagnosticEntry } from './types';
// Added Activity to the imported icons
import { Sparkles, Bell, UserCircle, Activity } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [history, setHistory] = useState<DiagnosticEntry[]>([]);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Load local history
    const stored = localStorage.getItem('zenith_history');
    if (stored) {
      setHistory(JSON.parse(stored));
    }
    setIsInitializing(false);
  }, []);

  const handleAddDiagnostic = (entry: DiagnosticEntry) => {
    const updated = [entry, ...history];
    setHistory(updated);
    localStorage.setItem('zenith_history', JSON.stringify(updated));
    setCurrentView(AppView.DASHBOARD);
  };

  if (isInitializing) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center text-white mx-auto animate-bounce mb-4">
            <Sparkles size={32} />
          </div>
          <p className="text-slate-500 font-medium">Initializing Zenith Resilience Engine...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 ml-64 p-8">
        <nav className="flex justify-between items-center mb-8">
          <div className="bg-white px-4 py-2 rounded-2xl border border-slate-100 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Global Data Connected</span>
          </div>
          <div className="flex items-center gap-6">
            <button className="text-slate-400 hover:text-indigo-600 relative">
              <Bell size={24} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">2</span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800">Zen User</p>
                <p className="text-xs text-slate-500">Premium Assistance</p>
              </div>
              <UserCircle size={40} className="text-slate-300" />
            </div>
          </div>
        </nav>

        {currentView === AppView.DASHBOARD && (
          <Dashboard history={history} />
        )}
        
        {currentView === AppView.DIAGNOSTIC && (
          <DiagnosticWizard onComplete={handleAddDiagnostic} />
        )}

        {currentView === AppView.HISTORY && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-800">Resolution History</h2>
            <div className="grid gap-4">
              {history.map((entry) => (
                <div key={entry.id} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 mb-1">{entry.problem}</h3>
                      <p className="text-indigo-600 font-semibold text-sm">Root Cause: {entry.rootCause}</p>
                    </div>
                    <span className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl font-bold">
                      +{entry.positivityScore} Score
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                    <div className="space-y-4">
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Solutions Implemented</h4>
                      {entry.solutions.map((s, i) => (
                        <div key={i} className="flex gap-4 p-4 bg-slate-50 rounded-2xl">
                          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-indigo-600 font-bold border border-slate-200">{i+1}</div>
                          <div>
                            <p className="font-bold text-slate-800">{s.title}</p>
                            <p className="text-sm text-slate-500">{s.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-4">
                       <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Data Backing</h4>
                       <div className="flex flex-wrap gap-2">
                         {entry.groundingSources.map((s, i) => (
                           <a key={i} href={s.uri} target="_blank" className="px-3 py-1.5 bg-white border border-slate-100 rounded-lg text-xs font-medium text-indigo-600 flex items-center gap-2 hover:bg-indigo-50">
                             {s.title.slice(0, 30)}...
                           </a>
                         ))}
                       </div>
                    </div>
                  </div>
                </div>
              ))}
              {history.length === 0 && (
                <div className="py-24 text-center">
                   <Sparkles className="mx-auto text-slate-200 mb-4" size={64} />
                   <h3 className="text-xl font-bold text-slate-400">No History Recorded</h3>
                   <p className="text-slate-400 mt-2">Begin your first deep diagnostic to start building your resilience profile.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {currentView === AppView.INSIGHTS && (
          <div className="bg-white p-12 rounded-3xl border border-slate-100 shadow-sm text-center">
             <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-8 text-indigo-600">
               <Activity size={48} />
             </div>
             <h2 className="text-3xl font-bold text-slate-800 mb-4">Quantitative Resilience Mapping</h2>
             <p className="text-slate-500 max-w-2xl mx-auto leading-relaxed">
               This module uses advanced heuristics to analyze long-term patterns in your root-cause data. 
               As you log more diagnostics, Zenith will be able to predict high-stress periods and suggest preventive cognitive frameworks.
             </p>
             <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-slate-50 rounded-2xl">
                   <p className="text-slate-400 text-xs font-bold uppercase mb-2">Resilience Index</p>
                   <p className="text-4xl font-bold text-indigo-600">High</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl">
                   <p className="text-slate-400 text-xs font-bold uppercase mb-2">Cognitive Agility</p>
                   <p className="text-4xl font-bold text-indigo-600">82%</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl">
                   <p className="text-slate-400 text-xs font-bold uppercase mb-2">Resolution Speed</p>
                   <p className="text-4xl font-bold text-indigo-600">Fast</p>
                </div>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
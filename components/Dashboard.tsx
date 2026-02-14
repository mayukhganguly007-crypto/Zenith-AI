
import React from 'react';
import { DiagnosticEntry } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, Activity, Target, BrainCircuit } from 'lucide-react';

interface DashboardProps {
  history: DiagnosticEntry[];
}

const Dashboard: React.FC<DashboardProps> = ({ history }) => {
  const chartData = history.slice(-7).map(entry => ({
    name: new Date(entry.timestamp).toLocaleDateString(undefined, { weekday: 'short' }),
    positivity: entry.positivityScore,
    stress: entry.stressLevel
  }));

  const avgPositivity = history.length ? history.reduce((acc, curr) => acc + curr.positivityScore, 0) / history.length : 0;
  const resolvedCount = history.length;

  return (
    <div className="space-y-8 pb-12">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Resilience Overview</h2>
          <p className="text-slate-500">Welcome back. Your quantitative positivity is trending upwards.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
             <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
               <TrendingUp size={24} />
             </div>
             <div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Avg Positivity</p>
               <p className="text-xl font-bold text-slate-800">{avgPositivity.toFixed(1)}/10</p>
             </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Activity className="text-indigo-600" />
              Positivity vs. Stress Metrics
            </h3>
            <div className="flex gap-4 text-sm font-medium">
              <div className="flex items-center gap-2"><span className="w-3 h-3 bg-indigo-500 rounded-full"></span> Positivity</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 bg-purple-300 rounded-full"></span> Stress</div>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorPos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="positivity" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorPos)" />
                <Area type="monotone" dataKey="stress" stroke="#a855f7" strokeWidth={3} fillOpacity={0.1} fill="#a855f7" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-3xl text-white shadow-xl">
             <BrainCircuit size={40} className="mb-4 opacity-50" />
             <h3 className="text-2xl font-bold mb-2">Deep Logic Resolve</h3>
             <p className="text-white/80 mb-6">Your assistant has analyzed {resolvedCount} major stressors this month using quantitative root-cause mapping.</p>
             <button className="w-full py-3 bg-white text-indigo-600 font-bold rounded-xl shadow-lg hover:bg-slate-50 transition-all">
               View Monthly Insights
             </button>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Target size={20} className="text-indigo-600" />
              Focus Strategy
            </h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <span className="text-sm text-slate-600 font-medium">Cognitive Reframing</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase">Active</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <span className="text-sm text-slate-600 font-medium">Micro-Dose Goal Setting</span>
                <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-bold rounded uppercase">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
        <h3 className="text-xl font-bold text-slate-800 mb-6">Recent Resolution Blocks</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.slice(0, 3).map((entry) => (
            <div key={entry.id} className="p-6 border border-slate-100 rounded-2xl hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold px-2 py-1 bg-slate-100 text-slate-500 rounded uppercase">
                  {new Date(entry.timestamp).toLocaleDateString()}
                </span>
                <span className="text-indigo-600 font-bold">+{entry.positivityScore}</span>
              </div>
              <h4 className="font-bold text-slate-800 line-clamp-1 mb-2">{entry.problem}</h4>
              <p className="text-slate-500 text-sm italic mb-4 line-clamp-2">"Found root: {entry.rootCause}"</p>
              <div className="flex -space-x-2">
                {entry.groundingSources.slice(0, 4).map((_, i) => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px]">🌍</div>
                ))}
              </div>
            </div>
          ))}
          {history.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-400">
              No diagnostic data yet. Start a Deep Diagnostic to populate your metrics.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

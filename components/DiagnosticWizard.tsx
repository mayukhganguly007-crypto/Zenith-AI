
import React, { useState } from 'react';
import { analyzeProblem } from '../services/geminiService';
import { DiagnosticEntry } from '../types';
import { Loader2, ArrowRight, CheckCircle2, Search, ExternalLink } from 'lucide-react';

interface DiagnosticWizardProps {
  onComplete: (entry: DiagnosticEntry) => void;
}

const DiagnosticWizard: React.FC<DiagnosticWizardProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [problem, setProblem] = useState('');
  const [context, setContext] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Partial<DiagnosticEntry> | null>(null);

  const handleStartAnalysis = async () => {
    setLoading(true);
    try {
      const pos = await new Promise<GeolocationPosition | undefined>((res) => {
        navigator.geolocation.getCurrentPosition(res, () => res(undefined));
      });
      
      const analysis = await analyzeProblem(
        problem, 
        context, 
        pos?.coords.latitude, 
        pos?.coords.longitude
      );
      setResult(analysis);
      setStep(3);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="h-2 bg-slate-100">
          <div 
            className="h-full gradient-bg transition-all duration-500" 
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-800">Identify the Hardship</h2>
              <p className="text-slate-500">What is the primary issue causing you distress? Be as specific as possible for better root-cause detection.</p>
              <textarea
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                className="w-full h-40 p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-lg"
                placeholder="Ex: I feel constant anxiety about my career progression despite working hard..."
              />
              <button
                disabled={!problem}
                onClick={() => setStep(2)}
                className="flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 disabled:opacity-50 transition-all font-semibold"
              >
                Next Step <ArrowRight size={20} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-800">Environmental Context</h2>
              <p className="text-slate-500">Tell us about your current situation. Is this work-related, personal, or financial?</p>
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                className="w-full h-40 p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-lg"
                placeholder="Ex: My company is downsizing and my manager is very demanding..."
              />
              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="px-8 py-4 text-slate-500 font-semibold hover:bg-slate-50 rounded-2xl"
                >
                  Back
                </button>
                <button
                  onClick={handleStartAnalysis}
                  disabled={loading}
                  className="flex-1 flex items-center justify-center gap-2 px-8 py-4 gradient-bg text-white rounded-2xl shadow-lg shadow-indigo-200 hover:scale-[1.02] transition-all font-semibold"
                >
                  {loading ? <Loader2 className="animate-spin" /> : 'Run Deep Diagnostic'}
                </button>
              </div>
            </div>
          )}

          {step === 3 && result && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="flex items-center gap-4 p-6 bg-green-50 rounded-2xl border border-green-100">
                <CheckCircle2 className="text-green-500" size={32} />
                <div>
                  <h3 className="font-bold text-green-900">Diagnostic Complete</h3>
                  <p className="text-green-700">Root cause successfully isolated.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Isolated Root Cause</h4>
                  <p className="text-xl text-slate-800 font-medium leading-relaxed italic">"{result.rootCause}"</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-center">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Projection</span>
                    <span className="text-3xl font-bold text-indigo-600">{result.positivityScore}/10</span>
                  </div>
                  <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500" style={{ width: `${(result.positivityScore || 0) * 10}%` }} />
                  </div>
                  <p className="text-xs text-slate-400 mt-2">Potential Positivity Index after Resolution</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-slate-800">Strategic Solutions</h3>
                <div className="grid gap-4">
                  {result.solutions?.map((sol, i) => (
                    <div key={i} className="p-6 border border-slate-200 rounded-2xl hover:border-indigo-300 transition-all bg-white group">
                      <h4 className="font-bold text-lg text-slate-800 group-hover:text-indigo-600">{sol.title}</h4>
                      <p className="text-slate-600 mb-4">{sol.description}</p>
                      <div className="p-3 bg-indigo-50 rounded-xl flex items-center gap-3">
                        <span className="px-2 py-1 bg-indigo-200 text-indigo-700 text-xs font-bold rounded uppercase">Immediate Action</span>
                        <span className="text-indigo-800 font-medium">{sol.actionStep}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {result.groundingSources && result.groundingSources.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <Search size={24} className="text-indigo-600" />
                    Verified Global Data & Resources
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {result.groundingSources.map((source, i) => (
                      <a 
                        key={i}
                        href={source.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-indigo-500 transition-all"
                      >
                        {source.title} <ExternalLink size={14} />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={() => {
                  onComplete({
                    id: crypto.randomUUID(),
                    timestamp: Date.now(),
                    problem,
                    rootCause: result.rootCause || '',
                    positivityScore: result.positivityScore || 0,
                    stressLevel: result.stressLevel || 0,
                    solutions: result.solutions || [],
                    groundingSources: result.groundingSources || []
                  });
                  setStep(1);
                  setProblem('');
                  setContext('');
                  setResult(null);
                }}
                className="w-full py-4 gradient-bg text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200 hover:scale-[1.01] transition-all"
              >
                Log to History & Return Home
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiagnosticWizard;

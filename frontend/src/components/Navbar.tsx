import React from 'react';
import { Sparkles } from 'lucide-react';

export const Navbar: React.FC<{ healthy: boolean }> = ({ healthy }) => (
  <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur">
    <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">Day 62 · 100 Days of Projects</span>
          <h1 className="text-xl font-bold text-slate-100">Whiteboard Cleaner</h1>
        </div>
      </div>
      <div className="flex items-center gap-3 text-xs">
        <span className={`px-2.5 py-1 rounded-full border ${healthy ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}>
          {healthy ? 'ONNX Runtime Ready' : 'Backend Offline'}
        </span>
        <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">UNet Residual · CPU Local</span>
      </div>
    </div>
  </header>
);

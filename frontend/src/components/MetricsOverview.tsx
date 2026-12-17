import React from 'react';

export const MetricsOverview: React.FC = () => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
      <p className="text-xs text-slate-400">Held-Out Test PSNR</p>
      <p className="text-2xl font-bold text-emerald-400 mt-1">26.40 dB</p>
      <p className="text-[11px] text-slate-500 mt-0.5">95% CI: 25.90–26.87 dB</p>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
      <p className="text-xs text-slate-400">Structural SSIM</p>
      <p className="text-2xl font-bold text-cyan-400 mt-1">0.9141</p>
      <p className="text-[11px] text-slate-500 mt-0.5">Ink Dice: 0.8616</p>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
      <p className="text-xs text-slate-400">Avg PSNR Gain</p>
      <p className="text-2xl font-bold text-amber-400 mt-1">+15.24 dB</p>
      <p className="text-[11px] text-slate-500 mt-0.5">Over degraded inputs</p>
    </div>
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
      <p className="text-xs text-slate-400">Champion ONNX</p>
      <p className="text-lg font-bold text-slate-100 mt-1">UNetCleaner</p>
      <p className="text-[11px] text-slate-500 mt-0.5">Diff 5.96e-07 · 54.6 ms</p>
    </div>
  </div>
);

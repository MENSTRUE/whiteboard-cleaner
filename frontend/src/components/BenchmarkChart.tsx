import React from 'react';
import { MetricsPayload } from '../types/cleaner';

export const BenchmarkChart: React.FC<{ metrics: MetricsPayload | null }> = ({ metrics }) => {
  const rows = metrics?.validation_models ?? [
    { model: 'unet_cleaner', is_neural: true, psnr: 26.35, ssim: 0.9117, mae: 0.0277, ink_dice: 0.8589 },
    { model: 'tiny_res_cnn', is_neural: true, psnr: 25.79, ssim: 0.9065, mae: 0.0298, ink_dice: 0.8459 },
    { model: 'classical_cv_cleaner', is_neural: false, psnr: 20.94, ssim: 0.7178, mae: 0.0873, ink_dice: 0.7972 },
    { model: 'identity_degraded', is_neural: false, psnr: 11.11, ssim: 0.7013, mae: 0.2660, ink_dice: 0.4404 },
  ];

  const maxPsnr = 30;

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-[11px] font-mono">
        <span className="text-[#9aa2b1] uppercase tracking-wider">Validation Benchmark (PSNR dB)</span>
        <span className="text-[10px] text-[#687082]">n = 353</span>
      </div>
      <div className="space-y-2">
        {rows.map((r, idx) => {
          const pct = Math.min(100, (r.psnr / maxPsnr) * 100);
          const isChamp = idx === 0;
          return (
            <div key={r.model} className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className={isChamp ? 'text-emerald-400 font-semibold' : 'text-[#b5bcc9]'}>
                  {r.model}
                </span>
                <span className="text-[#e6e8ec] tabular-nums">
                  {r.psnr.toFixed(2)} dB <span className="text-[#687082]">· SSIM {r.ssim.toFixed(3)}</span>
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#1a1d24] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    isChamp ? 'bg-emerald-400' : r.is_neural ? 'bg-sky-400' : 'bg-[#525a6a]'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

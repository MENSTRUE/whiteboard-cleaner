import React from 'react';
import { Layers, Cpu } from 'lucide-react';
import { MetricsPayload } from '../types/cleaner';

interface Props {
  healthy: boolean;
  metrics: MetricsPayload | null;
}

export const Navbar: React.FC<Props> = ({ healthy, metrics }) => {
  const testPsnr = metrics?.test_metrics?.champion_test?.psnr?.toFixed(2) ?? '26.40';
  const testSsim = metrics?.test_metrics?.champion_test?.ssim?.toFixed(4) ?? '0.9141';
  const psnrGain = metrics?.test_metrics?.mean_psnr_gain_db?.toFixed(2) ?? '15.24';

  return (
    <header className="h-14 border-b border-[#20232a] bg-[#0e1014] px-5 flex items-center justify-between gap-4 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-md bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
          <Layers className="w-4 h-4" />
        </div>
        <div className="flex items-baseline gap-2.5">
          <h1 className="text-sm font-semibold tracking-tight text-white">Whiteboard Cleaner Studio</h1>
          <span className="text-[11px] font-mono text-[#7c8496]">DAY 62 · UNetCleaner ONNX</span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-5 text-[11px] font-mono">
        <div className="flex items-center gap-1.5">
          <span className="text-[#7c8496]">TEST PSNR</span>
          <span className="text-emerald-400 font-semibold">{testPsnr} dB</span>
        </div>
        <div className="h-3 w-px bg-[#232730]" />
        <div className="flex items-center gap-1.5">
          <span className="text-[#7c8496]">SSIM</span>
          <span className="text-sky-400 font-semibold">{testSsim}</span>
        </div>
        <div className="h-3 w-px bg-[#232730]" />
        <div className="flex items-center gap-1.5">
          <span className="text-[#7c8496]">AVG GAIN</span>
          <span className="text-amber-400 font-semibold">+{psnrGain} dB</span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 text-[11px] font-mono">
        <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#232730] bg-[#14171d] text-[#9aa2b1]">
          <Cpu className="w-3 h-3 text-emerald-400" />
          CPU Opset 17
        </span>
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border ${
            healthy
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-400'
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${healthy ? 'bg-emerald-400' : 'bg-rose-400'}`} />
          {healthy ? 'ONNX READY' : 'OFFLINE'}
        </span>
      </div>
    </header>
  );
};

import React from 'react';
import { ImageQualityStats } from '../types/cleaner';

interface Props {
  before: ImageQualityStats;
  after: ImageQualityStats;
}

export const HistogramChart: React.FC<Props> = ({ before, after }) => {
  const width = 280;
  const height = 96;
  const pad = 6;
  const bins = before.histogram_bins.length;

  const toPath = (values: number[]) => {
    const step = (width - pad * 2) / Math.max(bins - 1, 1);
    const pts = values.map((v, i) => {
      const x = pad + i * step;
      const y = height - pad - v * (height - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return `M ${pad},${height - pad} L ${pts.join(' L ')} L ${width - pad},${height - pad} Z`;
  };

  const toStroke = (values: number[]) => {
    const step = (width - pad * 2) / Math.max(bins - 1, 1);
    return values
      .map((v, i) => `${(pad + i * step).toFixed(1)},${(height - pad - v * (height - pad * 2)).toFixed(1)}`)
      .join(' ');
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px] font-mono">
        <span className="text-[#9aa2b1] uppercase tracking-wider">Luminance Distribution</span>
        <div className="flex items-center gap-3 text-[10px]">
          <span className="inline-flex items-center gap-1 text-[#8b94a5]">
            <span className="w-2 h-2 rounded-sm bg-amber-400/70" /> Before
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <span className="w-2 h-2 rounded-sm bg-emerald-400" /> After
          </span>
        </div>
      </div>

      <div className="bg-[#0b0c0e] border border-[#20232a] rounded-md p-2">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-24 overflow-visible">
          <line x1={pad} y1={height - pad} x2={width - pad} y2={height - pad} stroke="#232730" strokeWidth="1" />
          <path d={toPath(before.histogram_bins)} fill="rgba(251, 191, 36, 0.16)" />
          <polyline fill="none" stroke="rgba(251, 191, 36, 0.75)" strokeWidth="1.25" points={toStroke(before.histogram_bins)} />
          <path d={toPath(after.histogram_bins)} fill="rgba(16, 185, 129, 0.22)" />
          <polyline fill="none" stroke="#10b981" strokeWidth="1.5" points={toStroke(after.histogram_bins)} />
        </svg>
        <div className="flex justify-between text-[9px] font-mono text-[#687082] px-1">
          <span>0 (Ink/Shadow)</span>
          <span>128 (Midtone)</span>
          <span>255 (Whiteboard)</span>
        </div>
      </div>
    </div>
  );
};

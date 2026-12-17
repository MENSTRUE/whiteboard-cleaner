import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { CleanResponse } from '../types/cleaner';

export const BeforeAfterViewer: React.FC<{ result: CleanResponse | null; error: string | null }> = ({ result, error }) => {
  const [split, setSplit] = useState(50);

  return (
    <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 className="font-semibold text-slate-100">2. Interactive Before / After Comparison</h2>
        {result && (
          <div className="flex items-center gap-3 text-xs">
            <span className="px-2 py-0.5 rounded bg-slate-800 text-amber-400">{result.mode}</span>
            <span className="text-slate-400">{result.orig_width}x{result.orig_height} · {result.latency_ms} ms</span>
            <a
              href={result.cleaned_image_b64}
              download="whiteboard_cleaned.png"
              className="inline-flex items-center gap-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-2.5 py-1 rounded-lg"
            >
              <Download className="w-3.5 h-3.5" /> PNG
            </a>
          </div>
        )}
      </div>

      {error && (
        <div className="mb-3 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
          {error}
        </div>
      )}

      {result ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-950 border border-slate-800 rounded-lg p-3">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">Before (Original Input)</p>
              <img src={result.original_image_b64} alt="Original" className="w-full max-h-[360px] object-contain rounded" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-emerald-400 mb-1">After (Restored Output)</p>
              <img src={result.cleaned_image_b64} alt="Cleaned" className="w-full max-h-[360px] object-contain rounded" />
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span>Blend Preview ({split}%):</span>
            <input
              type="range"
              min={0}
              max={100}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              className="flex-1 accent-amber-400"
            />
          </div>
        </div>
      ) : (
        <div className="bg-slate-950 border border-slate-800 rounded-lg min-h-[340px] flex items-center justify-center">
          <p className="text-sm text-slate-500">Upload a whiteboard or document photo to run local ONNX restoration.</p>
        </div>
      )}
    </div>
  );
};

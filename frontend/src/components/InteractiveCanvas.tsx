import React, { useRef, useState } from 'react';
import { Download, Flame, Columns, SplitSquareHorizontal, Image as ImageIcon, ZoomIn, ZoomOut } from 'lucide-react';
import { CleanResponse } from '../types/cleaner';

type ViewMode = 'curtain' | 'side_by_side' | 'heatmap' | 'classical_compare';

interface Props {
  result: CleanResponse | null;
  error: string | null;
  loading: boolean;
  onQuickDemo: () => void;
}

export const InteractiveCanvas: React.FC<Props> = ({ result, error, loading, onQuickDemo }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('curtain');
  const [dividerPct, setDividerPct] = useState(50);
  const [zoom, setZoom] = useState(1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateDividerFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setDividerPct(Math.max(2, Math.min(98, pct)));
  };

  return (
    <section className="flex-1 flex flex-col min-w-0 bg-[#0b0c0e]">
      {/* Canvas Toolbar */}
      <div className="h-11 border-b border-[#20232a] bg-[#0e1014] px-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          {[
            { id: 'curtain', label: 'Split Curtain', icon: SplitSquareHorizontal },
            { id: 'side_by_side', label: 'Side-by-Side', icon: Columns },
            { id: 'heatmap', label: 'Residual Heatmap', icon: Flame },
            ...(result?.classical_image_b64
              ? [{ id: 'classical_compare', label: 'AI vs OpenCV', icon: ImageIcon }]
              : []),
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setViewMode(tab.id as ViewMode)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium transition ${
                  viewMode === tab.id
                    ? 'bg-[#1e232d] text-white border border-[#2f3646]'
                    : 'text-[#8b94a5] hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 border border-[#20232a] rounded bg-[#13161c] px-1.5 py-0.5 text-[11px] font-mono text-[#9aa2b1]">
            <button type="button" onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))} className="hover:text-white p-0.5">
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="w-10 text-center">{Math.round(zoom * 100)}%</span>
            <button type="button" onClick={() => setZoom((z) => Math.min(2.0, +(z + 0.25).toFixed(2)))} className="hover:text-white p-0.5">
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {result && (
            <a
              href={result.cleaned_image_b64}
              download={`cleaned_${result.filename.replace(/\.[^.]+$/, '')}.png`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-[#07110d] font-semibold text-[11px] transition"
            >
              <Download className="w-3.5 h-3.5" /> Export PNG
            </a>
          )}
        </div>
      </div>

      {error && (
        <div className="mx-4 mt-3 px-3 py-2 rounded border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs font-mono">
          {error}
        </div>
      )}

      {/* Main Viewport */}
      <div className="flex-1 studio-grid-bg p-5 flex items-center justify-center overflow-auto relative min-h-[460px]">
        {loading && (
          <div className="absolute inset-0 z-20 bg-[#0b0c0e]/75 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
            <div className="w-6 h-6 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-mono text-emerald-400">Executing ONNX Residual U-Net...</span>
          </div>
        )}

        {!result ? (
          <div className="max-w-md text-center space-y-4 p-6 rounded-xl border border-[#20232a] bg-[#0e1014]/90">
            <div className="w-11 h-11 rounded-lg bg-emerald-500/10 border border-emerald-500/30 mx-auto flex items-center justify-center text-emerald-400">
              <SplitSquareHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">No Capture Loaded in Viewport</h2>
              <p className="text-xs text-[#8b94a5] mt-1">
                Upload a shadowed whiteboard or document photo on the left, or load a realistic synthetic lecture board to inspect live ONNX restoration, luminance shift, and residual heatmaps.
              </p>
            </div>
            <button
              type="button"
              onClick={onQuickDemo}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-emerald-500 hover:bg-emerald-400 text-[#07110d] font-semibold text-xs transition"
            >
              Load Interactive Demo Whiteboard
            </button>
          </div>
        ) : viewMode === 'curtain' ? (
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              updateDividerFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (draggingRef.current) updateDividerFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerLeave={() => {
              draggingRef.current = false;
            }}
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
            className="relative max-w-4xl w-full select-none cursor-ew-resize rounded-lg overflow-hidden border border-[#2a2f3a] shadow-2xl bg-black"
          >
            {/* Base Layer: Restored After */}
            <img
              src={result.cleaned_image_b64}
              alt="Cleaned whiteboard"
              draggable={false}
              className="block w-full max-h-[540px] object-contain"
            />

            {/* Clipped Top Layer: Original Before */}
            <img
              src={result.original_image_b64}
              alt="Original whiteboard"
              draggable={false}
              style={{ clipPath: `inset(0 ${100 - dividerPct}% 0 0)` }}
              className="absolute inset-0 w-full h-full object-contain pointer-events-none"
            />

            {/* Draggable Vertical Curtain Line & Handle */}
            <div
              style={{ left: `${dividerPct}%` }}
              className="absolute top-0 bottom-0 w-0.5 bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.9)] pointer-events-none"
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-[#0e1014] border-2 border-emerald-400 flex items-center justify-center text-emerald-400 text-[10px] font-mono shadow-lg">
                ↔
              </div>
            </div>

            <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/75 border border-white/15 text-[10px] font-mono text-amber-300 pointer-events-none">
              BEFORE · ORIGINAL ({result.before_stats.illumination_uniformity}% UNIF)
            </span>
            <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/75 border border-emerald-500/40 text-[10px] font-mono text-emerald-300 pointer-events-none">
              AFTER · {result.mode === 'classical_cv' ? 'OPENCV' : 'UNET ONNX'} ({result.after_stats.illumination_uniformity}% UNIF)
            </span>
          </div>
        ) : viewMode === 'side_by_side' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-5xl">
            <div className="rounded-lg border border-[#242934] bg-[#0e1014] p-2.5 space-y-2">
              <div className="flex justify-between text-[10px] font-mono text-amber-300">
                <span>ORIGINAL INPUT</span>
                <span>LUM {result.before_stats.mean_luminance}%</span>
              </div>
              <img src={result.original_image_b64} alt="Before" className="w-full max-h-[460px] object-contain rounded" />
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-[#0e1014] p-2.5 space-y-2">
              <div className="flex justify-between text-[10px] font-mono text-emerald-400">
                <span>RESTORED OUTPUT ({result.mode})</span>
                <span>LUM {result.after_stats.mean_luminance}%</span>
              </div>
              <img src={result.cleaned_image_b64} alt="After" className="w-full max-h-[460px] object-contain rounded" />
            </div>
          </div>
        ) : viewMode === 'heatmap' ? (
          <div className="max-w-4xl w-full rounded-lg border border-amber-500/30 bg-[#0e1014] p-3 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-amber-400">RESTORATION RESIDUAL HEATMAP (|CLEANED - ORIGINAL|)</span>
              <span className="text-[#8b94a5]">Bright regions = shadow / glare removed</span>
            </div>
            <img src={result.residual_heatmap_b64} alt="Residual heatmap" className="w-full max-h-[490px] object-contain rounded" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-5xl">
            <div className="rounded-lg border border-[#242934] bg-[#0e1014] p-2.5 space-y-2">
              <div className="flex justify-between text-[10px] font-mono text-[#9aa2b1]">
                <span>CLASSICAL OPENCV BASELINE</span>
                <span>UNIF {result.classical_stats?.illumination_uniformity}%</span>
              </div>
              <img src={result.classical_image_b64 || ''} alt="Classical CV" className="w-full max-h-[460px] object-contain rounded" />
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-[#0e1014] p-2.5 space-y-2">
              <div className="flex justify-between text-[10px] font-mono text-emerald-400">
                <span>CHAMPION UNETCLEANER (ONNX)</span>
                <span>UNIF {result.after_stats.illumination_uniformity}%</span>
              </div>
              <img src={result.cleaned_image_b64} alt="UNet ONNX" className="w-full max-h-[460px] object-contain rounded" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

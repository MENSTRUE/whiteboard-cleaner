import React from 'react';
import { Activity, Clock } from 'lucide-react';
import { CleanResponse, MetricsPayload } from '../types/cleaner';
import { HistogramChart } from './HistogramChart';
import { BenchmarkChart } from './BenchmarkChart';

interface Props {
  result: CleanResponse | null;
  history: CleanResponse[];
  metrics: MetricsPayload | null;
  onSelectHistory: (item: CleanResponse) => void;
}

export const TelemetryRail: React.FC<Props> = ({ result, history, metrics, onSelectHistory }) => {
  const deltaUnif = result ? +(result.after_stats.illumination_uniformity - result.before_stats.illumination_uniformity).toFixed(1) : 0;
  const deltaSharp = result ? +(result.after_stats.laplacian_sharpness - result.before_stats.laplacian_sharpness).toFixed(1) : 0;

  return (
    <aside className="w-full xl:w-[330px] shrink-0 border-t xl:border-t-0 xl:border-l border-[#20232a] bg-[#0e1014] p-4 flex flex-col gap-5 overflow-y-auto">
      {result ? (
        <>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#9aa2b1] uppercase tracking-wider">
                <Activity className="w-3.5 h-3.5 text-emerald-400" /> Live Image Telemetry
              </span>
              <span className="text-[10px] text-[#687082]">
                {result.orig_width}x{result.orig_height}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-md border border-[#20232a] bg-[#13161c] p-2.5">
                <p className="text-[10px] font-mono text-[#7c8496]">UNIFORMITY</p>
                <p className="text-base font-mono font-semibold text-white mt-0.5 tabular-nums">
                  {result.after_stats.illumination_uniformity}%
                </p>
                <p className={`text-[10px] font-mono ${deltaUnif >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {deltaUnif >= 0 ? `+${deltaUnif}%` : `${deltaUnif}%`} vs input
                </p>
              </div>
              <div className="rounded-md border border-[#20232a] bg-[#13161c] p-2.5">
                <p className="text-[10px] font-mono text-[#7c8496]">SHARPNESS (LAP)</p>
                <p className="text-base font-mono font-semibold text-white mt-0.5 tabular-nums">
                  {result.after_stats.laplacian_sharpness}
                </p>
                <p className={`text-[10px] font-mono ${deltaSharp >= 0 ? 'text-emerald-400' : 'text-[#8b94a5]'}`}>
                  {deltaSharp >= 0 ? `+${deltaSharp}` : deltaSharp} delta
                </p>
              </div>
              <div className="rounded-md border border-[#20232a] bg-[#13161c] p-2.5">
                <p className="text-[10px] font-mono text-[#7c8496]">MEAN LUMINANCE</p>
                <p className="text-base font-mono font-semibold text-white mt-0.5 tabular-nums">
                  {result.after_stats.mean_luminance}%
                </p>
                <p className="text-[10px] font-mono text-[#7c8496]">
                  Input: {result.before_stats.mean_luminance}%
                </p>
              </div>
              <div className="rounded-md border border-[#20232a] bg-[#13161c] p-2.5">
                <p className="text-[10px] font-mono text-[#7c8496]">INK COVERAGE</p>
                <p className="text-base font-mono font-semibold text-white mt-0.5 tabular-nums">
                  {result.after_stats.ink_coverage_pct}%
                </p>
                <p className="text-[10px] font-mono text-[#7c8496]">
                  Otsu foreground
                </p>
              </div>
            </div>
          </div>

          <HistogramChart before={result.before_stats} after={result.after_stats} />

          {/* Latency Breakdown */}
          <div className="space-y-1.5 border-t border-[#20232a] pt-3">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#9aa2b1] uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5 text-sky-400" /> CPU Pipeline Latency
              </span>
              <span className="text-emerald-400 font-semibold">{result.latency.total_ms} ms</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-[10px] font-mono text-center">
              <div className="rounded bg-[#13161c] border border-[#20232a] py-1.5">
                <div className="text-[#687082]">PRE</div>
                <div className="text-white">{result.latency.preprocess_ms} ms</div>
              </div>
              <div className="rounded bg-[#13161c] border border-emerald-500/30 py-1.5">
                <div className="text-emerald-400">ONNX</div>
                <div className="text-white">{result.latency.inference_ms} ms</div>
              </div>
              <div className="rounded bg-[#13161c] border border-[#20232a] py-1.5">
                <div className="text-[#687082]">POST</div>
                <div className="text-white">{result.latency.postprocess_ms} ms</div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="rounded-md border border-[#20232a] bg-[#13161c] p-3 text-xs text-[#8b94a5]">
          Run a restoration or load the Demo Board to inspect live luminance histograms, illumination uniformity gain, and CPU latency breakdown.
        </div>
      )}

      <div className="border-t border-[#20232a] pt-4">
        <BenchmarkChart metrics={metrics} />
      </div>

      {history.length > 0 && (
        <div className="border-t border-[#20232a] pt-4 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#9aa2b1]">Session Captures ({history.length})</span>
          <div className="grid grid-cols-3 gap-2">
            {history.map((item) => (
              <button
                key={item.request_id}
                type="button"
                onClick={() => onSelectHistory(item)}
                className={`rounded overflow-hidden border transition ${
                  result?.request_id === item.request_id ? 'border-emerald-400' : 'border-[#20232a] hover:border-[#3f4656]'
                }`}
              >
                <img src={item.cleaned_image_b64} alt={item.filename} className="w-full h-14 object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

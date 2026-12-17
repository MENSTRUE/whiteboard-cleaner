import React, { useRef, useState } from 'react';
import { Upload, SlidersHorizontal, Wand2, Play } from 'lucide-react';

interface Props {
  loading: boolean;
  onSubmit: (params: {
    file: File;
    mode: 'onnx_unet' | 'classical_cv' | 'compare_both';
    enhanceContrast: boolean;
    claheClip: number;
    sharpenAmount: number;
    binarize: boolean;
  }) => void;
  onRunDemo: (options: {
    mode: 'onnx_unet' | 'classical_cv' | 'compare_both';
    enhanceContrast: boolean;
    claheClip: number;
    sharpenAmount: number;
    binarize: boolean;
  }) => void;
}

export const ControlRail: React.FC<Props> = ({ loading, onSubmit, onRunDemo }) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [mode, setMode] = useState<'onnx_unet' | 'classical_cv' | 'compare_both'>('compare_both');
  const [enhanceContrast, setEnhanceContrast] = useState(true);
  const [claheClip, setClaheClip] = useState(2.0);
  const [sharpenAmount, setSharpenAmount] = useState(0.35);
  const [binarize, setBinarize] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (files && files[0]) setFile(files[0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    onSubmit({ file, mode, enhanceContrast, claheClip, sharpenAmount, binarize });
  };

  return (
    <aside className="w-full lg:w-[300px] shrink-0 border-b lg:border-b-0 lg:border-r border-[#20232a] bg-[#0e1014] p-4 flex flex-col gap-5">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#9aa2b1]">1. Source Capture</span>
          <button
            type="button"
            disabled={loading}
            onClick={() => onRunDemo({ mode, enhanceContrast, claheClip, sharpenAmount, binarize })}
            className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 hover:text-emerald-300 disabled:opacity-40"
          >
            <Wand2 className="w-3 h-3" /> Load Demo Board
          </button>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            handleFiles(e.dataTransfer.files);
          }}
          onClick={() => fileRef.current?.click()}
          className={`cursor-pointer rounded-lg border border-dashed p-4 text-center transition ${
            dragOver
              ? 'border-emerald-400 bg-emerald-500/10'
              : 'border-[#2c313d] bg-[#13161c] hover:border-[#3f4656]'
          }`}
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
          <Upload className="w-5 h-5 mx-auto text-[#7c8496] mb-1.5" />
          <p className="text-xs font-medium text-[#d8dce4] truncate">
            {file ? file.name : 'Drop whiteboard / doc photo'}
          </p>
          <p className="text-[11px] text-[#687082] mt-0.5">JPG, PNG, WEBP · Processed in RAM</p>
        </div>

        <div className="space-y-1.5">
          <label className="text-[11px] font-mono uppercase tracking-wider text-[#9aa2b1] block">
            2. Restoration Engine
          </label>
          <div className="grid grid-cols-1 gap-1.5">
            {[
              { id: 'compare_both', label: 'Dual Compare (ONNX vs OpenCV)', tag: 'PRO' },
              { id: 'onnx_unet', label: 'UNetCleaner (ONNX CPU)', tag: '26.40 dB' },
              { id: 'classical_cv', label: 'Classical OpenCV Baseline', tag: '20.94 dB' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMode(opt.id as 'onnx_unet' | 'classical_cv' | 'compare_both')}
                className={`flex items-center justify-between px-3 py-2 rounded-md border text-left text-xs transition ${
                  mode === opt.id
                    ? 'border-emerald-500/50 bg-emerald-500/10 text-white'
                    : 'border-[#20232a] bg-[#13161c] text-[#9aa2b1] hover:border-[#2e3440]'
                }`}
              >
                <span className="font-medium">{opt.label}</span>
                <span className="text-[10px] font-mono text-emerald-400">{opt.tag}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-1 border-t border-[#20232a]">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#9aa2b1]">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            3. Post-Processing Studio
          </div>

          <label className="flex items-center justify-between text-xs text-[#cfd4de] cursor-pointer">
            <span>CLAHE Local Contrast</span>
            <input
              type="checkbox"
              checked={enhanceContrast}
              onChange={(e) => setEnhanceContrast(e.target.checked)}
              className="accent-emerald-400 w-3.5 h-3.5"
            />
          </label>

          {enhanceContrast && (
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono text-[#7c8496]">
                <span>CLAHE Clip Limit</span>
                <span className="text-[#e6e8ec]">{claheClip.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={1.0}
                max={4.5}
                step={0.1}
                value={claheClip}
                onChange={(e) => setClaheClip(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          )}

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-[#7c8496]">
              <span>Ink Unsharp Mask</span>
              <span className="text-[#e6e8ec]">{sharpenAmount.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0.0}
              max={1.8}
              step={0.05}
              value={sharpenAmount}
              onChange={(e) => setSharpenAmount(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          <label className="flex items-center justify-between text-xs text-[#cfd4de] cursor-pointer">
            <span>Otsu Ink Binarization</span>
            <input
              type="checkbox"
              checked={binarize}
              onChange={(e) => setBinarize(e.target.checked)}
              className="accent-emerald-400 w-3.5 h-3.5"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={!file || loading}
          className="w-full inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-[#07110d] font-semibold text-xs py-2.5 rounded-md transition"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          {loading ? 'Running ONNX Inference...' : 'Run Restoration Pipeline'}
        </button>
      </form>
    </aside>
  );
};

import React, { useState } from 'react';
import { Upload } from 'lucide-react';

interface Props {
  loading: boolean;
  onSubmit: (params: {
    file: File;
    mode: 'onnx_unet' | 'classical_cv';
    enhanceContrast: boolean;
    binarize: boolean;
  }) => void;
}

export const UploadPanel: React.FC<Props> = ({ loading, onSubmit }) => {
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<'onnx_unet' | 'classical_cv'>('onnx_unet');
  const [enhanceContrast, setEnhanceContrast] = useState(false);
  const [binarize, setBinarize] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    onSubmit({ file, mode, enhanceContrast, binarize });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
      <h2 className="font-semibold text-slate-100 flex items-center gap-2">
        <Upload className="w-4 h-4 text-amber-400" />
        1. Whiteboard / Document Input
      </h2>
      <div>
        <label className="block text-xs text-slate-400 mb-1">Image File (JPG / PNG / WEBP)</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="w-full text-sm text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-amber-500 file:text-slate-950 file:font-semibold"
          required
        />
      </div>
      <div>
        <label className="block text-xs text-slate-400 mb-1">Restoration Engine</label>
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value as 'onnx_unet' | 'classical_cv')}
          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm"
        >
          <option value="onnx_unet">Champion UNetCleaner (ONNX CPU)</option>
          <option value="classical_cv">Classical OpenCV Illumination Norm</option>
        </select>
      </div>
      <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
        <input
          type="checkbox"
          checked={enhanceContrast}
          onChange={(e) => setEnhanceContrast(e.target.checked)}
          className="w-4 h-4 accent-amber-400"
        />
        <span>Apply CLAHE Contrast Boost</span>
      </label>
      <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
        <input
          type="checkbox"
          checked={binarize}
          onChange={(e) => setBinarize(e.target.checked)}
          className="w-4 h-4 accent-amber-400"
        />
        <span>High-Contrast Ink Binarize (Otsu)</span>
      </label>
      <button
        type="submit"
        disabled={!file || loading}
        className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-semibold py-2.5 rounded-lg transition"
      >
        {loading ? 'Restoring Image...' : 'Clean Whiteboard / Document'}
      </button>
    </form>
  );
};

import { CleanResponse } from '../types/cleaner';

export async function checkHealth() {
  const res = await fetch('/api/health');
  if (!res.ok) throw new Error('Backend health check failed');
  return res.json();
}

export async function cleanWhiteboardImage(params: {
  file: File;
  mode: 'onnx_unet' | 'classical_cv';
  enhanceContrast: boolean;
  binarize: boolean;
}): Promise<CleanResponse> {
  const fd = new FormData();
  fd.append('file', params.file);
  fd.append('mode', params.mode);
  fd.append('enhance_contrast', String(params.enhanceContrast));
  fd.append('binarize', String(params.binarize));

  const res = await fetch('/api/clean', { method: 'POST', body: fd });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || 'Restoration failed');
  return data;
}

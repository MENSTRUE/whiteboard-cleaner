import { CleanResponse, MetricsPayload } from '../types/cleaner';

export async function checkHealth() {
  const res = await fetch('/api/health');
  if (!res.ok) throw new Error('Backend health check failed');
  return res.json();
}

export async function fetchBenchmarkMetrics(): Promise<MetricsPayload> {
  const res = await fetch('/api/metrics');
  if (!res.ok) throw new Error('Failed to load benchmark metrics');
  return res.json();
}

export async function fetchDemoSampleFile(): Promise<File> {
  const res = await fetch('/api/demo-sample');
  if (!res.ok) throw new Error('Failed to load demo whiteboard sample');
  const blob = await res.blob();
  return new File([blob], 'lecture_whiteboard_sample.png', { type: 'image/png' });
}

export async function cleanWhiteboardImage(params: {
  file: File;
  mode: 'onnx_unet' | 'classical_cv' | 'compare_both';
  enhanceContrast: boolean;
  claheClip: number;
  sharpenAmount: number;
  binarize: boolean;
}): Promise<CleanResponse> {
  const fd = new FormData();
  fd.append('file', params.file);
  fd.append('mode', params.mode);
  fd.append('enhance_contrast', String(params.enhanceContrast));
  fd.append('clahe_clip', String(params.claheClip));
  fd.append('sharpen_amount', String(params.sharpenAmount));
  fd.append('binarize', String(params.binarize));

  const res = await fetch('/api/clean', { method: 'POST', body: fd });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || 'Restoration failed');
  return data;
}

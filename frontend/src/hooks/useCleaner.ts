import { useEffect, useState } from 'react';
import { CleanResponse, MetricsPayload } from '../types/cleaner';
import {
  checkHealth,
  cleanWhiteboardImage,
  fetchBenchmarkMetrics,
  fetchDemoSampleFile,
} from '../services/api';

export function useCleaner() {
  const [healthy, setHealthy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CleanResponse | null>(null);
  const [history, setHistory] = useState<CleanResponse[]>([]);
  const [metrics, setMetrics] = useState<MetricsPayload | null>(null);

  useEffect(() => {
    checkHealth()
      .then((d) => setHealthy(Boolean(d.model_loaded)))
      .catch(() => setHealthy(false));
    fetchBenchmarkMetrics()
      .then(setMetrics)
      .catch(() => {});
  }, []);

  async function submitImage(params: {
    file: File;
    mode: 'onnx_unet' | 'classical_cv' | 'compare_both';
    enhanceContrast: boolean;
    claheClip: number;
    sharpenAmount: number;
    binarize: boolean;
  }) {
    setLoading(true);
    setError(null);
    try {
      const data = await cleanWhiteboardImage(params);
      setResult(data);
      setHistory((prev) => [data, ...prev.filter((item) => item.request_id !== data.request_id)].slice(0, 6));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown restoration error');
    } finally {
      setLoading(false);
    }
  }

  async function runDemoSample(options: {
    mode: 'onnx_unet' | 'classical_cv' | 'compare_both';
    enhanceContrast: boolean;
    claheClip: number;
    sharpenAmount: number;
    binarize: boolean;
  }) {
    setLoading(true);
    setError(null);
    try {
      const sampleFile = await fetchDemoSampleFile();
      const data = await cleanWhiteboardImage({ file: sampleFile, ...options });
      setResult(data);
      setHistory((prev) => [data, ...prev].slice(0, 6));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Demo sample failed');
    } finally {
      setLoading(false);
    }
  }

  return {
    healthy,
    loading,
    error,
    result,
    setResult,
    history,
    metrics,
    submitImage,
    runDemoSample,
  };
}

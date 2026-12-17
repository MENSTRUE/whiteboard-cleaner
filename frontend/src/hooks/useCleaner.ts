import { useEffect, useState } from 'react';
import { CleanResponse } from '../types/cleaner';
import { checkHealth, cleanWhiteboardImage } from '../services/api';

export function useCleaner() {
  const [healthy, setHealthy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CleanResponse | null>(null);

  useEffect(() => {
    checkHealth().then((d) => setHealthy(Boolean(d.model_loaded))).catch(() => setHealthy(false));
  }, []);

  async function submitImage(params: {
    file: File;
    mode: 'onnx_unet' | 'classical_cv';
    enhanceContrast: boolean;
    binarize: boolean;
  }) {
    setLoading(true);
    setError(null);
    try {
      const data = await cleanWhiteboardImage(params);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }

  return { healthy, loading, error, result, submitImage };
}

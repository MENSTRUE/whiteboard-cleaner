export interface ImageQualityStats {
  mean_luminance: number;
  std_luminance: number;
  illumination_uniformity: number;
  rms_contrast: number;
  laplacian_sharpness: number;
  ink_coverage_pct: number;
  histogram_bins: number[];
}

export interface LatencyBreakdown {
  preprocess_ms: number;
  inference_ms: number;
  postprocess_ms: number;
  total_ms: number;
}

export interface CleanResponse {
  request_id: string;
  filename: string;
  mode: 'onnx_unet' | 'classical_cv' | 'compare_both';
  enhance_contrast: boolean;
  clahe_clip: number;
  sharpen_amount: number;
  binarize: boolean;
  orig_width: number;
  orig_height: number;
  latency: LatencyBreakdown;
  before_stats: ImageQualityStats;
  after_stats: ImageQualityStats;
  original_image_b64: string;
  cleaned_image_b64: string;
  residual_heatmap_b64: string;
  classical_image_b64?: string | null;
  classical_stats?: ImageQualityStats | null;
}

export interface BenchmarkModelRow {
  model: string;
  is_neural: boolean;
  psnr: number;
  ssim: number;
  mae: number;
  ink_dice: number;
}

export interface MetricsPayload {
  metadata: Record<string, unknown>;
  test_metrics: {
    n_test?: number;
    champion_model?: string;
    champion_test?: { psnr: number; ssim: number; mae: number; ink_dice: number };
    ci95_test_psnr?: [number, number];
    mean_psnr_gain_db?: number;
  };
  validation_models: BenchmarkModelRow[];
  test_by_source: Array<{
    source: string;
    id_psnr: number;
    cv_psnr: number;
    ai_psnr: number;
    ai_ssim: number;
    ai_ink_dice: number;
  }>;
}

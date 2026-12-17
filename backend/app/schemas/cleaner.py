from typing import Dict, List, Optional
from pydantic import BaseModel, Field


class ImageQualityStats(BaseModel):
    mean_luminance: float
    std_luminance: float
    illumination_uniformity: float
    rms_contrast: float
    laplacian_sharpness: float
    ink_coverage_pct: float
    histogram_bins: List[float]


class LatencyBreakdown(BaseModel):
    preprocess_ms: float
    inference_ms: float
    postprocess_ms: float
    total_ms: float


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    model_path: str
    architecture: str
    input_resolution: int


class CleanResponse(BaseModel):
    request_id: str
    filename: str
    mode: str
    enhance_contrast: bool
    clahe_clip: float
    sharpen_amount: float
    binarize: bool
    orig_width: int
    orig_height: int
    latency: LatencyBreakdown
    before_stats: ImageQualityStats
    after_stats: ImageQualityStats
    original_image_b64: str
    cleaned_image_b64: str
    residual_heatmap_b64: str
    classical_image_b64: Optional[str] = None
    classical_stats: Optional[ImageQualityStats] = None


class BenchmarkModelRow(BaseModel):
    model: str
    is_neural: bool
    psnr: float
    ssim: float
    mae: float
    ink_dice: float


class MetricsPayload(BaseModel):
    metadata: Dict
    test_metrics: Dict
    validation_models: List[BenchmarkModelRow]
    test_by_source: List[Dict]

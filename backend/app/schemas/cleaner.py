from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    model_path: str
    architecture: str


class CleanResponse(BaseModel):
    mode: str
    binarize: bool
    enhance_contrast: bool
    orig_width: int
    orig_height: int
    latency_ms: float
    original_image_b64: str
    cleaned_image_b64: str

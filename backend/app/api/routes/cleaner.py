import io
import numpy as np
from fastapi import APIRouter, File, Form, HTTPException, UploadFile
from PIL import Image

from app.core.config import MODEL_PATH
from app.inference.onnx_cleaner import cleaner
from app.schemas.cleaner import CleanResponse, HealthResponse
from app.services.cleaner_service import cleaner_service

router = APIRouter(prefix="/api", tags=["cleaner"])


@router.get("/health", response_model=HealthResponse)
def health_check() -> HealthResponse:
    return HealthResponse(
        status="ok",
        model_loaded=cleaner.is_loaded(),
        model_path=str(MODEL_PATH.name),
        architecture="unet_cleaner (ONNX opset 17)",
    )


@router.get("/metrics")
def get_metrics():
    return cleaner_service.get_benchmark_reports()


@router.post("/clean", response_model=CleanResponse)
async def clean_image(
    file: UploadFile = File(...),
    mode: str = Form("onnx_unet"),
    enhance_contrast: bool = Form(False),
    binarize: bool = Form(False),
) -> CleanResponse:
    if mode not in {"onnx_unet", "classical_cv"}:
        raise HTTPException(status_code=422, detail="mode must be 'onnx_unet' or 'classical_cv'")

    raw_bytes = await file.read()
    if not raw_bytes:
        raise HTTPException(status_code=400, detail="Empty file uploaded.")

    try:
        pil_im = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Invalid image format: {exc}")

    rgb = np.asarray(pil_im, dtype=np.uint8)
    try:
        res = cleaner.clean(rgb, mode=mode, enhance_contrast=enhance_contrast, binarize=binarize)
    except FileNotFoundError as exc:
        raise HTTPException(status_code=503, detail=str(exc))

    return CleanResponse(**res)

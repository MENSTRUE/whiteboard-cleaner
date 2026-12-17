import io
import numpy as np
from fastapi import APIRouter, File, Form, HTTPException, UploadFile
from fastapi.responses import Response
from PIL import Image

from app.core.config import IMG_SIZE, MODEL_PATH
from app.inference.onnx_cleaner import cleaner
from app.schemas.cleaner import CleanResponse, HealthResponse, MetricsPayload
from app.services.cleaner_service import cleaner_service

router = APIRouter(prefix="/api", tags=["cleaner"])


@router.get("/health", response_model=HealthResponse)
def health_check() -> HealthResponse:
    return HealthResponse(
        status="ok",
        model_loaded=cleaner.is_loaded(),
        model_path=str(MODEL_PATH.name),
        architecture="UNetCleaner (ONNX Opset 17)",
        input_resolution=IMG_SIZE,
    )


@router.get("/metrics", response_model=MetricsPayload)
def get_metrics() -> MetricsPayload:
    return MetricsPayload(**cleaner_service.get_benchmark_reports())


@router.get("/demo-sample")
def get_demo_sample():
    png_bytes = cleaner.build_demo_whiteboard_bytes()
    return Response(content=png_bytes, media_type="image/png")


@router.post("/clean", response_model=CleanResponse)
async def clean_image(
    file: UploadFile = File(...),
    mode: str = Form("onnx_unet"),
    enhance_contrast: bool = Form(False),
    clahe_clip: float = Form(2.0),
    sharpen_amount: float = Form(0.0),
    binarize: bool = Form(False),
) -> CleanResponse:
    if mode not in {"onnx_unet", "classical_cv", "compare_both"}:
        raise HTTPException(status_code=422, detail="mode must be 'onnx_unet', 'classical_cv', or 'compare_both'")
    if not (1.0 <= clahe_clip <= 5.0):
        raise HTTPException(status_code=422, detail="clahe_clip must be between 1.0 and 5.0")
    if not (0.0 <= sharpen_amount <= 2.5):
        raise HTTPException(status_code=422, detail="sharpen_amount must be between 0.0 and 2.5")

    raw_bytes = await file.read()
    if not raw_bytes:
        raise HTTPException(status_code=400, detail="Empty file uploaded.")

    try:
        pil_im = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Invalid image format: {exc}")

    rgb = np.asarray(pil_im, dtype=np.uint8)
    try:
        res = cleaner.clean(
            rgb,
            filename=file.filename or "board.png",
            mode=mode,
            enhance_contrast=enhance_contrast,
            clahe_clip=clahe_clip,
            sharpen_amount=sharpen_amount,
            binarize=binarize,
        )
    except FileNotFoundError as exc:
        raise HTTPException(status_code=503, detail=str(exc))

    return CleanResponse(**res)

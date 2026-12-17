import io
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from PIL import Image

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.main import app  # noqa: E402

client = TestClient(app)


def _dummy_png_bytes(w: int = 128, h: int = 128) -> bytes:
    buf = io.BytesIO()
    Image.new("RGB", (w, h), color=(210, 215, 220)).save(buf, format="PNG")
    return buf.getvalue()


def test_health_endpoint():
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_metrics_endpoint():
    res = client.get("/api/metrics")
    assert res.status_code == 200
    assert "metadata" in res.json()


def test_clean_rejects_invalid_mode():
    res = client.post(
        "/api/clean",
        files={"file": ("board.png", _dummy_png_bytes(), "image/png")},
        data={"mode": "unknown_mode"},
    )
    assert res.status_code == 422


def test_clean_onnx_and_classical():
    model_file = BACKEND_DIR.parent / "models" / "whiteboard_cleaner.onnx"
    if not model_file.exists():
        pytest.skip("ONNX model artifact not present yet")

    res = client.post(
        "/api/clean",
        files={"file": ("board.png", _dummy_png_bytes(), "image/png")},
        data={"mode": "onnx_unet", "enhance_contrast": "true", "binarize": "false"},
    )
    assert res.status_code == 200
    body = res.json()
    assert body["cleaned_image_b64"].startswith("data:image/png;base64,")
    assert body["latency_ms"] >= 0

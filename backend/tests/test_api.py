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
    body = res.json()
    assert "validation_models" in body
    assert "test_by_source" in body


def test_demo_sample_endpoint():
    res = client.get("/api/demo-sample")
    assert res.status_code == 200
    assert res.headers["content-type"] == "image/png"


def test_clean_rejects_invalid_mode():
    res = client.post(
        "/api/clean",
        files={"file": ("board.png", _dummy_png_bytes(), "image/png")},
        data={"mode": "unknown_mode"},
    )
    assert res.status_code == 422


def test_clean_compare_both_and_telemetry():
    model_file = BACKEND_DIR.parent / "models" / "whiteboard_cleaner.onnx"
    if not model_file.exists():
        pytest.skip("ONNX model artifact not present yet")

    res = client.post(
        "/api/clean",
        files={"file": ("board.png", _dummy_png_bytes(), "image/png")},
        data={
            "mode": "compare_both",
            "enhance_contrast": "true",
            "clahe_clip": "2.2",
            "sharpen_amount": "0.4",
            "binarize": "false",
        },
    )
    assert res.status_code == 200
    body = res.json()
    assert body["cleaned_image_b64"].startswith("data:image/png;base64,")
    assert body["residual_heatmap_b64"].startswith("data:image/png;base64,")
    assert body["classical_image_b64"].startswith("data:image/png;base64,")
    assert len(body["before_stats"]["histogram_bins"]) == 32
    assert len(body["after_stats"]["histogram_bins"]) == 32
    assert body["latency"]["total_ms"] >= 0

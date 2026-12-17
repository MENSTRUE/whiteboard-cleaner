# Backend — FastAPI & ONNX Runtime Restoration Service

Modular Python backend serving `models/whiteboard_cleaner.onnx` over CPU with dual-engine comparison (`onnx_unet`, `classical_cv`, `compare_both`), residual heatmap generation, 32-bin luminance histogram telemetry, and latency breakdown.

## Endpoints
- `GET /api/health`
- `GET /api/metrics`
- `GET /api/demo-sample`
- `POST /api/clean`

## Run & Test
```powershell
pip install -r backend\requirements.txt
pytest backend\tests -v
$env:PYTHONPATH = "$PWD\backend"
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

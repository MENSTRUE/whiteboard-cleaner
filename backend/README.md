# Backend — Whiteboard Cleaner (FastAPI + ONNX Runtime)

Modular inference backend serving `models/whiteboard_cleaner.onnx` over CPU (`CPUExecutionProvider`) with optional classical OpenCV baseline comparison and high-contrast ink binarization.

## Run & Test
```powershell
pip install -r backendequirements.txt
pytest backend	ests -v
$env:PYTHONPATH = "$PWDackend"
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

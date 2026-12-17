# Reproducibility, Backup & Disaster Recovery

## 1. Running Inference Without Retraining
```powershell
git clone https://github.com/MENSTRUE/whiteboard-cleaner.git
Set-Location whiteboard-cleaner
pip install -r backend\requirements.txt
pytest backend\tests -v
$env:PYTHONPATH = "$PWD\backend"
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

## 2. SHA-256 Checksum Verification
Verify local files against `reports/artifact_manifest.json`:
```powershell
Get-FileHash models\whiteboard_cleaner.onnx, models\unet_cleaner.pt, models\tiny_res_cnn.pt, models\model_metadata.json -Algorithm SHA256
```

## 3. Backup & Disaster Recovery
- Code, reports, and trained weights (`models/whiteboard_cleaner.onnx`) are backed up on GitHub (`main`), enabling full service restoration on any CPU machine in `< 5 minutes` without retraining.
- Archive `loliwibu/day-62-dataset` externally if full retraining via `notebooks/day62_whiteboard_cleaner.ipynb` (`seed = 42`) is required in the future.

# Panduan Reproduksibilitas, Backup & Pemulihan Bencana

## 1. Menjalankan Inferensi Tanpa Training Ulang
```powershell
git clone https://github.com/MENSTRUE/whiteboard-cleaner.git
Set-Location whiteboard-cleaner
pip install -r backend\requirements.txt
pytest backend\tests -v
$env:PYTHONPATH = "$PWD\backend"
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

## 2. Verifikasi Checksum SHA-256
Bandingkan hash lokal dengan `reports/artifact_manifest.json`:
```powershell
Get-FileHash models\whiteboard_cleaner.onnx, models\unet_cleaner.pt, models\tiny_res_cnn.pt, models\model_metadata.json -Algorithm SHA256
```

## 3. Backup & Disaster Recovery
- Kode, laporan, dan bobot model (`models/whiteboard_cleaner.onnx`) tersimpan di GitHub (`main`). Pemulihan penuh pada mesin baru membutuhkan waktu `< 5 menit` tanpa GPU maupun pelatihan ulang.
- Simpan arsip dataset `loliwibu/day-62-dataset` di penyimpanan terpisah jika suatu saat diperlukan pelatihan ulang dengan `notebooks/day62_whiteboard_cleaner.ipynb` (`seed = 42`).

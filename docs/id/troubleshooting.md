# Pemecahan Masalah (*Troubleshooting*)

- **`ModuleNotFoundError: No module named 'app'`:** Atur `$env:PYTHONPATH = "$PWD\backend"` sebelum menjalankan `uvicorn app.main:app`.
- **`FileNotFoundError: reports\test_metrics.json`:** Ekstrak `day62_whiteboard_cleaner_artifacts.zip` dari Kaggle ke root repository.
- **Port `8000` sibuk:** Hentikan server lokal lain (mis. Day 61) dengan `Ctrl+C`, atau jalankan pada `--port 8001`.

# Troubleshooting Guide

- **`ModuleNotFoundError: No module named 'app'`:** Set `$env:PYTHONPATH = "$PWD\backend"` before launching `uvicorn app.main:app`.
- **`FileNotFoundError: reports\test_metrics.json`:** Extract `day62_whiteboard_cleaner_artifacts.zip` from Kaggle into the repository root.
- **Port `8000` already in use:** Stop any running local server (e.g., Day 61) with `Ctrl+C`, or bind `--port 8001`.

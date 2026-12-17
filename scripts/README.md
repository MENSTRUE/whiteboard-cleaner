# Scripts — Repository & Artifact Verification

- `verify_repo.py`: Verifies fixed repository directories, ensures no `datasets/` folder exists, validates `reports/test_metrics.json`, and executes a dummy `(1, 3, 256, 256)` forward pass on `models/whiteboard_cleaner.onnx` via `onnxruntime` CPU.

# AGENTS.md — Engineering & Documentation Rules (Day 62: Whiteboard Cleaner)

## 1. Project Context & Objectives
**Whiteboard Cleaner** (Day 62 of *100 Days of Projects*) restores degraded whiteboard and document photos using a residual U-Net (`unet_cleaner`) trained in PyTorch, exported to ONNX (`opset=17`), and served via FastAPI + React Imaging Workbench.

## 2. Source-of-Truth Priority
1. `reports/test_metrics.json`, `reports/validation_comparison.csv`, `reports/test_by_source.csv`, `reports/dataset_audit.json`, `reports/leakage_audit.json`, `reports/onnx_validation.json`, and `reports/artifact_manifest.json`.
2. `models/whiteboard_cleaner.onnx`, `models/unet_cleaner.pt`, `models/tiny_res_cnn.pt`, and `models/model_metadata.json`.
3. `notebooks/day62_whiteboard_cleaner.ipynb`.
4. `backend/` and `frontend/` source code.

## 3. Filesystem Invariants
- Never rename, delete, or flatten top-level directories (`notebooks/`, `models/`, `reports/`, `assets/`, `backend/`, `frontend/`, `docs/`, `scripts/`).
- Never create a `datasets/` folder inside the repository.
- Keep `docs/id/` and `docs/en/` synchronized with equal depth.

## 4. Scientific Integrity & Privacy Guardrails
- **Claim Boundaries:** Always state that metrics are evaluated on paired synthetic degradations over `multitype_docs_reallife_8k` and `scanned_docs_vlm_ocr`, NOT paired physical classroom whiteboards.
- **Stateless Processing:** Never persist uploaded user images to disk.
- **Testing:** Run `pytest backend/tests -v` and `python scripts/verify_repo.py` after any backend or artifact change.

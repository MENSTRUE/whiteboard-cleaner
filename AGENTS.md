# AGENTS.md — Operational Rules for Coding Agents (Day 62: Whiteboard Cleaner)

## 1. Source of Truth
- **Experiment & Metrics:** `reports/test_metrics.json`, `reports/validation_comparison.csv`, `reports/dataset_audit.json`, `reports/leakage_audit.json`, `reports/onnx_validation.json`.
- **Model Artifacts:** `models/whiteboard_cleaner.onnx` (champion `unet_cleaner`), `models/unet_cleaner.pt`, `models/tiny_res_cnn.pt`, `models/model_metadata.json`.
- **Training Pipeline:** `notebooks/day62_whiteboard_cleaner.ipynb`.

## 2. Fixed Repository Structure
Do NOT rename, remove, or flatten top-level directories (`notebooks/`, `models/`, `reports/`, `assets/`, `backend/`, `frontend/`, `docs/`, `scripts/`). Never create a `datasets/` folder inside the repo.

## 3. Engineering & Scientific Integrity Guardrails
- **Honest Claim Boundaries:** Evaluations are based on paired synthetic degradations over `multitype_docs_reallife_8k` and `scanned_docs_vlm_ocr`, NOT paired physical classroom whiteboard photographs. Never claim otherwise.
- **Stateless Processing:** Never persist uploaded user documents or board photos to disk.
- **Verification Before Completion:** Any backend/inference change must pass `pytest backend/tests -v`.

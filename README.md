# Day 62 — Whiteboard Cleaner: Document & Board Illumination/Noise Restoration

## 1. Project Overview
**Whiteboard Cleaner** is an end-to-end computer vision and full-stack web application that restores degraded whiteboard and document photos (uneven shadows, specular glare, contrast washout, Gaussian noise, blur, and JPEG artifacts) into clean, readable outputs. Built as Day 62 of the **100 Days of Projects** portfolio, it trains a residual **U-Net (`unet_cleaner`)** in PyTorch, exports it to **ONNX (`opset=17`)**, and serves it through a modular **FastAPI** backend and **React + TypeScript** before-after comparison UI.

## 2. Problem Statement
Photos of whiteboards and paper documents taken on mobile phones frequently suffer from uneven lighting gradients, lamp glare, low contrast, and compression noise that hinder readability and downstream OCR. Because the available dataset (`day62_whiteboard_cleaner`) consists of real-life and scanned documents rather than natural dirty-clean whiteboard pairs, this project formulates a reproducible **paired synthetic degradation** benchmark to train and honestly evaluate restoration models.

## 3. Objectives and Scope
- Audit and deduplicate (`MD5`) images across `multitype_docs_reallife_8k` and `scanned_docs_vlm_ocr`.
- Benchmark `identity_degraded`, `classical_cv_cleaner` (OpenCV background division), `tiny_res_cnn`, and `unet_cleaner` (residual U-Net with `L1 + 0.25 * Edge Gradient Loss`).
- Select the champion strictly on **Validation PSNR (dB)**, evaluate once on a held-out test set, export to CPU-ready ONNX (`max_abs_diff < 1e-4`), and deliver a working FastAPI + React web application with interactive before-after slider and PNG export.

## 4. Before–Now–Next
- **Before:** Raw degraded inputs averaged `11.11 dB` PSNR (`Ink Dice = 0.4404`), and classical OpenCV background division reached `20.94 dB` PSNR (`SSIM = 0.7178`).
- **Now:** Champion `unet_cleaner` achieves **Test PSNR = `26.40 dB`** (`95% CI: 25.90–26.87 dB`), **SSIM = `0.9141`**, **Ink Dice = `0.8616`**, and **`+15.24 dB`** average gain, exported to `models/whiteboard_cleaner.onnx` (`diff = 5.96e-07`, `54.6 ms` CPU).
- **Next:** Add tiled high-resolution inference (`512x512` / `1024x1024` patches) and optional 4-corner perspective deskewing.

## 5. Dataset Sources and Provenance
- **Kaggle Dataset Package:** `/kaggle/input/datasets/loliwibu/day-62-dataset/day62_whiteboard_cleaner`
  - `scanned_docs_vlm_ocr`: Scanned documents (`ADVE`, `Email`, `Form`, `Letter`, `Memo`, `News`, `Note`, `Report`, `Resume`, `Scientific`).
  - `multitype_docs_reallife_8k`: Real-life document photographs (`document`, `form`, `invoice`, `real_life`).

## 6. Dataset Audit
- **Discovered:** `7,747` images across both sources.
- **Sampled & Verified Clean Pool:** `2,352` unique RGB images (`0` corrupt/too-small removed, `4` exact MD5 duplicates removed).
- **Source Breakdown:** `scanned_docs_vlm_ocr` (`1,664` images) and `multitype_docs_reallife_8k` (`688` images).

## 7. Label / Class Definitions
- **Supervised Image-to-Image Target:** Clean RGB ground-truth image `Y in [0, 1]^(3x256x256)` paired with synthetically degraded input `X in [0, 1]^(3x256x256)` simulating shadow gradients, glare spots, contrast washout, Gaussian blur, sensor noise, and JPEG compression.

## 8. Data Split
Stratified split (`seed = 42`) by `(source, category)`:
- **Train:** `1,646` images (`multitype_docs_reallife_8k`: `481`, `scanned_docs_vlm_ocr`: `1,165`)
- **Validation:** `353` images (`multitype_docs_reallife_8k`: `103`, `scanned_docs_vlm_ocr`: `250`)
- **Test (Held-Out):** `353` images (`multitype_docs_reallife_8k`: `104`, `scanned_docs_vlm_ocr`: `249`)

## 9. Leakage Prevention and Limitations
- **Prevention:** Exact MD5 deduplication performed prior to splitting; disjoint `train`/`val`/`test` indices verified (`reports/leakage_audit.json`); deterministic per-index RNG seeds used for `val` (`seed + 10000 + idx`) and `test` (`seed + 20000 + idx`).
- **Limitations:** Synthetic degradations approximate real whiteboard lighting but do not capture physical perspective distortion or marker reflections on glossy glass boards.

## 10. Methodology and Model Architecture
- **Preprocessing:** Resize to `256x256` RGB (`BICUBIC`), normalize to `[0.0, 1.0]` NCHW `float32`.
- **Champion Architecture (`UNetCleaner`, `base=24`):** 3-level encoder-decoder U-Net with `ConvBlock` (`Conv3x3 + BatchNorm + SiLU` x2), skip connections, and global residual output `clamp(x + head(d1), 0, 1)`.
- **Loss Function:** `L1 Loss + 0.25 * Edge Gradient L1 Loss` to preserve crisp ink strokes.

## 11. Experiment Design
- Fixed `seed = 42`, `epochs = 15`, `batch_size = 16`, `AdamW(lr=1.5e-3, weight_decay=1e-4)`, `CosineAnnealingLR`, `patience = 5`, trained on Kaggle `Tesla T4` GPU.

## 12. Champion Selection Logic
| Model | Neural | Val PSNR (dB) | Val SSIM | Val MAE | Val Ink Dice |
|---|---:|---:|---:|---:|---:|
| `identity_degraded` | No | 11.11 | 0.7013 | 0.2660 | 0.4404 |
| `classical_cv_cleaner` | No | 20.94 | 0.7178 | 0.0873 | 0.7972 |
| `tiny_res_cnn` | Yes | 25.79 | 0.9065 | 0.0298 | 0.8459 |
| **`unet_cleaner` (Champion)** | **Yes** | **26.35** | **0.9117** | **0.0277** | **0.8589** |

## 13. Held-Out Metrics
Evaluated once on `test` (`n = 353` images):
- **Test PSNR:** **`26.40 dB`** (`95% Bootstrap CI: 25.90–26.87 dB`)
- **Test SSIM:** **`0.9141`** · **Test Ink Dice:** **`0.8616`**
- **Average PSNR Gain over Degraded Input:** **`+15.24 dB`**

### Breakdown by Source (`Test Set`)
| Source | Degraded PSNR | Classical CV PSNR | Champion AI PSNR | Champion SSIM | Champion Ink Dice |
|---|---:|---:|---:|---:|---:|
| `multitype_docs_reallife_8k` | 12.29 dB | 19.53 dB | **24.85 dB** | 0.8746 | 0.8423 |
| `scanned_docs_vlm_ocr` | 10.68 dB | 21.30 dB | **27.05 dB** | 0.9305 | 0.8697 |

## 14. Results Interpretation
`unet_cleaner` outperforms classical OpenCV background division by **+5.46 dB** on validation (`26.35` vs `20.94 dB`) and improves structural similarity (`SSIM`) from `0.7178` to `0.9117`. Scanned documents recover slightly higher PSNR (`27.05 dB`) than real-life camera documents (`24.85 dB`) due to cleaner underlying paper backgrounds.

## 15. Known Limitations
- Fixed `256x256` network input resolution can soften tiny dense text on full-page A4 photos when resized back up.
- Does not perform 4-corner perspective correction (homography) or end-to-end OCR text extraction.

## 16. Claim Boundaries
- **Implemented & Verified:** Synthetic paired restoration (`26.40 dB` PSNR), ONNX CPU export (`max_abs_diff = 5.96e-07`, `54.6 ms` CPU), FastAPI inference API, and React before-after slider UI.
- **Not Claimed:** Ground-truth evaluation on paired physical classroom whiteboard photographs, 4K super-resolution, or production multi-tenant deployment.

## 17. Repository Structure
```text
whiteboard-cleaner/
├── README.md
├── AGENTS.md
├── LICENSE
├── .gitignore
├── .env.example
├── notebooks/
│   ├── README.md
│   └── day62_whiteboard_cleaner.ipynb
├── models/
│   ├── README.md
│   ├── whiteboard_cleaner.onnx
│   ├── unet_cleaner.pt
│   ├── tiny_res_cnn.pt
│   └── model_metadata.json
├── reports/
│   ├── README.md
│   └── (*.json, *.csv)
├── assets/
│   ├── README.md
│   ├── plots/
│   ├── examples/
│   ├── screenshots/
│   └── diagrams/
├── backend/
│   ├── README.md
│   ├── AGENTS.md
│   ├── requirements.txt
│   ├── app/
│   └── tests/
├── frontend/
│   ├── README.md
│   ├── AGENTS.md
│   ├── package.json
│   └── src/
├── docs/
│   ├── README.md
│   ├── id/
│   └── en/
└── scripts/
    ├── README.md
    └── verify_repo.py
```

## 18. Requirements and Setup
```powershell
pip install -r backendequirements.txt
```

## 19. How to Run
```powershell
# 1. Start FastAPI ONNX backend (from repo root)
$env:PYTHONPATH = "$PWDackend"
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload

# 2. (Optional) Start React Vite dev server in a second terminal
Set-Location frontend
npm install
npm run dev
```

## 20. Reproducibility
All splits, synthetic degradations, and model weights are locked with `seed = 42` in `notebooks/day62_whiteboard_cleaner.ipynb` and verified via SHA-256 in `reports/artifact_manifest.json`.

## 21. Testing and Validation
```powershell
pytest backend	ests -v
python scriptserify_repo.py
```

## 22. Deployment Guidance
Build the static React bundle (`cd frontend && npm run build`) so FastAPI automatically serves both `/` and `/api/*` from a single CPU process.

## 23. Security and Privacy
- Uploaded images are decoded in RAM (`io.BytesIO`), processed locally by ONNX Runtime, and never written to disk.

## 24. Troubleshooting
- **`ModuleNotFoundError: No module named 'app'`:** Set `$env:PYTHONPATH = "$PWDackend"` before running `uvicorn app.main:app`.
- **`ONNX model not found`:** Ensure `models/whiteboard_cleaner.onnx` is extracted from the Kaggle artifacts ZIP.

## 25. FAQ
- **Can I compare AI cleaning against classical OpenCV cleaning?** Yes, the API and UI support both `onnx_unet` (champion) and `classical_cv` modes, plus optional high-contrast binarization.

## 26. Roadmap
- [ ] Add tiled patch inference (`256x256` overlapping tiles) to preserve fine text on high-resolution photos.
- [ ] Add optional 4-point perspective deskewing before cleaning.

## 27. License and Attribution
- Code licensed under **MIT License** (`LICENSE`).

## 28. References
1. Ronneberger, O., Fischer, P., & Brox, T. (2015). *U-Net: Convolutional Networks for Biomedical Image Segmentation*. MICCAI.

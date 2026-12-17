# Held-Out Evaluation & Error Analysis

Evaluated once on `353` held-out test images (`reports/test_metrics.json`, `reports/test_by_source.csv`):
- **Global Test:** PSNR **`26.40 dB`** (`95% CI: 25.90–26.87 dB`), SSIM **`0.9141`**, Ink Dice **`0.8616`**, average gain **`+15.24 dB`**.
- **By Source:**
  - `scanned_docs_vlm_ocr` (`n=249`): `10.68 dB` -> **`27.05 dB`** (`SSIM 0.9305`, `Ink Dice 0.8697`).
  - `multitype_docs_reallife_8k` (`n=104`): `12.29 dB` -> **`24.85 dB`** (`SSIM 0.8746`, `Ink Dice 0.8423`).
- **Interpretation:** U-Net excels at removing wide illumination gradients and color cast; lower PSNR on `multitype_docs_reallife_8k` reflects inherent paper texture and natural camera lighting present before synthetic degradation.

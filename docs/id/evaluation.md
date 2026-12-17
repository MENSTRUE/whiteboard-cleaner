# Evaluasi Held-Out Test & Analisis Galat

Evaluasi dijalankan satu kali pada `353` gambar held-out test (`reports/test_metrics.json`, `reports/test_by_source.csv`):
- **Global Test:** PSNR **`26,40 dB`** (`95% CI: 25,90–26,87 dB`), SSIM **`0,9141`**, Ink Dice **`0,8616`**, rata-rata kenaikan **`+15,24 dB`**.
- **Per Sumber:**
  - `scanned_docs_vlm_ocr` (`n=249`): `10,68 dB` -> **`27,05 dB`** (`SSIM 0,9305`, `Ink Dice 0,8697`).
  - `multitype_docs_reallife_8k` (`n=104`): `12,29 dB` -> **`24,85 dB`** (`SSIM 0,8746`, `Ink Dice 0,8423`).
- **Interpretasi:** Model paling kuat menghilangkan gradien bayangan luas dan *color cast*, sedangkan penurunan kecil pada `multitype_docs_reallife_8k` mencerminkan variasi tekstur kertas dan pencahayaan alami bawaan.

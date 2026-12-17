# Model Card — Whiteboard Cleaner (`unet_cleaner` ONNX)
- **Tugas:** Restorasi iluminasi, penghilangan bayangan/glare, dan denoising citra dokumen/papan tulis.
- **Data Latih:** `2.352` gambar unik dari `multitype_docs_reallife_8k` dan `scanned_docs_vlm_ocr` (`1.646` train / `353` val / `353` test) dengan degradasi sintetis berpasangan.
- **Performa Held-Out Test (`n=353`):** PSNR `26,40 dB` (`95% CI: 25,90–26,87 dB`), SSIM `0,9141`, Ink Dice `0,8616`, Gain `+15,24 dB`.
- **Keterbatasan:** Resolusi input tetap `256x256` dan evaluasi menggunakan degradasi sintetis, bukan foto papan tulis fisik berpasangan.

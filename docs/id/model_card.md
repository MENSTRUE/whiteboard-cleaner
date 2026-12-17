# Model Card — Whiteboard Cleaner (`unet_cleaner` ONNX)

- **Arsitektur:** Residual U-Net (`base=24`), ONNX Opset 17 (`models/whiteboard_cleaner.onnx`).
- **Input / Output:** `degraded_image` `[batch, 3, 256, 256]` `float32 [0, 1]` -> `cleaned_image` `[batch, 3, 256, 256]` `float32 [0, 1]`.
- **Paritas ONNX:** `max_abs_diff = 5.96e-07`, `median_ms_cpu = 54,6 ms`.
- **Performa Held-Out Test (`n=353`):** PSNR `26,40 dB` (`95% CI: 25,90–26,87 dB`), SSIM `0,9141`, Ink Dice `0,8616`, Gain `+15,24 dB`.
- **Penggunaan Terlarang / Keterbatasan:** Tidak untuk rekonstruksi dokumen hukum/forensik yang menuntut keaslian piksel absolut; resolusi tetap `256x256` dapat menghaluskan teks sangat kecil.

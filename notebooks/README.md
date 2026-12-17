# Notebooks — Day 62: Whiteboard Cleaner

- `day62_whiteboard_cleaner.ipynb`: Complete reproducible Kaggle GPU (`Tesla T4`) pipeline covering MD5 deduplication (`2,352` clean images from `7,747` discovered), stratified split (`1,646` train / `353` val / `353` test), 6-stage deterministic synthetic degradation, 4-model benchmark (`identity_degraded`, `classical_cv_cleaner`, `tiny_res_cnn`, `unet_cleaner`), held-out test evaluation (`PSNR = 26.40 dB`, `SSIM = 0.9141`, `Ink Dice = 0.8616`), ONNX opset 17 export (`diff = 5.96e-07`), and artifact packaging.

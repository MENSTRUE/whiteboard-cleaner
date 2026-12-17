# Model Card — Whiteboard Cleaner (`unet_cleaner` ONNX)
- **Task:** Illumination normalization, shadow/glare removal, and denoising for document and whiteboard images.
- **Training Data:** `2,352` MD5-unique images from `multitype_docs_reallife_8k` and `scanned_docs_vlm_ocr` (`1,646` train / `353` val / `353` test) with paired synthetic degradations.
- **Held-Out Test Metrics (`n=353`):** PSNR `26.40 dB` (`95% CI: 25.90–26.87 dB`), SSIM `0.9141`, Ink Dice `0.8616`, Gain `+15.24 dB`.
- **Limitations:** Fixed `256x256` network input resolution; evaluated on synthetic degradations rather than paired physical whiteboard captures.

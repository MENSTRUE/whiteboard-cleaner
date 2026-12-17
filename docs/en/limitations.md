# Limitations & Claim Boundaries

- **Synthetic Degradation Evaluation:** Quantitative PSNR/SSIM/Ink Dice metrics are evaluated on paired synthetic degradations over document images, not paired physical classroom whiteboard photographs.
- **256x256 Fixed Input:** Dense fine print on full-page A4 photos can soften when resized to `256x256` and upscaled back.
- **No Homography / OCR:** Focuses strictly on illumination and noise restoration, excluding 4-corner perspective correction and OCR text extraction.

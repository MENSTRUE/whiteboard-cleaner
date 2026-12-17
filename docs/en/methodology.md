# Methodology & Synthetic Degradation Pipeline

## 1. 6-Stage Paired Synthetic Degradation
For each clean RGB image $Y \in [0, 1]^{H \times W \times 3}$, degraded input $X$ is synthesized via:
1. **Color Cast & Contrast Washout:** Contrast scaling (`0.72–0.96`) and RGB tint (`0.88–1.02`).
2. **Uneven Shadow Gradient & Radial Blob:** Directional illumination gradient (`0.22–0.52`) plus elliptical shadow blob (`p=0.75`).
3. **Specular Glare:** Additive Gaussian light reflection (`p=0.55`, strength `0.15–0.35`).
4. **Camera Blur:** `cv2.GaussianBlur` kernel `3x3` or `5x5` (`p=0.65`).
5. **Sensor Gaussian Noise:** Additive noise (`std = 0.015–0.045`).
6. **JPEG Compression Artifact:** JPEG encode-decode at quality `35–75` (`p=0.70`).

## 2. Champion Architecture (`UNetCleaner`) & Loss
- 3-level residual U-Net (`base=24`, `BatchNorm + SiLU`) with global skip connection $\hat{Y} = \text{clamp}(X + f_\theta(X), 0, 1)$.
- Trained with $\mathcal{L} = \text{L1}(\hat{Y}, Y) + 0.25 \cdot (\text{L1}(\nabla_x \hat{Y}, \nabla_x Y) + \text{L1}(\nabla_y \hat{Y}, \nabla_y Y))$.

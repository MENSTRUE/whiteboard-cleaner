# Metodologi & Generator Degradasi Sintetis

## 1. Paired Synthetic Degradation (6 Tahap)
Untuk setiap gambar bersih $Y \in [0, 1]^{H \times W \times 3}$, input terdegradasi $X$ dibangkitkan melalui:
1. **Color Cast & Contrast Washout:** Pengurangan kontras (`0.72–0.96`) dan pergeseran warna ringan (`0.88–1.02`).
2. **Uneven Shadow Gradient & Radial Blob:** Gradien bayangan miring (`0.22–0.52`) ditambah bayangan elips acak (`p=0.75`).
3. **Specular Glare:** Pantulan lampu Gaussian (`p=0.55`, intensitas `0.15–0.35`).
4. **Camera Blur:** `cv2.GaussianBlur` kernel `3x3` atau `5x5` (`p=0.65`).
5. **Sensor Gaussian Noise:** Noise aditif (`std = 0.015–0.045`).
6. **JPEG Compression Artifact:** Encode-decode JPEG kualitas `35–75` (`p=0.70`).

## 2. Arsitektur Champion (`UNetCleaner`) & Loss
- Encoder-decoder U-Net 3-tingkat (`base=24`, `BatchNorm + SiLU`) dengan *global residual skip* $\hat{Y} = \text{clamp}(X + f_\theta(X), 0, 1)$.
- Dilatih menggunakan $\mathcal{L} = \text{L1}(\hat{Y}, Y) + 0.25 \cdot (\text{L1}(\nabla_x \hat{Y}, \nabla_x Y) + \text{L1}(\nabla_y \hat{Y}, \nabla_y Y))$.

# Desain & Hasil Eksperimen

## 1. Konfigurasi Pelatihan
Kaggle `Tesla T4` (`15 GB` VRAM), `seed = 42`, `img_size = 256`, `batch_size = 16`, `epochs = 15`, `AdamW(lr = 1.5e-3, weight_decay = 1e-4)`, `CosineAnnealingLR`, `patience = 5`.

## 2. Perbandingan Validation (`n = 353`)
| Model | Neural | Val PSNR (dB) | Val SSIM | Val MAE | Val Ink Dice |
|---|---:|---:|---:|---:|---:|
| `identity_degraded` | Tidak | 11,11 | 0,7013 | 0,2660 | 0,4404 |
| `classical_cv_cleaner` | Tidak | 20,94 | 0,7178 | 0,0873 | 0,7972 |
| `tiny_res_cnn` | Ya | 25,79 | 0,9065 | 0,0298 | 0,8459 |
| **`unet_cleaner` (Champion)** | **Ya** | **26,35** | **0,9117** | **0,0277** | **0,8589** |

`unet_cleaner` dipilih sebagai champion karena mencapai **Validation PSNR tertinggi (`26,35 dB`)**, unggul `+0,56 dB` atas `tiny_res_cnn` dan `+5,41 dB` atas `classical_cv_cleaner`.

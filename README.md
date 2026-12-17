# Day 62 — Whiteboard Cleaner: Document & Board Illumination/Noise Restoration

[![Series](https://img.shields.io/badge/100%20Days%20of%20Projects-Day%2062-10b981)](#1-project-title-dan-identitas-proyek)
[![Model](https://img.shields.io/badge/Champion-UNetCleaner%20ONNX%20(Opset%2017)-0ea5e9)](#20-model-architecture)
[![Test PSNR](https://img.shields.io/badge/Held--Out%20Test%20PSNR-26.40%20dB-f59e0b)](#25-final-held-out-test-metrics)
[![Test SSIM](https://img.shields.io/badge/Test%20SSIM-0.9141-6366f1)](#25-final-held-out-test-metrics)
[![Docs](https://img.shields.io/badge/Docs-Bahasa%20Indonesia%20%7C%20English-8b5cf6)](#45-references-dan-additional-documentation)

> **Navigasi Dokumentasi Lengkap:** [Dokumentasi Bahasa Indonesia (`docs/id/README.md`)](docs/id/README.md) · [English Documentation (`docs/en/README.md`)](docs/en/README.md) · [Panduan Coding Agent (`AGENTS.md`)](AGENTS.md)

---

## 1. Project Title dan Identitas Proyek

- **Nama Proyek:** Whiteboard Cleaner Studio — Document & Board Illumination/Noise Restoration
- **Seri:** 100 Days of Projects (Day 62)
- **Repository GitHub:** `https://github.com/MENSTRUE/whiteboard-cleaner.git`
- **Tugas Utama:** Restorasi dan pembersihan citra dokumen/papan tulis (*image-to-image restoration*) untuk menghilangkan bayangan tidak merata, pantulan cahaya (*specular glare*), kontras pudar, blur ringan, noise sensor, dan artefak kompresi JPEG.
- **Artefak Inferensi Utama:** `models/whiteboard_cleaner.onnx` (ONNX opset 17, diekspor dari champion `models/unet_cleaner.pt`, `max_abs_diff = 5.96e-07`, median CPU `54,6 ms` pada Kaggle CPU).

## 2. Professional Overview

**Whiteboard Cleaner** adalah proyek *computer vision* dan aplikasi web *full-stack* ujung-ke-ujung (*end-to-end*) untuk memulihkan keterbacaan foto papan tulis dan dokumen yang terdegradasi pencahayaan maupun noise kamera. Sistem ini melatih dan membandingkan pendekatan klasik OpenCV (*background division*) melawan dua arsitektur PyTorch (`TinyResCNN` dan `UNetCleaner` residual) menggunakan *paired synthetic degradation* deterministik pada dataset dokumen nyata dan hasil pindai (`multitype_docs_reallife_8k` + `scanned_docs_vlm_ocr`), mengunci champion di validasi, mengekspor ke **ONNX Runtime CPU**, dan menyajikannya melalui **FastAPI** serta antarmuka **Whiteboard Cleaner Studio (React + TypeScript)** bergaya *imaging workbench*.

## 3. Executive Summary

- **Masalah:** Foto papan tulis dan dokumen dari kamera ponsel sering terganggu gradien bayangan, pantulan lampu (*glare*), warna kekuningan, dan noise yang menyulitkan pembacaan maupun OCR.
- **Solusi:** Arsitektur residual U-Net (`UNetCleaner`, dilatih dengan `L1 + 0.25 * Edge Gradient Loss`) yang diekspor ke ONNX CPU dan diintegrasikan ke studio web interaktif dengan *draggable split-curtain*, *residual heatmap*, komparasi langsung `AI vs OpenCV`, dan telemetri histogram luminansi *real-time*.
- **Hasil Kunci Held-Out Test (`n = 353` gambar):**
  - **Test PSNR:** **`26,40 dB`** (*95% Bootstrap CI:* `25,90–26,87 dB`), naik **`+15,24 dB`** dari input terdegradasi.
  - **Test SSIM:** **`0,9141`** · **Test Ink Dice:** **`0,8616`**.
  - **Keunggulan atas Classical OpenCV:** Unggul **`+5,41 dB`** pada validasi (`26,35 dB` vs `20,94 dB`) dan menaikkan SSIM dari `0,7178` menjadi `0,9117`.
  - **Validasi ONNX:** `passed = True`, paritas numerik `max_abs_diff = 5.96e-07`, latensi median CPU `54,6 ms`.

## 4. Real-World Problem Statement

Mahasiswa, dosen, dan pekerja kantoran sering memotret catatan papan tulis atau dokumen kertas dengan ponsel di bawah pencahayaan ruangan yang tidak merata. Hasil foto cenderung memiliki bayangan tubuh/tangan, *glare* lampu plafon, dan kontras rendah. Karena dataset publik yang tersedia (`day62_whiteboard_cleaner`) berisi koleksi dokumen/scan bersih tanpa pasangan foto papan tulis fisik kotor-bersih alami, proyek ini membangun benchmark **paired synthetic degradation** yang jujur, deterministik, dan dapat diaudit.

## 5. Target Users dan Use Cases

- **Mahasiswa & Dosen:** Membersihkan foto catatan kuliah di papan tulis atau lembar kerja sebelum disimpan/dibagikan sebagai PNG.
- **Tim Operasional & Administrasi:** Menormalkan pencahayaan foto faktur, formulir, dan catatan kertas sebelum proses arsip atau OCR.
- **Engineer Computer Vision:** Mempelajari perbandingan terukur antara *classical illumination normalization* (OpenCV) vs *residual U-Net* (PyTorch -> ONNX) beserta telemetri citra *real-time*.

## 6. Objectives dan Research Questions

1. **RQ1 (Classical vs Neural):** Seberapa besar peningkatan PSNR, SSIM, dan *Ink Dice* yang dicapai `UNetCleaner` dibandingkan *classical OpenCV background division* pada degradasi pencahayaan dan noise yang identik?
2. **RQ2 (Source Generalization):** Bagaimana perbedaan kualitas restorasi antara dokumen hasil pindai (`scanned_docs_vlm_ocr`) dan foto dokumen kehidupan nyata (`multitype_docs_reallife_8k`)?
3. **RQ3 (ONNX Parity & Studio Usability):** Apakah ekspor ONNX (`opset=17`) mempertahankan paritas numerik `< 1e-4` di CPU dan dapat disajikan secara interaktif bersama telemetri histogram & peta residu?

## 7. Scope dan Non-Goals

- **Dalam Cakupan (*In-Scope*):**
  - Restorasi iluminasi, penghilangan bayangan/glare, dan denoising pada gambar tunggal (`JPG`, `PNG`, `WEBP`).
  - Komparasi langsung `UNetCleaner (ONNX CPU)` vs `Classical OpenCV`, *post-processing* opsional (CLAHE, Unsharp Mask, Otsu Binarize), *residual heatmap*, dan ekspor PNG.
- **Di Luar Cakupan (*Non-Goals*):**
  - Evaluasi *ground-truth* berpasangan pada foto papan tulis fisik nyata di ruang kelas (dataset input tidak memuat pasangan tersebut).
  - Koreksi perspektif 4-sudut (*homography/deskewing*), OCR teks *end-to-end*, atau *super-resolution* 4K.

## 8. Before–Now–Next

- **Before (Baseline Awal):** Input terdegradasi sintetis hanya memiliki rata-rata `Val PSNR = 11,11 dB` (`Ink Dice = 0,4404`). Metode klasik OpenCV (*dilation + medianBlur background division*) meningkatkannya menjadi `20,94 dB` (`SSIM = 0,7178`), tetapi masih meninggalkan artefak halo dan kehilangan detail halus.
- **Now (Implementasi Terverifikasi):** `unet_cleaner` mencapai `Val PSNR = 26,35 dB` dan `Test PSNR = 26,40 dB` (`SSIM = 0,9141`, `Ink Dice = 0,8616`, gain `+15,24 dB`), diekspor ke `models/whiteboard_cleaner.onnx` (`diff = 5.96e-07`), diintegrasikan ke backend FastAPI (`5` test case di `backend/tests/test_api.py`), dan berjalan di UI **Whiteboard Cleaner Studio** dengan *split curtain*, *residual heatmap*, dan *live luminance histogram*.
- **Next (Prioritas Pengembangan Berikutnya):** Menambahkan *tiled patch inference* (`256x256` tumpang tindih) agar teks kecil pada foto resolusi tinggi tetap tajam, serta koreksi perspektif 4-sudut opsional.

## 9. Current Implementation Status

| Komponen | Status | Bukti Terverifikasi |
|---|---|---|
| Pipeline Eksperimen Kaggle | **Implemented & Verified** | `notebooks/day62_whiteboard_cleaner.ipynb`, `reports/test_metrics.json`, `reports/artifact_manifest.json` |
| Model Champion ONNX | **Implemented & Verified** | `models/whiteboard_cleaner.onnx` (`passed: true`, `diff: 5.96e-07`, `54,6 ms` CPU) |
| Backend FastAPI + Telemetry | **Implemented & Verified** | `backend/app/main.py`, `backend/app/inference/onnx_cleaner.py`, `backend/tests/test_api.py` |
| Frontend Whiteboard Cleaner Studio | **Implemented & Verified** | `frontend/src/pages/DashboardPage.tsx`, teruji langsung di browser (`ONNX READY`) |
| Dokumentasi Bilingual (`docs/id` & `docs/en`) | **Implemented & Verified** | Seluruh 11 berkas di `docs/id/` dan 11 berkas di `docs/en/` |
| Tiled High-Res Inference & 4-Corner Deskew | **Planned (Belum Diimplementasikan)** | Tercatat pada Bagian 41 (*Roadmap*) |

## 10. Key Features dan Feature Maturity

- **Draggable Split-Curtain Comparator (`Verified`):** Menggeser pembatas vertikal *Before vs After* langsung di atas satu kanvas dengan dukungan kontrol zoom (`75%–200%`).
- **4 Mode Inspeksi Kanvas (`Verified`):** `Split Curtain`, `Side-by-Side`, `Residual Heatmap` (`|Cleaned - Original|` Inferno colormap), dan `AI vs OpenCV` (`compare_both`).
- **Live Image Telemetry & Luminance Histogram (`Verified`):** Menghitung *Illumination Uniformity (%)*, *Laplacian Sharpness*, *Mean Luminance*, *Ink Coverage (%)*, grafik histogram 32-bin SVG (*Before vs After*), serta rincian latensi CPU (`Pre / ONNX / Post ms`).
- **Post-Processing Studio & 1-Click Demo Board (`Verified`):** Slider *CLAHE Clip Limit*, *Ink Unsharp Mask*, *Otsu Ink Binarization*, tombol *Load Demo Board* (`/api/demo-sample`), riwayat sesi, dan ekspor PNG.

## 11. System Architecture

```mermaid
flowchart LR
    subgraph Client["Frontend (Whiteboard Cleaner Studio — React + TS)"]
        CR[ControlRail: Upload / Demo / CLAHE / Sharpen / Otsu]
        IC[InteractiveCanvas: Split Curtain / Heatmap / AI vs CV]
        TR[TelemetryRail: Luminance Histogram / Latency / Benchmarks]
    end

    subgraph Server["Backend (FastAPI Modular Service)"]
        API["REST API (/api/clean, /api/metrics, /api/demo-sample, /api/health)"]
        PRE["Resize 256x256 RGB + [0,1] NCHW Float32"]
        ORT["ONNX Runtime CPU (models/whiteboard_cleaner.onnx)"]
        POST["Post-Process (CLAHE / Unsharp / Otsu) + Residual Heatmap + Stats"]
    end

    CR -->|Multipart FormData| API
    API --> PRE --> ORT --> POST
    POST -->|Before/After PNG + Heatmap + 32-Bin Stats| IC
    POST --> TR
```

Arsitektur lengkap diuraikan pada [docs/id/architecture.md](docs/id/architecture.md) dan [docs/en/architecture.md](docs/en/architecture.md).

## 12. End-to-End Workflow

1. **Audit & Deduplikasi:** Memindai `7.747` gambar di `day62_whiteboard_cleaner`, menyaring berkas rusak (`0`) dan duplikat biner MD5 (`4`), lalu mengambil sampel berstrata `2.352` gambar bersih.
2. **Stratified Split:** Membagi `2.352` gambar berdasarkan `(source, category)` dengan `seed = 42` menjadi `1.646` train, `353` val, dan `353` test.
3. **Paired Synthetic Degradation:** Membangkitkan degradasi 6-tahap realistis (bayangan miring/radial, *glare*, *color cast*, blur, noise Gaussian, JPEG) dengan seed deterministik per indeks untuk `val` dan `test`.
4. **Benchmark & Seleksi Champion:** Membandingkan `identity_degraded`, `classical_cv_cleaner`, `tiny_res_cnn`, dan `unet_cleaner`; mengunci `unet_cleaner` pada **Validation PSNR tertinggi (`26,35 dB`)**.
5. **Held-Out Evaluation, ONNX Export & Studio Serving:** Mengevaluasi champion sekali di `test` (`26,40 dB`), mengekspor ke `models/whiteboard_cleaner.onnx`, memverifikasi paritas numerik, dan menyajikannya lewat FastAPI + React Studio.

## 13. Dataset Sources dan Provenance

| Sumber Data | Identitas & Lokasi | Jumlah Berkas Digunakan | Status Penggunaan |
|---|---|---|---|
| **Scanned Docs VLM OCR (`scanned_docs_vlm_ocr`)** | Sumber Asli: [`suvroo/scanned-images-dataset-for-ocr-and-vlm-finetuning`](https://www.kaggle.com/datasets/suvroo/scanned-images-dataset-for-ocr-and-vlm-finetuning) (Tobacco-3482, 10 kelas: `ADVE`, `Email`, `Form`, `Letter`, `Memo`, `News`, `Note`, `Report`, `Resume`, `Scientific`) · Mirror: `loliwibu/day-62-dataset` | `1.664` gambar bersih unik | **Digunakan** (Training, Val, Test) |
| **Multitype Docs Real-Life 8k (`multitype_docs_reallife_8k`)** | Paket Kaggle: [`loliwibu/day-62-dataset`](https://www.kaggle.com/datasets/loliwibu/day-62-dataset) (`/kaggle/input/datasets/loliwibu/day-62-dataset/day62_whiteboard_cleaner/multitype_docs_reallife_8k`) — kategori: `document`, `form`, `invoice`, `real_life` | `688` gambar bersih unik | **Digunakan** (Training, Val, Test) |

- **Penyimpanan Lokal:** Folder `datasets/` **tidak disertakan di dalam repository Git**; seluruh inventaris dan audit tersimpan pada `reports/image_inventory_full.csv`, `reports/dataset_audit.json`, dan `reports/split_manifest.csv`.
- **Cara Memperoleh Kembali:** Unduh melalui Kaggle CLI: `kaggle datasets download -d loliwibu/day-62-dataset -p D:\datasets\day62 --unzip`. Detail lengkap tersedia pada [docs/id/dataset_provenance.md](docs/id/dataset_provenance.md).

## 14. Dataset Licensing dan Attribution

- **Status Lisensi Dataset Hulu:** **Belum terverifikasi secara formal di dalam berkas audit lokal** (*Not yet verified*). Pengelola repository wajib memeriksa kartu dataset pada halaman Kaggle [`loliwibu/day-62-dataset`](https://www.kaggle.com/datasets/loliwibu/day-62-dataset) sebelum menggunakan data mentah untuk keperluan komersial.
- **Kode Proyek ini:** Dilisensikan di bawah **MIT License** ([LICENSE](LICENSE)).

## 15. Dataset Discovery dan Audit

Berdasarkan `reports/dataset_audit.json`:

- **Total Gambar Ditemukan:** `7.747` berkas citra (`.jpg`, `.jpeg`, `.png`, `.webp`).
- **Sampel Bersih & Unik Digunakan:** **`2.352`** gambar (`0` berkas korup/terlalu kecil `< 64 px`, `4` duplikat biner MD5 dibuang).
- **Komposisi Sumber:** `scanned_docs_vlm_ocr` (`1.664` gambar / `70,75%`) dan `multitype_docs_reallife_8k` (`688` gambar / `29,25%`).

![Dataset Pairs Overview](assets/plots/01_dataset_pairs_overview.png)

*Gambar 1 (`assets/plots/01_dataset_pairs_overview.png`): Contoh pasangan degradasi sintetis (baris atas: bayangan, glare, noise, kompresi) vs citra target bersih (baris bawah) dari split latih.*

## 16. Label / Class Definitions

Tugas ini adalah **regresi citra-ke-citra (*image-to-image restoration*)**, bukan klasifikasi kelas diskret:
- **Input ($X$):** Citra RGB terdegradasi sintetis berukuran `(3, 256, 256)` bernilai `float32` dalam `[0.0, 1.0]`.
- **Target ($Y$):** Citra RGB bersih asli berukuran `(3, 256, 256)` bernilai `float32` dalam `[0.0, 1.0]`.

## 17. Data Cleaning dan Preprocessing

1. **Verifikasi Integritas:** Membuka setiap kandidat gambar dengan `PIL.Image.verify()`, memastikan dimensi $\ge 64 \times 64$ piksel, dan mengonversi ke ruang warna `RGB`.
2. **Preprocessing Model:** Resize `BICUBIC` ke `256x256`, transposisi HWC ke NCHW, normalisasi `/ 255.0` ke `[0.0, 1.0]`.
3. **Augmentasi Pelatihan:** Horizontal flip acak (`p = 0.5`) dan parameter degradasi acak pada setiap epoch latih; seed degradasi dikunci deterministik pada `val` dan `test`.

## 18. Dataset Split dan Sample Distribution

Pembagian berstrata berdasarkan `(source, category)` dengan `seed = 42` (`reports/split_summary.csv`):

| Split | `multitype_docs_reallife_8k` | `scanned_docs_vlm_ocr` | Total Gambar | Proporsi |
|---|---:|---:|---:|---:|
| **Train** | 481 | 1.165 | **1.646** | 70,0% |
| **Validation** | 103 | 250 | **353** | 15,0% |
| **Test (Held-Out)** | 104 | 249 | **353** | 15,0% |
| **Total** | **688** | **1.664** | **2.352** | **100,0%** |

## 19. Duplicate / Leakage Assessment

Berdasarkan `reports/leakage_audit.json`:
- **Deduplikasi MD5:** `4` duplikat biner eksak dibuang sebelum pembagian data (`md5_deduplicated: true`).
- **Isolasi Split:** Himpunan indeks `train`, `val`, dan `test` terverifikasi saling lepas (*disjoint*).
- **Keterbatasan Audit:** Pemeriksaan menggunakan MD5 biner eksak; halaman dokumen dengan tata letak hampir identik (*near-duplicate*) belum dikelompokkan dengan *perceptual hash*.

## 20. Model Architecture

- **Champion (`UNetCleaner`, `base = 24`):** U-Net 3-tingkat dengan `ConvBlock` (`Conv3x3 -> BatchNorm -> SiLU` x2), *max-pooling* encoder, `ConvTranspose2d` decoder dengan *skip connections*, dan koneksi residual global: $\hat{Y} = \text{clamp}(X + f_\theta(X), 0, 1)$.
- **Pembanding Neural (`TinyResCNN`, `ch = 32`):** CNN residual dangkal 4-blok konvolusi tanpa *downsampling* multi-skala.
- **Pembanding Klasik (`classical_cv_cleaner`):** Estimasi latar belakang per kanal warna via `cv2.dilate(7x7)` + `cv2.medianBlur(21)` lalu normalisasi pembagian `255 * img / bg`.

## 21. Experiment Design dan Baseline

- **Baseline:** `identity_degraded` (tanpa pembersihan) dan `classical_cv_cleaner` (OpenCV non-neural).
- **Metrik Utama Seleksi:** **Validation PSNR (dB)** (lebih tinggi lebih baik), didukung oleh **SSIM**, **MAE (L1)**, dan **Ink Dice** (kesamaan mask tinta Otsu antara prediksi dan target).

## 22. Training Configuration

Berdasarkan `reports/experiment_config.json` (Kaggle `Tesla T4 15 GB`, Python `3.13.16`, PyTorch `2.11.0+cu130`):
- **Seed:** `42` · **Resolusi:** `256x256` · **Batch Size:** `16` · **Epochs:** `15` · **Patience:** `5`
- **Optimizer & Scheduler:** `AdamW(lr = 1.5e-3, weight_decay = 1e-4)` + `CosineAnnealingLR` + `torch.amp` mixed precision.
- **Loss Function:** $\mathcal{L} = \mathcal{L}_1(\hat{Y}, Y) + 0.25 \cdot \mathcal{L}_{\text{grad}}(\hat{Y}, Y)$ untuk menjaga ketajaman tepi tinta.

## 23. Champion Model Selection Logic

Model neural dengan **Validation PSNR (dB) tertinggi** dikunci sebagai champion sebelum menyentuh split `test` (`reports/validation_selection.json`).

## 24. Validation Metrics

Hasil perbandingan seluruh kandidat pada split **Validation (`n = 353`)** dari `reports/validation_comparison.csv`:

| Model | Neural | Val PSNR (dB) | Val SSIM | Val MAE | Val Ink Dice |
|---|---:|---:|---:|---:|---:|
| `identity_degraded` | Tidak | 11,11 | 0,7013 | 0,2660 | 0,4404 |
| `classical_cv_cleaner` | Tidak | 20,94 | 0,7178 | 0,0873 | 0,7972 |
| `tiny_res_cnn` | Ya | 25,79 | 0,9065 | 0,0298 | 0,8459 |
| **`unet_cleaner` (Champion)** | **Ya** | **26,35** | **0,9117** | **0,0277** | **0,8589** |

![Learning Curves](assets/plots/02_learning_curves.png)

*Gambar 2 (`assets/plots/02_learning_curves.png`): Kurva penurunan training loss (kiri) dan perkembangan Validation PSNR (kanan) sepanjang 15 epoch dibandingkan garis baseline OpenCV (`20,94 dB`) dan input terdegradasi (`11,11 dB`).*

## 25. Final Held-Out Test Metrics

Evaluasi akhir dilakukan **satu kali** menggunakan `unet_cleaner` pada split **Held-Out Test (`n = 353`)** dari `reports/test_metrics.json`:

| Metrik Evaluasi | Nilai Held-Out Test | Catatan / Interval Kepercayaan |
|---|---:|---|
| **Test PSNR (Primary)** | **`26,40 dB`** | **95% Bootstrap CI (500 resamples): `25,90 – 26,87 dB`** |
| **Test SSIM** | **`0,9141`** | Kesamaan struktural rata-rata terhadap target bersih |
| **Test Ink Dice** | **`0,8616`** | Kesamaan mask tinta Otsu prediksi vs ground truth |
| **Mean PSNR Gain** | **`+15,24 dB`** | Kenaikan rata-rata di atas input terdegradasi |

![Held-Out Test Evaluation](assets/plots/03_test_evaluation.png)

*Gambar 3 (`assets/plots/03_test_evaluation.png`): Distribusi PSNR pada test set (kiri: Degraded vs Classical CV vs UNetCleaner) dan histogram kenaikan PSNR per gambar (kanan, rata-rata `+15,24 dB`).*

## 26. Per-Class Metrics dan Confusion Matrix

Karena ini merupakan tugas restorasi piksel (bukan klasifikasi kelas), evaluasi terperinci dilakukan berdasarkan **sumber dataset** (`reports/test_by_source.csv`; matriks konfusi tidak berlaku):

| Sumber Dataset | Degraded PSNR | Classical CV PSNR | Champion AI PSNR | Champion SSIM | Champion Ink Dice |
|---|---:|---:|---:|---:|---:|
| `multitype_docs_reallife_8k` (`n=104`) | 12,29 dB | 19,53 dB | **24,85 dB** | 0,8746 | 0,8423 |
| `scanned_docs_vlm_ocr` (`n=249`) | 10,68 dB | 21,30 dB | **27,05 dB** | 0,9305 | 0,8697 |

## 27. Error Analysis dan Results Interpretation

- **Keunggulan Multi-Skala U-Net:** `unet_cleaner` mengungguli `tiny_res_cnn` (`+0,56 dB` di validasi) karena *encoder-decoder* mampu menangkap gradien bayangan berskala luas (*low-frequency illumination*), sedangkan *skip connections* dan *edge gradient loss* mempertahankan goresan teks halus.
- **Perbedaan Antar-Sumber:** Dokumen pindai (`scanned_docs_vlm_ocr`, `27,05 dB`) pulih lebih tinggi dibanding foto dokumen nyata (`multitype_docs_reallife_8k`, `24,85 dB`) karena foto dunia nyata sudah memiliki tekstur kertas dan variasi pencahayaan bawaan sebelum degradasi sintetis diterapkan.

![Before After Grid](assets/examples/test_before_after_grid.png)

*Gambar 4 (`assets/examples/test_before_after_grid.png`): Perbandingan visual nyata 6 sampel held-out test dari kiri ke kanan: Degraded Input, Classical OpenCV, Champion `unet_cleaner`, dan Clean Ground Truth.*

## 28. Model Artifacts dan Inference Contracts

Seluruh artefak model berada di `models/` dan checksum SHA-256 lengkapnya tercatat otomatis pada `reports/artifact_manifest.json`:

| Berkas | Format | Peran | Verifikasi Checksum |
|---|---|---|---|
| `models/whiteboard_cleaner.onnx` | ONNX Opset 17 | Model inferensi CPU utama (`diff = 5.96e-07`, `54,6 ms` CPU) | Tercatat di `reports/artifact_manifest.json` |
| `models/unet_cleaner.pt` | PyTorch `state_dict` | Bobot champion `UNetCleaner` | Tercatat di `reports/artifact_manifest.json` |
| `models/tiny_res_cnn.pt` | PyTorch `state_dict` | Bobot pembanding `TinyResCNN` | Tercatat di `reports/artifact_manifest.json` |
| `models/model_metadata.json` | JSON | Kontrak input/output & hasil validasi ONNX | Tercatat di `reports/artifact_manifest.json` |

- **Kontrak Tensor ONNX:** Input `degraded_image` (`float32`, `[batch, 3, 256, 256]`, `[0, 1]`) -> Output `cleaned_image` (`float32`, `[batch, 3, 256, 256]`, `[0, 1]`).

## 29. Backend dan API Capabilities

Backend modular berada di `backend/app/`:

| Method | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/health` | Status kesiapan ONNX Runtime dan resolusi input (`256`) |
| `GET` | `/api/metrics` | Mengembalikan metadata model, `validation_models`, `test_metrics`, dan `test_by_source` |
| `GET` | `/api/demo-sample` | Menghasilkan gambar papan tulis kuliah sintetis terdegradasi untuk uji cepat 1-klik |
| `POST` | `/api/clean` | Menjalankan mode `onnx_unet`, `classical_cv`, atau `compare_both` + *post-processing* (CLAHE, Unsharp, Otsu) dan mengembalikan gambar hasil, *residual heatmap*, statistik 32-bin histogram, dan rincian latensi CPU |

## 30. Frontend dan User Workflow

Antarmuka **Whiteboard Cleaner Studio** (`frontend/src/`) mengadopsi tata letak 3-kolom *imaging workbench*:
1. **Control Rail (Kiri):** Unggah foto (drag-and-drop) atau klik *Load Demo Board*, pilih mesin restorasi (`Dual Compare`, `UNetCleaner ONNX`, atau `Classical OpenCV`), lalu atur slider CLAHE, Unsharp Mask, dan Otsu Binarize.
2. **Interactive Canvas (Tengah):** Geser tirai *Split Curtain* (`Before vs After`), beralih ke *Side-by-Side*, *Residual Heatmap*, atau *AI vs OpenCV*, atur zoom (`75%–200%`), dan unduh hasil via tombol **Export PNG**.
3. **Telemetry Rail (Kanan):** Inspeksi *Illumination Uniformity*, *Laplacian Sharpness*, grafik **Luminance Distribution** (*Before vs After*), rincian latensi CPU (`PRE / ONNX / POST`), grafik **Validation Benchmark**, serta riwayat *Session Captures*.

> **Catatan Screenshot Aplikasi:** Simpan tangkapan layar aplikasi *live* ke `assets/screenshots/live_demo_studio.png` agar dapat ditampilkan langsung pada README ini.

## 31. Repository Structure Aktual

```text
whiteboard-cleaner/
├── README.md
├── AGENTS.md
├── LICENSE
├── .gitignore
├── .env.example
├── notebooks/
│   ├── README.md
│   └── day62_whiteboard_cleaner.ipynb
├── models/
│   ├── README.md
│   ├── whiteboard_cleaner.onnx
│   ├── unet_cleaner.pt
│   ├── tiny_res_cnn.pt
│   └── model_metadata.json
├── reports/
│   ├── README.md
│   └── (*.json, *.csv)
├── assets/
│   ├── README.md
│   ├── plots/
│   ├── examples/
│   ├── screenshots/
│   └── diagrams/
├── backend/
│   ├── README.md
│   ├── AGENTS.md
│   ├── requirements.txt
│   ├── app/
│   └── tests/
├── frontend/
│   ├── README.md
│   ├── AGENTS.md
│   ├── package.json
│   └── src/
├── docs/
│   ├── README.md
│   ├── id/
│   └── en/
└── scripts/
    ├── README.md
    └── verify_repo.py
```

## 32. Hardware / Software Requirements

- **Inferensi Lokal (Aplikasi Web):** CPU modern, RAM minimal 2 GB, Python `3.10+` (`3.11.9` terverifikasi), Node.js `18+`. Tanpa GPU.
- **Pelatihan Ulang Notebook:** GPU NVIDIA minimal 8 GB VRAM (terverifikasi pada Kaggle `Tesla T4 15 GB`), PyTorch `2.11+`.

## 33. Installation dan Environment Setup

```powershell
git clone https://github.com/MENSTRUE/whiteboard-cleaner.git
Set-Location whiteboard-cleaner
pip install -r backend\requirements.txt
Set-Location frontend
npm install
Set-Location ..
```

## 34. How to Run dan Example Commands

```powershell
# 1. Build frontend ke frontend/dist/ (agar langsung dilayani FastAPI di port 8000)
Set-Location frontend
npm run build
Set-Location ..

# 2. Jalankan FastAPI + ONNX CPU
$env:PYTHONPATH = "$PWD\backend"
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

Buka `http://127.0.0.1:8000` di browser (atau jalankan `npm run dev` di terminal kedua untuk mode dev pada `http://localhost:5173`).

## 35. End-to-End Testing

```powershell
python scripts\verify_repo.py
pytest backend\tests -v
```

## 36. Reproducibility dan Experiment Lineage

Seluruh eksperimen dikunci pada `seed = 42` (`notebooks/day62_whiteboard_cleaner.ipynb`) dengan manifest SHA-256 pada `reports/artifact_manifest.json`. Lihat [docs/id/reproducibility.md](docs/id/reproducibility.md) untuk panduan pemulihan dan verifikasi hash.

## 37. Deployment Readiness dan Guidance

- **Status:** Prototipe riset fungsional siap deploy internal (*single-node CPU*).
- Panduan lengkap tersedia pada [docs/id/deployment.md](docs/id/deployment.md) dan [docs/en/deployment.md](docs/en/deployment.md).

## 38. Security, Privacy, dan Data Handling

- Gambar yang diunggah didekode sementara di RAM (`io.BytesIO`), diproses secara lokal oleh ONNX Runtime, dan tidak pernah ditulis ke disk server.

## 39. Known Limitations

1. **Resolusi Input Tetap (`256x256`):** Foto dokumen A4 beresolusi tinggi yang di-resize ke `256x256` lalu diperbesar kembali dapat mengalami pelembutan pada teks berukuran sangat kecil.
2. **Evaluasi Degradasi Sintetis:** Metrik PSNR/SSIM/Ink Dice diukur pada degradasi sintetis, bukan pasangan foto papan tulis fisik nyata.
3. **Tanpa Deskewing & OCR:** Belum mencakup koreksi perspektif 4-sudut maupun ekstraksi teks OCR.

## 40. Claim Boundaries

- **Terverifikasi:** Restorasi degradasi sintetis (`Test PSNR = 26,40 dB`, `SSIM = 0,9141`, `Ink Dice = 0,8616`), ekspor ONNX valid (`diff = 5.96e-07`), backend FastAPI + telemetri, dan antarmuka React Studio yang berjalan lokal.
- **Tidak Diklaim:** Evaluasi pasangan papan tulis fisik ruang kelas, koreksi perspektif 4-sudut, atau kesiapan produksi skala besar multi-tenant.

## 41. Roadmap dan Improvement Priorities

- **P1 (Prioritas Tinggi):** Implementasi *tiled patch inference* (`256x256` dengan *overlap blending*) untuk menjaga ketajaman teks pada foto resolusi tinggi.
- **P2 (Prioritas Menengah):** Integrasi deteksi tepi papan tulis dan koreksi perspektif 4-sudut (*homography*).
- **P3 (Prioritas Lanjutan):** Ekspor multi-halaman ke PDF dan integrasi OCR opsional.

## 42. Troubleshooting

- **`ModuleNotFoundError: No module named 'app'`:** Pastikan `$env:PYTHONPATH = "$PWD\backend"` sudah diatur sebelum menjalankan `uvicorn app.main:app`.
- **`FileNotFoundError: reports\test_metrics.json`:** Pastikan arsip `day62_whiteboard_cleaner_artifacts.zip` dari Kaggle sudah diekstrak ke root repository.

## 43. FAQ

- **Apakah perlu melatih ulang model untuk menjalankan aplikasi?** Tidak. `models/whiteboard_cleaner.onnx` sudah disertakan dan langsung siap pakai di CPU.
- **Mengapa teks kecil terlihat sedikit halus?** Karena jaringan ONNX memproses pada `256x256`; gunakan slider **Ink Unsharp Mask** atau aktifkan **Otsu Ink Binarization** di panel kiri untuk mempertajam teks.

## 44. License dan Third-Party Attribution

- Kode sumber dan dokumentasi proyek ini dilisensikan di bawah **MIT License** ([LICENSE](LICENSE)).

## 45. References dan Additional Documentation

- **Referensi Ilmiah:** Ronneberger, O., Fischer, P., & Brox, T. (2015). *U-Net: Convolutional Networks for Biomedical Image Segmentation*. MICCAI.
- **Indeks Dokumentasi Detail Bilingual:**
  - **Bahasa Indonesia (`docs/id/`):** [README](docs/id/README.md) · [Dataset Provenance](docs/id/dataset_provenance.md) · [Methodology](docs/id/methodology.md) · [Experiments](docs/id/experiments.md) · [Model Card](docs/id/model_card.md) · [Evaluation](docs/id/evaluation.md) · [Architecture](docs/id/architecture.md) · [Reproducibility](docs/id/reproducibility.md) · [Deployment](docs/id/deployment.md) · [Limitations](docs/id/limitations.md) · [Troubleshooting](docs/id/troubleshooting.md)
  - **English (`docs/en/`):** [README](docs/en/README.md) · [Dataset Provenance](docs/en/dataset_provenance.md) · [Methodology](docs/en/methodology.md) · [Experiments](docs/en/experiments.md) · [Model Card](docs/en/model_card.md) · [Evaluation](docs/en/evaluation.md) · [Architecture](docs/en/architecture.md) · [Reproducibility](docs/en/reproducibility.md) · [Deployment](docs/en/deployment.md) · [Limitations](docs/en/limitations.md) · [Troubleshooting](docs/en/troubleshooting.md)

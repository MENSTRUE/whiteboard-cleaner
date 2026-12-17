# Arsitektur Sistem — Whiteboard Cleaner (Day 62)
1. **Input Gambar:** Pengguna mengunggah foto papan tulis/dokumen via React UI atau `POST /api/clean`.
2. **Preprocessing:** Gambar diubah ukurannya ke `256x256` RGB (`float32` dalam `[0.0, 1.0]`, NCHW).
3. **ONNX Inference:** `models/whiteboard_cleaner.onnx` (`unet_cleaner`) dijalankan secara lokal di CPU (`CPUExecutionProvider`).
4. **Post-Processing Opsional:** Penguatan kontras (*unsharp/CLAHE*) atau binarisasi tinta (*Otsu/adaptive*), lalu dikembalikan ke resolusi asli untuk pratinjau *before-after slider* dan unduhan PNG.

# System Architecture — Whiteboard Cleaner (Day 62)
1. **Image Ingestion:** Users upload a whiteboard or document photo via the React UI or `POST /api/clean`.
2. **Preprocessing:** Images are resized to `256x256` RGB (`float32` in `[0.0, 1.0]`, NCHW).
3. **ONNX Inference:** `models/whiteboard_cleaner.onnx` (`unet_cleaner`) executes locally on CPU via `CPUExecutionProvider`.
4. **Optional Post-Processing:** Contrast enhancement or ink binarization, resized back to original dimensions for interactive before-after comparison and PNG download.

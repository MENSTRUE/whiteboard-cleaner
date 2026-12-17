# Models — Model Registry & Inference Contract

| File | Format | Role | Integrity |
|---|---|---|---|
| `whiteboard_cleaner.onnx` | ONNX Opset 17 | Primary CPU inference model (`unet_cleaner`, `diff = 5.96e-07`, `54.6 ms` CPU) | Verify SHA-256 against `reports/artifact_manifest.json` |
| `unet_cleaner.pt` | PyTorch `state_dict` | Champion residual U-Net weights (`base=24`) | Verify SHA-256 against `reports/artifact_manifest.json` |
| `tiny_res_cnn.pt` | PyTorch `state_dict` | Baseline neural comparator (`ch=32`) | Verify SHA-256 against `reports/artifact_manifest.json` |
| `model_metadata.json` | JSON | Tensor shapes, value ranges, and ONNX validation record | Verify SHA-256 against `reports/artifact_manifest.json` |

## Inference Recipe
1. Resize RGB image to `256x256` (`BICUBIC`), transpose to NCHW `(1, 3, 256, 256)`, and scale to `float32` in `[0.0, 1.0]`.
2. Run `onnxruntime.InferenceSession("models/whiteboard_cleaner.onnx", providers=["CPUExecutionProvider"])` with input `"degraded_image"` -> output `"cleaned_image"`.
3. Clip to `[0.0, 1.0]`, scale to `uint8`, and resize back to original resolution (with optional CLAHE, Unsharp Mask, or Otsu Binarization).

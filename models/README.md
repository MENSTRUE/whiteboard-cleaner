# Models
- `whiteboard_cleaner.onnx`: Champion `unet_cleaner` exported to ONNX opset 17 (`input: degraded_image [batch, 3, 256, 256] float32`, `output: cleaned_image [batch, 3, 256, 256] float32`, `max_abs_diff = 5.96e-07`, `54.6 ms` CPU).
- `unet_cleaner.pt` & `tiny_res_cnn.pt`: PyTorch state dicts saved from Kaggle training.
- `model_metadata.json`: Input/output ranges and ONNX validation metrics.

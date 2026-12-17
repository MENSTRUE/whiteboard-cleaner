import base64
import io
import time
from typing import Dict, Optional

import cv2
import numpy as np
import onnxruntime as ort
from PIL import Image

from app.core.config import IMG_SIZE, MODEL_PATH


class OnnxWhiteboardCleaner:
    def __init__(self) -> None:
        self._session: Optional[ort.InferenceSession] = None
        self._input_name: str = "degraded_image"

    def is_loaded(self) -> bool:
        return self._session is not None or MODEL_PATH.exists()

    def _get_session(self) -> ort.InferenceSession:
        if self._session is None:
            if not MODEL_PATH.exists():
                raise FileNotFoundError(f"ONNX model not found at {MODEL_PATH}")
            self._session = ort.InferenceSession(str(MODEL_PATH), providers=["CPUExecutionProvider"])
            self._input_name = self._session.get_inputs()[0].name
        return self._session

    @staticmethod
    def _classical_cv_clean(rgb_u8: np.ndarray) -> np.ndarray:
        planes = cv2.split(rgb_u8)
        out_planes = []
        for ch in planes:
            dil = cv2.dilate(ch, np.ones((7, 7), np.uint8))
            bg = cv2.medianBlur(dil, 21)
            norm = 255.0 * (ch.astype(np.float32) / np.maximum(bg.astype(np.float32), 1.0))
            out_planes.append(np.clip(norm, 0, 255).astype(np.uint8))
        return cv2.merge(out_planes)

    @staticmethod
    def _to_b64_png(rgb_u8: np.ndarray) -> str:
        buf = io.BytesIO()
        Image.fromarray(rgb_u8).save(buf, format="PNG")
        return "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode("utf-8")

    def clean(
        self,
        rgb_u8: np.ndarray,
        mode: str = "onnx_unet",
        enhance_contrast: bool = False,
        binarize: bool = False,
    ) -> Dict:
        t0 = time.perf_counter()
        orig_h, orig_w = rgb_u8.shape[:2]

        if mode == "classical_cv":
            cleaned_u8 = self._classical_cv_clean(rgb_u8)
        else:
            sess = self._get_session()
            resized = cv2.resize(rgb_u8, (IMG_SIZE, IMG_SIZE), interpolation=cv2.INTER_CUBIC)
            blob = np.expand_dims(resized.transpose(2, 0, 1).astype(np.float32) / 255.0, axis=0)
            out = sess.run(None, {self._input_name: blob})[0][0]
            out_hwc = np.clip(out.transpose(1, 2, 0), 0.0, 1.0)
            out_u8_small = (out_hwc * 255.0).round().astype(np.uint8)
            cleaned_u8 = cv2.resize(out_u8_small, (orig_w, orig_h), interpolation=cv2.INTER_CUBIC)

        if enhance_contrast:
            lab = cv2.cvtColor(cleaned_u8, cv2.COLOR_RGB2LAB)
            l_ch, a_ch, b_ch = cv2.split(lab)
            clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
            l_enh = clahe.apply(l_ch)
            cleaned_u8 = cv2.cvtColor(cv2.merge([l_enh, a_ch, b_ch]), cv2.COLOR_LAB2RGB)

        if binarize:
            gray = cv2.cvtColor(cleaned_u8, cv2.COLOR_RGB2GRAY)
            _, bw = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
            cleaned_u8 = cv2.cvtColor(bw, cv2.COLOR_GRAY2RGB)

        latency_ms = round((time.perf_counter() - t0) * 1000.0, 2)
        return dict(
            mode=mode,
            binarize=binarize,
            enhance_contrast=enhance_contrast,
            orig_width=int(orig_w),
            orig_height=int(orig_h),
            latency_ms=latency_ms,
            original_image_b64=self._to_b64_png(rgb_u8),
            cleaned_image_b64=self._to_b64_png(cleaned_u8),
        )


cleaner = OnnxWhiteboardCleaner()

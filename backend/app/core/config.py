import os
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parents[3]
MODEL_PATH = Path(os.getenv("MODEL_PATH", ROOT_DIR / "models" / "whiteboard_cleaner.onnx"))
METADATA_PATH = Path(os.getenv("METADATA_PATH", ROOT_DIR / "models" / "model_metadata.json"))
TEST_METRICS_PATH = ROOT_DIR / "reports" / "test_metrics.json"
VAL_COMPARISON_PATH = ROOT_DIR / "reports" / "validation_comparison.csv"

IMG_SIZE = int(os.getenv("IMG_SIZE", "256"))
CORS_ORIGINS = [o.strip() for o in os.getenv("CORS_ORIGINS", "*").split(",") if o.strip()]

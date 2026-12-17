import json
from typing import Dict

from app.core.config import METADATA_PATH, TEST_METRICS_PATH, VAL_COMPARISON_PATH


class CleanerService:
    @staticmethod
    def get_benchmark_reports() -> Dict:
        meta = json.loads(METADATA_PATH.read_text(encoding="utf-8")) if METADATA_PATH.exists() else {}
        test_m = json.loads(TEST_METRICS_PATH.read_text(encoding="utf-8")) if TEST_METRICS_PATH.exists() else {}
        val_csv = VAL_COMPARISON_PATH.read_text(encoding="utf-8") if VAL_COMPARISON_PATH.exists() else ""
        return dict(metadata=meta, test_metrics=test_m, validation_csv=val_csv)


cleaner_service = CleanerService()

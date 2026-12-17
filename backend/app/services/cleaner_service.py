import csv
import io
import json
from typing import Dict, List

from app.core.config import METADATA_PATH, ROOT_DIR, TEST_METRICS_PATH, VAL_COMPARISON_PATH

TEST_BY_SOURCE_PATH = ROOT_DIR / "reports" / "test_by_source.csv"


class CleanerService:
    @staticmethod
    def _parse_csv(path) -> List[Dict]:
        if not path.exists():
            return []
        text = path.read_text(encoding="utf-8")
        return list(csv.DictReader(io.StringIO(text)))

    @classmethod
    def get_benchmark_reports(cls) -> Dict:
        meta = json.loads(METADATA_PATH.read_text(encoding="utf-8")) if METADATA_PATH.exists() else {}
        test_m = json.loads(TEST_METRICS_PATH.read_text(encoding="utf-8")) if TEST_METRICS_PATH.exists() else {}

        val_models = []
        for row in cls._parse_csv(VAL_COMPARISON_PATH):
            val_models.append(
                dict(
                    model=row["model"],
                    is_neural=str(row.get("is_neural", "")).lower() == "true",
                    psnr=round(float(row["psnr"]), 2),
                    ssim=round(float(row["ssim"]), 4),
                    mae=round(float(row["mae"]), 4),
                    ink_dice=round(float(row["ink_dice"]), 4),
                )
            )

        by_source = []
        for row in cls._parse_csv(TEST_BY_SOURCE_PATH):
            by_source.append(
                dict(
                    source=row["source"],
                    id_psnr=round(float(row["id_psnr"]), 2),
                    cv_psnr=round(float(row["cv_psnr"]), 2),
                    ai_psnr=round(float(row["ai_psnr"]), 2),
                    ai_ssim=round(float(row["ai_ssim"]), 4),
                    ai_ink_dice=round(float(row["ai_ink_dice"]), 4),
                )
            )

        return dict(
            metadata=meta,
            test_metrics=test_m,
            validation_models=val_models,
            test_by_source=by_source,
        )


cleaner_service = CleanerService()

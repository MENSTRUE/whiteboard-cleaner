# Dataset Provenance & Audit

## 1. Original Sources & Links
All training and evaluation data come from Kaggle package **[`loliwibu/day-62-dataset`](https://www.kaggle.com/datasets/loliwibu/day-62-dataset)** (`/kaggle/input/datasets/loliwibu/day-62-dataset/day62_whiteboard_cleaner`), comprising two subsets:
1. **`scanned_docs_vlm_ocr/dataset`:** Scanned documents across 10 categories (`ADVE`, `Email`, `Form`, `Letter`, `Memo`, `News`, `Note`, `Report`, `Resume`, `Scientific`) — **`1,664`** clean images used.
2. **`multitype_docs_reallife_8k`:** Real-life document photographs across 4 categories (`document`, `form`, `invoice`, `real_life`) — **`688`** clean images used.

## 2. Audit Summary (`reports/dataset_audit.json`)
- **Total Discovered:** `7,747` image files.
- **Clean & Unique Used:** `2,352` images (`0` corrupt/too-small, `4` exact MD5 duplicates removed).

## 3. Licensing Status
- **Not yet formally verified:** Upstream dataset license terms for `scanned_docs_vlm_ocr` and `multitype_docs_reallife_8k` are not recorded inside `reports/dataset_audit.json`. Users must inspect the Kaggle dataset page [`loliwibu/day-62-dataset`](https://www.kaggle.com/datasets/loliwibu/day-62-dataset) prior to commercial use.

## 4. Re-Acquiring the Dataset
```powershell
pip install kaggle
kaggle datasets download -d loliwibu/day-62-dataset -p D:\datasets\day62 --unzip
```

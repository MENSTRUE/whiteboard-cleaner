# Dataset Provenance & Audit

## 1. Original Upstream Sources & Kaggle Mirror
All training and evaluation data for Day 62 come from two document image collections bundled in Kaggle mirror `loliwibu/day-62-dataset` (`/kaggle/input/datasets/loliwibu/day-62-dataset/day62_whiteboard_cleaner`):

1. **`scanned_docs_vlm_ocr/dataset` (`1,664` clean images used):**
   - **Original Public Source (Kaggle):** *Scanned Images Dataset for OCR and VLM finetuning* by `suvroo` — [https://www.kaggle.com/datasets/suvroo/scanned-images-dataset-for-ocr-and-vlm-finetuning](https://www.kaggle.com/datasets/suvroo/scanned-images-dataset-for-ocr-and-vlm-finetuning)
   - **Hugging Face Mirror (FiftyOne Port):** [https://huggingface.co/datasets/prabhats0605/scanned-images-dataset-for-ocr-and-vlm-finetuning](https://huggingface.co/datasets/prabhats0605/scanned-images-dataset-for-ocr-and-vlm-finetuning)
   - **Upstream Academic Benchmark:** **Tobacco-3482** (`3,482` scanned document images across the exact 10 categories: `ADVE`, `Email`, `Form`, `Letter`, `Memo`, `News`, `Note`, `Report`, `Resume`, `Scientific`).
2. **`multitype_docs_reallife_8k` (`688` clean images used):**
   - **Category Structure:** 4 real-life document photo categories (`document`, `form`, `invoice`, `real_life`).
   - **Upstream URL Status:** **Not yet publicly verified** (folder slug is not directly indexed on public portals; currently re-acquirable via the Kaggle mirror bundle [`loliwibu/day-62-dataset`](https://www.kaggle.com/datasets/loliwibu/day-62-dataset)).

## 2. Audit Summary (`reports/dataset_audit.json`)
- **Total Discovered:** `7,747` image files.
- **Clean & Unique Used:** `2,352` images (`0` corrupt/too-small `< 64 px`, `4` exact MD5 duplicates removed).

## 3. Licensing & Data Privacy Notice
- **Tobacco-3482 / `scanned_docs_vlm_ocr`:** Historical scanned documents intended for OCR, document classification, and VLM research; may contain legacy names, addresses, or correspondence and should be restricted to research/non-commercial use.
- **`multitype_docs_reallife_8k`:** Upstream license **not yet formally verified**; verify the dataset card before any commercial deployment.

## 4. Re-Acquiring the Dataset
- **Download original `scanned_docs_vlm_ocr` via Kaggle CLI:**
  ```powershell
  kaggle datasets download -d suvroo/scanned-images-dataset-for-ocr-and-vlm-finetuning -p D:\datasets\day62\scanned_docs_vlm_ocr --unzip
  ```
- **Download full experiment bundle (matches notebook lineage):**
  ```powershell
  kaggle datasets download -d loliwibu/day-62-dataset -p D:\datasets\day62 --unzip
  ```

# Asal-Usul & Audit Dataset (`Dataset Provenance`)

## 1. Sumber Data Asli (Upstream) & Paket Mirror Kaggle
Seluruh data pelatihan dan evaluasi pada Day 62 berasal dari dua koleksi citra dokumen yang dibundel pada mirror Kaggle `loliwibu/day-62-dataset` (`/kaggle/input/datasets/loliwibu/day-62-dataset/day62_whiteboard_cleaner`):

1. **`scanned_docs_vlm_ocr/dataset` (`1.664` gambar bersih digunakan):**
   - **Sumber Asli Publik (Kaggle):** *Scanned Images Dataset for OCR and VLM finetuning* oleh `suvroo` — [https://www.kaggle.com/datasets/suvroo/scanned-images-dataset-for-ocr-and-vlm-finetuning](https://www.kaggle.com/datasets/suvroo/scanned-images-dataset-for-ocr-and-vlm-finetuning)
   - **Mirror Hugging Face (FiftyOne Port):** [https://huggingface.co/datasets/prabhats0605/scanned-images-dataset-for-ocr-and-vlm-finetuning](https://huggingface.co/datasets/prabhats0605/scanned-images-dataset-for-ocr-and-vlm-finetuning)
   - **Akar Benchmark Ilmiah:** **Tobacco-3482** (`3.482` citra dokumen pindai lintas 10 kategori identik: `ADVE`, `Email`, `Form`, `Letter`, `Memo`, `News`, `Note`, `Report`, `Resume`, `Scientific`).
2. **`multitype_docs_reallife_8k` (`688` gambar bersih digunakan):**
   - **Struktur Kategori:** 4 kategori foto dokumen dunia nyata (`document`, `form`, `invoice`, `real_life`).
   - **Status Tautan Sumber Hulu:** **Belum terverifikasi secara publik** (*Not yet verified* — nama folder tidak terindeks langsung di publik; saat ini dapat diperoleh kembali melalui bundel mirror Kaggle [`loliwibu/day-62-dataset`](https://www.kaggle.com/datasets/loliwibu/day-62-dataset)).

## 2. Hasil Audit (`reports/dataset_audit.json`)
- **Total Ditemukan:** `7.747` berkas citra.
- **Bersih & Unik Digunakan:** `2.352` gambar (`0` korup/terlalu kecil `< 64 px`, `4` duplikat biner MD5 dibuang).

## 3. Status Lisensi & Peringatan Privasi Data
- **Tobacco-3482 / `scanned_docs_vlm_ocr`:** Berisi dokumen pindai historis untuk penelitian OCR, klasifikasi dokumen, dan VLM; dapat memuat nama, alamat, atau korespondensi lama sehingga ditujukan untuk keperluan riset non-komersial.
- **`multitype_docs_reallife_8k`:** Lisensi hulu **belum terverifikasi secara formal**; periksa kartu dataset pada sumber pengunduhan sebelum penggunaan komersial.

## 4. Cara Memperoleh Kembali Dataset
- **Mengunduh sumber asli `scanned_docs_vlm_ocr` via Kaggle CLI:**
  ```powershell
  kaggle datasets download -d suvroo/scanned-images-dataset-for-ocr-and-vlm-finetuning -p D:\datasets\day62\scanned_docs_vlm_ocr --unzip
  ```
- **Mengunduh bundel lengkap (identik dengan notebook eksperimen):**
  ```powershell
  kaggle datasets download -d loliwibu/day-62-dataset -p D:\datasets\day62 --unzip
  ```

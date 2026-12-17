# Asal-Usul & Audit Dataset (`Dataset Provenance`)

## 1. Sumber Data & Tautan Asli
Seluruh data pelatihan dan evaluasi berasal dari paket Kaggle **[`loliwibu/day-62-dataset`](https://www.kaggle.com/datasets/loliwibu/day-62-dataset)** (path internal `/kaggle/input/datasets/loliwibu/day-62-dataset/day62_whiteboard_cleaner`), yang terdiri dari dua sub-koleksi:
1. **`scanned_docs_vlm_ocr/dataset`:** Dokumen pindai lintas 10 kategori (`ADVE`, `Email`, `Form`, `Letter`, `Memo`, `News`, `Note`, `Report`, `Resume`, `Scientific`) — **`1.664`** gambar bersih digunakan.
2. **`multitype_docs_reallife_8k`:** Foto dokumen kehidupan nyata lintas 4 kategori (`document`, `form`, `invoice`, `real_life`) — **`688`** gambar bersih digunakan.

## 2. Hasil Audit (`reports/dataset_audit.json`)
- **Total Ditemukan:** `7.747` berkas citra.
- **Bersih & Unik Digunakan:** `2.352` gambar (`0` korup/terlalu kecil, `4` duplikat biner MD5 dibuang).

## 3. Status Lisensi
- **Belum terverifikasi secara formal:** Metadata lisensi hulu untuk `scanned_docs_vlm_ocr` dan `multitype_docs_reallife_8k` tidak tercatat di `reports/dataset_audit.json`. Pengguna wajib memeriksa halaman Kaggle [`loliwibu/day-62-dataset`](https://www.kaggle.com/datasets/loliwibu/day-62-dataset) sebelum penggunaan komersial.

## 4. Cara Memperoleh Kembali Dataset
```powershell
pip install kaggle
kaggle datasets download -d loliwibu/day-62-dataset -p D:\datasets\day62 --unzip
```

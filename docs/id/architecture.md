# Arsitektur Sistem & Kontrak API

- **Frontend (`frontend/src/`):** 3-kolom *Imaging Workbench* (`ControlRail`, `InteractiveCanvas` dengan *Split Curtain*, *Side-by-Side*, *Residual Heatmap*, dan *AI vs OpenCV*, serta `TelemetryRail` dengan grafik SVG 32-bin Luminance Histogram & Validation Benchmark).
- **Backend (`backend/app/`):** FastAPI modular dengan `OnnxWhiteboardCleaner` (`CPUExecutionProvider`), generator *residual heatmap* (`COLORMAP_INFERNO`), kalkulator statistik kualitas citra, dan endpoint `/api/health`, `/api/metrics`, `/api/demo-sample`, `/api/clean`.

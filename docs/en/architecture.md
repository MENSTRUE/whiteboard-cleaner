# System Architecture & API Contracts

- **Frontend (`frontend/src/`):** 3-column Imaging Workbench (`ControlRail`, `InteractiveCanvas` with Split Curtain, Side-by-Side, Residual Heatmap, and AI vs OpenCV modes, plus `TelemetryRail` with 32-bin SVG Luminance Histogram & Validation Benchmark chart).
- **Backend (`backend/app/`):** Modular FastAPI service running `OnnxWhiteboardCleaner` (`CPUExecutionProvider`), Inferno residual heatmap generator, image quality telemetry calculator, and REST endpoints (`/api/health`, `/api/metrics`, `/api/demo-sample`, `/api/clean`).

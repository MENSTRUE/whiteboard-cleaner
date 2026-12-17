# Panduan Deployment

1. Salin `.env.example` ke `.env` dan sesuaikan `API_HOST`, `API_PORT`, `MODEL_PATH`, dan `CORS_ORIGINS`.
2. Build frontend statis: `cd frontend && npm install && npm run build`.
3. Jalankan FastAPI single-process: `$env:PYTHONPATH = "$PWD\backend"; uvicorn app.main:app --host 0.0.0.0 --port 8000`.
4. Pasang *reverse proxy* (Nginx/Caddy) dengan autentikasi sebelum membuka layanan ke jaringan publik.

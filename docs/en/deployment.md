# Deployment Guidance

1. Copy `.env.example` to `.env` and configure `API_HOST`, `API_PORT`, `MODEL_PATH`, and `CORS_ORIGINS`.
2. Build static frontend: `cd frontend && npm install && npm run build`.
3. Launch single-process FastAPI: `$env:PYTHONPATH = "$PWD\backend"; uvicorn app.main:app --host 0.0.0.0 --port 8000`.
4. Place behind a reverse proxy (Nginx/Caddy) with authentication before exposing beyond localhost.

# ChatGPT Subscription Toolkit

An English-language, local subscription tracker adapted from selected TeamGo components (2026-11-26). Built with Python, FastAPI, SQLite, React, TypeScript and Mantine.

## Features

- Dashboard with a 14-day activity chart.
- Plan and region selection, subscription summary, and manual status tracking.
- SQLite history with editing, deletion, status filtering and CSV export.
- Live history updates using server-sent events (SSE).
- Light and dark themes.
- Docker support and automated tests.
- Links to the official ChatGPT website for account and subscription management.

## Local setup

Requires Python 3.11+ and Node.js 22.

Terminal 1, from the repository root (Windows PowerShell):

```powershell
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe -m uvicorn gss_api.main:app --app-dir services/api/src --host 127.0.0.1 --port 8080
```

Terminal 2:

```powershell
cd apps/web
npm install
npm run dev
```

Open http://127.0.0.1:5173.

## Docker

```sh
docker compose -f deploy/docker/docker-compose.yml up --build
```

Open http://127.0.0.1:8080.

## Tests

```sh
python -m pip install -r requirements-dev.txt
python -m pytest -q
```

GitHub Actions runs backend tests, frontend compilation and a Docker smoke test. All three passed for commit 971d913; check Actions for the current revision.

## Scope and limitations

This is an adapted, reduced-scope application, not a complete import of the TeamGo archive. The original archive did not include a license, and redistribution rights have not been verified. The application does not collect account passwords, session tokens, or raw payment data; it does not automate authentication, CAPTCHA or payment verification. All subscription statuses are self-reported, not verified by OpenAI. Keep the application local.

See [scope](docs/SCOPE.md) for details. The legacy English localization script is not needed to run this application.

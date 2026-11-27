FROM node:22-bookworm-slim AS web
WORKDIR /build
COPY apps/web/package.json ./
RUN npm install --no-audit --no-fund
COPY apps/web/ ./
RUN npm run build

FROM python:3.12-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 GSS_DB_PATH=/data/history.sqlite3 GSS_WEB_DIR=/app/web
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt && useradd --create-home toolkit && mkdir /data && chown toolkit:toolkit /data
COPY services/api/src/ /app/src/
COPY --from=web /build/dist /app/web
USER toolkit
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8080/api/health', timeout=3)"
CMD ["python","-m","uvicorn","gss_api.main:app","--app-dir","/app/src","--host","0.0.0.0","--port","8080"]

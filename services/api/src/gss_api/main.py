"""API ghi nhận đăng ký thủ công, chỉ dành cho máy cục bộ."""
from contextlib import closing
from pathlib import Path
from typing import Literal
from uuid import uuid4
import asyncio
import json
import os
import sqlite3
import time
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import JSONResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

DB = Path(os.environ.get("GSS_DB_PATH", "runtime/history.sqlite3"))
app = FastAPI(title="Công cụ đăng ký ChatGPT")

@app.middleware("http")
async def local_only(request: Request, call_next):
    if request.headers.get("host", "").split(":")[0] not in {"localhost", "127.0.0.1"}:
        return JSONResponse({"detail": "Chỉ cho phép truy cập cục bộ."}, status_code=403)
    origin = request.headers.get("origin")
    if origin and origin not in {"http://127.0.0.1:5173", "http://localhost:5173", "http://127.0.0.1:8080", "http://localhost:8080"}:
        return JSONResponse({"detail": "Nguồn truy cập không hợp lệ."}, status_code=403)
    return await call_next(request)

class Record(BaseModel):
    model_config = {"extra": "forbid"}
    plan: Literal["go", "plus", "pro", "team", "pro_lite", "pro_max"]
    country: str = Field(pattern=r"^[A-Z]{2}$")
    status: Literal["created", "active", "failed"]

def connect():
    DB.parent.mkdir(parents=True, exist_ok=True)
    db = sqlite3.connect(DB, timeout=5)
    db.row_factory = sqlite3.Row
    db.execute("CREATE TABLE IF NOT EXISTS history (id TEXT PRIMARY KEY, plan TEXT NOT NULL, country TEXT NOT NULL, status TEXT NOT NULL, at INTEGER NOT NULL)")
    return db

@app.get("/api/history")
def history():
    with closing(connect()) as db:
        return {"items": [dict(row) for row in db.execute("SELECT * FROM history ORDER BY at DESC LIMIT 200")]}

@app.post("/api/history", status_code=201)
def create_record(record: Record):
    item = {"id": str(uuid4()), **record.model_dump(), "at": int(time.time()*1000)}
    with closing(connect()) as db, db:
        db.execute("INSERT INTO history (id,plan,country,status,at) VALUES (:id,:plan,:country,:status,:at)", item)
    return item

class StatusUpdate(BaseModel):
    model_config = {"extra": "forbid"}
    status: Literal["created", "active", "failed"]

@app.patch("/api/history/{record_id}")
def update_status(record_id: str, update: StatusUpdate):
    with closing(connect()) as db, db:
        changed = db.execute("UPDATE history SET status=? WHERE id=?", (update.status, record_id))
        if changed.rowcount != 1:
            raise HTTPException(404, "Không tìm thấy bản ghi.")
        return dict(db.execute("SELECT * FROM history WHERE id=?", (record_id,)).fetchone())

@app.delete("/api/history/{record_id}", status_code=204)
def delete_record(record_id: str):
    with closing(connect()) as db, db:
        if db.execute("DELETE FROM history WHERE id=?", (record_id,)).rowcount != 1:
            raise HTTPException(404, "Không tìm thấy bản ghi.")

@app.get("/api/events/history")
async def history_events(request: Request):
    async def stream():
        previous = None
        while not await request.is_disconnected():
            snapshot = json.dumps(await asyncio.to_thread(lambda: history()["items"]), ensure_ascii=False)
            if snapshot != previous:
                yield f"data: {snapshot}\n\n"
                previous = snapshot
            else:
                yield ": keepalive\n\n"
            await asyncio.sleep(3)
    return StreamingResponse(stream(), media_type="text/event-stream", headers={"Cache-Control":"no-cache","X-Accel-Buffering":"no"})

@app.get("/api/health")
def health():
    with closing(connect()) as db:
        db.execute("SELECT 1")
    return {"status":"ok"}

web_dir = os.environ.get("GSS_WEB_DIR")
if web_dir:
    app.mount("/", StaticFiles(directory=web_dir, html=True), name="web")

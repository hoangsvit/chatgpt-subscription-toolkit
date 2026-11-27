"""API ghi nhận đăng ký thủ công, chỉ dành cho máy cục bộ."""
from contextlib import closing
from pathlib import Path
from typing import Literal
from uuid import uuid4
import sqlite3
import time
from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field

DB = Path("runtime/history.sqlite3")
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

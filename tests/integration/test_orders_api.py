"""Kiểm thử API cục bộ; không kết nối tài khoản hoặc dịch vụ bên ngoài."""
import pytest
from fastapi.testclient import TestClient
from gss_api import main

@pytest.fixture
def client(tmp_path,monkeypatch):
    monkeypatch.setattr(main,"DB",tmp_path/"history.sqlite3")
    return TestClient(main.app,base_url="http://127.0.0.1:8080")

def test_create_update_delete(client):
    payload={"plan":"plus","country":"VN","status":"created"}
    response=client.post("/api/history",json=payload)
    assert response.status_code==201
    record=response.json()
    path="/api/history/"+record["id"]
    assert client.patch(path,json={"status":"active"}).json()["status"]=="active"
    assert len(client.get("/api/history").json()["items"])==1
    assert client.delete(path).status_code==204
    assert client.get("/api/history").json()["items"]==[]

def test_validation(client):
    assert client.post("/api/history",json={"plan":"invalid","country":"VN","status":"created"}).status_code==422
    assert client.post("/api/history",json={"plan":"plus","country":"VN","status":"created","token":"not-allowed"}).status_code==422
    assert client.patch("/api/history/missing",json={"status":"failed"}).status_code==404

def test_origin(client):
    assert client.get("/api/history",headers={"Origin":"https://example.invalid"}).status_code==403

def test_health(client):
    assert client.get("/api/health").json()=={"status":"ok"}

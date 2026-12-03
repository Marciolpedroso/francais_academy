from pathlib import Path

from fastapi.testclient import TestClient

from app import main


def test_health_reports_local_runtime(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setattr(main.settings, "database_path", tmp_path / "health.sqlite3")

    response = TestClient(main.app).get("/api/v1/health")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"
    assert response.json()["database"]["engine"] == "sqlite"
    assert (tmp_path / "health.sqlite3").exists()


def test_health_does_not_allow_unknown_origin(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setattr(main.settings, "database_path", tmp_path / "cors.sqlite3")

    response = TestClient(main.app).get(
        "/api/v1/health",
        headers={"Origin": "https://example.com"},
    )

    assert "access-control-allow-origin" not in response.headers


def test_health_allows_configured_local_origin(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setattr(main.settings, "database_path", tmp_path / "local-origin.sqlite3")

    response = TestClient(main.app).get(
        "/api/v1/health",
        headers={"Origin": "http://127.0.0.1:5173"},
    )

    assert response.headers["access-control-allow-origin"] == "http://127.0.0.1:5173"

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from .config import settings
from .database import sqlite_health


class HealthResponse(BaseModel):
    status: str
    app: str
    version: str
    database: dict[str, str]


app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="Local-first foundation for Français Academy.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(settings.allowed_origins),
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["Accept", "Content-Type"],
)


@app.get("/api/v1/health", response_model=HealthResponse, tags=["system"])
def health() -> HealthResponse:
    return HealthResponse(
        status="ok",
        app=settings.app_name,
        version=settings.app_version,
        database=sqlite_health(settings.database_path),
    )

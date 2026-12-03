from dataclasses import dataclass
from pathlib import Path
import os


PROJECT_ROOT = Path(__file__).resolve().parents[2]


@dataclass
class Settings:
    app_name: str = "Français Academy"
    app_version: str = "0.1.0"
    host: str = os.getenv("FA_HOST", "127.0.0.1")
    port: int = int(os.getenv("FA_PORT", "8000"))
    database_path: Path = Path(
        os.getenv(
            "FA_DATABASE_PATH",
            str(PROJECT_ROOT / "data" / "francais_academy.sqlite3"),
        )
    )
    allowed_origins: tuple[str, ...] = (
        "http://127.0.0.1:5173",
        "http://localhost:5173",
    )


settings = Settings()

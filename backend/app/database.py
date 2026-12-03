import sqlite3
from pathlib import Path


def sqlite_health(database_path: Path) -> dict[str, str]:
    """Open SQLite and report its runtime version without defining domain tables."""
    database_path.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(database_path)
    try:
        version = connection.execute("select sqlite_version()").fetchone()[0]
    finally:
        connection.close()
    return {"engine": "sqlite", "version": version}

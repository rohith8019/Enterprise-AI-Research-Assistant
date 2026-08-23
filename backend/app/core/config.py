"""
Application Settings Configuration.

WHY PYDANTIC-SETTINGS:
Before (V2), we used raw os.getenv() calls. This works but has problems:
- No type validation (everything is a string)
- No centralized documentation of what settings exist
- Easy to misspell environment variable names

Pydantic BaseSettings automatically:
- Reads from .env files
- Validates types (e.g., DEBUG must be a boolean)
- Provides defaults
- Gives you a single Settings object you can import anywhere

WHY DATABASE_URL:
This is the connection string PostgreSQL needs. The format is:
    postgresql+psycopg://username:password@host:port/database_name

- postgresql+psycopg = use PostgreSQL with the psycopg3 driver
- username:password   = database credentials (from .env, NEVER hardcoded)
- host:port           = where PostgreSQL is running (localhost:5432 for Docker)
- database_name       = which database to connect to
"""

from pathlib import Path
from pydantic_settings import BaseSettings


# Base directory points to the 'backend/' folder
BASE_DIR = Path(__file__).resolve().parent.parent.parent


class Settings(BaseSettings):
    """
    Application configuration loaded from environment variables and .env file.

    Every field here can be overridden by setting the corresponding
    environment variable or adding it to the .env file.
    """

    # ─── Application ──────────────────────────────────────────────────
    APP_NAME: str = "Enterprise AI Research Assistant"
    APP_VERSION: str = "2.0.0"
    DEBUG: bool = True
    LOG_LEVEL: str = "INFO"

    # ─── Database ─────────────────────────────────────────────────────
    # We default to a local SQLite database so the app can run immediately
    # without Docker. For production, change this in your .env file to PostgreSQL.
    DATABASE_URL: str = "sqlite:///./enterprise_ai_research.db"

    class Config:
        # Tell pydantic-settings where to find the .env file
        env_file = str(BASE_DIR / ".env")
        case_sensitive = True


# Singleton instance — import this everywhere
settings = Settings()

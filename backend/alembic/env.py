"""
Alembic Environment Configuration.

WHY THIS FILE EXISTS:
When you run 'alembic upgrade head', Alembic needs to know:
1. How to connect to the database (DATABASE_URL)
2. What models exist (so it can compare them to the current DB schema)

This file bridges Alembic with our application's settings and models.

IMPORTANT: We import our app's models here so Alembic can "see" them.
If you add a new model in the future (e.g., DocumentChunk), you must
import it here too, or Alembic won't generate migrations for it.
"""

import sys
from pathlib import Path
from logging.config import fileConfig

from sqlalchemy import engine_from_config, pool
from alembic import context

# ─── Add the backend directory to Python's path ──────────────
# This allows us to import our app modules (app.core.config, etc.)
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

# ─── Import our app's settings and models ────────────────────
from app.core.config import settings  # noqa: E402
from app.db.base import Base  # noqa: E402

# Import ALL models here so Alembic can detect them.
# If you add new models in the future, add their imports here.
from app.models.paper import Paper  # noqa: E402, F401

# ─── Alembic Config ──────────────────────────────────────────
config = context.config

# Override the database URL from alembic.ini with our app's settings
config.set_main_option("sqlalchemy.url", settings.DATABASE_URL)

# Set up Python logging from alembic.ini
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# Tell Alembic about our models' metadata (table definitions)
target_metadata = Base.metadata


def run_migrations_offline() -> None:
    """
    Run migrations in 'offline' mode.
    Generates SQL scripts without connecting to the database.
    Useful for reviewing what SQL would be executed.
    """
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )
    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    """
    Run migrations in 'online' mode.
    Connects to the database and applies changes directly.
    This is the normal mode when you run 'alembic upgrade head'.
    """
    connectable = engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )
    with connectable.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata,
        )
        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()

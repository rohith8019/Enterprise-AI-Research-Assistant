"""
Database Session Management.

WHY THIS EXISTS:
This file creates the "engine" (a connection pool to PostgreSQL) and the
"session factory" (a way to create database sessions for each request).

KEY CONCEPTS FOR BEGINNERS:
- Engine:  A pool of database connections. Created ONCE when the app starts.
- Session: A single "conversation" with the database. Created per-request.
- get_db(): A FastAPI "dependency" that gives each route a database session,
            then automatically closes it when the route finishes.

HOW IT WORKS:
1. FastAPI route declares: db: Session = Depends(get_db)
2. FastAPI calls get_db(), which creates a new Session
3. The route uses the session to read/write data
4. After the route finishes (or if it crashes), the session is closed
"""

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from typing import Generator

from app.core.config import settings


# ─── Engine ────────────────────────────────────────────────────────────
# The engine manages a pool of database connections.
# pool_pre_ping=True checks if a connection is still alive before using it,
# which prevents errors from stale connections.
# If using SQLite, we need to allow access from multiple threads
connect_args = {}
if settings.DATABASE_URL.startswith("sqlite"):
    connect_args = {"check_same_thread": False}

engine = create_engine(
    settings.DATABASE_URL,
    echo=settings.DEBUG,       # Log SQL queries when DEBUG=True
    pool_pre_ping=True,        # Verify connections aren't stale
    connect_args=connect_args, # Required for SQLite
)


# ─── Session Factory ──────────────────────────────────────────────────
# SessionLocal is a factory — calling SessionLocal() creates a new session.
# autocommit=False means we manually control when data is committed.
# autoflush=False means SQLAlchemy won't auto-flush pending changes.
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)


# ─── FastAPI Dependency ───────────────────────────────────────────────
def get_db() -> Generator[Session, None, None]:
    """
    FastAPI dependency that provides a database session per request.

    Usage in a route:
        @router.get("/papers")
        def get_papers(db: Session = Depends(get_db)):
            ...

    The 'yield' keyword makes this a generator:
    - Everything before 'yield' runs BEFORE the route executes
    - The yielded value (db) is injected into the route
    - Everything after 'yield' (the finally block) runs AFTER the route finishes
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

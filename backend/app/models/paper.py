"""
Paper Database Model.

WHAT CHANGED (V2 → V3):
Before: This was a Python @dataclass stored in a dictionary in RAM.
Now:    This is a SQLAlchemy ORM model that maps to a PostgreSQL table.

Each instance of this class represents ONE ROW in the 'papers' table.
When you create a Paper object and add it to a session, SQLAlchemy
generates an INSERT SQL statement and sends it to PostgreSQL.

WHY SQLALCHEMY MODELS ARE SEPARATE FROM PYDANTIC SCHEMAS:
- SQLAlchemy Model (this file):  Defines the DATABASE structure (columns, types, constraints)
- Pydantic Schema (paper_schema.py): Defines the API structure (request/response validation)

They look similar but serve different purposes:
- The SQLAlchemy model talks to PostgreSQL
- The Pydantic schema talks to the API client (React frontend)
"""

from datetime import datetime, timezone

from sqlalchemy import Integer, String, Text, DateTime
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class Paper(Base):
    """
    ORM model for the 'papers' table in PostgreSQL.

    Fields:
        id:         Auto-generated integer primary key
        title:      Paper title (max 500 chars)
        author:     Author name(s) (max 300 chars)
        year:       Publication year
        abstract:   Optional paper abstract (unlimited text)
        created_at: Timestamp when the record was created
        updated_at: Timestamp when the record was last modified
    """
    __tablename__ = "papers"

    # ─── Primary Key ──────────────────────────────────────────────
    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
    )

    # ─── Paper Metadata ───────────────────────────────────────────
    title: Mapped[str] = mapped_column(
        String(500),
        nullable=False,
    )
    author: Mapped[str] = mapped_column(
        String(300),
        nullable=False,
    )
    year: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
    )
    abstract: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    # ─── Timestamps ───────────────────────────────────────────────
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
    )

    def __repr__(self) -> str:
        return f"<Paper(id={self.id}, title='{self.title}', year={self.year})>"

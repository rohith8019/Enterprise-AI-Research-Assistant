"""Enable pgvector extension and create papers table.

This is the FIRST migration for the Enterprise AI Research Assistant.

What it does:
1. Enables the pgvector PostgreSQL extension (CREATE EXTENSION IF NOT EXISTS vector)
   - pgvector is NOT used in this version, but we install it now so the
     infrastructure is ready when we add embeddings in a future version.

2. Creates the 'papers' table with all the fields needed to store
   research paper metadata.

Revision ID: 001
Revises: None (this is the first migration)
Create Date: 2026-08-12
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# Revision identifiers, used by Alembic
revision: str = "001"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # ─── Step 1: Enable pgvector extension (PostgreSQL only) ────────
    # This makes the 'vector' data type available in PostgreSQL.
    bind = op.get_bind()
    if bind.engine.name == 'postgresql':
        op.execute("CREATE EXTENSION IF NOT EXISTS vector")

    # ─── Step 2: Create the papers table ──────────────────────────
    op.create_table(
        "papers",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("title", sa.String(500), nullable=False),
        sa.Column("author", sa.String(300), nullable=False),
        sa.Column("year", sa.Integer(), nullable=False),
        sa.Column("abstract", sa.Text(), nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
    )

    # Create an index on the 'id' column for fast lookups
    op.create_index("ix_papers_id", "papers", ["id"])


def downgrade() -> None:
    """Undo this migration: drop the papers table and pgvector extension."""
    op.drop_index("ix_papers_id", table_name="papers")
    op.drop_table("papers")
    op.execute("DROP EXTENSION IF EXISTS vector")

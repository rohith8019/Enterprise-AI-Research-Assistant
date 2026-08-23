"""
SQLAlchemy Declarative Base.

WHY THIS EXISTS:
SQLAlchemy needs one shared "Base" class so it can track ALL your database
tables (models) in one place. Every model class you create (like Paper)
inherits from this Base. When Alembic generates migrations, it looks at
everything that inherits from Base to figure out what tables need to exist.

Think of Base as a registry: "Here are all the tables in my database."
"""

from sqlalchemy.orm import DeclarativeBase


class Base(DeclarativeBase):
    """
    Base class for all SQLAlchemy ORM models in this project.

    Every database model (Paper, and future models like DocumentChunk,
    User, etc.) will inherit from this class.
    """
    pass

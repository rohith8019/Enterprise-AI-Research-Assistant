"""
Paper Service — Business Logic Layer.

WHAT CHANGED (V2 → V3):
Before: This was a CLASS with a self._papers DICTIONARY that stored papers in RAM.
Now:    These are plain FUNCTIONS that receive a database session and use SQLAlchemy.

WHY PLAIN FUNCTIONS INSTEAD OF A CLASS:
- Simpler: No need to manage a class instance or singleton pattern.
- More testable: Easy to pass a mock/test database session.
- Standard FastAPI pattern: Most FastAPI projects use functions, not classes,
  for service logic.

HOW THE DATA FLOW WORKS NOW:
    Route receives HTTP request
         ↓
    Route calls service function, passing the db session
         ↓
    Service function uses SQLAlchemy to query/insert/delete in PostgreSQL
         ↓
    PostgreSQL responds with data
         ↓
    Service function returns the result to the route
         ↓
    Route converts it to a Pydantic response and sends it back
"""

from typing import Optional

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.logger import logger
from app.models.paper import Paper
from app.schemas.paper_schema import PaperCreate


def get_all_papers(db: Session) -> list[Paper]:
    """
    Fetch all papers from the database, newest first.

    SQLAlchemy translates this to:
        SELECT * FROM papers ORDER BY id DESC;
    """
    logger.info("Fetching all papers from database")
    result = db.execute(select(Paper).order_by(Paper.id.desc()))
    papers = list(result.scalars().all())
    logger.info(f"Found {len(papers)} papers")
    return papers


def get_paper_by_id(db: Session, paper_id: int) -> Optional[Paper]:
    """
    Fetch a single paper by its primary key (ID).

    db.get() is the most efficient way to look up by primary key.
    It translates to: SELECT * FROM papers WHERE id = ?;
    Returns None if no paper with that ID exists.
    """
    logger.info(f"Fetching paper with ID: {paper_id}")
    return db.get(Paper, paper_id)


def create_paper(db: Session, paper_data: PaperCreate) -> Paper:
    """
    Create a new paper record in the database.

    Steps:
    1. Create a Paper ORM object from the validated Pydantic data
    2. Add it to the session (stages it for insertion)
    3. Commit the transaction (actually INSERTs into PostgreSQL)
    4. Refresh the object (reloads it to get the auto-generated ID)
    """
    new_paper = Paper(
        title=paper_data.title,
        author=paper_data.author,
        year=paper_data.year,
        abstract=paper_data.abstract,
    )
    db.add(new_paper)
    db.commit()
    db.refresh(new_paper)  # Reload to get the auto-generated ID and timestamps
    logger.info(f"Created paper ID {new_paper.id}: '{new_paper.title}' by {new_paper.author}")
    return new_paper


def delete_paper(db: Session, paper_id: int) -> bool:
    """
    Delete a paper by its ID.

    Returns True if the paper was found and deleted.
    Returns False if no paper with that ID exists.
    """
    paper = db.get(Paper, paper_id)
    if paper:
        db.delete(paper)
        db.commit()
        logger.info(f"Deleted paper ID {paper_id}: '{paper.title}'")
        return True
    logger.warning(f"Attempted to delete non-existent paper ID: {paper_id}")
    return False

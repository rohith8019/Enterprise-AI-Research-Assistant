"""
Paper CRUD API Routes.

WHAT CHANGED (V2 → V3):
Before: Routes imported a global 'paper_service' singleton and called methods on it.
Now:    Routes use FastAPI's Depends(get_db) to get a database session,
        then pass that session to plain service functions.

WHY Depends(get_db):
FastAPI's dependency injection system automatically:
1. Creates a database session before the route runs
2. Passes it to the route function
3. Closes the session after the route finishes (even if there's an error)

This means routes don't need to manage database connections themselves.
"""

from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.paper_schema import PaperCreate, PaperResponse
from app.services import paper_service

router = APIRouter(prefix="/papers", tags=["Papers"])


@router.get(
    "",
    response_model=List[PaperResponse],
    summary="Get all research papers",
)
def get_all_papers(db: Session = Depends(get_db)):
    """Retrieve all papers from the PostgreSQL database."""
    return paper_service.get_all_papers(db)


@router.get(
    "/{paper_id}",
    response_model=PaperResponse,
    summary="Get paper by ID",
)
def get_paper_by_id(paper_id: int, db: Session = Depends(get_db)):
    """Retrieve a specific paper by its database ID."""
    paper = paper_service.get_paper_by_id(db, paper_id)
    if not paper:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Paper with ID {paper_id} not found.",
        )
    return paper


@router.post(
    "",
    response_model=PaperResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Add a new research paper",
)
def create_paper(paper_data: PaperCreate, db: Session = Depends(get_db)):
    """Create a new paper record in the PostgreSQL database."""
    return paper_service.create_paper(db, paper_data)


@router.delete(
    "/{paper_id}",
    status_code=status.HTTP_200_OK,
    summary="Delete a paper by ID",
)
def delete_paper(paper_id: int, db: Session = Depends(get_db)):
    """Delete a paper from the PostgreSQL database by its ID."""
    success = paper_service.delete_paper(db, paper_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Paper with ID {paper_id} not found.",
        )
    return {"message": f"Paper with ID {paper_id} successfully deleted."}

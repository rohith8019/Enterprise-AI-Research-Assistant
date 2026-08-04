from fastapi import APIRouter, HTTPException, status
from typing import List
from app.schemas.paper_schema import PaperCreate, PaperResponse
from app.services.paper_service import paper_service

router = APIRouter(prefix="/papers", tags=["Papers"])

@router.get("", response_model=List[PaperResponse], summary="Get all research papers")
def get_all_papers():
    return paper_service.get_all_papers()

@router.get("/{paper_id}", response_model=PaperResponse, summary="Get paper by ID")
def get_paper_by_id(paper_id: int):
    paper = paper_service.get_paper_by_id(paper_id)
    if not paper:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Paper with ID {paper_id} not found."
        )
    return paper

@router.post("", response_model=PaperResponse, status_code=status.HTTP_201_CREATED, summary="Add a new research paper")
def create_paper(paper_data: PaperCreate):
    return paper_service.create_paper(paper_data)

@router.delete("/{paper_id}", status_code=status.HTTP_200_OK, summary="Delete a paper by ID")
def delete_paper(paper_id: int):
    success = paper_service.delete_paper(paper_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Paper with ID {paper_id} not found."
        )
    return {"message": f"Paper with ID {paper_id} successfully deleted."}

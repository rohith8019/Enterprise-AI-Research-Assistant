from typing import List, Optional
from app.models.paper import Paper
from app.schemas.paper_schema import PaperCreate
from app.core.logger import logger

class PaperService:
    def __init__(self):
        self._papers: dict[int, Paper] = {}
        self._counter: int = 0

    def get_all_papers(self) -> List[Paper]:
        logger.info(f"Fetching all papers (Total: {len(self._papers)})")
        return list(self._papers.values())

    def get_paper_by_id(self, paper_id: int) -> Optional[Paper]:
        logger.info(f"Fetching paper with ID: {paper_id}")
        return self._papers.get(paper_id)

    def create_paper(self, paper_data: PaperCreate) -> Paper:
        self._counter += 1
        new_paper = Paper(
            id=self._counter,
            title=paper_data.title,
            author=paper_data.author,
            year=paper_data.year,
            abstract=paper_data.abstract,
        )
        self._papers[self._counter] = new_paper
        logger.info(f"Created new paper ID {new_paper.id}: '{new_paper.title}' by {new_paper.author}")
        return new_paper

    def delete_paper(self, paper_id: int) -> bool:
        if paper_id in self._papers:
            deleted_paper = self._papers.pop(paper_id)
            logger.info(f"Deleted paper ID {paper_id}: '{deleted_paper.title}'")
            return True
        logger.warning(f"Attempted to delete non-existent paper ID: {paper_id}")
        return False

# Global Singleton Service Instance
paper_service = PaperService()

from fastapi import APIRouter
from app.core.config import settings

router = APIRouter(tags=["About"])

@router.get("/about", summary="Retrieve project metadata and info")
def get_about():
    return {
        "name": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "description": "Enterprise AI Research Assistant - Batch PDF Analysis & Literature Synthesis Platform"
    }

from app.routes.health import router as health_router
from app.routes.about import router as about_router
from app.routes.papers import router as papers_router

__all__ = ["health_router", "about_router", "papers_router"]

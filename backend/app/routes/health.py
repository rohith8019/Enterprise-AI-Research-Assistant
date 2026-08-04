from fastapi import APIRouter
from datetime import datetime

router = APIRouter(tags=["Health"])

@router.get("/health", summary="Check backend health status")
def get_health():
    return {
        "status": "online",
        "timestamp": datetime.utcnow().isoformat()
    }

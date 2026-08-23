"""
Health Check API Route.

WHAT CHANGED (V2 → V3):
Added a database connectivity check. The /health endpoint now reports
both the API status AND whether the database is reachable.

The frontend currently checks: response.data.status === 'online'
We preserve that field and ADD a new 'database' field.
This is a non-breaking change — the frontend ignores fields it doesn't use.
"""

from datetime import datetime

from fastapi import APIRouter, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.db.session import get_db

router = APIRouter(tags=["Health"])


@router.get("/health", summary="Check backend health status")
def get_health(db: Session = Depends(get_db)):
    """
    Returns the health status of the API and database.

    The frontend polls this endpoint every 10 seconds to show
    the backend connection status in the Navbar.
    """
    # Check if we can reach the database
    db_status = "connected"
    try:
        db.execute(text("SELECT 1"))
    except Exception:
        db_status = "disconnected"

    return {
        "status": "online",                           # Frontend depends on this
        "timestamp": datetime.utcnow().isoformat(),   # Frontend depends on this
        "database": db_status,                        # New: V3 addition
    }

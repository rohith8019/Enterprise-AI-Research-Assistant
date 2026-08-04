from dataclasses import dataclass, field
from datetime import datetime
from typing import Optional

@dataclass
class Paper:
    id: int
    title: str
    author: str
    year: int
    abstract: Optional[str] = None
    created_at: str = field(default_factory=lambda: datetime.utcnow().isoformat())

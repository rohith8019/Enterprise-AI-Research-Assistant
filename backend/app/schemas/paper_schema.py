from pydantic import BaseModel, ConfigDict, Field
from typing import Optional

class PaperBase(BaseModel):
    title: str = Field(..., min_length=1, description="Title of the research paper")
    author: str = Field(..., min_length=1, description="Author(s) of the paper")
    year: int = Field(..., ge=1800, le=2100, description="Publication year")
    abstract: Optional[str] = Field(None, description="Optional paper abstract or summary")

class PaperCreate(PaperBase):
    pass

class PaperResponse(PaperBase):
    id: int
    created_at: str

    model_config = ConfigDict(from_attributes=True)


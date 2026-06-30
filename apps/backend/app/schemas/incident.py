from pydantic import BaseModel
from uuid import UUID
from datetime import datetime
from typing import Optional

class IncidentCreate(BaseModel):
    title: str
    description: str
    severity: str
    service: str
    region: Optional[str] = None

class IncidentResponse(BaseModel):
    id: UUID
    title: str
    description: str
    severity: str
    status: str
    service: str
    confidence: float
    created_at: datetime

    class Config:
        from_attributes = True

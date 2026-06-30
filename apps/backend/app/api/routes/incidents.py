from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ...database import get_db
from ...models.incident import Incident
from ...schemas.incident import IncidentCreate, IncidentResponse

router = APIRouter(prefix="/api/incidents", tags=["incidents"])

@router.get("/", response_model=List[IncidentResponse])
def list_incidents(db: Session = Depends(get_db), skip: int = 0, limit: int = 20):
    """List all incidents"""
    return db.query(Incident).offset(skip).limit(limit).all()

@router.post("/", response_model=IncidentResponse)
def create_incident(incident: IncidentCreate, db: Session = Depends(get_db)):
    """Create a new incident"""
    new_incident = Incident(**incident.model_dump())
    db.add(new_incident)
    db.commit()
    db.refresh(new_incident)
    return new_incident

@router.get("/{incident_id}", response_model=IncidentResponse)
def get_incident(incident_id: str, db: Session = Depends(get_db)):
    """Get incident by ID"""
    incident = db.query(Incident).filter(Incident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    return incident

@router.patch("/{incident_id}", response_model=IncidentResponse)
def update_incident(incident_id: str, update: dict, db: Session = Depends(get_db)):
    """Update incident status"""
    incident = db.query(Incident).filter(Incident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    
    for key, value in update.items():
        if hasattr(incident, key):
            setattr(incident, key, value)
    
    db.commit()
    db.refresh(incident)
    return incident

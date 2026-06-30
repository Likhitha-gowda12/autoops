from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ...database import get_db
from ...models.incident import Incident
from ...models.ai_run import AIRun
from ...services.ai_orchestrator import AIOrchestrator
import json

router = APIRouter(prefix="/api/ai", tags=["ai"])
orchestrator = AIOrchestrator()

@router.post("/analyze")
async def analyze_incident(incident_id: str, db: Session = Depends(get_db)):
    """Run full incident analysis with AI orchestrator"""
    
    incident = db.query(Incident).filter(Incident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    
    # Run analysis
    result = await orchestrator.analyze_incident(
        incident_title=incident.title,
        description=incident.description
    )
    
    if result.get("success"):
        # Store AI run in database
        ai_run = AIRun(
            incident_id=incident.id,
            agent_type="orchestrator",
            status="completed",
            confidence=result.get("confidence", 0),
            result=result.get("analysis"),
            execution_time_ms=result.get("execution_time_ms", 0),
            tokens_used=result.get("tokens_used", "")
        )
        db.add(ai_run)
        db.commit()
        
        # Update incident confidence
        incident.confidence = result.get("confidence", 0)
        incident.status = "investigating"
        db.commit()
        
        return {
            "success": True,
            "analysis": result.get("analysis"),
            "confidence": result.get("confidence"),
            "tokens_used": result.get("tokens_used"),
            "execution_time_ms": result.get("execution_time_ms"),
            "ai_run_id": str(ai_run.id)
        }
    else:
        return {
            "success": False,
            "error": result.get("error")
        }

@router.post("/generate-fix")
async def generate_fix(incident_id: str, db: Session = Depends(get_db)):
    """Generate a production-ready fix for an incident"""
    
    incident = db.query(Incident).filter(Incident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    
    # Get latest analysis
    analysis = db.query(AIRun).filter(
        AIRun.incident_id == incident.id,
        AIRun.agent_type == "orchestrator"
    ).order_by(AIRun.created_at.desc()).first()
    
    if not analysis:
        raise HTTPException(status_code=400, detail="No analysis found for this incident")
    
    result = await orchestrator.generate_fix(
        root_cause=analysis.result,
        incident_context=incident.description
    )
    
    if result.get("success"):
        ai_run = AIRun(
            incident_id=incident.id,
            agent_type="code_fix",
            status="completed",
            confidence=85.0,
            result=result.get("fix"),
            execution_time_ms=result.get("execution_time_ms", 0),
            tokens_used=result.get("tokens_used", "")
        )
        db.add(ai_run)
        db.commit()
        
        return {
            "success": True,
            "fix": result.get("fix"),
            "tokens_used": result.get("tokens_used"),
            "execution_time_ms": result.get("execution_time_ms"),
            "ai_run_id": str(ai_run.id)
        }
    else:
        return {
            "success": False,
            "error": result.get("error")
        }

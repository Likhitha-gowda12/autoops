from fastapi import APIRouter, Depends, HTTPException

from app.api.deps import get_current_user
from app.models.user import User
from app.schemas.ai import IncidentAnalysisRequest, IncidentAnalysisResponse
from app.services.ai_orchestrator import analyze_incident

router = APIRouter(prefix="/api/ai", tags=["ai"])


@router.post("/analyze", response_model=IncidentAnalysisResponse)
def analyze(payload: IncidentAnalysisRequest, current_user: User = Depends(get_current_user)):
    try:
        return analyze_incident(payload)
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc

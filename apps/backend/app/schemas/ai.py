from pydantic import BaseModel, Field


class IncidentAnalysisRequest(BaseModel):
    title: str = Field(..., examples=["High latency on checkout-service"])
    description: str = Field(
        ..., examples=["p99 latency on checkout-service jumped from 120ms to 4.2s after the 14:02 UTC deploy."]
    )
    logs: str | None = Field(default=None, description="Relevant raw log snippet, if available")
    service: str | None = None


class IncidentAnalysisResponse(BaseModel):
    severity: str
    confidence: float
    root_cause: str
    evidence: list[str]
    suggested_fix: str
    risk_level: str
    rollback_plan: str
    raw_model_output: str

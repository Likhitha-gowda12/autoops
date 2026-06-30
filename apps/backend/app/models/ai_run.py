from sqlalchemy import Column, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.dialects.postgresql import UUID
import uuid
from datetime import datetime
from ..database import Base

class AIRun(Base):
    __tablename__ = "ai_runs"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    incident_id = Column(UUID(as_uuid=True), ForeignKey("incidents.id"))
    agent_type = Column(String)  # detection, root_cause, knowledge, code_fix, etc
    status = Column(String, default="pending")  # pending, running, completed, failed
    confidence = Column(Float, default=0.0)
    result = Column(Text)  # JSON string
    reasoning = Column(Text)
    execution_time_ms = Column(Float)
    tokens_used = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

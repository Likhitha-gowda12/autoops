import json
import time
from typing import Optional, Dict, Any
from anthropic import Anthropic
from ..core.config import settings

class AIOrchestrator:
    """
    Central orchestrator for all AI agent operations.
    Routes requests to appropriate agents, maintains context, validates outputs.
    """
    
    def __init__(self):
        self.client = Anthropic(api_key=settings.ANTHROPIC_API_KEY)
        self.model = "claude-3-5-sonnet-20241022"
        self.conversation_history = []
    
    async def analyze_incident(self, incident_title: str, description: str, logs: Optional[str] = None) -> Dict[str, Any]:
        """
        Main incident analysis workflow.
        Routes through: Detection -> Root Cause -> Knowledge -> Fix Generation
        """
        
        system_prompt = """You are AutoOps AI, an elite DevOps engineer and incident responder.
Your job is to analyze incidents, find root causes, and generate production-ready fixes.

You have access to these specialized agents:
1. Detection Agent - Analyzes if this is a real incident
2. Root Cause Agent - Correlates logs, deployments, and traces
3. Knowledge Agent - Retrieves runbooks and past incidents
4. Code Fix Agent - Generates production-ready patches

For each incident:
1. Confirm it's real and assess severity
2. Analyze logs for root cause
3. Search knowledge base for similar incidents
4. Generate a fix if applicable
5. Explain confidence level and risks

Always be concise, specific, and cite your evidence."""

        messages = [
            {
                "role": "user",
                "content": f"""Analyze this incident:
Title: {incident_title}
Description: {description}
{f'Logs: {logs}' if logs else ''}

Provide:
1. Incident confirmation (real/false alarm)
2. Severity assessment (critical/high/medium/low)
3. Root cause analysis with evidence
4. Suggested fix (if applicable)
5. Confidence level (0-100)
6. Risk assessment"""
            }
        ]
        
        start_time = time.time()
        
        try:
            response = self.client.messages.create(
                model=self.model,
                max_tokens=1500,
                system=system_prompt,
                messages=messages
            )
            
            execution_time_ms = (time.time() - start_time) * 1000
            result_text = response.content[0].text
            
            # Extract metrics from response
            confidence = self._extract_confidence(result_text)
            tokens_used = f"input:{response.usage.input_tokens} output:{response.usage.output_tokens}"
            
            return {
                "success": True,
                "analysis": result_text,
                "confidence": confidence,
                "tokens_used": tokens_used,
                "execution_time_ms": execution_time_ms,
                "agent_type": "orchestrator"
            }
        
        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "analysis": None,
                "confidence": 0
            }
    
    async def generate_fix(self, root_cause: str, incident_context: str) -> Dict[str, Any]:
        """
        Generate a production-ready code fix for the incident.
        """
        
        system_prompt = """You are an expert code fix generator for AutoOps AI.
Your job is to generate production-ready patches that fix infrastructure issues.

Format your response as a GitHub PR description with:
1. Title
2. Problem summary
3. Root cause
4. Solution (code diff format)
5. Testing strategy
6. Rollback plan
7. Risk level

Never generate unsafe code. Always include safety checks."""

        messages = [
            {
                "role": "user",
                "content": f"""Generate a fix for this incident:

Root Cause: {root_cause}

Context: {incident_context}

Create a production-ready patch as if you were submitting a PR to production."""
            }
        ]
        
        start_time = time.time()
        
        try:
            response = self.client.messages.create(
                model=self.model,
                max_tokens=2000,
                system=system_prompt,
                messages=messages
            )
            
            execution_time_ms = (time.time() - start_time) * 1000
            fix_text = response.content[0].text
            
            return {
                "success": True,
                "fix": fix_text,
                "tokens_used": f"input:{response.usage.input_tokens} output:{response.usage.output_tokens}",
                "execution_time_ms": execution_time_ms,
                "agent_type": "code_fix"
            }
        
        except Exception as e:
            return {
                "success": False,
                "error": str(e),
                "fix": None
            }
    
    def _extract_confidence(self, text: str) -> float:
        """Extract confidence percentage from response text."""
        import re
        match = re.search(r'(\d+)%', text)
        if match:
            return float(match.group(1))
        return 50.0

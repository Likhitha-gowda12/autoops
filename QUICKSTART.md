# Quick Start Guide

## 1-Minute Setup

```bash
# Clone
git clone <repo>
cd autoops-ai

# Copy env template
cp .env.example .env

# Add your Anthropic API key to .env
# ANTHROPIC_API_KEY=sk-ant-xxxxx

# Start everything
docker compose up --build
```

Wait 30 seconds for services to be ready.

## Access the App

- **Website**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs
- **API Health**: http://localhost:8000/health

## Test the AI

1. Go to http://localhost:3000
2. Create an account (use any email, password)
3. Navigate to Incidents
4. Create a test incident:
   - Title: "Database Connection Timeout"
   - Description: "Production database responding slowly, 50% of requests timeout"
   - Service: "checkout-service"
   - Severity: "critical"
5. Click "Analyze with AI"
6. Watch the AI analyze the incident and suggest fixes

## What's Working

✅ Landing page with all sections
✅ User authentication (register/login)
✅ Incident management (create, list, view)
✅ Real AI analysis powered by Anthropic Claude
✅ AI-generated fixes
✅ Full API with OpenAPI docs
✅ Database persistence
✅ Docker local development

## Next Steps

- Add your GitHub token to enable PR creation
- Add your Slack token for notifications
- Create sample incidents to test AI analysis
- Read `/docs` for architecture details

## Troubleshooting

### Port already in use?
```bash
# Stop existing containers
docker compose down

# Or use different ports in docker-compose.yml
```

### Database connection error?
```bash
# Wait for postgres to be ready (takes ~10s)
docker compose logs postgres

# Manually create tables:
docker exec autoops-backend alembic upgrade head
```

### API key errors?
```bash
# Check .env has ANTHROPIC_API_KEY set
cat .env | grep ANTHROPIC

# Restart backend
docker compose restart backend
```

### Frontend not loading?
```bash
# Check frontend logs
docker compose logs frontend

# Rebuild frontend
docker compose down
docker compose up --build frontend
```

## Architecture Overview

```
User → Nginx (80) → Frontend (3000) → Backend (8000) → PostgreSQL
                    ↓
                 TailwindCSS
                 Framer Motion
                 
Backend:
- FastAPI server
- JWT Auth
- AI Orchestrator (Anthropic)
- SQLAlchemy ORM
- Redis cache
- Qdrant vector DB
```

## Key Endpoints

```
POST   /api/auth/register          Create account
POST   /api/auth/login             Login
GET    /api/auth/me                Current user

GET    /api/incidents              List incidents
POST   /api/incidents              Create incident
GET    /api/incidents/{id}         Get incident
PATCH  /api/incidents/{id}         Update incident

POST   /api/ai/analyze             Analyze incident (AI)
POST   /api/ai/generate-fix        Generate fix (AI)

GET    /health                     Health check
```

## File Structure to Know

```
apps/frontend/
  app/page.tsx         ← Landing page
  app/layout.tsx       ← Root layout
  app/globals.css      ← Tailwind

apps/backend/
  app/main.py          ← FastAPI app
  app/api/routes/      ← API endpoints
  app/services/        ← Business logic
  app/models/          ← Database models
```

## Customization

### Change API port
Edit `docker-compose.yml`:
```yaml
backend:
  ports:
    - "8001:8000"  # Change from 8000
```

### Change database credentials
Edit `docker-compose.yml`:
```yaml
postgres:
  environment:
    POSTGRES_PASSWORD: mynewpassword
```

### Add environment variables
Edit `.env` and add:
```
MY_CUSTOM_VAR=value
```

Then reference in Python:
```python
from app.core.config import settings
my_var = settings.MY_CUSTOM_VAR
```

## Local Development (without Docker)

### Backend
```bash
cd apps/backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd apps/frontend
npm install
npm run dev
```

## Next: Production Deployment

See `/docs/DEPLOYMENT.md` for:
- AWS deployment
- Google Cloud deployment
- Kubernetes setup
- GitHub Actions CI/CD
- Environment configuration

Enjoy! 🚀

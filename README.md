# AutoOps AI - Autonomous DevOps & Incident Response Platform

A production-ready enterprise SaaS platform for autonomous incident detection, analysis, and remediation powered by AI.

## Features

- **Autonomous Incident Detection** - Continuously monitors infrastructure for anomalies
- **AI Root Cause Analysis** - Correlates logs, deployments, and traces to identify root causes
- **Knowledge Graph + RAG** - Retrieves relevant runbooks and past incident learnings
- **GitHub PR Generation** - Generates production-ready patches automatically
- **Secure Auto Deployment** - Validates fixes in sandboxed tests before production
- **Slack Approval Workflow** - Routes critical actions to humans for approval

## Quick Start

### Prerequisites

- Docker & Docker Compose
- Node.js 20+ (for local development)
- Python 3.12+ (for local development)
- API Keys: Anthropic (required), GitHub, Slack (optional)

### Setup

1. **Clone and install**
```bash
git clone <repo>
cd autoops-ai
cp .env.example .env
```

2. **Add API keys**
```bash
# Edit .env and add your Anthropic API key
export ANTHROPIC_API_KEY=sk-ant-your-key
export OPENAI_API_KEY=sk-your-key  # optional
```

3. **Start with Docker Compose**
```bash
docker compose up --build
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Nginx: http://localhost:80

## Architecture

```
Frontend (Next.js 14 + React 18 + TailwindCSS)
         ↓
    Nginx Reverse Proxy
         ↓
Backend (FastAPI + Python 3.12)
    ├─ REST API Layer
    ├─ Auth (JWT + OAuth)
    ├─ AI Orchestrator (Anthropic API)
    ├─ Multi-Agent System
    └─ Integrations (GitHub, Slack, Cloud)
         ↓
Data Layer (PostgreSQL + Redis + Qdrant)
```

## Project Structure

```
autoops-ai/
├── apps/
│   ├── frontend/          # Next.js app
│   │   ├── app/          # App router pages
│   │   └── components/   # React components
│   └── backend/          # FastAPI app
│       ├── app/
│       │   ├── api/      # REST routes
│       │   ├── models/   # SQLAlchemy models
│       │   ├── schemas/  # Pydantic schemas
│       │   ├── services/ # Business logic
│       │   └── core/     # Auth, config
│       └── requirements.txt
├── docker-compose.yml
├── Dockerfile.backend
├── nginx.conf
├── README.md
└── .env.example
```

## Development

### Backend

```bash
cd apps/backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # or `venv\Scripts\activate` on Windows

# Install dependencies
pip install -r requirements.txt

# Run migrations (future)
alembic upgrade head

# Start dev server
uvicorn app.main:app --reload
```

### Frontend

```bash
cd apps/frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

Access at http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Incidents
- `GET /api/incidents` - List incidents
- `POST /api/incidents` - Create incident
- `GET /api/incidents/{id}` - Get incident details
- `PATCH /api/incidents/{id}` - Update incident

### AI Analysis
- `POST /api/ai/analyze` - Analyze incident with AI
- `POST /api/ai/generate-fix` - Generate fix for incident

See full API docs at http://localhost:8000/docs

## Database

PostgreSQL database with the following core tables:
- `users` - User accounts
- `incidents` - Infrastructure incidents
- `ai_runs` - AI agent execution history

Vector database (Qdrant) stores embeddings for semantic search across:
- Documentation
- Runbooks
- Past incidents
- Architecture docs

## Environment Variables

```
DATABASE_URL          # PostgreSQL connection string
REDIS_URL            # Redis connection string
JWT_SECRET           # Secret key for JWT tokens
ANTHROPIC_API_KEY    # Required for AI features
OPENAI_API_KEY       # Optional, for multi-LLM support
GITHUB_PERSONAL_TOKEN # For GitHub integration
SLACK_BOT_TOKEN      # For Slack notifications
QDRANT_URL           # Vector database endpoint
ENVIRONMENT          # development/production
```

## Security

- JWT-based authentication with refresh tokens
- Password hashing with bcrypt
- CORS enabled for frontend
- Secrets encrypted at rest
- Role-based access control (RBAC) ready
- SQL injection prevention via SQLAlchemy ORM
- XSS protection via React

## Deployment

### Docker
Everything is containerized. To deploy:

```bash
docker compose -f docker-compose.yml up -d
```

### Kubernetes (Future)
K8s manifests ready in `infrastructure/kubernetes/`

### Cloud Platforms
- AWS: Deploy to ECS/EC2
- Google Cloud: Deploy to Cloud Run/GKE
- Azure: Deploy to Container Instances/AKS

## Testing

```bash
# Backend tests
cd apps/backend
pytest

# Frontend tests
cd apps/frontend
npm run test
```

## CI/CD

GitHub Actions workflows configured for:
- Linting & formatting
- Unit tests
- Integration tests
- Security scanning
- Docker builds

See `.github/workflows/` for details

## Monitoring & Observability

- Prometheus metrics exported at `/metrics`
- Structured JSON logging
- Request tracing ready (OpenTelemetry)
- Grafana dashboards ready

## Roadmap

Planned features:
- [ ] Voice-based incident management
- [ ] Predictive incident prevention
- [ ] Autonomous scaling decisions
- [ ] AI cost optimization
- [ ] Multi-cloud orchestration
- [ ] Self-healing infrastructure
- [ ] Executive analytics dashboard
- [ ] Mobile companion app

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes with clear commits
4. Submit a pull request

## Support

- Issues: GitHub Issues
- Documentation: `/docs` directory
- Community: Discord (coming soon)

## License

MIT License - See LICENSE file

## Built by Team The Last Commit

Built with ❤️ for hackathons and production deployments.

# AutoOps AI Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Layer                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Next.js 14 (Frontend)                             │   │
│  │  - React 18 Server & Client Components            │   │
│  │  - TailwindCSS + Framer Motion Animations         │   │
│  │  - Real-time WebSocket Updates                    │   │
│  └─────────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ HTTP/WebSocket
                     ↓
┌─────────────────────────────────────────────────────────────┐
│                  API Gateway Layer                          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Nginx Reverse Proxy                               │   │
│  │  - TLS Termination                                 │   │
│  │  - Request Routing                                 │   │
│  │  - Rate Limiting                                   │   │
│  └─────────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ HTTP/REST
                     ↓
┌──────────────────────────────────────────────────────────────┐
│               Application Layer                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  FastAPI Server (Python 3.12)                        │ │
│  │                                                      │ │
│  │  ┌──────────────────────────────────────────────┐   │ │
│  │  │ REST API Routes                              │   │ │
│  │  │ - Authentication & Authorization            │   │ │
│  │  │ - Incident Management                       │   │ │
│  │  │ - Repository Management                     │   │ │
│  │  │ - Deployment Tracking                       │   │ │
│  │  │ - AI Analysis Endpoints                     │   │ │
│  │  └──────────────────────────────────────────────┘   │ │
│  │                    ↓                                │ │
│  │  ┌──────────────────────────────────────────────┐   │ │
│  │  │ Authentication Layer                         │   │ │
│  │  │ - JWT Token Management                       │   │ │
│  │  │ - Password Hashing (bcrypt)                 │   │ │
│  │  │ - OAuth Integration                         │   │ │
│  │  │ - RBAC Middleware                           │   │ │
│  │  └──────────────────────────────────────────────┘   │ │
│  │                    ↓                                │ │
│  │  ┌──────────────────────────────────────────────┐   │ │
│  │  │ AI Orchestrator (Core Intelligence)         │   │ │
│  │  │ - Request Routing to Agents                 │   │ │
│  │  │ - Shared Memory Management                  │   │ │
│  │  │ - Output Validation & Confidence Scoring   │   │ │
│  │  │ - Conflict Prevention                       │   │ │
│  │  │ - Execution Tracking                        │   │ │
│  │  └──────────────────────────────────────────────┘   │ │
│  │                    ↓                                │ │
│  │  ┌──────────────────────────────────────────────┐   │ │
│  │  │ Multi-Agent System                           │   │ │
│  │  │                                              │   │ │
│  │  │ 1. Incident Detection Agent                │   │ │
│  │  │    - Monitors alerts                        │   │ │
│  │  │    - Analyzes metrics                       │   │ │
│  │  │    - Detects anomalies                      │   │ │
│  │  │                                              │   │ │
│  │  │ 2. Root Cause Agent                        │   │ │
│  │  │    - Analyzes logs & traces                │   │ │
│  │  │    - Correlates deployments                │   │ │
│  │  │    - Ranks probable causes                 │   │ │
│  │  │                                              │   │ │
│  │  │ 3. Knowledge Agent (RAG)                   │   │ │
│  │  │    - Searches runbooks                     │   │ │
│  │  │    - Retrieves documentation               │   │ │
│  │  │    - Semantic search                       │   │ │
│  │  │                                              │   │ │
│  │  │ 4. Code Fix Agent                          │   │ │
│  │  │    - Understands architecture              │   │ │
│  │  │    - Generates patches                     │   │ │
│  │  │    - Explains reasoning                    │   │ │
│  │  │                                              │   │ │
│  │  │ 5. Validation Agent                        │   │ │
│  │  │    - Runs unit tests                       │   │ │
│  │  │    - Security scans                        │   │ │
│  │  │    - Lint checks                           │   │ │
│  │  │                                              │   │ │
│  │  │ 6. Deployment Agent                        │   │ │
│  │  │    - Orchestrates deployments              │   │ │
│  │  │    - Manages rollbacks                     │   │ │
│  │  │    - Tracks status                         │   │ │
│  │  │                                              │   │ │
│  │  │ 7. Security Agent                          │   │ │
│  │  │    - Checks vulnerabilities                │   │ │
│  │  │    - Validates permissions                 │   │ │
│  │  │    - Prevents unsafe deployments           │   │ │
│  │  │                                              │   │ │
│  │  │ 8. Learning Agent                          │   │ │
│  │  │    - Learns from past incidents            │   │ │
│  │  │    - Improves retrieval quality            │   │ │
│  │  │    - Refines reasoning                     │   │ │
│  │  └──────────────────────────────────────────────┘   │ │
│  │                    ↓                                │ │
│  │  ┌──────────────────────────────────────────────┐   │ │
│  │  │ Integration Layer                            │   │ │
│  │  │ - GitHub API (read repos, create PRs)       │   │ │
│  │  │ - Slack API (notifications, approvals)      │   │ │
│  │  │ - Cloud APIs (AWS, Azure, GCP)             │   │ │
│  │  │ - Kubernetes API                            │   │ │
│  │  │ - Container Registries                      │   │ │
│  │  └──────────────────────────────────────────────┘   │ │
│  │                    ↓                                │ │
│  │  ┌──────────────────────────────────────────────┐   │ │
│  │  │ Service Layer                                │   │ │
│  │  │ - Business logic & workflows                 │   │ │
│  │  │ - Data transformation                       │   │ │
│  │  │ - External API calls                        │   │ │
│  │  └──────────────────────────────────────────────┘   │ │
│  │                    ↓                                │ │
│  │  ┌──────────────────────────────────────────────┐   │ │
│  │  │ Data Access Layer (SQLAlchemy ORM)         │   │ │
│  │  │ - Entity repositories                       │   │ │
│  │  │ - Query building                            │   │ │
│  │  │ - Migrations (Alembic)                      │   │ │
│  │  └──────────────────────────────────────────────┘   │ │
│  └────────────────────────────────────────────────────────┘ │
└───────┬──────────────────────────────────────────┬───────┬──┘
        │                                          │       │
        │ SQL                          Redis Pub/Sub │       │ HTTP
        ↓                                          ↓       ↓
┌──────────────────┐  ┌──────────────┐  ┌─────────────────────┐
│  PostgreSQL 16   │  │  Redis 7     │  │  External Services  │
│  - Core DB       │  │  - Caching   │  │  - Anthropic API    │
│  - Transactions  │  │  - Sessions  │  │  - OpenAI API       │
│  - Audit logs    │  │  - Queues    │  │  - GitHub API       │
│  - ACID safety   │  │  - Pub/Sub   │  │  - Slack API        │
└──────────────────┘  └──────────────┘  │  - AWS/Azure/GCP    │
                                        │  - Datadog          │
                                        │  - Prometheus       │
                                        └─────────────────────┘
                                                  ↑
                                   Cloud APIs & LLMs & Monitoring
```

## Data Flow: Incident Detection to Resolution

```
1. Alert Triggered
   ↓
2. Incident Created in DB
   ↓
3. Detection Agent
   - Analyze severity
   - Confirm real incident
   ↓
4. Root Cause Agent
   - Correlate logs, deployments, traces
   - Return ranked probable causes
   ↓
5. Knowledge Agent (RAG)
   - Retrieve past incidents
   - Get relevant runbooks
   ↓
6. Code Fix Agent
   - Generate patch
   - Explain changes
   ↓
7. Validation Agent
   - Run tests in sandbox
   - Security scans
   ↓
8. Create GitHub PR
   (if AI confidence > threshold)
   ↓
9. Approval Workflow
   - Slack notification
   - Human review required
   ↓
10. Deployment Agent
    - Deploy if approved
    - Monitor results
    ↓
11. Learning Agent
    - Store incident data
    - Update knowledge base
    ↓
12. Incident Resolved
```

## Technology Stack

### Frontend
- **Framework**: Next.js 14.2.5
- **Runtime**: Node.js 20+
- **Language**: TypeScript 5.5
- **Styling**: TailwindCSS 3.4
- **Animations**: Framer Motion 11.3
- **3D**: Three.js (future)
- **State Management**: Zustand
- **HTTP Client**: React Query
- **UI Components**: shadcn/ui

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.12
- **Async Runtime**: asyncio/uvicorn
- **ORM**: SQLAlchemy 2.0
- **Validation**: Pydantic v2
- **Database**: PostgreSQL 16
- **Cache**: Redis 7
- **Vector DB**: Qdrant
- **Task Queue**: Celery
- **Auth**: JWT + OAuth
- **AI/LLM**: Anthropic Claude API

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Docker Compose (local), Kubernetes (production)
- **Reverse Proxy**: Nginx
- **Process Manager**: Supervisor
- **Background Jobs**: Celery + Redis
- **Monitoring**: Prometheus + Grafana (ready)
- **Logging**: Structured JSON logs

## Database Schema (Core Tables)

```
users
├── id (UUID, PK)
├── email (unique)
├── full_name
├── hashed_password
├── is_active
├── is_verified
├── created_at
└── updated_at

incidents
├── id (UUID, PK)
├── title
├── description
├── severity (critical, high, medium, low)
├── status (open, investigating, resolved, false_alarm)
├── service
├── region
├── confidence (0-100)
├── created_at
└── updated_at

ai_runs
├── id (UUID, PK)
├── incident_id (FK → incidents.id)
├── agent_type (detection, root_cause, knowledge, code_fix, etc)
├── status (pending, running, completed, failed)
├── confidence (0-100)
├── result (JSON/text)
├── reasoning
├── execution_time_ms
├── tokens_used
├── created_at
└── updated_at

repositories
├── id (UUID, PK)
├── name
├── owner
├── url
├── language
├── is_monitored
└── ...

deployments
├── id (UUID, PK)
├── incident_id (FK)
├── commit_hash
├── status (pending, running, success, failed, rolled_back)
├── timestamp
└── ...

audit_logs
├── id (UUID, PK)
├── user_id (FK)
├── action
├── resource_type
├── resource_id
├── changes (JSON)
└── timestamp
```

## API Architecture

```
REST API (OpenAPI 3.0)
│
├── /api/auth/
│   ├── POST /register
│   ├── POST /login
│   ├── POST /logout
│   ├── POST /refresh
│   └── GET /me
│
├── /api/incidents/
│   ├── GET / (list)
│   ├── POST / (create)
│   ├── GET /{id}
│   ├── PATCH /{id}
│   └── DELETE /{id}
│
├── /api/ai/
│   ├── POST /analyze
│   ├── POST /generate-fix
│   ├── POST /validate
│   └── POST /deploy
│
├── /api/repositories/
│   ├── GET /
│   ├── POST /connect
│   └── GET /{id}/prs
│
├── /api/deployments/
│   ├── GET /
│   ├── GET /{id}
│   └── POST /{id}/rollback
│
├── /api/reports/
│   ├── GET /
│   ├── POST /generate
│   └── POST /{id}/export
│
├── /api/admin/
│   ├── GET /users
│   ├── GET /audit-logs
│   └── POST /feature-flags
│
└── /api/health (status)
```

## Security Architecture

```
Request Flow:
┌──────────────────────────────────────────────┐
│ Client Request with JWT Token                │
└─────────────────────┬────────────────────────┘
                      ↓
        ┌──────────────────────────┐
        │ CORS Middleware          │
        │ (Validate origin)         │
        └────────────┬─────────────┘
                     ↓
        ┌──────────────────────────┐
        │ TLS/HTTPS (Nginx)        │
        │ (Encrypt in transit)      │
        └────────────┬─────────────┘
                     ↓
        ┌──────────────────────────┐
        │ JWT Validation           │
        │ (Verify signature)        │
        └────────────┬─────────────┘
                     ↓
        ┌──────────────────────────┐
        │ RBAC Middleware          │
        │ (Check permissions)       │
        └────────────┬─────────────┘
                     ↓
        ┌──────────────────────────┐
        │ Rate Limiting            │
        │ (Prevent abuse)           │
        └────────────┬─────────────┘
                     ↓
        ┌──────────────────────────┐
        │ Input Validation         │
        │ (Pydantic schemas)        │
        └────────────┬─────────────┘
                     ↓
        ┌──────────────────────────┐
        │ Route Handler            │
        │ (Business logic)          │
        └────────────┬─────────────┘
                     ↓
        ┌──────────────────────────┐
        │ Audit Logging            │
        │ (Log all actions)         │
        └────────────┬─────────────┘
                     ↓
        ┌──────────────────────────┐
        │ Response Encryption      │
        │ (If sensitive data)       │
        └─────────────┬────────────┘
                      ↓
┌──────────────────────────────────────────────┐
│ Encrypted Response to Client                 │
└──────────────────────────────────────────────┘
```

## Scaling Considerations

### Horizontal Scaling
- Stateless FastAPI servers (multiple instances)
- Load balanced via Nginx/ALB
- Shared Redis for sessions
- Shared PostgreSQL with connection pooling
- Celery workers for async tasks

### Vertical Scaling
- Increase container CPU/memory
- Database query optimization
- Caching strategies
- Background job optimization

### Future: Microservices
Current monolithic backend can evolve into:
- `api-service` (REST API)
- `ai-service` (LLM orchestration)
- `github-service` (GitHub integration)
- `slack-service` (Slack integration)
- `analytics-service` (Reporting)

## Monitoring & Observability

```
Application Metrics
    ↓
Prometheus (scrapes /metrics endpoint)
    ↓
Grafana (visualizes dashboards)
    ↓
Alerts (PagerDuty integration)

Request Tracing
    ↓
OpenTelemetry (correlation IDs)
    ↓
Jaeger (trace visualization)

Logs
    ↓
Structured JSON logging
    ↓
CloudWatch / ELK Stack
    ↓
Dashboards & Alerts
```

## Development Workflow

```
1. Local Development (Docker Compose)
   ↓
2. Run Tests Locally
   ↓
3. Git Commit
   ↓
4. GitHub Actions CI
   - Linting
   - Unit tests
   - Security scan
   - Build Docker images
   ↓
5. Push to Registry
   ↓
6. Deploy to Staging
   ↓
7. Integration Tests
   ↓
8. Production Deployment
   - Blue-green
   - Canary
   - Rolling update
```

See DEPLOYMENT.md for production specifics.

# Setup Instructions

## Prerequisites

- Docker & Docker Compose (recommended for simplicity)
- OR: Python 3.12+, Node.js 20+, PostgreSQL 16, Redis 7

## Option 1: Docker Compose (Recommended - One Command)

### Step 1: Clone & Configure
```bash
git clone <repository-url>
cd autoops-ai
cp .env.example .env
```

### Step 2: Add Your API Key
Edit `.env` and add your Anthropic API key:
```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx
```

Get your key from: https://console.anthropic.com/

### Step 3: Start Everything
```bash
docker compose up --build
```

This will:
- Build and start PostgreSQL database
- Build and start Redis cache
- Build and start Qdrant vector DB
- Build and start FastAPI backend
- Build and start Next.js frontend
- Start Nginx reverse proxy

Wait 30-60 seconds for all services to be healthy.

### Step 4: Access the App
- **Frontend**: http://localhost:3000
- **API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

## Option 2: Local Development (Without Docker)

### Backend Setup

```bash
cd apps/backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Edit .env with your API keys
nano .env

# Start PostgreSQL and Redis separately (or use Docker for just those)
# Then run:
uvicorn app.main:app --reload
```

Backend will be at http://localhost:8000

### Frontend Setup

```bash
cd apps/frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

Frontend will be at http://localhost:3000

## Verify Installation

### Test the Backend API
```bash
curl http://localhost:8000/health
# Expected: {"status":"healthy","environment":"development","service":"autoops-ai-backend"}
```

### Test the Frontend
Open http://localhost:3000 in your browser. You should see the landing page.

### Test Authentication
```bash
# Register
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123!",
    "full_name": "Test User"
  }'

# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=test@example.com&password=Test123!"
```

### Test AI Analysis
1. Create an account via the frontend
2. Go to Incidents section
3. Create a test incident
4. Click "Analyze with AI"
5. Watch the AI analyze and provide suggestions

## Troubleshooting

### Port Already in Use
```bash
# Kill process using port
lsof -i :3000  # Find process on port 3000
kill -9 <PID>  # Kill it

# Or change ports in docker-compose.yml or package.json
```

### Database Connection Errors
```bash
# Wait for database to be ready
docker compose logs postgres

# Recreate database
docker compose down -v
docker compose up --build
```

### API Key Errors
```bash
# Verify API key is set
echo $ANTHROPIC_API_KEY

# Check .env file
cat .env | grep ANTHROPIC

# Restart backend after changing
docker compose restart backend
```

### Frontend Build Errors
```bash
# Clear cache and reinstall
cd apps/frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Docker Build Fails
```bash
# Clean build
docker compose down --remove-orphans
docker compose build --no-cache
docker compose up
```

## Next Steps

1. **Read the Documentation**
   - `README.md` - Overview
   - `QUICKSTART.md` - Quick usage guide
   - `ARCHITECTURE.md` - System design
   - `DEPLOYMENT.md` - Production setup

2. **Explore the API**
   - Visit http://localhost:8000/docs for interactive API explorer
   - Try creating incidents
   - Test AI analysis features

3. **Customize for Your Needs**
   - Add GitHub integration
   - Connect Slack
   - Configure cloud providers
   - Set up monitoring

4. **Prepare for Deployment**
   - Get cloud account (AWS/GCP/Azure)
   - Configure production .env
   - Set up databases
   - Deploy containers

## Getting Help

- Check logs: `docker compose logs <service>`
- API docs: http://localhost:8000/docs
- GitHub issues: Create an issue with error logs
- Community: Join our Discord (coming soon)

## Security Notes

⚠️ **Development Only**
- Default JWT secret is weak - CHANGE in production
- CORS allows all origins - RESTRICT in production
- Database password is weak - CHANGE in production
- No HTTPS configured - ENABLE in production

See DEPLOYMENT.md for production security checklist.

## That's It!

You now have a fully functional AutoOps AI instance running locally. Start exploring and building! 🚀

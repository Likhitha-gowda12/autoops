from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from .database import Base, engine
from .api.routes import auth_router, incidents_router, ai_router
from .core.config import settings

# Create tables
Base.metadata.create_all(bind=engine)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("🚀 AutoOps AI Backend Starting...")
    yield
    # Shutdown
    print("🛑 AutoOps AI Backend Shutting Down...")

app = FastAPI(
    title="AutoOps AI",
    description="Autonomous DevOps & Incident Response Platform",
    version="0.1.0",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(auth_router)
app.include_router(incidents_router)
app.include_router(ai_router)

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "environment": settings.ENVIRONMENT,
        "service": "autoops-ai-backend"
    }

@app.get("/")
def root():
    return {
        "message": "AutoOps AI Backend",
        "version": "0.1.0",
        "docs": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

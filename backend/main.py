import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# ============================================================
# DATABASE
# ============================================================

from backend.database.db import engine
from backend.database.models import Base


# ============================================================
# ROUTES
# ============================================================

from backend.auth.auth_routes import router as auth_router
from backend.routes.cv_upload import router as cv_router
from backend.routes.job_routes import router as job_router
from backend.routes.ats_routes import router as ats_router
from backend.routes.cv_routes import router as cv_builder_router


# ============================================================
# CREATE FASTAPI APPLICATION
# ============================================================

app = FastAPI(
    title="Quick Job Finder API",
    description="AI-powered job matching and CV building API",
    version="1.0.0"
)


# ============================================================
# DATABASE TABLE CREATION
# ============================================================

Base.metadata.create_all(bind=engine)


# ============================================================
# CORS CONFIGURATION
# ============================================================

# Local development frontend
allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",

    # Production Vercel frontend
    "https://ai-job-finder-theta.vercel.app",
]


# ============================================================
# OPTIONAL FRONTEND URL FROM RENDER ENVIRONMENT
# ============================================================

frontend_url = os.getenv("FRONTEND_URL")

if frontend_url:

    frontend_url = frontend_url.strip().rstrip("/")

    if frontend_url not in allowed_origins:
        allowed_origins.append(frontend_url)


# ============================================================
# CORS MIDDLEWARE
# ============================================================

app.add_middleware(
    CORSMiddleware,

    allow_origins=allowed_origins,

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


# ============================================================
# AUTH ROUTES
# ============================================================

app.include_router(
    auth_router,
    prefix="/auth"
)


# ============================================================
# CV UPLOAD ROUTES
# ============================================================

app.include_router(
    cv_router
)


# ============================================================
# JOB ROUTES
# ============================================================

app.include_router(
    job_router
)


# ============================================================
# ATS CHECKER ROUTES
# ============================================================

app.include_router(
    ats_router
)


# ============================================================
# AI CV BUILDER ROUTES
# ============================================================

app.include_router(
    cv_builder_router
)


# ============================================================
# ROOT / HEALTH CHECK
# ============================================================

@app.get("/")
def home():

    return {
        "message": "Quick Job Finder API running",
        "status": "success"
    }


# ============================================================
# HEALTH CHECK
# ============================================================

@app.get("/health")
def health_check():

    return {
        "status": "healthy"
    }

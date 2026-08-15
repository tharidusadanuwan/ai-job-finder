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

# Local development URLs
allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://postgresql://quick_job_finder_user:k9n1dD5KNkvuteXqXk12bPYj4PloIKPw@dpg-da07qojl550s73crdnb0-a/quick_job_finder",
]


# ------------------------------------------------------------
# PRODUCTION FRONTEND URL
#
# Later, when Vercel gives you your frontend URL, we can add:
#
# FRONTEND_URL=https://your-app.vercel.app
#
# to Render Environment Variables.
# ------------------------------------------------------------

frontend_url = os.getenv("FRONTEND_URL")

if frontend_url:
    allowed_origins.append(frontend_url)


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
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# DATABASE
from backend.database.db import engine
from backend.database.models import Base

# ROUTES
from backend.auth.auth_routes import router as auth_router
from backend.routes.cv_upload import router as cv_router
from backend.routes.job_routes import router as job_router
from backend.routes.ats_routes import router as ats_router
from backend.routes.cv_routes import router as cv_builder_router

# ================= CREATE APP =================
app = FastAPI()

# ================= CREATE DATABASE TABLES =================
Base.metadata.create_all(bind=engine)

# ================= CORS CONFIG (FIXED) =================
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================= ROUTES =================

# AUTH
app.include_router(auth_router, prefix="/auth")

# CV UPLOAD
app.include_router(cv_router)

# JOB ROUTES
app.include_router(job_router)

#ATS CHECKER
app.include_router(ats_router)

# AI CV BUILDER
app.include_router(cv_builder_router)

# ================= ROOT =================
@app.get("/")
def home():
    return {
        "message": "Quick Job Finder API running"
    }
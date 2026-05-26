from fastapi import APIRouter, UploadFile, File, Form, Depends
from sqlalchemy.orm import Session

import shutil
import os

from backend.database.db import SessionLocal

from backend.database.models import Job, Application, User

from backend.services.pdf_service import extract_text_from_pdf
from backend.services.docx_service import extract_docx_text

from backend.services.ai_service import analyze_job_description

router = APIRouter(
    prefix="/jobs",
    tags=["Jobs"]
)

# ================= DATABASE =================

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


# ================= ADD JOB =================

@router.post("/add-job")
async def add_job(

    user_id: int = Form(...),

    company: str = Form(...),

    description: str = Form(""),

    file: UploadFile = File(None),

    db: Session = Depends(get_db)

):

    text = description

    try:

        # ================= PDF =================

        if file:

            if file.filename.endswith(".pdf"):

                contents = await file.read()

                extracted_text = extract_text_from_pdf(
                    contents
                )

                text += "\n" + extracted_text

            # ================= DOCX =================

            elif file.filename.endswith(".docx"):

                extracted_text = await extract_docx_text(
                    file
                )

                text += "\n" + extracted_text

        # ================= AI ANALYSIS =================

        data = analyze_job_description(text)

        # ================= SAVE JOB =================

        new_job = Job(

            user_id=user_id,

            company=company,

            job_title=data.get(
                "job_title",
                "Unknown Position"
            ),

            description=text,

            skills=",".join(
                data.get("skills", [])
            ),

            experience=data.get(
                "experience",
                "Not specified"
            ),

            salary=data.get(
                "salary",
                "Not specified"
            ),

            location="Remote",

            employment_type="Full Time",

            status="open"

        )

        db.add(new_job)

        db.commit()

        db.refresh(new_job)

        return {

            "message": "Job added successfully",

            "job": {

                "id": new_job.id,

                "company": new_job.company,

                "job_title": new_job.job_title,

                "description": new_job.description,

                "skills": new_job.skills,

                "experience": new_job.experience,

                "salary": new_job.salary,

                "location": new_job.location,

                "status": new_job.status

            }

        }

    except Exception as e:

        return {
            "error": str(e)
        }


# ================= GET USER JOBS =================

@router.get("/all-jobs/{user_id}")
def get_jobs(

    user_id: int,

    db: Session = Depends(get_db)

):

    jobs = db.query(Job).filter(
        Job.user_id == user_id
    ).all()

    results = []

    for job in jobs:

        application_count = db.query(
            Application
        ).filter(
            Application.job_id == job.id
        ).count()

        results.append({

            "id": job.id,

            "company": job.company,

            "job_title": job.job_title,

            "description": job.description,

            "skills": job.skills,

            "experience": job.experience,

            "salary": job.salary,

            "location": job.location,

            "status": job.status,

            "application_count": application_count

        })

    return results


# ================= DELETE JOB =================

@router.delete("/delete-job/{job_id}")
def delete_job(

    job_id: int,

    db: Session = Depends(get_db)

):

    job = db.query(Job).filter(
        Job.id == job_id
    ).first()

    if not job:

        return {
            "message": "Job not found"
        }

    # DELETE APPLICATIONS FIRST

    db.query(Application).filter(
        Application.job_id == job_id
    ).delete()

    db.delete(job)

    db.commit()

    return {
        "message": "Job deleted"
    }


# ================= APPLY JOB =================

@router.post("/apply-job/{job_id}")
def apply_job(

    job_id: int,

    data: dict,

    db: Session = Depends(get_db)

):

    user_id = data.get("user_id")

    match_score = data.get("match_score", 0)

    match_reason = data.get(
        "match_reason",
        "Skill matched"
    )

    if not user_id:

        return {
            "message": "user_id required"
        }

    # ================= CHECK JOB =================

    job = db.query(Job).filter(
        Job.id == job_id
    ).first()

    if not job:

        return {
            "message": "Job not found"
        }

    # ================= CHECK ALREADY APPLIED =================

    existing = db.query(Application).filter(

        Application.user_id == user_id,

        Application.job_id == job_id

    ).first()

    if existing:

        return {
            "message": "Already applied"
        }

    # ================= SAVE APPLICATION =================

    new_application = Application(

        job_id=job_id,

        user_id=user_id,

        match_score=match_score,

        match_reason=match_reason,

        status="PENDING"

    )

    db.add(new_application)

    db.commit()

    db.refresh(new_application)

    return {

        "message": "Applied successfully",

        "application": {

            "id": new_application.id,

            "match_score":
                new_application.match_score,

            "match_reason":
                new_application.match_reason

        }

    }


# ================= USER APPLICATIONS =================

@router.get("/user-applications/{user_id}")
def user_applications(

    user_id: int,

    db: Session = Depends(get_db)

):

    applications = db.query(Application).filter(
        Application.user_id == user_id
    ).all()

    results = []

    for app in applications:

        job = db.query(Job).filter(
            Job.id == app.job_id
        ).first()

        if job:

            results.append({

                "id": job.id,

                "job_title": job.job_title,

                "company": job.company,

                "description": job.description,

                "skills": job.skills,

                "experience": job.experience,

                "salary": job.salary,

                "status": job.status,

                "location": job.location

            })

    return results


# ================= JOB APPLICATIONS =================

@router.get("/job-applications/{job_id}")
def get_job_applications(

    job_id: int,

    db: Session = Depends(get_db)

):

    # ================= GET JOB =================

    job = db.query(Job).filter(
        Job.id == job_id
    ).first()

    if not job:

        return {
            "message": "Job not found"
        }

    # ================= GET APPLICATIONS =================

    applications = db.query(Application).filter(
        Application.job_id == job_id
    ).all()

    application_results = []

    for app in applications:

        user = db.query(User).filter(
            User.id == app.user_id
        ).first()

        if user:

            application_results.append({

                "id": app.id,

                "name": user.username,

                "email": f"{user.username}@gmail.com",

                "skills": "python,react,fastapi",

                "match_score": app.match_score or 0,

                "ai_reason": app.match_reason or "Good skill match",

                "status": app.status

            })

    # ================= RETURN =================

    return {

        "job": {

            "id": job.id,

            "job_title": job.job_title,

            "skills": job.skills,

            "status": job.status,

            "application_count": len(application_results)

        },

        "applications": application_results

    }


# ================= UPDATE JOB STATUS =================

@router.put("/update-job-status/{job_id}")
def update_job_status(

    job_id: int,

    data: dict,

    db: Session = Depends(get_db)

):

    job = db.query(Job).filter(
        Job.id == job_id
    ).first()

    if not job:

        return {
            "message": "Job not found"
        }

    job.status = data.get("status")

    db.commit()

    return {
        "message": "Status updated"
    }
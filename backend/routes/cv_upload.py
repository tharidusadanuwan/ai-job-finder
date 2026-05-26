from fastapi import APIRouter, UploadFile, File
from sqlalchemy.orm import Session

from backend.database.db import SessionLocal

# ================= IMPORT MODELS =================

from backend.database.models import Job, Application

from backend.services.pdf_service import extract_text_from_pdf
from backend.services.docx_service import extract_docx_text

import shutil
import os

router = APIRouter(
    prefix="/jobs",
    tags=["Jobs"]
)

# ================= FIND MATCHING JOBS =================

@router.post("/find-matching-jobs")
async def find_matching_jobs(
    file: UploadFile = File(...)
):

    try:

        text = ""

        # ================= PDF =================

        if file.filename.endswith(".pdf"):

            contents = await file.read()

            text = extract_text_from_pdf(contents)

        # ================= DOCX =================

        elif file.filename.endswith(".docx"):

            text = await extract_docx_text(file)

        # ================= TXT =================

        elif file.filename.endswith(".txt"):

            contents = await file.read()

            text = contents.decode("utf-8")

        # ================= LOWERCASE =================

        text = text.lower()

        # ================= DATABASE =================

        db: Session = SessionLocal()

        jobs = db.query(Job).filter(
            Job.status == "open"
            ).all()

        matched_jobs = []

        detected_skills = []

        # ================= MATCHING =================

        for job in jobs:

            score = 0

            matched_skill_list = []

            # ================= SKILLS =================

            if job.skills:

                job_skills = job.skills.lower().split(",")

                for skill in job_skills:

                    skill = skill.strip()

                    if skill in text:

                        score += 20

                        matched_skill_list.append(skill)

                        if skill not in detected_skills:

                            detected_skills.append(skill)

            # ================= LIMIT SCORE 100 =================

            score = min(score, 100)

            # ================= ONLY MATCHED JOBS =================

            if score > 0:

                # ================= APPLICATION COUNT =================

                application_count = db.query(
                    Application
                ).filter(
                    Application.job_id == job.id
                ).count()

                matched_jobs.append({

                    "id": job.id,

                    "job_title": job.job_title,

                    "company": job.company,

                    "description": job.description,

                    "skills": job.skills,

                    "experience": job.experience,

                    "salary": job.salary,

                    "location": job.location,

                    "status": job.status,

                    "match_score": score,

                    "matched_skills": matched_skill_list,

                    "application_count": application_count

                })

        # ================= SORT BY MATCH SCORE =================

        matched_jobs.sort(
            key=lambda x: x["match_score"],
            reverse=True
        )

        # ================= RETURN =================

        return {

            "skills": detected_skills,

            "jobs": matched_jobs

        }

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        db.close()
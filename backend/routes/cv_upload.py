from fastapi import APIRouter, UploadFile, File
from sqlalchemy.orm import Session

from backend.database.db import SessionLocal

# ================= IMPORT MODELS =================

from backend.database.models import Job, Application

from backend.services.pdf_service import extract_text_from_pdf
from backend.services.docx_service import extract_docx_text


router = APIRouter(
    prefix="/jobs",
    tags=["Jobs"]
)


# ============================================================
# FIND MATCHING JOBS
# ============================================================

@router.post("/find-matching-jobs")
async def find_matching_jobs(
    file: UploadFile = File(...)
):

    db: Session = SessionLocal()

    try:

        text = ""

        # ====================================================
        # PDF
        # ====================================================

        if file.filename.lower().endswith(".pdf"):

            contents = await file.read()

            text = extract_text_from_pdf(contents)

        # ====================================================
        # DOCX
        # ====================================================

        elif file.filename.lower().endswith(".docx"):

            text = await extract_docx_text(file)

        # ====================================================
        # TXT
        # ====================================================

        elif file.filename.lower().endswith(".txt"):

            contents = await file.read()

            text = contents.decode("utf-8")

        # ====================================================
        # UNSUPPORTED FILE
        # ====================================================

        else:

            return {
                "error": "Unsupported file format. Please upload PDF, DOCX, or TXT."
            }

        # ====================================================
        # LOWERCASE CV TEXT
        # ====================================================

        text = text.lower()

        # ====================================================
        # DATABASE
        # ONLY OPEN JOBS
        # ====================================================

        jobs = db.query(Job).filter(
            Job.status.ilike("open")
        ).all()

        matched_jobs = []

        detected_skills = []

        # ====================================================
        # MATCHING
        # ====================================================

        for job in jobs:

            score = 0

            matched_skill_list = []

            # =================================================
            # JOB SKILLS
            # =================================================

            if job.skills:

                job_skills = job.skills.lower().split(",")

                for skill in job_skills:

                    skill = skill.strip()

                    if not skill:
                        continue

                    # =========================================
                    # CHECK SKILL IN CV
                    # =========================================

                    if skill in text:

                        score += 20

                        matched_skill_list.append(skill)

                        if skill not in detected_skills:

                            detected_skills.append(skill)

            # =================================================
            # LIMIT SCORE TO 100%
            # =================================================

            score = min(score, 100)

            # =================================================
            # ONLY RETURN MATCHED JOBS
            # =================================================

            if score > 0:

                # =============================================
                # APPLICATION COUNT
                # =============================================

                application_count = db.query(
                    Application
                ).filter(
                    Application.job_id == job.id
                ).count()

                # =============================================
                # ADD MATCHED JOB
                # =============================================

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

        # ====================================================
        # SORT BY MATCH SCORE
        # ====================================================

        matched_jobs.sort(
            key=lambda x: x["match_score"],
            reverse=True
        )

        # ====================================================
        # RETURN RESULT
        # ====================================================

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
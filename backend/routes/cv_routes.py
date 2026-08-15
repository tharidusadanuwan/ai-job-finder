# backend/routes/cv_routes.py

from fastapi import APIRouter
from fastapi.responses import StreamingResponse

from backend.services.ai_service import (
    generate_cv_content
)

from backend.services.cv_generator import (
    generate_pdf,
    generate_docx
)


router = APIRouter(
    prefix="/cv",
    tags=["AI CV Builder"]
)


# ============================================================
# GENERATE AI CV CONTENT
# ============================================================

@router.post("/generate")
async def generate_cv(cv_data: dict):

    try:

        result = generate_cv_content(
            cv_data
        )

        return {

            "success": True,

            "cv": result

        }

    except Exception as e:

        return {

            "success": False,

            "error": str(e)

        }


# ============================================================
# DOWNLOAD PDF
# ============================================================

@router.post("/download/pdf")
async def download_pdf(cv_data: dict):

    try:

        # Generate AI-enhanced content first
        generated_cv = generate_cv_content(
            cv_data
        )

        pdf_file = generate_pdf(
            generated_cv
        )

        return StreamingResponse(

            pdf_file,

            media_type="application/pdf",

            headers={
                "Content-Disposition":
                "attachment; filename=AI_CV.pdf"
            }

        )

    except Exception as e:

        return {

            "success": False,

            "error": str(e)

        }


# ============================================================
# DOWNLOAD WORD
# ============================================================

@router.post("/download/word")
async def download_word(cv_data: dict):

    try:

        # Generate AI-enhanced content first
        generated_cv = generate_cv_content(
            cv_data
        )

        word_file = generate_docx(
            generated_cv
        )

        return StreamingResponse(

            word_file,

            media_type=(
                "application/vnd.openxmlformats-officedocument."
                "wordprocessingml.document"
            ),

            headers={
                "Content-Disposition":
                "attachment; filename=AI_CV.docx"
            }

        )

    except Exception as e:

        return {

            "success": False,

            "error": str(e)

        }
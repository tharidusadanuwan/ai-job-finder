from fastapi import APIRouter, UploadFile, File

import fitz  # PyMuPDF
import re


router = APIRouter(
    prefix="/ats",
    tags=["ATS Checker"]
)


# ============================================================
# READ PDF
# ============================================================

async def extract_text_from_pdf(file: UploadFile):

    contents = await file.read()

    pdf = fitz.open(
        stream=contents,
        filetype="pdf"
    )

    text = ""

    for page in pdf:

        text += page.get_text()

    pdf.close()

    return text


# ============================================================
# ATS CHECK
# ============================================================

@router.post("/check")
async def check_ats(
    file: UploadFile = File(...)
):

    try:

        # ====================================================
        # FILE VALIDATION
        # ====================================================

        if not file.filename.lower().endswith(".pdf"):

            return {
                "error": "Please upload a PDF CV."
            }

        # ====================================================
        # EXTRACT TEXT
        # ====================================================

        text = await extract_text_from_pdf(file)

        text_lower = text.lower()

        # ====================================================
        # INITIAL SCORE
        # ====================================================

        score = 50

        suggestions = []

        # ====================================================
        # IMPORTANT KEYWORDS
        # ====================================================

        keywords = [

            "python",
            "react",
            "sql",
            "javascript",
            "api",
            "git",
            "html",
            "css"

        ]

        found_keywords = []

        # ====================================================
        # KEYWORD CHECK
        # ====================================================

        for keyword in keywords:

            if keyword in text_lower:

                score += 5

                found_keywords.append(keyword)

        # ====================================================
        # EMAIL CHECK
        # ====================================================

        email_pattern = r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}"

        if re.search(email_pattern, text):

            score += 10

        else:

            suggestions.append(
                "Add a professional email address."
            )

        # ====================================================
        # PHONE CHECK
        # ====================================================

        phone_pattern = r"(?:\+?\d[\d\s().-]{8,}\d)"

        if re.search(phone_pattern, text):

            score += 10

        else:

            suggestions.append(
                "Add a phone number."
            )

        # ====================================================
        # LIMIT SCORE TO 100%
        # ====================================================

        score = min(score, 100)

        # ====================================================
        # ATS STATUS
        # ====================================================

        if score >= 80:

            ats_status = "Excellent ATS Score"

        elif score >= 70:

            ats_status = "ATS Friendly"

        else:

            ats_status = "Needs Improvement"

        # ====================================================
        # RETURN RESULT
        # ====================================================

        return {

            "ats_score": score,

            "status": ats_status,

            "found_keywords": found_keywords,

            "suggestions": suggestions

        }

    except Exception as e:

        return {

            "error": str(e)

        }
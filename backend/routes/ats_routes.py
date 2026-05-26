from fastapi import APIRouter, UploadFile, File
import fitz  # PyMuPDF
import re

router = APIRouter(prefix="/ats", tags=["ATS Checker"])


# ================= READ PDF =================
def extract_text_from_pdf(file):

    pdf = fitz.open(stream=file.file.read(), filetype="pdf")

    text = ""

    for page in pdf:
        text += page.get_text()

    return text


# ================= ATS CHECK =================
@router.post("/check")
async def check_ats(file: UploadFile = File(...)):

    text = extract_text_from_pdf(file)

    text_lower = text.lower()

    score = 50

    suggestions = []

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

    for keyword in keywords:

        if keyword in text_lower:
            score += 5
            found_keywords.append(keyword)

    # CONTACT INFO
    if re.search(r'@\w+', text):
        score += 10
    else:
        suggestions.append("Add email address")

    # PHONE
    if re.search(r'\d{10}', text):
        score += 10
    else:
        suggestions.append("Add phone number")

    # LIMIT SCORE
    if score > 100:
        score = 100

    # ATS STATUS
    ats_status = "ATS Friendly"

    if score < 70:
        ats_status = "Needs Improvement"

    return {
        "ats_score": score,
        "status": ats_status,
        "found_keywords": found_keywords,
        "suggestions": suggestions
    }
# backend/services/ai_service.py

import os
import re
import requests


# ============================================================
# TECHNICAL SKILLS
# ============================================================

TECH_SKILLS = [
    "python",
    "react",
    "node.js",
    "mongodb",
    "mysql",
    "fastapi",
    "django",
    "flutter",
    "java",
    "javascript",
    "typescript",
    "angular",
    "aws",
    "docker",
    "git",
    "html",
    "css",
    "figma",
    "firebase"
]


# ============================================================
# HUGGING FACE CONFIGURATION
# ============================================================

HF_API_URL = os.getenv(
    "HF_API_URL",
    ""
)

HF_API_TOKEN = os.getenv(
    "HF_API_TOKEN",
    ""
)


# ============================================================
# JOB DESCRIPTION - SKILL EXTRACTION
# ============================================================

def extract_skills(text):

    found_skills = []

    text_lower = text.lower()

    for skill in TECH_SKILLS:

        if skill.lower() in text_lower:

            found_skills.append(skill)

    return list(set(found_skills))


# ============================================================
# JOB DESCRIPTION - EXPERIENCE EXTRACTION
# ============================================================

def extract_experience(text):

    match = re.search(
        r"(\d+)\+?\s+(years|year)",
        text.lower()
    )

    if match:

        return match.group(0)

    return "Not specified"


# ============================================================
# JOB DESCRIPTION - SALARY EXTRACTION
# ============================================================

def extract_salary(text):

    salary_patterns = [

        r"\$\d+(?:,\d+)?",

        r"\d+\s?LPA",

        r"\d+\s?USD",

    ]

    for pattern in salary_patterns:

        match = re.search(
            pattern,
            text
        )

        if match:

            return match.group(0)

    return "Not specified"


# ============================================================
# JOB DESCRIPTION - JOB TITLE EXTRACTION
# ============================================================

def extract_job_title(text):

    text_lower = text.lower()

    titles = [

        "react developer",

        "python developer",

        "software engineer",

        "frontend developer",

        "backend developer",

        "full stack developer",

        "flutter developer",

        "ui ux designer",

        "data scientist",

        "ai engineer"

    ]

    for title in titles:

        if title in text_lower:

            return title.title()

    return "Software Engineer"


# ============================================================
# CLEAN JOB DESCRIPTION
# ============================================================

def generate_clean_description(text):

    clean_text = text.strip()

    if len(clean_text) > 1200:

        clean_text = clean_text[:1200]

    return clean_text


# ============================================================
# ANALYZE JOB DESCRIPTION
# ============================================================

def analyze_job_description(text):

    return {

        "job_title": extract_job_title(text),

        "skills": extract_skills(text),

        "experience": extract_experience(text),

        "salary": extract_salary(text),

        "description": generate_clean_description(text)

    }


# ============================================================
# AI CV BUILDER
# ============================================================

def generate_cv_content(cv_data: dict):

    """
    Generate ATS-friendly CV content.

    This function receives CV information from the
    frontend and improves the content using AI.

    Expected input:

    {
        "name": "...",
        "job_title": "...",
        "email": "...",
        "phone": "...",
        "location": "...",
        "summary": "...",
        "experience": [],
        "education": [],
        "skills": [],
        "projects": []
    }

    Returns:

    {
        "name": "...",
        "job_title": "...",
        "summary": "...",
        "experience": [],
        "education": [],
        "skills": [],
        "projects": []
    }
    """

    # ========================================================
    # GET CV DATA
    # ========================================================

    name = cv_data.get(
        "name",
        ""
    )

    job_title = cv_data.get(
        "job_title",
        ""
    )

    email = cv_data.get(
        "email",
        ""
    )

    phone = cv_data.get(
        "phone",
        ""
    )

    location = cv_data.get(
        "location",
        ""
    )

    summary = cv_data.get(
        "summary",
        ""
    )

    experience = cv_data.get(
        "experience",
        []
    )

    education = cv_data.get(
        "education",
        []
    )

    skills = cv_data.get(
        "skills",
        []
    )

    projects = cv_data.get(
        "projects",
        []
    )


    # ========================================================
    # NORMALIZE SKILLS
    # ========================================================

    if isinstance(skills, str):

        skills = [
            skill.strip()
            for skill in skills.split(",")
            if skill.strip()
        ]


    # ========================================================
    # AI GENERATION
    # ========================================================

    improved_summary = generate_ai_summary(

        job_title=job_title,

        summary=summary,

        skills=skills,

        experience=experience,

        projects=projects

    )


    # ========================================================
    # IMPROVE EXPERIENCE
    # ========================================================

    improved_experience = improve_experience(
        experience
    )


    # ========================================================
    # IMPROVE PROJECTS
    # ========================================================

    improved_projects = improve_projects(
        projects
    )


    # ========================================================
    # RETURN CV
    # ========================================================

    return {

        "name": name,

        "job_title": job_title,

        "email": email,

        "phone": phone,

        "location": location,

        "summary": improved_summary,

        "experience": improved_experience,

        "education": education,

        "skills": skills,

        "projects": improved_projects

    }


# ============================================================
# AI SUMMARY GENERATOR
# ============================================================

def generate_ai_summary(
    job_title,
    summary,
    skills,
    experience,
    projects
):

    """
    Generate an ATS-friendly professional summary.

    If Hugging Face is configured, it will be used.

    Otherwise, a professional fallback summary
    will be generated.
    """

    # ========================================================
    # USE EXISTING SUMMARY IF AVAILABLE
    # ========================================================

    if summary and summary.strip():

        cleaned_summary = summary.strip()

        # If Hugging Face is configured, improve it.
        if HF_API_URL and HF_API_TOKEN:

            ai_result = call_huggingface(
                build_summary_prompt(
                    job_title,
                    cleaned_summary,
                    skills
                )
            )

            if ai_result:

                return ai_result

        return cleaned_summary


    # ========================================================
    # TRY HUGGING FACE
    # ========================================================

    if HF_API_URL and HF_API_TOKEN:

        prompt = build_summary_prompt(
            job_title,
            "",
            skills
        )

        ai_result = call_huggingface(
            prompt
        )

        if ai_result:

            return ai_result


    # ========================================================
    # FALLBACK SUMMARY
    # ========================================================

    skills_text = ""

    if skills:

        skills_text = ", ".join(
            str(skill)
            for skill in skills[:8]
        )


    if not job_title:

        job_title = "Software Professional"


    if skills_text:

        return (
            f"Motivated {job_title} with strong technical "
            f"skills in {skills_text}. Experienced in "
            "developing efficient, scalable and "
            "user-focused software solutions. "
            "Demonstrates strong problem-solving, "
            "communication and teamwork abilities."
        )


    return (
        f"Motivated {job_title} with strong technical "
        "knowledge and practical experience in software "
        "development. Experienced in building efficient, "
        "scalable and user-focused applications. "
        "Strong problem-solving and teamwork skills."
    )


# ============================================================
# BUILD AI SUMMARY PROMPT
# ============================================================

def build_summary_prompt(
    job_title,
    summary,
    skills
):

    skills_text = ", ".join(
        str(skill)
        for skill in skills
    )


    prompt = f"""
Create an ATS-friendly professional CV summary.

Job Title:
{job_title}

Existing Summary:
{summary}

Technical Skills:
{skills_text}

Requirements:

- Write 3 to 4 sentences.
- Use professional language.
- Make it suitable for an IT/software engineering CV.
- Include relevant technical skills naturally.
- Do not invent experience.
- Do not invent companies.
- Do not invent qualifications.
- Avoid first-person language.
- Use ATS-friendly keywords.
- Keep it concise.
"""

    return prompt.strip()


# ============================================================
# HUGGING FACE API
# ============================================================

def call_huggingface(prompt):

    """
    Send a prompt to Hugging Face.

    HF_API_URL and HF_API_TOKEN must be configured
    as environment variables.
    """

    if not HF_API_URL:

        return None

    if not HF_API_TOKEN:

        return None


    try:

        headers = {

            "Authorization":
                f"Bearer {HF_API_TOKEN}",

            "Content-Type":
                "application/json"

        }


        payload = {

            "inputs": prompt,

            "parameters": {

                "max_new_tokens": 300,

                "temperature": 0.7,

                "return_full_text": False

            }

        }


        response = requests.post(

            HF_API_URL,

            headers=headers,

            json=payload,

            timeout=60

        )


        if response.status_code != 200:

            print(
                "Hugging Face API Error:",
                response.status_code,
                response.text
            )

            return None


        data = response.json()


        # ====================================================
        # COMMON HUGGING FACE RESPONSE FORMAT
        # ====================================================

        if isinstance(data, list):

            if len(data) > 0:

                first_result = data[0]

                if isinstance(
                    first_result,
                    dict
                ):

                    generated_text = (
                        first_result.get(
                            "generated_text"
                        )
                    )

                    if generated_text:

                        return clean_ai_text(
                            generated_text
                        )


        # ====================================================
        # ALTERNATIVE RESPONSE FORMAT
        # ====================================================

        if isinstance(data, dict):

            generated_text = data.get(
                "generated_text"
            )

            if generated_text:

                return clean_ai_text(
                    generated_text
                )


        return None


    except requests.exceptions.Timeout:

        print(
            "Hugging Face API request timed out."
        )

        return None


    except requests.exceptions.RequestException as e:

        print(
            "Hugging Face request failed:",
            str(e)
        )

        return None


    except Exception as e:

        print(
            "Hugging Face unexpected error:",
            str(e)
        )

        return None


# ============================================================
# CLEAN AI RESPONSE
# ============================================================

def clean_ai_text(text):

    if not text:

        return ""

    text = text.strip()


    # Remove common unwanted prefixes

    prefixes = [

        "professional summary:",

        "summary:",

        "professional profile:",

        "cv summary:"

    ]


    lower_text = text.lower()


    for prefix in prefixes:

        if lower_text.startswith(prefix):

            text = text[
                len(prefix):
            ].strip()

            break


    return text


# ============================================================
# IMPROVE EXPERIENCE
# ============================================================

def improve_experience(
    experience
):

    if not experience:

        return []


    improved = []


    for item in experience:

        # ====================================================
        # STRING EXPERIENCE
        # ====================================================

        if isinstance(item, str):

            description = item.strip()

            if description:

                improved.append({

                    "title": "",

                    "company": "",

                    "description":
                        improve_text(
                            description
                        )

                })

            continue


        # ====================================================
        # DICTIONARY EXPERIENCE
        # ====================================================

        if isinstance(item, dict):

            title = item.get(
                "title",
                ""
            )

            company = item.get(
                "company",
                ""
            )

            description = item.get(
                "description",
                ""
            )

            improved_description = (
                improve_text(
                    description
                )
                if description
                else ""
            )


            improved.append({

                "title": title,

                "company": company,

                "description":
                    improved_description

            })


    return improved


# ============================================================
# IMPROVE PROJECTS
# ============================================================

def improve_projects(
    projects
):

    if not projects:

        return []


    improved = []


    for item in projects:

        # ====================================================
        # STRING PROJECT
        # ====================================================

        if isinstance(item, str):

            project_name = item.strip()

            if project_name:

                improved.append({

                    "name": project_name,

                    "description": ""

                })

            continue


        # ====================================================
        # DICTIONARY PROJECT
        # ====================================================

        if isinstance(item, dict):

            name = item.get(
                "name",
                ""
            )

            description = item.get(
                "description",
                ""
            )

            improved_description = (
                improve_text(
                    description
                )
                if description
                else ""
            )


            improved.append({

                "name": name,

                "description":
                    improved_description

            })


    return improved


# ============================================================
# BASIC TEXT IMPROVEMENT
# ============================================================

def improve_text(text):

    if not text:

        return ""


    text = text.strip()


    # ========================================================
    # BASIC CLEANING
    # ========================================================

    text = re.sub(
        r"\s+",
        " ",
        text
    )


    # ========================================================
    # CAPITALIZE FIRST CHARACTER
    # ========================================================

    if text:

        text = (
            text[0].upper()
            + text[1:]
        )


    return text
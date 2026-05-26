import re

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


def extract_skills(text):

    found_skills = []

    text_lower = text.lower()

    for skill in TECH_SKILLS:

        if skill.lower() in text_lower:
            found_skills.append(skill)

    return list(set(found_skills))


def extract_experience(text):

    match = re.search(
        r"(\d+)\+?\s+(years|year)",
        text.lower()
    )

    if match:
        return match.group(0)

    return "Not specified"


def extract_salary(text):

    salary_patterns = [
        r"\$\d+(?:,\d+)?",
        r"\d+\s?LPA",
        r"\d+\s?USD",
    ]

    for pattern in salary_patterns:

        match = re.search(pattern, text)

        if match:
            return match.group(0)

    return "Not specified"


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


def generate_clean_description(text):

    clean_text = text.strip()

    if len(clean_text) > 1200:
        clean_text = clean_text[:1200]

    return clean_text


def analyze_job_description(text):

    return {

        "job_title": extract_job_title(text),

        "skills": extract_skills(text),

        "experience": extract_experience(text),

        "salary": extract_salary(text),

        "description": generate_clean_description(text)
    }

# ================= COMMON TECH SKILLS =================

SKILLS_DB = [

    "python",
    "java",
    "javascript",
    "react",
    "node",
    "nodejs",
    "express",
    "mongodb",
    "mysql",
    "sql",
    "html",
    "css",
    "typescript",
    "angular",
    "flutter",
    "dart",
    "firebase",
    "php",
    "laravel",
    "fastapi",
    "django",
    "machine learning",
    "ai",
    "figma",
    "photoshop",
    "ui",
    "ux",
    "c",
    "c++",
    "c#",
    "git",
    "github"

]

# ================= EXTRACT SKILLS =================

def extract_skills(text):

    text = text.lower()

    found_skills = []

    for skill in SKILLS_DB:

        if skill in text:

            found_skills.append(skill)

    return list(set(found_skills))


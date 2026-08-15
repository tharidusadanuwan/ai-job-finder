# backend/services/cv_generator.py

from io import BytesIO

from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib.enums import TA_CENTER

from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    HRFlowable
)

from docx import Document


# ============================================================
# GENERATE PDF
# ============================================================

def generate_pdf(cv_data: dict):

    buffer = BytesIO()

    document = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=40,
        leftMargin=40,
        topMargin=40,
        bottomMargin=40
    )

    styles = getSampleStyleSheet()

    name_style = styles["Title"]

    name_style.alignment = TA_CENTER

    story = []

    # ========================================================
    # NAME
    # ========================================================

    story.append(
        Paragraph(
            cv_data.get("name", ""),
            name_style
        )
    )

    story.append(
        Spacer(1, 5)
    )

    # ========================================================
    # JOB TITLE
    # ========================================================

    story.append(
        Paragraph(
            cv_data.get("job_title", ""),
            styles["Heading2"]
        )
    )

    story.append(
        Spacer(1, 15)
    )

    story.append(
        HRFlowable(
            width="100%",
            thickness=1
        )
    )

    story.append(
        Spacer(1, 15)
    )

    # ========================================================
    # PROFESSIONAL SUMMARY
    # ========================================================

    story.append(
        Paragraph(
            "PROFESSIONAL SUMMARY",
            styles["Heading2"]
        )
    )

    story.append(
        Paragraph(
            cv_data.get("summary", ""),
            styles["BodyText"]
        )
    )

    story.append(
        Spacer(1, 15)
    )

    # ========================================================
    # SKILLS
    # ========================================================

    story.append(
        Paragraph(
            "SKILLS",
            styles["Heading2"]
        )
    )

    skills = cv_data.get("skills", [])

    if isinstance(skills, list):

        skills_text = ", ".join(
            str(skill)
            for skill in skills
        )

    else:

        skills_text = str(skills)

    story.append(
        Paragraph(
            skills_text,
            styles["BodyText"]
        )
    )

    story.append(
        Spacer(1, 15)
    )

    # ========================================================
    # EXPERIENCE
    # ========================================================

    story.append(
        Paragraph(
            "EXPERIENCE",
            styles["Heading2"]
        )
    )

    for experience in cv_data.get(
        "experience",
        []
    ):

        if isinstance(experience, dict):

            title = experience.get(
                "title",
                ""
            )

            company = experience.get(
                "company",
                ""
            )

            description = experience.get(
                "description",
                ""
            )

            story.append(
                Paragraph(
                    f"<b>{title}</b> - {company}",
                    styles["Heading3"]
                )
            )

            story.append(
                Paragraph(
                    description,
                    styles["BodyText"]
                )
            )

            story.append(
                Spacer(1, 10)
            )

    # ========================================================
    # EDUCATION
    # ========================================================

    story.append(
        Paragraph(
            "EDUCATION",
            styles["Heading2"]
        )
    )

    for education in cv_data.get(
        "education",
        []
    ):

        if isinstance(education, dict):

            qualification = education.get(
                "qualification",
                ""
            )

            institution = education.get(
                "institution",
                ""
            )

            story.append(
                Paragraph(
                    f"<b>{qualification}</b> - {institution}",
                    styles["BodyText"]
                )
            )

            story.append(
                Spacer(1, 8)
            )

    # ========================================================
    # PROJECTS
    # ========================================================

    story.append(
        Paragraph(
            "PROJECTS",
            styles["Heading2"]
        )
    )

    for project in cv_data.get(
        "projects",
        []
    ):

        if isinstance(project, dict):

            project_name = project.get(
                "name",
                ""
            )

            description = project.get(
                "description",
                ""
            )

            story.append(
                Paragraph(
                    f"<b>{project_name}</b>",
                    styles["Heading3"]
                )
            )

            story.append(
                Paragraph(
                    description,
                    styles["BodyText"]
                )
            )

            story.append(
                Spacer(1, 10)
            )

    # ========================================================
    # BUILD
    # ========================================================

    document.build(story)

    buffer.seek(0)

    return buffer


# ============================================================
# GENERATE WORD DOCUMENT
# ============================================================

def generate_docx(cv_data: dict):

    document = Document()

    # ========================================================
    # NAME
    # ========================================================

    document.add_heading(
        cv_data.get("name", ""),
        0
    )

    document.add_paragraph(
        cv_data.get("job_title", "")
    )

    # ========================================================
    # SUMMARY
    # ========================================================

    document.add_heading(
        "Professional Summary",
        level=1
    )

    document.add_paragraph(
        cv_data.get("summary", "")
    )

    # ========================================================
    # SKILLS
    # ========================================================

    document.add_heading(
        "Skills",
        level=1
    )

    skills = cv_data.get(
        "skills",
        []
    )

    if isinstance(skills, list):

        document.add_paragraph(
            ", ".join(
                str(skill)
                for skill in skills
            )
        )

    else:

        document.add_paragraph(
            str(skills)
        )

    # ========================================================
    # EXPERIENCE
    # ========================================================

    document.add_heading(
        "Experience",
        level=1
    )

    for experience in cv_data.get(
        "experience",
        []
    ):

        if isinstance(experience, dict):

            title = experience.get(
                "title",
                ""
            )

            company = experience.get(
                "company",
                ""
            )

            description = experience.get(
                "description",
                ""
            )

            document.add_heading(
                f"{title} - {company}",
                level=2
            )

            document.add_paragraph(
                description
            )

    # ========================================================
    # EDUCATION
    # ========================================================

    document.add_heading(
        "Education",
        level=1
    )

    for education in cv_data.get(
        "education",
        []
    ):

        if isinstance(education, dict):

            qualification = education.get(
                "qualification",
                ""
            )

            institution = education.get(
                "institution",
                ""
            )

            document.add_paragraph(
                f"{qualification} - {institution}"
            )

    # ========================================================
    # PROJECTS
    # ========================================================

    document.add_heading(
        "Projects",
        level=1
    )

    for project in cv_data.get(
        "projects",
        []
    ):

        if isinstance(project, dict):

            project_name = project.get(
                "name",
                ""
            )

            description = project.get(
                "description",
                ""
            )

            document.add_heading(
                project_name,
                level=2
            )

            document.add_paragraph(
                description
            )

    # ========================================================
    # SAVE TO MEMORY
    # ========================================================

    buffer = BytesIO()

    document.save(buffer)

    buffer.seek(0)

    return buffer
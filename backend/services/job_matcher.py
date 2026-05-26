# ================= MATCH SCORE =================

def calculate_match(cv_skills, job_skills):

    cv_set = set(
        [s.lower().strip() for s in cv_skills]
    )

    job_set = set(
        [s.lower().strip() for s in job_skills]
    )

    common = cv_set.intersection(job_set)

    if len(job_set) == 0:
        return 0

    score = (
        len(common) / len(job_set)
    ) * 100

    return round(score, 2)


# ================= MATCH JOBS =================

def match_jobs(cv_skills, jobs):

    results = []

    for job in jobs:

        # ================= CONVERT DB SKILLS =================

        if isinstance(job.skills, str):

            job_skills = job.skills.split(",")

        else:

            job_skills = []

        # ================= SCORE =================

        score = calculate_match(
            cv_skills,
            job_skills
        )

        # ================= MATCHED SKILLS =================

        matched_skills = list(

            set(
                [s.lower() for s in cv_skills]
            ).intersection(

                set(
                    [s.lower().strip() for s in job_skills]
                )
            )
        )

        # ================= SAVE RESULT =================

        results.append({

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

            "matched_skills": matched_skills

        })

    # ================= SORT =================

    results.sort(

        key=lambda x: x["match_score"],

        reverse=True

    )

    return results
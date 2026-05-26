from backend.services.embedding_service import semantic_similarity

def match_jobs_semantic(cv_text, jobs):
    results = []

    for job in jobs:
        job_text = job["title"] + " " + " ".join(job["skills"])

        score = semantic_similarity(cv_text, job_text)

        results.append({
            "job_title": job["title"],
            "match_score": score
        })

    results.sort(key=lambda x: x["match_score"], reverse=True)

    return results
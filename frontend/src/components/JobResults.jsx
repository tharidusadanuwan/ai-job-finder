import "../styles/uploadcv-jobresults.css";

export default function JobResults({ data }) {

  if (!data) {
    return (
      <p style={{ color: "white" }}>
        No results yet
      </p>
    );
  }

  return (

    <div className="results-section">

      {/* ================= SKILLS ================= */}

      <h2>Detected Skills ⚡</h2>

      <div className="skills-wrap">

        {data.skills &&
        data.skills.length > 0 ? (

          data.skills.map((skill, i) => (

            <span
              key={i}
              className="skill-tag"
            >
              {skill}
            </span>

          ))

        ) : (

          <p>No skills detected</p>

        )}

      </div>

      {/* ================= MATCHED JOBS ================= */}

      <h2 style={{ marginTop: "30px" }}>
        Matched Jobs 💼
      </h2>

      {data.jobs &&
      data.jobs.length > 0 ? (

        data.jobs.map((job, i) => (

          <div
            key={i}
            className="job-card"
          >

            <h3>
              {job.job_title}
            </h3>

            <p>
              <strong>Company:</strong>{" "}
              {job.company}
            </p>

            <p>
              <strong>Match Score:</strong>{" "}
              {job.match_score}%
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {job.status}
            </p>

            <div className="skills-wrap">

              {job.matched_skills?.map(
                (skill, index) => (

                  <span
                    key={index}
                    className="skill-tag"
                  >
                    {skill}
                  </span>

                )
              )}

            </div>

          </div>

        ))

      ) : (

        <p>
          No matching jobs found
        </p>

      )}

    </div>
  );
}
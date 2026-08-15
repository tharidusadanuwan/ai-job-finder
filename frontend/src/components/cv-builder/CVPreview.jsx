export default function CVPreview({
  personalInfo,
  education,
  experience,
  skills,
  projects,
}) {

  return (
    <div className="preview-wrapper">

      <div
        id="cv-preview"
        className="cv-preview"
      >

        {/* ================= HEADER ================= */}

        <div className="cv-header">

          <h1>
            {personalInfo.fullName ||
              "Your Name"}
          </h1>

          <p className="cv-job-title">
            {experience?.[0]?.position ||
              "Professional"}
          </p>

          <div className="cv-contact">

            {personalInfo.email && (
              <span>
                {personalInfo.email}
              </span>
            )}

            {personalInfo.phone && (
              <span>
                {personalInfo.phone}
              </span>
            )}

            {personalInfo.location && (
              <span>
                {personalInfo.location}
              </span>
            )}

          </div>

          <div className="cv-links">

            {personalInfo.linkedin && (
              <span>
                {personalInfo.linkedin}
              </span>
            )}

            {personalInfo.github && (
              <span>
                {personalInfo.github}
              </span>
            )}

            {personalInfo.portfolio && (
              <span>
                {personalInfo.portfolio}
              </span>
            )}

          </div>

        </div>

        {/* ================= SUMMARY ================= */}

        {personalInfo.professionalSummary && (

          <section className="cv-section">

            <h2>
              PROFESSIONAL SUMMARY
            </h2>

            <p>
              {personalInfo.professionalSummary}
            </p>

          </section>

        )}

        {/* ================= SKILLS ================= */}

        {skills.length > 0 && (

          <section className="cv-section">

            <h2>
              TECHNICAL SKILLS
            </h2>

            <p className="cv-skills">

              {skills.join(" • ")}

            </p>

          </section>

        )}

        {/* ================= EXPERIENCE ================= */}

        {experience.some(
          (item) =>
            item.company ||
            item.position ||
            item.description
        ) && (

          <section className="cv-section">

            <h2>
              EXPERIENCE
            </h2>

            {experience.map(
              (item, index) => {

                if (
                  !item.company &&
                  !item.position &&
                  !item.description
                ) {
                  return null;
                }

                return (
                  <div
                    className="cv-item"
                    key={index}
                  >

                    <div className="cv-item-header">

                      <div>

                        <h3>
                          {item.position}
                        </h3>

                        <strong>
                          {item.company}
                        </strong>

                      </div>

                      <span>
                        {item.startDate}
                        {" - "}
                        {item.endDate}
                      </span>

                    </div>

                    {item.description && (

                      <p>
                        {item.description}
                      </p>

                    )}

                  </div>
                );
              }
            )}

          </section>
        )}

        {/* ================= EDUCATION ================= */}

        {education.some(
          (item) =>
            item.institution ||
            item.degree ||
            item.field
        ) && (

          <section className="cv-section">

            <h2>
              EDUCATION
            </h2>

            {education.map(
              (item, index) => {

                if (
                  !item.institution &&
                  !item.degree &&
                  !item.field
                ) {
                  return null;
                }

                return (
                  <div
                    className="cv-item"
                    key={index}
                  >

                    <div className="cv-item-header">

                      <div>

                        <h3>
                          {item.degree}
                        </h3>

                        <strong>
                          {item.institution}
                        </strong>

                        {item.field && (
                          <div>
                            {item.field}
                          </div>
                        )}

                      </div>

                      <span>
                        {item.startDate}
                        {" - "}
                        {item.endDate}
                      </span>

                    </div>

                    {item.description && (

                      <p>
                        {item.description}
                      </p>

                    )}

                  </div>
                );
              }
            )}

          </section>
        )}

        {/* ================= PROJECTS ================= */}

        {projects.some(
          (item) =>
            item.name ||
            item.description ||
            item.technologies
        ) && (

          <section className="cv-section">

            <h2>
              PROJECTS
            </h2>

            {projects.map(
              (item, index) => {

                if (
                  !item.name &&
                  !item.description &&
                  !item.technologies
                ) {
                  return null;
                }

                return (
                  <div
                    className="cv-item"
                    key={index}
                  >

                    <h3>
                      {item.name}
                    </h3>

                    {item.technologies && (

                      <strong>
                        Technologies:{" "}
                        {item.technologies}
                      </strong>

                    )}

                    {item.description && (

                      <p>
                        {item.description}
                      </p>

                    )}

                    {item.link && (

                      <p className="project-link">
                        {item.link}
                      </p>

                    )}

                  </div>
                );
              }
            )}

          </section>
        )}

      </div>

    </div>
  );
}
export default function Projects({
  data,
  setData,
}) {

  const addProject = () => {

    setData([
      ...data,
      {
        name: "",
        technologies: "",
        description: "",
        link: "",
      },
    ]);
  };

  const removeProject = (index) => {

    if (data.length === 1) {
      return;
    }

    setData(
      data.filter(
        (_, i) => i !== index
      )
    );
  };

  const handleChange = (
    index,
    field,
    value
  ) => {

    const updated = [...data];

    updated[index][field] = value;

    setData(updated);
  };

  return (
    <div className="cv-form-card">

      <div className="form-section-title">

        <span>
          🚀
        </span>

        <div>
          <h2>
            Projects
          </h2>

          <p>
            Showcase your best projects
          </p>
        </div>

      </div>

      {data.map((project, index) => (

        <div
          className="repeatable-form"
          key={index}
        >

          <div className="repeatable-header">

            <h3>
              Project {index + 1}
            </h3>

            {data.length > 1 && (

              <button
                className="remove-btn"
                onClick={() =>
                  removeProject(index)
                }
              >
                Remove
              </button>

            )}

          </div>

          <div className="form-grid">

            <div className="form-group">

              <label>
                Project Name
              </label>

              <input
                type="text"
                value={project.name}
                onChange={(e) =>
                  handleChange(
                    index,
                    "name",
                    e.target.value
                  )
                }
                placeholder="AI Smart Job Finder"
              />

            </div>

            <div className="form-group">

              <label>
                Technologies
              </label>

              <input
                type="text"
                value={project.technologies}
                onChange={(e) =>
                  handleChange(
                    index,
                    "technologies",
                    e.target.value
                  )
                }
                placeholder="React, FastAPI, Python"
              />

            </div>

            <div className="form-group">

              <label>
                Project Link
              </label>

              <input
                type="text"
                value={project.link}
                onChange={(e) =>
                  handleChange(
                    index,
                    "link",
                    e.target.value
                  )
                }
                placeholder="https://github.com/..."
              />

            </div>

            <div className="form-group full-width">

              <label>
                Project Description
              </label>

              <textarea
                value={project.description}
                onChange={(e) =>
                  handleChange(
                    index,
                    "description",
                    e.target.value
                  )
                }
                placeholder="Describe the project, your role, technologies used, and key achievements..."
                rows="5"
              />

            </div>

          </div>

        </div>

      ))}

      <button
        className="add-item-btn"
        onClick={addProject}
      >
        + Add Project
      </button>

    </div>
  );
}
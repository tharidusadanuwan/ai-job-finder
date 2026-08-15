export default function Experience({
  data,
  setData,
}) {

  const addExperience = () => {

    setData([
      ...data,
      {
        company: "",
        position: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ]);
  };

  const removeExperience = (index) => {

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
          💼
        </span>

        <div>
          <h2>
            Work Experience
          </h2>

          <p>
            Add your professional experience
          </p>
        </div>

      </div>

      {data.map((experience, index) => (

        <div
          className="repeatable-form"
          key={index}
        >

          <div className="repeatable-header">

            <h3>
              Experience {index + 1}
            </h3>

            {data.length > 1 && (

              <button
                className="remove-btn"
                onClick={() =>
                  removeExperience(index)
                }
              >
                Remove
              </button>

            )}

          </div>

          <div className="form-grid">

            <div className="form-group">

              <label>
                Job Title
              </label>

              <input
                type="text"
                value={experience.position}
                onChange={(e) =>
                  handleChange(
                    index,
                    "position",
                    e.target.value
                  )
                }
                placeholder="Software Engineer"
              />

            </div>

            <div className="form-group">

              <label>
                Company
              </label>

              <input
                type="text"
                value={experience.company}
                onChange={(e) =>
                  handleChange(
                    index,
                    "company",
                    e.target.value
                  )
                }
                placeholder="Company Name"
              />

            </div>

            <div className="form-group">

              <label>
                Start Date
              </label>

              <input
                type="text"
                value={experience.startDate}
                onChange={(e) =>
                  handleChange(
                    index,
                    "startDate",
                    e.target.value
                  )
                }
                placeholder="Jan 2024"
              />

            </div>

            <div className="form-group">

              <label>
                End Date
              </label>

              <input
                type="text"
                value={experience.endDate}
                onChange={(e) =>
                  handleChange(
                    index,
                    "endDate",
                    e.target.value
                  )
                }
                placeholder="Present"
              />

            </div>

            <div className="form-group full-width">

              <label>
                Responsibilities & Achievements
              </label>

              <textarea
                value={experience.description}
                onChange={(e) =>
                  handleChange(
                    index,
                    "description",
                    e.target.value
                  )
                }
                placeholder="Describe your responsibilities, achievements, and technologies used..."
                rows="5"
              />

            </div>

          </div>

        </div>

      ))}

      <button
        className="add-item-btn"
        onClick={addExperience}
      >
        + Add Experience
      </button>

    </div>
  );
}
export default function Education({
  data,
  setData,
}) {

  const addEducation = () => {

    setData([
      ...data,
      {
        institution: "",
        degree: "",
        field: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ]);
  };

  const removeEducation = (index) => {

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
          🎓
        </span>

        <div>
          <h2>
            Education
          </h2>

          <p>
            Add your academic background
          </p>
        </div>

      </div>

      {data.map((education, index) => (

        <div
          className="repeatable-form"
          key={index}
        >

          <div className="repeatable-header">

            <h3>
              Education {index + 1}
            </h3>

            {data.length > 1 && (

              <button
                className="remove-btn"
                onClick={() =>
                  removeEducation(index)
                }
              >
                Remove
              </button>

            )}

          </div>

          <div className="form-grid">

            <div className="form-group">

              <label>
                Institution
              </label>

              <input
                type="text"
                value={education.institution}
                onChange={(e) =>
                  handleChange(
                    index,
                    "institution",
                    e.target.value
                  )
                }
                placeholder="University / College"
              />

            </div>

            <div className="form-group">

              <label>
                Degree
              </label>

              <input
                type="text"
                value={education.degree}
                onChange={(e) =>
                  handleChange(
                    index,
                    "degree",
                    e.target.value
                  )
                }
                placeholder="BEng (Hons)"
              />

            </div>

            <div className="form-group">

              <label>
                Field of Study
              </label>

              <input
                type="text"
                value={education.field}
                onChange={(e) =>
                  handleChange(
                    index,
                    "field",
                    e.target.value
                  )
                }
                placeholder="Computer Software Engineering"
              />

            </div>

            <div className="form-group">

              <label>
                Start Date
              </label>

              <input
                type="text"
                value={education.startDate}
                onChange={(e) =>
                  handleChange(
                    index,
                    "startDate",
                    e.target.value
                  )
                }
                placeholder="2021"
              />

            </div>

            <div className="form-group">

              <label>
                End Date
              </label>

              <input
                type="text"
                value={education.endDate}
                onChange={(e) =>
                  handleChange(
                    index,
                    "endDate",
                    e.target.value
                  )
                }
                placeholder="2025"
              />

            </div>

            <div className="form-group full-width">

              <label>
                Description
              </label>

              <textarea
                value={education.description}
                onChange={(e) =>
                  handleChange(
                    index,
                    "description",
                    e.target.value
                  )
                }
                placeholder="Relevant coursework, achievements, etc."
                rows="3"
              />

            </div>

          </div>

        </div>

      ))}

      <button
        className="add-item-btn"
        onClick={addEducation}
      >
        + Add Education
      </button>

    </div>
  );
}
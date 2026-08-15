import { useState } from "react";

export default function Skills({
  skills,
  setSkills,
}) {

  const [skillInput, setSkillInput] =
    useState("");

  const addSkill = () => {

    const skill =
      skillInput.trim();

    if (!skill) {
      return;
    }

    if (
      skills.some(
        (item) =>
          item.toLowerCase() ===
          skill.toLowerCase()
      )
    ) {
      setSkillInput("");
      return;
    }

    setSkills([
      ...skills,
      skill,
    ]);

    setSkillInput("");
  };

  const removeSkill = (index) => {

    setSkills(
      skills.filter(
        (_, i) => i !== index
      )
    );
  };

  const handleKeyDown = (e) => {

    if (e.key === "Enter") {

      e.preventDefault();

      addSkill();
    }
  };

  return (
    <div className="cv-form-card">

      <div className="form-section-title">

        <span>
          🧠
        </span>

        <div>
          <h2>
            Skills
          </h2>

          <p>
            Add your technical and professional skills
          </p>
        </div>

      </div>

      <div className="skill-input-row">

        <input
          type="text"
          value={skillInput}
          onChange={(e) =>
            setSkillInput(
              e.target.value
            )
          }
          onKeyDown={handleKeyDown}
          placeholder="e.g. React.js"
        />

        <button
          type="button"
          onClick={addSkill}
          className="add-skill-btn"
        >
          Add
        </button>

      </div>

      {skills.length > 0 && (

        <div className="builder-skills-list">

          {skills.map(
            (skill, index) => (

              <span
                className="builder-skill-tag"
                key={index}
              >

                {skill}

                <button
                  type="button"
                  onClick={() =>
                    removeSkill(index)
                  }
                >
                  ×
                </button>

              </span>

            )
          )}

        </div>

      )}

    </div>
  );
}
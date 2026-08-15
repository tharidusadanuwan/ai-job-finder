export default function PersonalInfo({
  data,
  setData,
}) {

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="cv-form-card">

      {/* ================= TITLE ================= */}

      <div className="form-section-title">

        <span>
          👤
        </span>

        <div>
          <h2>
            Personal Information
          </h2>

          <p>
            Add your contact and professional details
          </p>
        </div>

      </div>

      {/* ================= FORM ================= */}

      <div className="form-grid">

        {/* FULL NAME */}

        <div className="form-group">

          <label>
            Full Name *
          </label>

          <input
            type="text"
            name="fullName"
            value={data.fullName || ""}
            onChange={handleChange}
            placeholder="John Doe"
          />

        </div>

        {/* EMAIL */}

        <div className="form-group">

          <label>
            Email *
          </label>

          <input
            type="email"
            name="email"
            value={data.email || ""}
            onChange={handleChange}
            placeholder="john@example.com"
          />

        </div>

        {/* PHONE */}

        <div className="form-group">

          <label>
            Phone
          </label>

          <input
            type="text"
            name="phone"
            value={data.phone || ""}
            onChange={handleChange}
            placeholder="+94 77 123 4567"
          />

        </div>

        {/* LOCATION */}

        <div className="form-group">

          <label>
            Location
          </label>

          <input
            type="text"
            name="location"
            value={data.location || ""}
            onChange={handleChange}
            placeholder="Colombo, Sri Lanka"
          />

        </div>

        {/* LINKEDIN */}

        <div className="form-group">

          <label>
            LinkedIn
          </label>

          <input
            type="text"
            name="linkedin"
            value={data.linkedin || ""}
            onChange={handleChange}
            placeholder="linkedin.com/in/yourname"
          />

        </div>

        {/* GITHUB */}

        <div className="form-group">

          <label>
            GitHub
          </label>

          <input
            type="text"
            name="github"
            value={data.github || ""}
            onChange={handleChange}
            placeholder="github.com/yourname"
          />

        </div>

        {/* PORTFOLIO */}

        <div className="form-group full-width">

          <label>
            Portfolio
          </label>

          <input
            type="text"
            name="portfolio"
            value={data.portfolio || ""}
            onChange={handleChange}
            placeholder="yourportfolio.com"
          />

        </div>

        {/* PROFESSIONAL SUMMARY */}

        <div className="form-group full-width">

          <label>
            Professional Summary
          </label>

          <textarea
            name="professionalSummary"
            value={data.professionalSummary || ""}
            onChange={handleChange}
            placeholder="Write a short professional summary or let AI generate it..."
            rows={5}
          />

        </div>

      </div>

    </div>
  );
}
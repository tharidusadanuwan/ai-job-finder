import { useState, useEffect } from "react";
import axios from "axios";

import "../styles/uploadcv-jobresults.css";
import { useNavigate } from "react-router-dom";

export default function FindEmployeesPage({ setView }) {

  // ================= STATES =================

  const [file, setFile] = useState(null);

  const [company, setCompany] = useState("");

  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(false);

  const [jobs, setJobs] = useState([]);

  const [selectedJob, setSelectedJob] = useState(null);

  const [userId, setUserId] = useState(null);

  const navigate = useNavigate();

  // ================= GET USER ID =================

  useEffect(() => {

    const storedUserId =
      localStorage.getItem("user_id");

    console.log(
      "USER ID FROM STORAGE:",
      storedUserId
    );

    if (
      storedUserId &&
      storedUserId !== "undefined"
    ) {

      setUserId(storedUserId);

    }

  }, []);

  // ================= LOAD JOBS =================

  useEffect(() => {

    if (userId) {

      fetchJobs();

    }

  }, [userId]);

  // ================= FETCH USER JOBS =================

  const fetchJobs = async () => {

    try {

      const res = await axios.get(
        `http://127.0.0.1:8000/jobs/all-jobs/${userId}`
      );

      // ================= SORT OPEN JOBS FIRST =================

      const sortedJobs =
        res.data.sort((a, b) => {

          if (
            a.status?.toLowerCase() === "open" &&
            b.status?.toLowerCase() !== "open"
          ) {
            return -1;
          }

          if (
            a.status?.toLowerCase() !== "open" &&
            b.status?.toLowerCase() === "open"
          ) {
            return 1;
          }

          return 0;
        });

      setJobs(sortedJobs);

    } catch (err) {

      console.log(err);
    }
  };

  // ================= POST JOB =================

  const uploadJob = async () => {

    // ================= LOGIN CHECK =================

    if (!userId) {

      alert("Please login again");

      return;
    }

    // ================= COMPANY CHECK =================

    if (!company) {

      alert("Please enter company name");

      return;
    }

    // ================= DESCRIPTION CHECK =================

    if (!description && !file) {

      alert(
        "Please upload file or add description"
      );

      return;
    }

    try {

      setLoading(true);

      const formData =
        new FormData();

      // ================= FILE =================

      if (file) {

        formData.append(
          "file",
          file
        );
      }

      // ================= COMPANY =================

      formData.append(
        "company",
        company
      );

      // ================= DESCRIPTION =================

      formData.append(
        "description",
        description
      );

      // ================= USER ID =================

      formData.append(
        "user_id",
        userId
      );

      // ================= API =================

      await axios.post(
        "http://127.0.0.1:8000/jobs/add-job",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data"
          }
        }
      );

      alert("Job posted successfully!");

      fetchJobs();

      // ================= CLEAR FORM =================

      setCompany("");

      setDescription("");

      setFile(null);

    } catch (err) {

      console.log(err);

      alert("Failed to post job");

    } finally {

      setLoading(false);
    }
  };

  // ================= DELETE JOB =================

  const deleteJob = async (id) => {

    try {

      await axios.delete(
        `http://127.0.0.1:8000/jobs/delete-job/${id}`
      );

      fetchJobs();

      if (selectedJob?.id === id) {

        setSelectedJob(null);
      }

    } catch (err) {

      console.log(err);
    }
  };

  // ================= COUNTS =================

  const totalJobs = jobs.length;

  const openJobs = jobs.filter(
    (job) =>
      job.status?.toLowerCase() === "open"
  ).length;

  const closedJobs = jobs.filter(
    (job) =>
      job.status?.toLowerCase() === "closed"
  ).length;

  return (

    <div className="employees-page">

      <div className="employees-layout">

        {/* ================= LEFT SIDE ================= */}

        <div className="left-side">

          {/* ================= POST JOB ================= */}

          <div className="upload-section">

            <h2>
              Post a New Job 🧑‍💼
            </h2>

            <p className="upload-subtitle">
              Upload PDF/DOCX or paste
              job description
            </p>

            <input
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e) =>
                setCompany(
                  e.target.value
                )
              }
              className="job-input"
            />

            <textarea
              placeholder="Paste Job Description..."
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              className="job-textarea"
            />

            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) =>
                setFile(
                  e.target.files[0]
                )
              }
            />

            <button
              onClick={uploadJob}
              disabled={loading}
            >
              {loading
                ? "AI Processing..."
                : "Post Job"}
            </button>

          </div>

          {/* ================= OVERALL ================= */}

          <div className="overall-section">

            <h2>
              Overall Stats 📊
            </h2>

            <div className="overall-grid">

              <div className="overall-card">

                <h3>
                  {totalJobs}
                </h3>

                <p>
                  Total Jobs
                </p>

              </div>

              <div className="overall-card open">

                <h3>
                  {openJobs}
                </h3>

                <p>
                  Open Jobs
                </p>

              </div>

              <div className="overall-card closed">

                <h3>
                  {closedJobs}
                </h3>

                <p>
                  Closed Jobs
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="right-side">

          <div className="results-section">

            <h2>
              Your Posted Jobs 📋
            </h2>

            {jobs.length === 0 ? (

              <p className="empty-text">
                No jobs posted yet
              </p>

            ) : (

              jobs.map((job) => (

                <div
                  key={job.id}
                  className="posted-job-card"
                  onClick={() =>
                    setSelectedJob(job)
                  }
                >

                  <div className="job-top">

                    <h3>
                      {job.job_title}
                    </h3>

                    <span
                      className={
                        job.status?.toLowerCase() === "open"
                          ? "status-badge open"
                          : "status-badge closed"
                      }
                    >
                      {job.status}
                    </span>

                  </div>

                  <div className="job-bottom">

                    <p>
                      {job.application_count || 0} Applications
                    </p>

                    <button
                      className="delete-btn"
                      onClick={(e) => {

                        e.stopPropagation();

                        deleteJob(job.id);

                      }}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>

        </div>

      </div>

      {/* ================= POPUP ================= */}

      {selectedJob && (

        <div className="popup-overlay">

          <div className="popup-card">

            <button
              className="close-popup"
              onClick={() =>
                setSelectedJob(null)
              }
            >
              ✖
            </button>

            <h2>
              {selectedJob.job_title}
            </h2>

            <div className="popup-details">

              <p>
                <strong>Company:</strong>{" "}
                {selectedJob.company}
              </p>

              <p>
                <strong>Experience:</strong>{" "}
                {selectedJob.experience || "Not specified"}
              </p>

              <p>
                <strong>Salary:</strong>{" "}
                {selectedJob.salary || "Not specified"}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {selectedJob.status}
              </p>

              <p>
                <strong>Location:</strong>{" "}
                {selectedJob.location || "Remote"}
              </p>

            </div>

            <div className="description-box">

              {selectedJob.description}

            </div>

            <div className="skills-wrap">

              {selectedJob.skills
                ?.split(",")
                .map((skill, index) => (

                  <span
                    key={index}
                    className="skill-tag"
                  >
                    {skill}
                  </span>

                ))}

            </div>

            <br />


                <button
  className="application-btn"
  onClick={() => {
    localStorage.setItem(
      "selected_job_id",
      selectedJob.id
    );

    setView("applications");
  }}
>
  View Applications
</button>


          </div>

        </div>

      )}

    </div>
  );
}
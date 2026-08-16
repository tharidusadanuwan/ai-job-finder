import { useState, useEffect } from "react";
import axios from "axios";

import "../styles/uploadcv-jobresults.css";


// ============================================================
// PRODUCTION BACKEND API
// ============================================================

const API_BASE =
  "https://ai-job-finder-1tyq.onrender.com";


export default function FindEmployeesPage() {

  const [file, setFile] = useState(null);

  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(false);


  // ================= JOBS =================

  const [jobs, setJobs] = useState([]);


  // ================= SELECTED JOB =================

  const [selectedJob, setSelectedJob] =
    useState(null);


  // ================= LOAD JOBS =================

  useEffect(() => {

    fetchJobs();

  }, []);


  // ================= FETCH JOBS =================

  const fetchJobs = async () => {

    try {

      const res = await axios.get(
        `${API_BASE}/jobs/all-jobs`
      );

      setJobs(res.data);

    } catch (err) {

      console.log(
        "FETCH JOBS ERROR:",
        err
      );

      console.log(
        "BACKEND RESPONSE:",
        err.response?.data
      );

    }

  };


  // ================= POST JOB =================

  const uploadJob = async () => {

    try {

      setLoading(true);


      const formData =
        new FormData();


      if (file) {

        formData.append(
          "file",
          file
        );

      }


      formData.append(
        "company",
        company
      );


      formData.append(
        "description",
        description
      );


      // ========================================================
      // PRODUCTION API
      // ========================================================

      await axios.post(

        `${API_BASE}/jobs/add-job`,

        formData,

        {
          headers: {
            "Content-Type":
              "multipart/form-data"
          }
        }

      );


      alert(
        "Job posted successfully!"
      );


      // ========================================================
      // REFRESH JOBS
      // ========================================================

      fetchJobs();


      // ========================================================
      // RESET
      // ========================================================

      setCompany("");

      setDescription("");

      setFile(null);


    } catch (err) {

      console.log(
        "POST JOB ERROR:",
        err
      );

      console.log(
        "BACKEND RESPONSE:",
        err.response?.data
      );


      alert(
        err.response?.data?.detail ||
        "Failed to post job"
      );


    } finally {

      setLoading(false);

    }

  };


  // ================= DELETE JOB =================

  const deleteJob = async (id) => {

    try {


      // ========================================================
      // PRODUCTION API
      // ========================================================

      await axios.delete(

        `${API_BASE}/jobs/delete-job/${id}`

      );


      // ========================================================
      // REFRESH JOBS
      // ========================================================

      fetchJobs();


      // ========================================================
      // CLOSE SELECTED JOB
      // ========================================================

      if (
        selectedJob?.id === id
      ) {

        setSelectedJob(null);

      }


    } catch (err) {

      console.log(
        "DELETE JOB ERROR:",
        err
      );

      console.log(
        "BACKEND RESPONSE:",
        err.response?.data
      );


      alert(
        err.response?.data?.detail ||
        "Failed to delete job"
      );

    }

  };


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

              Upload PDF/DOC file or paste job description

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
                  e.target.files?.[0] ||
                  null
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


          {/* ================= JOB DETAILS ================= */}

          {selectedJob && (

            <div className="results-section">

              <h2>
                Job Details 📄
              </h2>


              <div className="details-card">

                <h3>
                  {selectedJob.job_title}
                </h3>


                <p>

                  <strong>
                    Company:
                  </strong>{" "}

                  {selectedJob.company}

                </p>


                <p>

                  <strong>
                    Experience:
                  </strong>{" "}

                  {selectedJob.experience}

                </p>


                <p>

                  <strong>
                    Salary:
                  </strong>{" "}

                  {selectedJob.salary ||
                    "Not specified"}

                </p>


                <p>

                  <strong>
                    Status:
                  </strong>{" "}

                  {selectedJob.status ||
                    "Open"}

                </p>


                <p>

                  <strong>
                    Description:
                  </strong>

                </p>


                <div className="description-box">

                  {selectedJob.description}

                </div>


                <p className="skills-title">

                  Required Skills

                </p>


                <div className="skills-wrap">

                  {selectedJob.skills
                    ?.split(",")
                    .map(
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


                {/* APPLICATION BUTTON */}

                <button
                  className="application-btn"
                  onClick={() =>
                    window.location.href =
                    `/applications/${selectedJob.id}`
                  }
                >

                  View Applications

                </button>


              </div>

            </div>

          )}

        </div>


        {/* ================= RIGHT SIDE ================= */}

        <div className="right-side">

          <div className="results-section">

            <h2>
              Posted Jobs 📋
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
                >


                  <div className="job-header">

                    <div>

                      <h3>
                        {job.job_title}
                      </h3>


                      <span className="company-badge">

                        {job.company}

                      </span>

                    </div>


                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteJob(
                          job.id
                        )
                      }
                    >

                      Delete

                    </button>

                  </div>


                  <p className="job-description">

                    {job.description?.length > 120
                      ? `${job.description.substring(
                          0,
                          120
                        )}...`
                      : job.description}

                  </p>


                  <div className="skills-wrap">

                    {job.skills
                      ?.split(",")
                      .slice(0, 4)
                      .map(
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


                  {/* OPEN DETAILS */}

                  <button
                    className="view-btn"
                    onClick={() =>
                      setSelectedJob(
                        job
                      )
                    }
                  >

                    View Job

                  </button>


                </div>

              ))

            )}

          </div>

        </div>

      </div>

    </div>

  );

}
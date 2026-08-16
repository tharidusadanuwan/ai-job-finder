import { useState, useEffect } from "react";
import axios from "axios";

import "../styles/findjob.css";


/*
 * ============================================================
 * PRODUCTION BACKEND API
 * ============================================================
 *
 * Local development:
 * http://127.0.0.1:8000
 *
 * Production:
 * https://ai-job-finder-1tyq.onrender.com
 *
 */

const API_BASE =
  "https://ai-job-finder-1tyq.onrender.com";


export default function FindJobPage() {

  // ================= STATES =================

  const [file, setFile] = useState(null);

  const [loading, setLoading] =
    useState(false);

  const [matchedJobs, setMatchedJobs] =
    useState([]);

  const [skills, setSkills] =
    useState([]);

  const [appliedJobs, setAppliedJobs] =
    useState([]);

  const [selectedJob, setSelectedJob] =
    useState(null);


  // ================= USER =================

  const userId =
    localStorage.getItem("user_id");


  // ================= LOAD APPLIED JOBS =================

  useEffect(() => {

    if (userId) {

      fetchAppliedJobs();

    }

  }, [userId]);


  // ================= FETCH APPLIED JOBS =================

  const fetchAppliedJobs = async () => {

    try {

      const res = await axios.get(
        `${API_BASE}/jobs/user-applications/${userId}`
      );

      setAppliedJobs(
        res.data
      );

    } catch (err) {

      console.log(
        "FETCH APPLIED JOBS ERROR:",
        err
      );

      console.log(
        "BACKEND RESPONSE:",
        err.response?.data
      );

    }

  };


  // ================= UPLOAD CV =================

  const uploadCV = async () => {

    if (!file) {

      alert(
        "Please upload CV"
      );

      return;

    }


    if (!userId) {

      alert(
        "Please login again"
      );

      return;

    }


    try {

      setLoading(true);


      const formData =
        new FormData();


      formData.append(
        "file",
        file
      );


      formData.append(
        "user_id",
        userId
      );


      /*
       * ========================================================
       * PRODUCTION API
       * ========================================================
       */

      const res =
        await axios.post(
          `${API_BASE}/jobs/find-matching-jobs`,
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data"
            }
          }
        );


      console.log(
        "MATCHING RESPONSE:",
        res.data
      );


      // ================= MATCHED JOBS =================

      setMatchedJobs(
        res.data.jobs || []
      );


      // ================= SKILLS =================

      setSkills(
        res.data.skills || []
      );


      alert(
        "CV uploaded successfully!"
      );


    } catch (err) {

      console.log(
        "UPLOAD CV ERROR:",
        err
      );

      console.log(
        "BACKEND ERROR:",
        err.response?.data
      );


      alert(
        err.response?.data?.detail ||
        "Failed to process CV"
      );


    } finally {

      setLoading(false);

    }

  };


  // ================= APPLY JOB =================

  const applyJob = async (job) => {

    try {

      console.log(
        "APPLYING JOB:",
        job
      );


      const payload = {

        user_id:
          Number(userId),

        match_score:
          Number(
            job.match_score || 0
          ),

        match_reason:
          "Matched skills: " +
          (
            Array.isArray(
              job.matched_skills
            )
              ? job.matched_skills.join(", ")
              : "Skill matched"
          )

      };


      console.log(
        "PAYLOAD:",
        payload
      );


      /*
       * ========================================================
       * PRODUCTION API
       * ========================================================
       */

      const res =
        await axios.post(

          `${API_BASE}/jobs/apply-job/${job.id}`,

          payload

        );


      console.log(
        "APPLY RESPONSE:",
        res.data
      );


      alert(
        "Applied successfully!"
      );


      fetchAppliedJobs();


    } catch (err) {

      console.log(
        "APPLY ERROR:",
        err
      );


      console.log(
        "BACKEND ERROR:",
        err.response?.data
      );


      alert(
        err.response?.data?.detail ||
        "Apply failed"
      );

    }

  };


  // ================= RETURN =================

  return (

    <div className="find-job-page">

      {/* ================= MAIN LAYOUT ================= */}

      <div className="findjob-layout">


        {/* ================= LEFT SIDE ================= */}

        <div className="left-side">


          {/* ================= UPLOAD CV ================= */}

          <div className="upload-section">

            <h2>
              Upload CV 📄
            </h2>


            <p className="upload-text">
              Upload your CV and find
              real matching jobs
            </p>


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
              onClick={uploadCV}
              disabled={loading}
            >

              {loading
                ? "AI Processing..."
                : "Upload CV"}

            </button>

          </div>


          {/* ================= JOB MATCHES ================= */}

          <div className="jobs-section">

            <h2>
              Job Matches 💼
            </h2>


            {matchedJobs.length === 0 ? (

              <p className="empty-text">
                No matched jobs yet
              </p>

            ) : (

              matchedJobs.map((job) => (

                <div
                  key={job.id}
                  className="job-card"
                  onClick={() =>
                    setSelectedJob(job)
                  }
                >


                  <div className="job-card-top">

                    <h3>
                      {job.job_title}
                    </h3>


                    <span className="match-badge">

                      {job.match_score || 0}%

                    </span>

                  </div>


                  <div className="job-card-bottom">

                    <p>
                      {job.application_count || 0} Applications
                    </p>


                    <span
                      className={
                        job.status === "open"
                          ? "status open"
                          : "status closed"
                      }
                    >
                      {job.status}
                    </span>

                  </div>


                </div>

              ))

            )}

          </div>

        </div>


        {/* ================= RIGHT SIDE ================= */}

        <div className="right-side">


          {/* ================= SKILLS ================= */}

          <div className="skills-section">

            <h2>
              Skills 🧠
            </h2>


            {skills.length === 0 ? (

              <p className="empty-text">
                No skills detected
              </p>

            ) : (

              <div className="skills-list">

                {skills.map(
                  (
                    skill,
                    index
                  ) => (

                    <span
                      key={index}
                      className="skill-tag"
                    >
                      {skill}
                    </span>

                  )
                )}

              </div>

            )}

          </div>


          {/* ================= APPLIED JOBS ================= */}

          <div className="applied-section">

            <h2>
              Applied Jobs 📌
            </h2>


            {appliedJobs.length === 0 ? (

              <p className="empty-text">
                No applied jobs
              </p>

            ) : (

              appliedJobs.map((job) => (

                <div
                  key={job.id}
                  className="applied-job-card"
                  onClick={() =>
                    setSelectedJob(job)
                  }
                >

                  <div className="job-card-top">

                    <h3>
                      {job.job_title}
                    </h3>


                    <span
                      className={
                        job.status === "open"
                          ? "status open"
                          : "status closed"
                      }
                    >
                      {job.status}
                    </span>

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
                {selectedJob.experience ||
                  "Not specified"}
              </p>


              <p>
                <strong>Salary:</strong>{" "}
                {selectedJob.salary ||
                  "Not specified"}
              </p>


              <p>
                <strong>Status:</strong>{" "}
                {selectedJob.status}
              </p>


              <p>
                <strong>Location:</strong>{" "}
                {selectedJob.location ||
                  "Remote"}
              </p>


            </div>


            <div className="description-box">

              {selectedJob.description}

            </div>


            <br />


            <div className="skills-list">

              {selectedJob.skills
                ?.split(",")
                .map(
                  (
                    skill,
                    index
                  ) => (

                    <span
                      key={index}
                      className="skill-tag"
                    >
                      {skill}
                    </span>

                  )
                )}

            </div>


            <button
              className="apply-btn"
              onClick={() =>
                applyJob(
                  selectedJob
                )
              }
            >
              Apply Now
            </button>


          </div>

        </div>

      )}

    </div>

  );

}
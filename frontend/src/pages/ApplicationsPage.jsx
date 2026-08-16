import { useEffect, useState } from "react";
import axios from "axios";

import "../styles/Applications.css";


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


export default function ApplicationsPage() {

  // ============================================================
  // STATES
  // ============================================================

  const [applications, setApplications] =
    useState([]);

  const [jobData, setJobData] =
    useState(null);

  const [selectedApp, setSelectedApp] =
    useState(null);


  // ============================================================
  // JOB ID
  // ============================================================

  const jobId =
    localStorage.getItem(
      "selected_job_id"
    );


  // ============================================================
  // LOAD
  // ============================================================

  useEffect(() => {

    if (jobId) {

      fetchApplications();

    }

  }, [jobId]);


  // ============================================================
  // FETCH APPLICATIONS
  // ============================================================

  const fetchApplications = async () => {

    try {

      console.log(
        "FETCHING APPLICATIONS FOR JOB:",
        jobId
      );


      /*
       * ========================================================
       * PRODUCTION API
       * ========================================================
       */

      const res =
        await axios.get(
          `${API_BASE}/jobs/job-applications/${jobId}`
        );


      console.log(
        "APPLICATIONS RESPONSE:",
        res.data
      );


      // ========================================================
      // RESPONSE DATA
      // ========================================================

      setApplications(
        res.data.applications || []
      );


      setJobData(
        res.data.job || null
      );


    } catch (err) {

      console.error(
        "FETCH APPLICATIONS ERROR:",
        err
      );


      console.error(
        "BACKEND RESPONSE:",
        err.response?.data
      );

    }

  };


  // ============================================================
  // UPDATE JOB STATUS
  // ============================================================

  const updateJobStatus = async (status) => {

    try {

      console.log(
        "UPDATING JOB STATUS:",
        status
      );


      /*
       * ========================================================
       * PRODUCTION API
       * ========================================================
       */

      await axios.put(

        `${API_BASE}/jobs/update-job-status/${jobId}`,

        {
          status: status
        }

      );


      // ========================================================
      // REFRESH APPLICATION DATA
      // ========================================================

      await fetchApplications();


    } catch (err) {

      console.error(
        "UPDATE JOB STATUS ERROR:",
        err
      );


      console.error(
        "BACKEND RESPONSE:",
        err.response?.data
      );

    }

  };


  // ============================================================
  // RENDER
  // ============================================================

  return (

    <div className="applications-page">

      <div className="applications-layout">


        {/* ====================================================
            LEFT SIDE
        ==================================================== */}

        <div className="left-section">

          <div className="applications-box">

            <h2>
              Application Section 📬
            </h2>


            {applications?.length === 0 ? (

              <p className="empty-text">
                No applications yet
              </p>

            ) : (

              applications?.map((app) => (

                <div
                  key={app.id}
                  className="application-card"
                  onClick={() =>
                    setSelectedApp(app)
                  }
                >


                  {/* ================= TOP ================= */}

                  <div className="application-top">

                    <h3>
                      {app.name}
                    </h3>


                    <span className="score-text">

                      {app.match_score || 0}%

                    </span>

                  </div>


                  {/* ================= BAR ================= */}

                  <div className="progress-bar">

                    <div
                      className="progress-fill"
                      style={{
                        width: `${app.match_score || 0}%`
                      }}
                    />

                  </div>


                  {/* ================= REASON ================= */}

                  <p className="mini-reason">

                    {app.ai_reason ||
                      "Good skill match"}

                  </p>


                </div>

              ))

            )}

          </div>

        </div>


        {/* ====================================================
            RIGHT SIDE
        ==================================================== */}

        <div className="right-section">

          <div className="job-box">


            {/* ================= TITLE ================= */}

            <h2>

              {jobData?.job_title ||
                "Job Title"}

            </h2>


            {/* ================= STATUS ================= */}

            <div className="job-status-box">

              <span
                className={
                  jobData?.status === "open"
                    ? "status open"
                    : "status closed"
                }
              >

                {jobData?.status ||
                  "open"}

              </span>

            </div>


            {/* ================= BUTTONS ================= */}

            <div className="status-buttons">

              <button
                className="open-btn"
                onClick={() =>
                  updateJobStatus("open")
                }
              >
                Open
              </button>


              <button
                className="close-btn-status"
                onClick={() =>
                  updateJobStatus("closed")
                }
              >
                Close
              </button>

            </div>


            {/* ================= COUNT ================= */}

            <div className="count-box">

              <h3>

                {jobData?.application_count ||
                  0}

              </h3>


              <p>
                Total Applications
              </p>

            </div>


            {/* ================= SKILLS ================= */}

            <div className="skills-box">

              <h3>
                Job Skills
              </h3>


              <div className="skills-list">

                {jobData?.skills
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

            </div>


          </div>

        </div>

      </div>


      {/* ======================================================
          POPUP
      ====================================================== */}

      {selectedApp && (

        <div className="popup-overlay">

          <div className="popup-card">


            {/* ================= CLOSE ================= */}

            <button
              className="popup-close"
              onClick={() =>
                setSelectedApp(null)
              }
            >
              ✖
            </button>


            {/* ================= TITLE ================= */}

            <h2>
              Candidate Details
            </h2>


            {/* ================= DETAILS ================= */}

            <div className="popup-details">

              <p>

                <strong>
                  Username:
                </strong>

                {" "}

                {selectedApp.name}

              </p>


              <p>

                <strong>
                  Email:
                </strong>

                {" "}

                {selectedApp.email}

              </p>


              <p>

                <strong>
                  Match Score:
                </strong>

                {" "}

                {selectedApp.match_score ||
                  0}%

              </p>

            </div>


            {/* ================= MATCH BAR ================= */}

            <div className="popup-progress-bar">

              <div
                className="popup-progress-fill"
                style={{
                  width: `${selectedApp.match_score || 0}%`
                }}
              />

            </div>


            {/* ================= MATCH REASON ================= */}

            <div className="reason-box">

              <h3>
                AI Match Reason
              </h3>


              <p>

                {selectedApp.ai_reason ||
                  "Good skill match for this position"}

              </p>

            </div>


            {/* ================= SKILLS ================= */}

            <div className="skills-box">

              <h3>
                Candidate Skills
              </h3>


              <div className="skills-list">

                {selectedApp.skills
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

            </div>


          </div>

        </div>

      )}

    </div>

  );

}
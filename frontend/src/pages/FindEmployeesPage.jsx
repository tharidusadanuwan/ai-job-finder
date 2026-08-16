import { useState, useEffect } from "react";
import axios from "axios";

import "../styles/uploadcv-jobresults.css";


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


export default function FindEmployeesPage({ setView }) {

  // ============================================================
  // STATES
  // ============================================================

  const [file, setFile] = useState(null);

  const [company, setCompany] = useState("");

  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(false);

  const [jobs, setJobs] = useState([]);

  const [selectedJob, setSelectedJob] = useState(null);

  const [userId, setUserId] = useState(null);


  // ============================================================
  // GET USER ID FROM LOCAL STORAGE
  // ============================================================

  const getStoredUserId = () => {

    const storedUserId =
      localStorage.getItem("user_id");

    console.log(
      "USER ID FROM STORAGE:",
      storedUserId
    );

    if (
      !storedUserId ||
      storedUserId === "undefined" ||
      storedUserId === "null"
    ) {

      return null;

    }

    return storedUserId;
  };


  // ============================================================
  // LOAD USER ID
  // ============================================================

  useEffect(() => {

    const storedUserId =
      getStoredUserId();

    if (storedUserId) {

      setUserId(storedUserId);

    } else {

      setUserId(null);

    }

  }, []);


  // ============================================================
  // LOAD JOBS WHEN USER ID IS AVAILABLE
  // ============================================================

  useEffect(() => {

    if (userId) {

      fetchJobs(userId);

    }

  }, [userId]);


  // ============================================================
  // FETCH USER JOBS
  // ============================================================

  const fetchJobs = async (currentUserId = null) => {

    const id =
      currentUserId ||
      userId ||
      getStoredUserId();


    // --------------------------------------------
    // USER ID CHECK
    // --------------------------------------------

    if (!id) {

      console.log(
        "Cannot fetch jobs: user_id not found."
      );

      setJobs([]);

      return;

    }


    try {

      console.log(
        "FETCHING JOBS FOR USER:",
        id
      );


      /*
       * ========================================================
       * PRODUCTION API
       * ========================================================
       */

      const res =
        await axios.get(
          `${API_BASE}/jobs/all-jobs/${id}`
        );


      console.log(
        "USER JOBS RESPONSE:",
        res.data
      );


      // ========================================================
      // SORT OPEN JOBS FIRST
      // ========================================================

      const jobsData =
        Array.isArray(res.data)
          ? res.data
          : [];


      const sortedJobs =
        [...jobsData].sort((a, b) => {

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


      setJobs(
        sortedJobs
      );


    } catch (err) {

      console.error(
        "FETCH JOBS ERROR:",
        err
      );


      console.error(
        "BACKEND RESPONSE:",
        err.response?.data
      );

    }

  };


  // ============================================================
  // POST JOB
  // ============================================================

  const uploadJob = async () => {

    // ========================================================
    // ALWAYS GET THE LATEST USER ID
    // ========================================================

    const currentUserId =
      getStoredUserId();


    console.log(
      "POST JOB USER ID:",
      currentUserId
    );


    // ========================================================
    // LOGIN CHECK
    // ========================================================

    if (!currentUserId) {

      alert(
        "Please login again"
      );

      return;

    }


    // ========================================================
    // COMPANY CHECK
    // ========================================================

    if (!company.trim()) {

      alert(
        "Please enter company name"
      );

      return;

    }


    // ========================================================
    // DESCRIPTION / FILE CHECK
    // ========================================================

    if (
      !description.trim() &&
      !file
    ) {

      alert(
        "Please upload file or add description"
      );

      return;

    }


    try {

      setLoading(true);


      // ======================================================
      // FORM DATA
      // ======================================================

      const formData =
        new FormData();


      // ======================================================
      // FILE
      // ======================================================

      if (file) {

        formData.append(
          "file",
          file
        );

      }


      // ======================================================
      // COMPANY
      // ======================================================

      formData.append(
        "company",
        company.trim()
      );


      // ======================================================
      // DESCRIPTION
      // ======================================================

      formData.append(
        "description",
        description.trim()
      );


      // ======================================================
      // USER ID
      // ======================================================

      formData.append(
        "user_id",
        currentUserId
      );


      // ======================================================
      // DEBUG
      // ======================================================

      console.log(
        "POSTING JOB:",
        {
          company:
            company.trim(),

          description:
            description.trim(),

          user_id:
            currentUserId,

          file:
            file
              ? file.name
              : null
        }
      );


      // ======================================================
      // API REQUEST
      // ======================================================

      const response =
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


      console.log(
        "POST JOB RESPONSE:",
        response.data
      );


      // ======================================================
      // SUCCESS
      // ======================================================

      alert(
        "Job posted successfully!"
      );


      // ======================================================
      // CLEAR FORM
      // ======================================================

      setCompany("");

      setDescription("");

      setFile(null);


      // ======================================================
      // REFRESH JOBS
      // ======================================================

      await fetchJobs(
        currentUserId
      );


    } catch (err) {

      console.error(
        "POST JOB ERROR:",
        err
      );


      console.error(
        "BACKEND RESPONSE:",
        err.response?.data
      );


      // ======================================================
      // BETTER ERROR MESSAGE
      // ======================================================

      if (
        err.response?.data?.detail
      ) {

        alert(
          err.response.data.detail
        );

      } else {

        alert(
          "Failed to post job"
        );

      }

    } finally {

      setLoading(false);

    }

  };


  // ============================================================
  // DELETE JOB
  // ============================================================

  const deleteJob = async (id) => {

    try {


      /*
       * ========================================================
       * PRODUCTION API
       * ========================================================
       */

      await axios.delete(
        `${API_BASE}/jobs/delete-job/${id}`
      );


      // ========================================================
      // REFRESH JOBS
      // ========================================================

      const currentUserId =
        getStoredUserId();


      await fetchJobs(
        currentUserId
      );


      // ========================================================
      // CLOSE POPUP IF DELETED JOB
      // WAS CURRENTLY SELECTED
      // ========================================================

      if (
        selectedJob?.id === id
      ) {

        setSelectedJob(null);

      }


    } catch (err) {

      console.error(
        "DELETE JOB ERROR:",
        err
      );


      console.error(
        "BACKEND RESPONSE:",
        err.response?.data
      );


      alert(
        err.response?.data?.detail ||
        "Failed to delete job"
      );

    }

  };


  // ============================================================
  // COUNTS
  // ============================================================

  const totalJobs =
    jobs.length;


  const openJobs =
    jobs.filter(
      (job) =>
        job.status?.toLowerCase() === "open"
    ).length;


  const closedJobs =
    jobs.filter(
      (job) =>
        job.status?.toLowerCase() === "closed"
    ).length;


  // ============================================================
  // RENDER
  // ============================================================

  return (

    <div className="employees-page">

      <div className="employees-layout">


        {/* ====================================================
            LEFT SIDE
        ==================================================== */}

        <div className="left-side">


          {/* ==================================================
              POST JOB
          ================================================== */}

          <div className="upload-section">

            <h2>
              Post a New Job 🧑‍💼
            </h2>


            <p className="upload-subtitle">

              Upload PDF/DOCX or paste
              job description

            </p>


            {/* COMPANY */}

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


            {/* DESCRIPTION */}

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


            {/* FILE */}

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


            {/* POST BUTTON */}

            <button
              onClick={uploadJob}
              disabled={loading}
            >

              {loading
                ? "AI Processing..."
                : "Post Job"}

            </button>

          </div>


          {/* ==================================================
              OVERALL STATS
          ================================================== */}

          <div className="overall-section">

            <h2>
              Overall Stats 📊
            </h2>


            <div className="overall-grid">


              {/* TOTAL */}

              <div className="overall-card">

                <h3>
                  {totalJobs}
                </h3>

                <p>
                  Total Jobs
                </p>

              </div>


              {/* OPEN */}

              <div className="overall-card open">

                <h3>
                  {openJobs}
                </h3>

                <p>
                  Open Jobs
                </p>

              </div>


              {/* CLOSED */}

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


        {/* ====================================================
            RIGHT SIDE
        ==================================================== */}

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


                  {/* JOB TOP */}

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


                  {/* JOB BOTTOM */}

                  <div className="job-bottom">

                    <p>

                      {job.application_count || 0}
                      {" "}
                      Applications

                    </p>


                    {/* DELETE */}

                    <button
                      className="delete-btn"
                      onClick={(e) => {

                        e.stopPropagation();

                        deleteJob(
                          job.id
                        );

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


      {/* ======================================================
          POPUP
      ====================================================== */}

      {selectedJob && (

        <div className="popup-overlay">


          <div className="popup-card">


            {/* CLOSE */}

            <button
              className="close-popup"
              onClick={() =>
                setSelectedJob(null)
              }
            >
              ✖
            </button>


            {/* TITLE */}

            <h2>
              {selectedJob.job_title}
            </h2>


            {/* DETAILS */}

            <div className="popup-details">

              <p>

                <strong>
                  Company:
                </strong>

                {" "}

                {selectedJob.company}

              </p>


              <p>

                <strong>
                  Experience:
                </strong>

                {" "}

                {selectedJob.experience ||
                  "Not specified"}

              </p>


              <p>

                <strong>
                  Salary:
                </strong>

                {" "}

                {selectedJob.salary ||
                  "Not specified"}

              </p>


              <p>

                <strong>
                  Status:
                </strong>

                {" "}

                {selectedJob.status}

              </p>


              <p>

                <strong>
                  Location:
                </strong>

                {" "}

                {selectedJob.location ||
                  "Remote"}

              </p>

            </div>


            {/* DESCRIPTION */}

            <div className="description-box">

              {selectedJob.description}

            </div>


            {/* SKILLS */}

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


            <br />


            {/* VIEW APPLICATIONS */}

            <button
              className="application-btn"
              onClick={() => {

                localStorage.setItem(
                  "selected_job_id",
                  selectedJob.id
                );

                setView(
                  "applications"
                );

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
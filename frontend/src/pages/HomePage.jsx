import { useEffect, useState } from "react";
import axios from "axios";

import UploadCV from "../components/UploadCV";
import JobResults from "../components/JobResults";

import Login from "./Login";
import Register from "./Register";

import FindEmployeesPage from "./FindEmployeesPage";
import FindJobPage from "./FindJobPage";
import ApplicationsPage from "./ApplicationsPage";
import CVBuilderPage from "./CVBuilderPage";

import "../styles/home.css";
import "../styles/footer.css";


/*
 * ============================================================
 * PRODUCTION BACKEND API
 * ============================================================
 */

const API_BASE =
  "https://ai-job-finder-1tyq.onrender.com";


export default function HomePage() {

  // ============================================================
  // PAGE VIEW
  // ============================================================

  const [view, setView] = useState("home");

  // ============================================================
  // AUTH VIEW
  // ============================================================

  const [authView, setAuthView] = useState(null);

  // ============================================================
  // TOKEN
  // ============================================================

  const [token, setToken] = useState(null);

  // ============================================================
  // EXISTING STATES
  // ============================================================

  const [data, setData] = useState(null);

  const [loading, setLoading] = useState(false);

  // ============================================================
  // USER INFO
  // ============================================================

  const [username, setUsername] = useState(
    localStorage.getItem("username") || "User"
  );

  const [menuOpen, setMenuOpen] = useState(false);

  // ============================================================
  // ATS STATES
  // ============================================================

  const [atsFile, setAtsFile] = useState(null);

  const [atsLoading, setAtsLoading] = useState(false);

  const [atsResult, setAtsResult] = useState(null);

  // ============================================================
  // AUTO LOGIN
  // ============================================================

  useEffect(() => {

    const savedToken =
      localStorage.getItem("token");

    const savedUsername =
      localStorage.getItem("username");

    if (savedToken) {

      setToken(savedToken);

    }

    if (savedUsername) {

      setUsername(savedUsername);

    }

  }, []);

  // ============================================================
  // REQUIRE LOGIN
  // ============================================================

  const requireAuth = () => {

    const savedToken =
      localStorage.getItem("token");

    if (!savedToken && !token) {

      setAuthView("login");

      return false;

    }

    return true;

  };

  // ============================================================
  // ATS CHECK
  // ============================================================

  const checkATS = async () => {

    if (!atsFile) {

      alert("Please upload CV");

      return;

    }

    try {

      setAtsLoading(true);

      const formData =
        new FormData();

      formData.append(
        "file",
        atsFile
      );

      /*
       * ========================================================
       * PRODUCTION API
       * ========================================================
       *
       * Local:
       * http://127.0.0.1:8000/ats/check
       *
       * Production:
       * https://ai-job-finder-1tyq.onrender.com/ats/check
       *
       */

      const res =
        await axios.post(
          `${API_BASE}/ats/check`,
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data"
            }
          }
        );

      setAtsResult(res.data);

    } catch (err) {

      console.log(
        "ATS ERROR:",
        err
      );

      console.log(
        "ATS BACKEND RESPONSE:",
        err.response?.data
      );

      alert(
        err.response?.data?.detail ||
        "ATS check failed"
      );

    } finally {

      setAtsLoading(false);

    }

  };

  // ============================================================
  // LOGIN SUCCESS
  // ============================================================

  const handleLoginSuccess =
    (receivedToken) => {

      localStorage.setItem(
        "token",
        receivedToken
      );

      setToken(
        receivedToken
      );

      const savedUsername =
        localStorage.getItem(
          "username"
        );

      if (savedUsername) {

        setUsername(
          savedUsername
        );

      }

      setAuthView(null);

    };

  // ============================================================
  // REGISTER SUCCESS
  // ============================================================

  const handleRegisterSuccess =
    (receivedToken) => {

      localStorage.setItem(
        "token",
        receivedToken
      );

      setToken(
        receivedToken
      );

      const savedUsername =
        localStorage.getItem(
          "username"
        );

      if (savedUsername) {

        setUsername(
          savedUsername
        );

      }

      setAuthView(null);

    };

  // ============================================================
  // LOGOUT
  // ============================================================

  const logout = () => {

    // Clear browser authentication data

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "username"
    );

    localStorage.removeItem(
      "role"
    );

    localStorage.removeItem(
      "user_id"
    );


    // Clear React authentication state

    setToken(null);

    setUsername("User");


    // Close user menu

    setMenuOpen(false);


    // Close authentication modal

    setAuthView(null);


    // Return to home page

    setView("home");


    // Scroll to top

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };

  // ============================================================
  // NAVIGATION
  // ============================================================

  const goHome = () => {

    setView("home");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };

  const goAbout = () => {

    setView("about");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };

  const goFindJob = () => {

    if (!requireAuth()) {

      return;

    }

    setView("find-job");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };

  const goEmployees = () => {

    if (!requireAuth()) {

      return;

    }

    setView("employees");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };

  const goApplications = () => {

    if (!requireAuth()) {

      return;

    }

    setView("applications");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };

  // ============================================================
  // OPEN CV BUILDER
  // ============================================================

  const openCVBuilder = () => {

    if (!requireAuth()) {

      return;

    }

    /*
     * IMPORTANT:
     *
     * CV Builder uses the SAME view system
     * as FindJobPage, FindEmployeesPage,
     * ApplicationsPage and About.
     *
     * We do NOT use currentPage here.
     * We do NOT render CVBuilderPage outside
     * the HomePage.
     */

    setView("cv-builder");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };


  // ============================================================
  // RETURN
  // ============================================================

  return (

    <div className="home-page">

      {/* ======================================================
          BACKGROUND
      ====================================================== */}

      <div className="bg-animation"></div>


      {/* ======================================================
          NAVBAR
      ====================================================== */}

      <nav className="navbar">

        {/* ====================================================
            LOGO
        ==================================================== */}

        <h2
          className="logo"
          onClick={goHome}
        >
          Quick Job Finder
        </h2>


        {/* ====================================================
            NAV RIGHT
        ==================================================== */}

        <div className="nav-right">

          {/* ==================================================
              HOME
          ================================================== */}

          <button
            className="nav-btn"
            onClick={goHome}
          >
            Home
          </button>


          {/* ==================================================
              ABOUT
          ================================================== */}

          <button
            className="nav-btn"
            onClick={goAbout}
          >
            About
          </button>


          {/* ==================================================
              AUTHENTICATION
          ================================================== */}

          {!token ? (

            <>

              {/* LOGIN */}

              <button
                className="nav-btn auth"
                onClick={() =>
                  setAuthView("login")
                }
              >
                Login
              </button>


              {/* REGISTER */}

              <button
                className="nav-btn auth"
                onClick={() =>
                  setAuthView("register")
                }
              >
                Register
              </button>

            </>

          ) : (

            /* =================================================
               USER MENU
            ================================================= */

            <div className="user-menu">

              <div
                className="user-avatar"
                onClick={() =>
                  setMenuOpen(
                    !menuOpen
                  )
                }
              >
                {username
                  .charAt(0)
                  .toUpperCase()}
              </div>


              {menuOpen && (

                <div className="dropdown">

                  {/* EDIT PROFILE */}

                  <button
                    className="dropdown-btn"
                    onClick={() => {

                      setMenuOpen(
                        false
                      );

                      alert(
                        "Edit Profile coming soon."
                      );

                    }}
                  >
                    Edit Profile
                  </button>


                  {/* LOGOUT */}

                  <button
                    type="button"
                    className="dropdown-btn logout"
                    onClick={logout}
                  >
                    Logout
                  </button>

                </div>

              )}

            </div>

          )}

        </div>

      </nav>


      {/* ======================================================
          AUTH MODAL
      ====================================================== */}

      {authView && (

        <div className="auth-modal">

          <div className="auth-box">

            {/* CLOSE */}

            <button
              type="button"
              className="close-btn"
              onClick={() =>
                setAuthView(null)
              }
            >
              ✖
            </button>


            {/* ==================================================
                LOGIN
            ================================================== */}

            {authView === "login" && (

              <>

                <Login
                  setToken={
                    handleLoginSuccess
                  }
                  closeModal={() =>
                    setAuthView(null)
                  }
                />


                <p className="switch-text">
                  Don't have an account?
                </p>


                <button
                  type="button"
                  className="switch-btn"
                  onClick={() =>
                    setAuthView(
                      "register"
                    )
                  }
                >
                  Register
                </button>

              </>

            )}


            {/* ==================================================
                REGISTER
            ================================================== */}

            {authView === "register" && (

              <>

                <Register
                  setToken={
                    handleRegisterSuccess
                  }
                  closeModal={() =>
                    setAuthView(null)
                  }
                />


                <p className="switch-text">
                  Already have an account?
                </p>


                <button
                  type="button"
                  className="switch-btn"
                  onClick={() =>
                    setAuthView(
                      "login"
                    )
                  }
                >
                  Login
                </button>

              </>

            )}

          </div>

        </div>

      )}


      {/* ======================================================
          BODY
      ====================================================== */}

      <div className="container">


        {/* ====================================================
            HOME VIEW
        ==================================================== */}

        {view === "home" && (

          <>

            {/* =================================================
                HERO + ATS
            ================================================= */}

            <div className="hero-layout">


              {/* =================================================
                  LEFT HERO
              ================================================= */}

              <div className="hero">

                <div className="hero-card">


                  {/* BADGE */}

                  <div className="hero-badge">
                    ⚡ AI-Powered Recruitment Platform
                  </div>


                  {/* TITLE */}

                  <h1>
                    Find Your Dream IT Job with AI 🚀
                  </h1>


                  {/* DESCRIPTION */}

                  <p className="hero-desc">
                    Upload your CV and instantly
                    get matched with the best jobs
                    using AI-powered semantic analysis.
                  </p>


                  {/* =================================================
                      STATS
                  ================================================= */}

                  <div className="hero-stats">

                    <div className="stat">

                      <h3>
                        10K+
                      </h3>

                      <p>
                        Jobs Matched
                      </p>

                    </div>


                    <div className="stat">

                      <h3>
                        95%
                      </h3>

                      <p>
                        Accuracy
                      </p>

                    </div>


                    <div className="stat">

                      <h3>
                        AI
                      </h3>

                      <p>
                        Powered
                      </p>

                    </div>

                  </div>


                  {/* =================================================
                      BUTTONS
                  ================================================= */}

                  <div className="buttons">


                    {/* FIND JOB */}

                    <button
                      type="button"
                      className="btn primary"
                      onClick={goFindJob}
                    >
                      🔍 Find a Job
                    </button>


                    {/* POST JOB */}

                    <button
                      type="button"
                      className="btn secondary"
                      onClick={goEmployees}
                    >
                      🧑‍💼 Post a Job
                    </button>

                  </div>


                  <p className="hero-footer">
                    Trusted by recruiters &
                    job seekers worldwide 🌍
                  </p>


                </div>

              </div>


              {/* =================================================
                  ATS SECTION
              ================================================= */}

              <div className="ats-section">

                <div className="ats-card">


                  {/* BADGE */}

                  <div className="ats-badge">
                    🤖 ATS Resume Checker
                  </div>


                  {/* TITLE */}

                  <h2>
                    Check Your ATS Score
                  </h2>


                  {/* DESCRIPTION */}

                  <p className="ats-text">
                    Upload your CV and instantly
                    analyze ATS compatibility and
                    recruiter visibility.
                  </p>


                  {/* FILE UPLOAD */}

                  <input
                    type="file"
                    accept=".pdf"
                    className="ats-upload"
                    onChange={(e) =>
                      setAtsFile(
                        e.target.files[0]
                      )
                    }
                  />


                  {/* ATS BUTTON */}

                  <button
                    type="button"
                    className="ats-btn"
                    onClick={() => {

                      if (!requireAuth()) {

                        return;

                      }

                      checkATS();

                    }}
                  >
                    {atsLoading
                      ? "Checking..."
                      : "Check ATS Score"}
                  </button>


                  {/* =================================================
                      ATS RESULTS
                  ================================================= */}

                  {atsResult && (

                    <div className="ats-results">


                      {/* SCORE */}

                      <div
                        className="ats-result-circle"
                        style={{
                          background: `conic-gradient(
                            #00bcd4 0%,
                            #2196f3 ${
                              Math.min(
                                atsResult.ats_score || 0,
                                100
                              )
                            }%,
                            rgba(255,255,255,0.08) ${
                              Math.min(
                                atsResult.ats_score || 0,
                                100
                              )
                            }%
                          )`
                        }}
                      >

                        <div className="ats-result-inner">

                          {Math.min(
                            atsResult.ats_score || 0,
                            100
                          )}

                          %

                        </div>

                      </div>


                      {/* STATUS */}

                      <p className="ats-status">
                        {atsResult.status}
                      </p>


                      {/* SKILLS */}

                      <h4>
                        Detected Skills
                      </h4>


                      <div className="ats-keywords">

                        {(
                          atsResult.found_keywords || []
                        ).map(
                          (skill, i) => (

                            <span
                              key={i}
                              className="ats-skill"
                            >
                              {skill}
                            </span>

                          )
                        )}

                      </div>


                    </div>

                  )}

                </div>

              </div>


            </div>


            {/* =================================================
                AI CV BUILDER PROMOTIONAL SECTION
            ================================================= */}

            <section className="ai-cv-builder-section">

              <div className="ai-cv-builder-card">


                {/* =================================================
                    LEFT CONTENT
                ================================================= */}

                <div className="ai-cv-builder-content">


                  {/* BADGE */}

                  <div className="ai-cv-builder-badge">
                    ✨ AI CV BUILDER
                  </div>


                  {/* TITLE */}

                  <h2>
                    Create a Professional CV with AI
                  </h2>


                  {/* DESCRIPTION */}

                  <p>
                    Build an ATS-friendly CV in minutes.
                    Enter your personal details, education,
                    experience, skills and projects, then let
                    AI help you create professional content
                    for your resume.
                  </p>


                  {/* =================================================
                      FEATURES
                  ================================================= */}

                  <div className="ai-cv-builder-features">

                    <span>
                      ✓ ATS-Friendly
                    </span>

                    <span>
                      ✓ AI-Powered
                    </span>

                    <span>
                      ✓ Professional Templates
                    </span>

                    <span>
                      ✓ PDF & Word Download
                    </span>

                  </div>


                  {/* =================================================
                      CREATE CV BUTTON
                  ================================================= */}

                  <button
                    type="button"
                    className="ai-cv-builder-btn"
                    onClick={openCVBuilder}
                  >
                    ✨ Create My CV with AI
                  </button>


                </div>


                {/* =================================================
                    RIGHT VISUAL
                ================================================= */}

                <div className="ai-cv-builder-visual">


                  <div className="cv-document">


                    {/* =================================================
                        CV HEADER
                    ================================================= */}

                    <div className="cv-document-header">

                      <div className="cv-avatar">
                        👤
                      </div>


                      <div>

                        <div className="cv-line large"></div>

                        <div className="cv-line medium"></div>

                      </div>

                    </div>


                    {/* =================================================
                        CV SECTION 1
                    ================================================= */}

                    <div className="cv-document-section">

                      <div className="cv-line title"></div>

                      <div className="cv-line"></div>

                      <div className="cv-line"></div>

                      <div className="cv-line short"></div>

                    </div>


                    {/* =================================================
                        CV SECTION 2
                    ================================================= */}

                    <div className="cv-document-section">

                      <div className="cv-line title"></div>

                      <div className="cv-line"></div>

                      <div className="cv-line medium"></div>

                      <div className="cv-line"></div>

                    </div>


                    {/* AI SPARKLE */}

                    <div className="ai-sparkle">
                      ✨
                    </div>


                  </div>

                </div>


              </div>

            </section>

          </>

        )}


        {/* ====================================================
            FIND JOB PAGE
        ==================================================== */}

        {view === "find-job" && (

          <FindJobPage />

        )}


        {/* ====================================================
            EMPLOYEE / POST JOB PAGE
        ==================================================== */}

        {view === "employees" && (

          <FindEmployeesPage
            setView={setView}
          />

        )}


        {/* ====================================================
            APPLICATIONS PAGE
        ==================================================== */}

        {view === "applications" && (

          <ApplicationsPage />

        )}


        {/* ====================================================
            CV BUILDER PAGE

            IMPORTANT:
            This is routed exactly like the other pages.

            Navbar and Footer remain mounted because
            they are outside this conditional view.
        ==================================================== */}

        {view === "cv-builder" && (

          <CVBuilderPage />

        )}


        {/* ====================================================
            ABOUT PAGE
        ==================================================== */}

        {view === "about" && (

          <div className="about-section">

            <div className="about-card">


              {/* BADGE */}

              <div className="about-badge">
                ⚡ Powered by AI & Machine Learning
              </div>


              {/* TITLE */}

              <h2>
                About Quick Job Finder 💡
              </h2>


              {/* DESCRIPTION */}

              <p className="about-desc">
                Quick Job Finder is an AI-powered
                recruitment platform that intelligently
                connects job seekers with the right
                opportunities.
              </p>


              {/* ACTIONS */}

              <div className="about-actions">


                {/* FIND JOB */}

                <button
                  type="button"
                  className="about-btn primary"
                  onClick={goFindJob}
                >
                  Start Finding Jobs
                </button>


                {/* BACK HOME */}

                <button
                  type="button"
                  className="about-btn secondary"
                  onClick={goHome}
                >
                  Back to Home
                </button>


              </div>


            </div>

          </div>

        )}


        {/* ====================================================
            FOOTER
        ==================================================== */}

        <footer className="app-footer">

          <div className="footer-container">


            {/* =================================================
                LEFT SECTION
            ================================================= */}

            <div className="footer-left">

              <h2>
                AI Job Finder
              </h2>

              <p>
                Smart job matching powered by AI.
                Upload your CV and find the best
                opportunities instantly.
              </p>

            </div>


            {/* =================================================
                MIDDLE SECTION
            ================================================= */}

            <div className="footer-links">

              <h3>
                Quick Links
              </h3>


              <a
                href="#"
                onClick={(e) => {

                  e.preventDefault();

                  goHome();

                }}
              >
                Home
              </a>


              <a
                href="#"
                onClick={(e) => {

                  e.preventDefault();

                  goFindJob();

                }}
              >
                Find Jobs
              </a>


              <a
                href="#"
                onClick={(e) => {

                  e.preventDefault();

                  goEmployees();

                }}
              >
                Post Job
              </a>


              <a
                href="#"
                onClick={(e) => {

                  e.preventDefault();

                  if (token) {

                    setAuthView(null);

                  } else {

                    setAuthView("login");

                  }

                }}
              >
                Login
              </a>

            </div>


            {/* =================================================
                RIGHT SECTION
            ================================================= */}

            <div className="footer-contact">

              <h3>
                Contact
              </h3>


              <p>
                📍 Sri Lanka
              </p>


              <p>
                📧 tharidusadaruwan100@gmail.com
              </p>


              <p>
                📞 +94 70 443 76526
              </p>

            </div>


          </div>


          {/* =================================================
              FOOTER BOTTOM
          ================================================= */}

          <div className="footer-bottom">

            <p>
              © {new Date().getFullYear()}
              {" "}
              AI Job Finder.
              All rights reserved.
            </p>

          </div>


        </footer>


      </div>

    </div>

  );

}
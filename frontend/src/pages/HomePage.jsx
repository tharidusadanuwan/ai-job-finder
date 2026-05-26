import { useEffect, useState } from "react";
import axios from "axios";

import UploadCV from "../components/UploadCV";
import JobResults from "../components/JobResults";

import Login from "./Login";
import Register from "./Register";

import FindEmployeesPage from "./FindEmployeesPage";
import FindJobPage from "./FindJobPage";
import ApplicationsPage from "./ApplicationsPage";

import "../styles/home.css";
import "../styles/footer.css";


export default function HomePage() {

  const [view, setView] = useState("home");

  const [authView, setAuthView] = useState(null);

  const [token, setToken] = useState(null);

  const [data, setData] = useState(null);

  const [loading, setLoading] = useState(false);

  // USER INFO
  const [username] = useState("User");

  const [menuOpen, setMenuOpen] = useState(false);

  // ================= ATS STATES =================
  const [atsFile, setAtsFile] = useState(null);

  const [atsLoading, setAtsLoading] = useState(false);

  const [atsResult, setAtsResult] = useState(null);

  // ================= REQUIRE LOGIN =================
  const requireAuth = () => {

    if (!token) {

      setAuthView("login");

      return false;
    }

    return true;
  };

  // ================= ATS CHECK =================
  const checkATS = async () => {

    if (!atsFile) {

      alert("Please upload CV");

      return;
    }

    try {

      setAtsLoading(true);

      const formData = new FormData();

      formData.append("file", atsFile);

      const res = await axios.post(
        "http://127.0.0.1:8000/ats/check",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      setAtsResult(res.data);

    } catch (err) {

      console.log(err);

      alert("ATS check failed");

    } finally {

      setAtsLoading(false);
    }
  };

  // ================= AUTO LOGIN =================
  useEffect(() => {

    const savedToken =
      localStorage.getItem("token");

    if (savedToken) {

      setToken(savedToken);
    }

  }, []);

  // ================= LOGOUT =================
  const logout = () => {

    setToken(null);

    localStorage.removeItem("token");

    localStorage.removeItem("username");

    localStorage.removeItem("role");

    localStorage.removeItem("user_id");

    setView("home");

    setMenuOpen(false);
  };

  return (

    <div className="home-page">

      {/* ================= BACKGROUND ================= */}
      <div className="bg-animation"></div>

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">

        <h2
          className="logo"
          onClick={() => setView("home")}
        >
          Quick Job Finder
        </h2>

        <div className="nav-right">

          <button
            className="nav-btn"
            onClick={() => setView("home")}
          >
            Home
          </button>

          <button
            className="nav-btn"
            onClick={() => setView("about")}
          >
            About
          </button>

          {!token ? (

            <>
              <button
                className="nav-btn auth"
                onClick={() => setAuthView("login")}
              >
                Login
              </button>

              <button
                className="nav-btn auth"
                onClick={() => setAuthView("register")}
              >
                Register
              </button>
            </>

          ) : (

            <div className="user-menu">

              <div
                className="user-avatar"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {username.charAt(0).toUpperCase()}
              </div>

              {menuOpen && (

                <div className="dropdown">

                  <p className="username">
                    {username}
                  </p>

                  <button className="dropdown-btn">
                    Edit Profile
                  </button>

                  <button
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

      {/* ================= AUTH MODAL ================= */}
      {authView && (

        <div className="auth-modal">

          <div className="auth-box">

            <button
              className="close-btn"
              onClick={() => setAuthView(null)}
            >
              ✖
            </button>

            {authView === "login" && (

              <>
                <Login
                  setToken={setToken}
                  closeModal={() => setAuthView(null)}
                />

                <p className="switch-text">
                  Don't have an account?
                </p>

                <button
                  className="switch-btn"
                  onClick={() => setAuthView("register")}
                >
                  Register
                </button>
              </>

            )}

            {authView === "register" && (

              <>
                <Register
                  setToken={setToken}
                  closeModal={() => setAuthView(null)}
                />

                <p className="switch-text">
                  Already have an account?
                </p>

                <button
                  className="switch-btn"
                  onClick={() => setAuthView("login")}
                >
                  Login
                </button>
              </>

            )}

          </div>

        </div>

      )}

      {/* ================= BODY ================= */}
      <div className="container">

        {/* ================= HOME ================= */}
        {view === "home" && (

          <div className="hero-layout">

            {/* ================= LEFT HERO ================= */}
            <div className="hero">

              <div className="hero-card">

                <div className="hero-badge">
                  ⚡ AI-Powered Recruitment Platform
                </div>

                <h1>
                  Find Your Dream IT Job with AI 🚀
                </h1>

                <p className="hero-desc">
                  Upload your CV and instantly get matched with the best jobs using AI-powered semantic analysis.
                </p>

                {/* STATS */}
                <div className="hero-stats">

                  <div className="stat">
                    <h3>10K+</h3>
                    <p>Jobs Matched</p>
                  </div>

                  <div className="stat">
                    <h3>95%</h3>
                    <p>Accuracy</p>
                  </div>

                  <div className="stat">
                    <h3>AI</h3>
                    <p>Powered</p>
                  </div>

                </div>

                {/* BUTTONS */}
                <div className="buttons">

                  {/* FIND JOB BUTTON */}
                  <button
                    className="btn primary"
                    onClick={() => {

                      if (!requireAuth()) return;

                      setView("find-job");

                    }}
                  >
                    🔍 Find a Job
                  </button>

                  {/* POST JOB BUTTON */}
                  <button
                    className="btn secondary"
                    onClick={() => {

                      if (!requireAuth()) return;

                      setView("employees");

                    }}
                  >
                    🧑‍💼 Post a Job
                  </button>

                </div>

                <p className="hero-footer">
                  Trusted by recruiters & job seekers worldwide 🌍
                </p>

              </div>

            </div>

            {/* ================= ATS SECTION ================= */}
            <div className="ats-section">

              <div className="ats-card">

                <div className="ats-badge">
                  🤖 ATS Resume Checker
                </div>

                <h2>
                  Check Your ATS Score
                </h2>

                <p className="ats-text">
                  Upload your CV and instantly analyze ATS compatibility and recruiter visibility.
                </p>

                <input
                  type="file"
                  accept=".pdf"
                  className="ats-upload"
                  onChange={(e) =>
                    setAtsFile(e.target.files[0])
                  }
                />

                <button
                  className="ats-btn"
                  onClick={() => {

                    if (!requireAuth()) return;

                    checkATS();

                  }}
                >
                  {atsLoading
                    ? "Checking..."
                    : "Check ATS Score"}
                </button>

                {atsResult && (

                  <div className="ats-results">

                    <div
                      className="ats-result-circle"
                      style={{
                        background: `conic-gradient(
                          #00bcd4 0%,
                          #2196f3 ${atsResult.ats_score}%,
                          rgba(255,255,255,0.08) ${atsResult.ats_score}%
                        )`
                      }}
                    >

                      <div className="ats-result-inner">
                        {atsResult.ats_score}%
                      </div>

                    </div>

                    <p className="ats-status">
                      {atsResult.status}
                    </p>

                    <h4>Detected Skills</h4>

                    <div className="ats-keywords">

                      {atsResult.found_keywords.map((skill, i) => (

                        <span
                          key={i}
                          className="ats-skill"
                        >
                          {skill}
                        </span>

                      ))}

                    </div>

                  </div>

                )}

              </div>

            </div>

          </div>

        )}

        {/* ================= FIND JOB PAGE ================= */}
        {view === "find-job" && (
          <FindJobPage />
        )}

        {/* ================= EMPLOYEE PAGE ================= */}
        {view === "employees" && (
          <FindEmployeesPage setView={setView} />
        )}


        {/* ✅ ADD THIS HERE */}
        {view === "applications" && (
          <ApplicationsPage />
        )}

        {/* ================= ABOUT ================= */}
        {view === "about" && (

          <div className="about-section">

            <div className="about-card">

              <div className="about-badge">
                ⚡ Powered by AI & Machine Learning
              </div>

              <h2>
                About Quick Job Finder 💡
              </h2>

              <p className="about-desc">
                Quick Job Finder is an AI-powered recruitment platform that intelligently connects job seekers with the right opportunities.
              </p>

              <div className="about-actions">

                <button
                  className="about-btn primary"
                  onClick={() =>
                    setView("find-job")
                  }
                >
                  Start Finding Jobs
                </button>

                <button
                  className="about-btn secondary"
                  onClick={() =>
                    setView("home")
                  }
                >
                  Back to Home
                </button>

              </div>

            </div>

          </div>

        )}


        <footer className="app-footer">

      <div className="footer-container">

        {/* LEFT SECTION */}
        <div className="footer-left">
          <h2>AI Job Finder</h2>
          <p>
            Smart job matching powered by AI. Upload your CV and
            find the best opportunities instantly.
          </p>
        </div>

        {/* MIDDLE SECTION */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/find-jobs">Find Jobs</a>
          <a href="/upload-job">Post Job</a>
          <a href="/login">Login</a>
        </div>

        {/* RIGHT SECTION */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>📍 Sri Lanka</p>
          <p>📧 tharidusadaruwan100@gmail.com</p>
          <p>📞 +94 70 443 76526</p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} AI Job Finder. All rights reserved.
        </p>
      </div>

    </footer>

      </div>

    </div>
  );
}
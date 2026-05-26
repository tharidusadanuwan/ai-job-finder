import { useState, useEffect } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import HomePage from "./pages/HomePage";

import "./App.css";

function App() {

  // ================= TOKEN =================
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  // ================= PAGE STATE =================
  const [currentPage, setCurrentPage] = useState("home");

  // ================= AUTO LOGIN =================
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) setToken(savedToken);
  }, []);

  // ================= AUTH HANDLERS =================
  const handleLoginSuccess = (receivedToken) => {
    setToken(receivedToken);
    setCurrentPage("home");
  };

  const handleRegisterSuccess = (receivedToken) => {
    setToken(receivedToken);
    setCurrentPage("home");
  };

  // ================= LOGOUT =================
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("role");

    setToken(null);
    setCurrentPage("home");
  };

  return (
    <div className="app-wrapper">

      {/* ================= HOME PAGE ================= */}
      <HomePage
        token={token}
        logout={logout}
        openLogin={() => setCurrentPage("login")}
        openRegister={() => setCurrentPage("register")}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {/* ================= LOGIN MODAL ================= */}
      {currentPage === "login" && !token && (
        <div className="auth-overlay">
          <div className="auth-box">

            <button
              className="close-btn"
              onClick={() => setCurrentPage("home")}
            >
              ✖
            </button>

            <Login setToken={handleLoginSuccess} />

            <p className="switch-text">
              Don't have an account?
            </p>

            <button
              className="switch-btn"
              onClick={() => setCurrentPage("register")}
            >
              Register
            </button>

          </div>
        </div>
      )}

      {/* ================= REGISTER MODAL ================= */}
      {currentPage === "register" && !token && (
        <div className="auth-overlay">
          <div className="auth-box">

            <button
              className="close-btn"
              onClick={() => setCurrentPage("home")}
            >
              ✖
            </button>

            <Register setToken={handleRegisterSuccess} />

            <p className="switch-text">
              Already have an account?
            </p>

            <button
              className="switch-btn"
              onClick={() => setCurrentPage("login")}
            >
              Login
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default App;
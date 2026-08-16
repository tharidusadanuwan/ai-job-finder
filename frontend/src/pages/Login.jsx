import { useState } from "react";

import API from "../services/api";

import "../styles/loginandregister.css";

export default function Login({
  setToken,
  closeModal
}) {

  // ============================================================
  // FORM STATES
  // ============================================================

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  // ============================================================
  // LOGIN
  // ============================================================

  const login = async () => {

    // ==========================================================
    // VALIDATION
    // ==========================================================

    if (!username.trim()) {

      alert(
        "Please enter your username."
      );

      return;

    }

    if (!password) {

      alert(
        "Please enter your password."
      );

      return;

    }


    try {

      setLoading(true);


      // ========================================================
      // LOGIN API
      // ========================================================
      //
      // API comes from:
      //
      // ../services/api.js
      //
      // Local:
      // http://127.0.0.1:8000
      //
      // Production:
      // https://ai-job-finder-1tyq.onrender.com
      //
      // ========================================================

      const res =
        await API.post(
          "/auth/login",
          {
            username:
              username.trim(),

            password
          }
        );


      // ========================================================
      // DEBUG BACKEND RESPONSE
      // ========================================================

      console.log(
        "================================"
      );

      console.log(
        "LOGIN RESPONSE:"
      );

      console.log(
        res.data
      );

      console.log(
        "ACCESS TOKEN:",
        res.data?.access_token
      );

      console.log(
        "USERNAME:",
        res.data?.username
      );

      console.log(
        "ROLE:",
        res.data?.role
      );

      console.log(
        "USER ID:",
        res.data?.user_id
      );

      console.log(
        "================================"
      );


      // ========================================================
      // CHECK BACKEND RESPONSE
      // ========================================================

      if (
        !res.data ||
        !res.data.access_token
      ) {

        throw new Error(
          "Login response does not contain access_token."
        );

      }


      if (
        res.data.user_id === undefined ||
        res.data.user_id === null
      ) {

        throw new Error(
          "Login response does not contain user_id."
        );

      }


      // ========================================================
      // GET VALUES
      // ========================================================

      const accessToken =
        res.data.access_token;

      const loggedUsername =
        res.data.username ||
        username.trim();

      const role =
        res.data.role || "";

      const userId =
        String(
          res.data.user_id
        );


      // ========================================================
      // SAVE TOKEN
      // ========================================================

      localStorage.setItem(
        "token",
        accessToken
      );


      // ========================================================
      // SAVE USERNAME
      // ========================================================

      localStorage.setItem(
        "username",
        loggedUsername
      );


      // ========================================================
      // SAVE ROLE
      // ========================================================

      localStorage.setItem(
        "role",
        role
      );


      // ========================================================
      // SAVE USER ID
      // ========================================================

      localStorage.setItem(
        "user_id",
        userId
      );


      // ========================================================
      // VERIFY LOCAL STORAGE
      // ========================================================

      console.log(
        "================================"
      );

      console.log(
        "LOCAL STORAGE AFTER LOGIN:"
      );

      console.log(
        "token:",
        localStorage.getItem(
          "token"
        )
      );

      console.log(
        "username:",
        localStorage.getItem(
          "username"
        )
      );

      console.log(
        "role:",
        localStorage.getItem(
          "role"
        )
      );

      console.log(
        "user_id:",
        localStorage.getItem(
          "user_id"
        )
      );

      console.log(
        "================================"
      );


      // ========================================================
      // UPDATE REACT AUTH STATE
      // ========================================================

      setToken(
        accessToken
      );


      // ========================================================
      // CLOSE LOGIN MODAL
      // ========================================================

      if (closeModal) {

        closeModal();

      }


      // ========================================================
      // SUCCESS
      // ========================================================

      alert(
        "Login successful!"
      );


    } catch (err) {

      console.error(
        "LOGIN ERROR:",
        err
      );

      console.error(
        "BACKEND RESPONSE:",
        err.response?.data
      );


      // ========================================================
      // ERROR MESSAGE
      // ========================================================

      const errorMessage =
        err.response?.data?.detail ||
        err.message ||
        "Login failed.";

      alert(
        errorMessage
      );


    } finally {

      setLoading(false);

    }

  };


  // ============================================================
  // ENTER KEY LOGIN
  // ============================================================

  const handleKeyDown = (event) => {

    if (
      event.key === "Enter" &&
      !loading
    ) {

      login();

    }

  };


  // ============================================================
  // UI
  // ============================================================

  return (

    <div className="auth-card">


      {/* ======================================================
          HEADER
      ====================================================== */}

      <div className="auth-header">

        <h1 className="logo">
          Quick Job Finder
        </h1>

        <p>
          Find your dream job faster with
          AI-powered matching
        </p>

      </div>


      {/* ======================================================
          TITLE
      ====================================================== */}

      <h2 className="title">
        Welcome Back 👋
      </h2>


      {/* ======================================================
          USERNAME
      ====================================================== */}

      <input
        className="auth-input"
        placeholder="Username"
        value={username}
        disabled={loading}
        onChange={(e) =>
          setUsername(
            e.target.value
          )
        }
        onKeyDown={handleKeyDown}
      />


      {/* ======================================================
          PASSWORD
      ====================================================== */}

      <input
        className="auth-input"
        type="password"
        placeholder="Password"
        value={password}
        disabled={loading}
        onChange={(e) =>
          setPassword(
            e.target.value
          )
        }
        onKeyDown={handleKeyDown}
      />


      {/* ======================================================
          LOGIN BUTTON
      ====================================================== */}

      <button
        className="auth-button"
        onClick={login}
        disabled={loading}
      >

        {loading
          ? "Logging in..."
          : "Login"}

      </button>


    </div>

  );

}
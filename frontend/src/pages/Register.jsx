import { useState } from "react";

import API from "../services/api";

import "../styles/loginandregister.css";

export default function Register({ setToken }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // NEW ROLE
  const [role, setRole] = useState("candidate");

  // ============================================================
  // REGISTER
  // ============================================================

  const register = async () => {

    try {

      const res = await API.post(
        "/auth/register",
        {
          username,
          password,
          role
        }
      );

      // ========================================================
      // SAVE LOGIN TOKEN
      // ========================================================

      if (res.data?.access_token) {

        localStorage.setItem(
          "token",
          res.data.access_token
        );

      }

      // ========================================================
      // SAVE USERNAME
      // ========================================================

      localStorage.setItem(
        "username",
        username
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

      if (
        res.data?.user_id !== undefined &&
        res.data?.user_id !== null
      ) {

        localStorage.setItem(
          "user_id",
          String(res.data.user_id)
        );

      }

      // ========================================================
      // UPDATE AUTH STATE
      // ========================================================

      if (res.data?.access_token) {

        setToken(
          res.data.access_token
        );

      }

      alert(
        "Account created successfully!"
      );

    } catch (err) {

      console.log(
        "REGISTRATION ERROR:",
        err
      );

      console.log(
        "BACKEND RESPONSE:",
        err.response?.data
      );

      const errorMessage =
        err.response?.data?.detail ||
        "Registration failed";

      alert(
        errorMessage
      );

    }
  };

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
          Create your account and start your career journey
        </p>

      </div>


      {/* ======================================================
          TITLE
      ====================================================== */}

      <h2 className="title">
        Create Account 🚀
      </h2>


      {/* ======================================================
          USERNAME
      ====================================================== */}

      <input
        className="auth-input"
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setUsername(
            e.target.value
          )
        }
      />


      {/* ======================================================
          PASSWORD
      ====================================================== */}

      <input
        className="auth-input"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(
            e.target.value
          )
        }
      />


      {/* ======================================================
          ROLE SELECT
      ====================================================== */}

      <select
        className="auth-input"
        value={role}
        onChange={(e) =>
          setRole(
            e.target.value
          )
        }
      >

        <option value="candidate">
          Candidate
        </option>

        <option value="employer">
          Employer
        </option>

      </select>


      {/* ======================================================
          REGISTER BUTTON
      ====================================================== */}

      <button
        className="auth-button"
        onClick={register}
      >
        Register
      </button>

    </div>

  );

}
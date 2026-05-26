import { useState } from "react";
import axios from "axios";

import "../styles/loginandregister.css";

export default function Login({ setToken }) {

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const login = async () => {

    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/auth/login",
        {
          username,
          password
        }
      );

      console.log("LOGIN RESPONSE");
      console.log(res.data);

      // ================= SAVE TOKEN =================

      localStorage.setItem(
        "token",
        res.data.access_token
      );

      // ================= SAVE USERNAME =================

      localStorage.setItem(
        "username",
        res.data.username
      );

      // ================= SAVE ROLE =================

      localStorage.setItem(
        "role",
        res.data.role
      );

      // ================= SAVE USER ID =================

      localStorage.setItem(
        "user_id",
        String(res.data.user_id)
      );

      console.log(
        "USER ID:",
        res.data.user_id
      );

      setToken(
        res.data.access_token
      );

      alert("Login successful!");

      // OPTIONAL
      window.location.reload();

    } catch (err) {

      console.log(err);

      alert("Login failed");
    }
  };

  return (

    <div className="auth-card">

      <div className="auth-header">

        <h1 className="logo">
          Quick Job Finder
        </h1>

        <p>
          Find your dream job faster with AI-powered matching
        </p>

      </div>

      <h2 className="title">
        Welcome Back 👋
      </h2>

      <input
        className="auth-input"
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setUsername(e.target.value)
        }
      />

      <input
        className="auth-input"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <button
        className="auth-button"
        onClick={login}
      >
        Login
      </button>

    </div>
  );
}
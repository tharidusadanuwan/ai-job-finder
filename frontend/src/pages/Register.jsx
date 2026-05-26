import { useState } from "react";
import axios from "axios";

import "../styles/loginandregister.css";

export default function Register({ setToken }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // NEW ROLE
  const [role, setRole] = useState("candidate");

  const register = async () => {

    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/auth/register",
        {
          username,
          password,
          role
        }
      );

      // SAVE LOGIN
      localStorage.setItem(
        "token",
        res.data.access_token
      );

      localStorage.setItem(
        "username",
        username
      );

      localStorage.setItem(
        "role",
        role
      );

      setToken(res.data.access_token);

      alert("Account created successfully!");

    } catch (err) {

      console.log(err);

      alert("Registration failed");
    }
  };

  return (

    <div className="auth-card">

      <div className="auth-header">

        <h1 className="logo">
          Quick Job Finder
        </h1>

        <p>
          Create your account and start your career journey
        </p>

      </div>

      <h2 className="title">
        Create Account 🚀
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

      {/* ROLE SELECT */}
      <select
        className="auth-input"
        value={role}
        onChange={(e) =>
          setRole(e.target.value)
        }
      >
        <option value="candidate">
          Candidate
        </option>

        <option value="employer">
          Employer
        </option>
      </select>

      <button
        className="auth-button"
        onClick={register}
      >
        Register
      </button>

    </div>
  );
}
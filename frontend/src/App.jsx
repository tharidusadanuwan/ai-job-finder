import { useState, useEffect } from "react";

import HomePage from "./pages/HomePage";

import "./App.css";


function App() {

  // ============================================================
  // TOKEN
  // ============================================================

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );


  // ============================================================
  // PAGE STATE
  // ============================================================
  //
  // IMPORTANT:
  //
  // HomePage handles its internal pages using:
  //
  //     view
  //
  // Examples:
  //
  //     home
  //     about
  //     find-job
  //     employees
  //     applications
  //     cv-builder
  //
  // App.jsx does NOT render CVBuilderPage.
  //
  // ============================================================

  const [currentPage, setCurrentPage] = useState("home");


  // ============================================================
  // AUTO LOGIN
  // ============================================================

  useEffect(() => {

    const savedToken =
      localStorage.getItem("token");

    if (savedToken) {

      setToken(savedToken);

    } else {

      setToken(null);

    }

  }, []);


  // ============================================================
  // LOGIN SUCCESS
  // ============================================================

  const handleLoginSuccess = (
    receivedToken
  ) => {

    // Save token
    localStorage.setItem(
      "token",
      receivedToken
    );

    // Update application token
    setToken(receivedToken);

    // Return to home
    setCurrentPage("home");

  };


  // ============================================================
  // REGISTER SUCCESS
  // ============================================================

  const handleRegisterSuccess = (
    receivedToken
  ) => {

    // Save token
    localStorage.setItem(
      "token",
      receivedToken
    );

    // Update application token
    setToken(receivedToken);

    // Return to home
    setCurrentPage("home");

  };


  // ============================================================
  // LOGOUT
  // ============================================================

  const logout = () => {

    // Remove authentication information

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


    // Clear token state

    setToken(null);


    // Return application state to home

    setCurrentPage("home");

  };


  // ============================================================
  // OPEN LOGIN
  // ============================================================

  const openLogin = () => {

    setCurrentPage("login");

  };


  // ============================================================
  // OPEN REGISTER
  // ============================================================

  const openRegister = () => {

    setCurrentPage("register");

  };


  // ============================================================
  // OPEN CV BUILDER
  // ============================================================
  //
  // IMPORTANT:
  //
  // CV Builder is NOT rendered here.
  //
  // HomePage handles:
  //
  //     setView("cv-builder")
  //
  // and renders:
  //
  //     <CVBuilderPage />
  //
  // exactly like:
  //
  //     <FindJobPage />
  //     <FindEmployeesPage />
  //     <ApplicationsPage />
  //
  // ============================================================

  const openCVBuilder = () => {

    // This function is kept for compatibility
    // with HomePage props.

    if (!token) {

      setCurrentPage("login");

      return;

    }

    // HomePage itself controls the CV Builder
    // through its internal "view" state.

  };


  // ============================================================
  // RENDER
  // ============================================================

  return (

    <div className="app-wrapper">

      {/* ======================================================
          MAIN APPLICATION

          HomePage contains:

          - Navbar
          - Home
          - About
          - Find Job
          - Find Employees
          - Applications
          - CV Builder
          - Footer
          - Authentication modal

          Therefore App.jsx should NOT render any of those
          pages separately.
      ====================================================== */}

      <HomePage

        token={token}

        logout={logout}

        openLogin={openLogin}

        openRegister={openRegister}

        openCVBuilder={openCVBuilder}

        currentPage={currentPage}

        setCurrentPage={setCurrentPage}

      />

    </div>

  );

}


export default App;
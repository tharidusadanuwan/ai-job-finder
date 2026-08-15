import HomePage from "./pages/HomePage";

import "./App.css";


function App() {

  return (

    <div className="app-wrapper">

      {/* ======================================================
          MAIN APPLICATION
          
          HomePage is the main application shell.

          HomePage handles:
          - Navbar
          - Home
          - About
          - Find Job
          - Find Employees
          - Applications
          - CV Builder
          - Footer
          - Login/Register
          - Logout
          - Authentication state
          - Internal page navigation

          The internal page navigation is controlled by:

              const [view, setView] = useState("home");

          Therefore App.jsx does NOT need:
          - token state
          - currentPage state
          - login handlers
          - register handlers
          - logout handler
          - CV Builder routing
      ====================================================== */}

      <HomePage />

    </div>

  );

}


export default App;
import { useState } from "react";
import axios from "axios";

import PersonalInfo from "../components/cv-builder/PersonalInfo";
import Education from "../components/cv-builder/Education";
import Experience from "../components/cv-builder/Experience";
import Skills from "../components/cv-builder/Skills";
import Projects from "../components/cv-builder/Projects";
import CVPreview from "../components/cv-builder/CVPreview";

import "../styles/cv-builder.css";


// ============================================================
// PRODUCTION BACKEND API
// ============================================================

const API_BASE =
  "https://ai-job-finder-1tyq.onrender.com";


export default function CVBuilderPage() {

  // ================= PERSONAL INFO =================

  const [personalInfo, setPersonalInfo] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    portfolio: "",
    professionalSummary: "",
  });


  // ================= EDUCATION =================

  const [education, setEducation] = useState([
    {
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      description: "",
    },
  ]);


  // ================= EXPERIENCE =================

  const [experience, setExperience] = useState([
    {
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      description: "",
    },
  ]);


  // ================= SKILLS =================

  const [skills, setSkills] = useState([]);


  // ================= PROJECTS =================

  const [projects, setProjects] = useState([
    {
      name: "",
      technologies: "",
      description: "",
      link: "",
    },
  ]);


  // ================= AI STATE =================

  const [generating, setGenerating] =
    useState(false);

  const [aiGenerated, setAiGenerated] =
    useState(false);


  // ============================================================
  // HANDLE AI GENERATION
  // ============================================================

  const generateAICV = async () => {

    // ==========================================================
    // VALIDATION
    // ==========================================================

    if (!personalInfo.fullName.trim()) {

      alert(
        "Please enter your full name."
      );

      return;
    }


    if (!personalInfo.email.trim()) {

      alert(
        "Please enter your email."
      );

      return;
    }


    if (skills.length === 0) {

      alert(
        "Please add at least one skill."
      );

      return;
    }


    try {

      setGenerating(true);


      // ========================================================
      // CV PAYLOAD
      // ========================================================

      const payload = {

        personal_info:
          personalInfo,

        education:
          education,

        experience:
          experience,

        skills:
          skills,

        projects:
          projects,

      };


      console.log(
        "CV DATA:",
        payload
      );


      // ========================================================
      // PRODUCTION API REQUEST
      // ========================================================

      const response =
        await axios.post(

          `${API_BASE}/cv/generate`,

          payload

        );


      console.log(
        "AI CV RESPONSE:",
        response.data
      );


      // ========================================================
      // UPDATE AI CONTENT
      // ========================================================

      if (response.data) {

        setPersonalInfo(
          (prev) => ({

            ...prev,

            professionalSummary:
              response.data
                .professional_summary ||
              prev.professionalSummary,

          })
        );


        if (
          response.data.experience
        ) {

          setExperience(
            response.data.experience
          );

        }


        if (
          response.data.projects
        ) {

          setProjects(
            response.data.projects
          );

        }

      }


      // ========================================================
      // AI SUCCESS STATE
      // ========================================================

      setAiGenerated(true);


      alert(
        "AI CV generated successfully!"
      );


    } catch (error) {

      console.error(
        "AI CV ERROR:",
        error
      );


      console.error(
        "BACKEND RESPONSE:",
        error.response?.data
      );


      alert(

        error.response?.data?.detail ||

        "Failed to generate AI CV."

      );


    } finally {

      setGenerating(false);

    }

  };


  // ============================================================
  // DOWNLOAD PDF
  // ============================================================

  const downloadPDF = () => {

    window.print();

  };


  // ============================================================
  // DOWNLOAD WORD
  // ============================================================

  const downloadWord = () => {

    const cvElement =
      document.getElementById(
        "cv-preview"
      );


    if (!cvElement) {

      alert(
        "CV preview not found."
      );

      return;

    }


    const htmlContent = `

      <html>

        <head>

          <meta charset="UTF-8">

          <title>
            ${personalInfo.fullName || "My CV"}
          </title>


          <style>

            body {

              font-family:
                Arial,
                sans-serif;

              padding: 40px;

              color: #222;

            }


            h1 {

              margin-bottom: 5px;

            }


            h2 {

              margin-top: 25px;

              border-bottom:
                1px solid #333;

              padding-bottom: 5px;

            }


            p {

              line-height: 1.5;

            }


            .cv-contact {

              margin-bottom: 20px;

            }

          </style>

        </head>


        <body>

          ${cvElement.innerHTML}

        </body>

      </html>

    `;


    const blob = new Blob(

      [
        "\ufeff",
        htmlContent
      ],

      {
        type:
          "application/msword",
      }

    );


    const url =
      URL.createObjectURL(
        blob
      );


    const link =
      document.createElement(
        "a"
      );


    link.href =
      url;


    link.download =
      `${
        personalInfo.fullName ||
        "My-CV"
      }.doc`;


    document.body.appendChild(
      link
    );


    link.click();


    document.body.removeChild(
      link
    );


    URL.revokeObjectURL(
      url
    );

  };


  // ============================================================
  // RENDER
  // ============================================================

  return (

    <div className="cv-builder-page">


      {/* ======================================================
          HEADER
      ====================================================== */}

      <div className="cv-builder-header">

        <div>

          <span className="cv-builder-label">
            AI POWERED
          </span>


          <h1>
            AI CV Builder
          </h1>


          <p>
            Create a professional,
            ATS-friendly CV in minutes.
          </p>

        </div>

      </div>


      {/* ======================================================
          MAIN CONTENT
      ====================================================== */}

      <div className="cv-builder-layout">


        {/* ====================================================
            LEFT
        ==================================================== */}

        <div className="cv-form-column">


          <PersonalInfo
            data={personalInfo}
            setData={setPersonalInfo}
          />


          <Education
            data={education}
            setData={setEducation}
          />


          <Experience
            data={experience}
            setData={setExperience}
          />


          <Skills
            skills={skills}
            setSkills={setSkills}
          />


          <Projects
            data={projects}
            setData={setProjects}
          />


          {/* ==================================================
              AI BUTTON
          ================================================== */}

          <div className="ai-generate-box">

            <h3>
              🤖 AI CV Optimization
            </h3>


            <p>

              Let AI improve your professional
              summary, experience descriptions,
              and project descriptions for
              ATS-friendly job applications.

            </p>


            <button
              className="generate-ai-btn"
              onClick={generateAICV}
              disabled={generating}
            >

              {generating
                ? "AI Generating..."
                : "✨ Generate AI CV"}

            </button>


            {aiGenerated && (

              <div className="ai-success">

                ✓ AI CV generated successfully

              </div>

            )}

          </div>

        </div>


        {/* ====================================================
            RIGHT
        ==================================================== */}

        <div className="cv-preview-column">


          <CVPreview

            personalInfo={
              personalInfo
            }

            education={
              education
            }

            experience={
              experience
            }

            skills={
              skills
            }

            projects={
              projects
            }

          />


          {/* ==================================================
              DOWNLOAD BUTTONS
          ================================================== */}

          <div className="download-buttons">


            <button
              className="download-pdf-btn"
              onClick={downloadPDF}
            >

              📄 Download PDF

            </button>


            <button
              className="download-word-btn"
              onClick={downloadWord}
            >

              📝 Download Word

            </button>


          </div>

        </div>

      </div>

    </div>

  );

}
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CandidateSidebar from "../../Components/CandidateSidebar";
import "../../Style/Nisar/ApplicationForm.css";

export default function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleReset(event) {
    event.preventDefault();
    event.target.reset();
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <section className="af-page" aria-labelledby="af-title">
        <nav className="af-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <i className="bi bi-chevron-right" aria-hidden="true" />
          <Link to="/candidate-module">Candidate Module</Link>
          <i className="bi bi-chevron-right" aria-hidden="true" />
          <span id="af-title">Application Form</span>
        </nav>

        <div className="af-layout">
          <aside className="af-sidebar-wrap">
            <CandidateSidebar />
          </aside>

          <main className="af-content">
            <div className="af-header">
              <h1>Application Form</h1>
              <p>Fill in your details to apply for an internship.</p>
            </div>

            <div className="af-success">
              <i className="bi bi-check-circle-fill" aria-hidden="true" />
              <h2>Application Submitted Successfully!</h2>
              <p>
                Thank you for applying. This is a demo submission. No data is
                sent to a server and no resume file is uploaded.
              </p>
              <Link
                to="/candidate-module/application"
                className="af-apply-again"
                onClick={() => setSubmitted(false)}
              >
                Apply Again
              </Link>
            </div>

            <Link
              to="/candidate-module"
              className="af-back"
              aria-label="Back to All Modules"
            >
              <i className="bi bi-arrow-left" aria-hidden="true" />
              Back to All Modules
            </Link>
          </main>
        </div>
      </section>
    );
  }

  return (
    <section className="af-page" aria-labelledby="af-title">
      <nav className="af-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <Link to="/candidate-module">Candidate Module</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <span id="af-title">Application Form</span>
      </nav>

      <div className="af-layout">
        <aside className="af-sidebar-wrap">
          <CandidateSidebar />
        </aside>

        <main className="af-content">
          <div className="af-header">
            <h1>Application Form</h1>
            <p>
              Fill in your details to apply for an internship. All fields are
              required unless marked optional.
            </p>
          </div>

          <div className="af-welcome-banner">
            <i className="bi bi-file-earmark-person-fill" aria-hidden="true" />
            <div className="af-banner-text">
              <h2>Internship Application</h2>
              <p>Complete all sections to apply for the IAPES internship program.</p>
            </div>
          </div>

          <form className="af-form" onSubmit={handleSubmit}>

            <div className="af-section">
              <h3>Personal Information</h3>
              <div className="af-row">
                <div className="af-col">
                  <label>
                    Full name
                    <input type="text" name="fullName" required />
                  </label>
                </div>
                <div className="af-col">
                  <label>
                    Email address
                    <input type="email" name="email" required />
                  </label>
                </div>
              </div>
              <div className="af-row">
                <div className="af-col">
                  <label>
                    Mobile number
                    <input type="tel" name="mobile" required  maxLength={10}/>
                  </label>
                </div>
                <div className="af-col">
                  <label>
                    Date of birth
                    <input type="date" name="dob" required />
                  </label>
                </div>
              </div>
            </div>

            <div className="af-section">
              <h3>Academic Information</h3>
              <div className="af-row">
                <div className="af-col">
                  <label>
                    College name
                    <input type="text" name="college" required />
                  </label>
                </div>
                <div className="af-col">
                  <label>
                    Qualification
                    <select name="qualification" required>
                      <option value="" disabled>
                        Select qualification
                      </option>
                      <option>BCA</option>
                      <option>BSc IT</option>
                      <option>BTech</option>
                      <option>MCA</option>
                      <option>MTech</option>
                    </select>
                  </label>
                </div>
              </div>
              <div className="af-row">
                <div className="af-col">
                  <label>
                    Internship department
                    <select name="department" required>
                      <option value="" disabled>
                        Select department
                      </option>
                      <option>Web Development</option>
                      <option>Software Development</option>
                      <option>Digital Marketing</option>
                      <option>Data Science</option>
                      <option>HR & Admin</option>
                    </select>
                  </label>
                </div>
                <div className="af-col">
                  <label>
                    Internship duration
                    <select name="duration" required>
                      <option value="" disabled>
                        Select duration
                      </option>
                      <option>1 Month</option>
                      <option>3 Months</option>
                      <option>6 Months</option>
                    </select>
                  </label>
                </div>
              </div>
            </div>

            <div className="af-section">
              <h3>Additional Information</h3>
              <div className="af-row-full">
                <label>
                  Address
                  <textarea name="address" rows="3" required></textarea>
                </label>
              </div>
              <div className="af-row-full">
                <label>
                  Reason for applying
                  <textarea name="reason" rows="4" required></textarea>
                </label>
              </div>
              <div className="af-row-full af-resume-area">
                <label className="af-resume-label">
                  Resume file selection
                </label>
                <input type="file" name="resume" accept=".pdf,.doc,.docx" required />
                <span className="af-resume-hint">
                  Accepted: PDF, DOC, DOCX
                </span>
              </div>
            </div>

            <div className="af-actions">
              <button type="submit" className="af-submit-btn">
                <i className="bi bi-send" aria-hidden="true" />
                Submit Application
              </button>
              <button type="reset" className="af-reset-btn" onClick={handleReset}>
                <i className="bi bi-arrow-counterclockwise" aria-hidden="true" />
                Reset
              </button>
            </div>

          </form>

          <p className="af-note">
            This is a demo form. No data is sent to a server and no file is
            uploaded.
          </p>

          <Link
            to="/candidate-module"
            className="af-back"
            aria-label="Back to All Modules"
          >
            <i className="bi bi-arrow-left" aria-hidden="true" />
            Back to All Modules
          </Link>
        </main>
      </div>
    </section>
  );
}

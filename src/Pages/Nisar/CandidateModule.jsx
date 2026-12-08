import React from "react";
import { Link } from "react-router-dom";
import "../../Style/Nisar/CandidateModule.css";

export default function CandidateModule() {
  return (
    <section className="cm-page" aria-labelledby="cm-title">
      <div className="cm-container">

        <div className="cm-heading">
          <span>IAPES CANDIDATE PORTAL</span>
          <h1 id="cm-title">Candidate Management Modules</h1>
          <p>
            Everything you need to manage your candidate recruitment journey.
          </p>
        </div>

        <div className="cm-grid">

          {/* Card 1: Candidate Dashboard */}
          <Link
            to="/candidate-module/dashboard"
            className="cm-card"
            aria-label="Open Candidate Dashboard module"
          >
            <div className="cm-icon">
              <i className="bi bi-house" aria-hidden="true"></i>
            </div>
            <h2>Candidate Dashboard</h2>
            <p>
              View your application summary and recruitment progress.
            </p>
            <div className="cm-card-footer">
              <span>Explore Module</span>
              <i className="bi bi-arrow-right"></i>
            </div>
          </Link>

          {/* Card 2: Applicant Records */}
          <Link
            to="/candidate-module/applicants"
            className="cm-card"
            aria-label="Open Applicant Records module"
          >
            <div className="cm-icon">
              <i className="bi bi-people" aria-hidden="true"></i>
            </div>
            <h2>Applicant Records</h2>
            <p>
              Search and manage candidate application records.
            </p>
            <div className="cm-card-footer">
              <span>Explore Module</span>
              <i className="bi bi-arrow-right"></i>
            </div>
          </Link>

          {/* Card 3: Application Form */}
          <Link
            to="/candidate-module/application"
            className="cm-card"
            aria-label="Open Application Form module"
          >
            <div className="cm-icon">
              <i className="bi bi-file-earmark-text" aria-hidden="true"></i>
            </div>
            <h2>Application Form</h2>
            <p>
              Fill and submit the internship application form.
            </p>
            <div className="cm-card-footer">
              <span>Explore Module</span>
              <i className="bi bi-arrow-right"></i>
            </div>
          </Link>

          {/* Card 4: Document Verification */}
          <Link
            to="/candidate-module/documents"
            className="cm-card"
            aria-label="Open Document Verification module"
          >
            <div className="cm-icon">
              <i className="bi bi-file-check" aria-hidden="true"></i>
            </div>
            <h2>Document Verification</h2>
            <p>
              Verify uploaded documents and certificates.
            </p>
            <div className="cm-card-footer">
              <span>Explore Module</span>
              <i className="bi bi-arrow-right"></i>
            </div>
          </Link>

          {/* Card 5: Interview Schedule */}
          <Link
            to="/candidate-module/interviews"
            className="cm-card"
            aria-label="Open Interview Schedule module"
          >
            <div className="cm-icon">
              <i className="bi bi-calendar-week" aria-hidden="true"></i>
            </div>
            <h2>Interview Schedule</h2>
            <p>
              Check scheduled interview dates and slots.
            </p>
            <div className="cm-card-footer">
              <span>Explore Module</span>
              <i className="bi bi-arrow-right"></i>
            </div>
          </Link>

          {/* Card 6: Selection Status */}
          <Link
            to="/candidate-module/status"
            className="cm-card"
            aria-label="Open Selection Status module"
          >
            <div className="cm-icon">
              <i className="bi bi-check-circle" aria-hidden="true"></i>
            </div>
            <h2>Selection Status</h2>
            <p>
              Track your current selection status stage by stage.
            </p>
            <div className="cm-card-footer">
              <span>Explore Module</span>
              <i className="bi bi-arrow-right"></i>
            </div>
          </Link>

          {/* Card 7: Shortlisted Candidates */}
          <Link
            to="/candidate-module/shortlisted"
            className="cm-card"
            aria-label="Open Shortlisted Candidates module"
          >
            <div className="cm-icon">
              <i className="bi bi-star" aria-hidden="true"></i>
            </div>
            <h2>Shortlisted Candidates</h2>
            <p>
              View the list of shortlisted candidates.
            </p>
            <div className="cm-card-footer">
              <span>Explore Module</span>
              <i className="bi bi-arrow-right"></i>
            </div>
          </Link>

          {/* Card 8: Offer Letters */}
          <Link
            to="/candidate-module/offers"
            className="cm-card"
            aria-label="Open Offer Letters module"
          >
            <div className="cm-icon">
              <i className="bi bi-envelope" aria-hidden="true"></i>
            </div>
            <h2>Offer Letters</h2>
            <p>
              View and manage internship offer letters.
            </p>
            <div className="cm-card-footer">
              <span>Explore Module</span>
              <i className="bi bi-arrow-right"></i>
            </div>
          </Link>

          {/* Card 9: Recruitment History */}
          <Link
            to="/candidate-module/history"
            className="cm-card"
            aria-label="Open Recruitment History module"
          >
            <div className="cm-icon">
              <i className="bi bi-clock-history" aria-hidden="true"></i>
            </div>
            <h2>Recruitment History</h2>
            <p>
              Review past recruitment cycles and records.
            </p>
            <div className="cm-card-footer">
              <span>Explore Module</span>
              <i className="bi bi-arrow-right"></i>
            </div>
          </Link>

        </div>

      </div>
    </section>
  );
}

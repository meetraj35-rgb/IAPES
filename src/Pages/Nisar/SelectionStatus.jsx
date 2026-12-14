import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import CandidateSidebar from "../../Components/CandidateSidebar";
import "../../Style/Nisar/SelectionStatus.css";

const stages = [
  {
    title: "Application Submitted",
    description: "Your internship application has been submitted successfully.",
    status: "done",
    date: "01 Dec 2026",
    icon: "bi bi-file-earmark-plus",
  },
  {
    title: "Document Verification",
    description: "Your uploaded documents are being verified by the team.",
    status: "done",
    date: "03 Dec 2026",
    icon: "bi bi-file-check",
  },
  {
    title: "Interview Scheduled",
    description: "Your interview has been scheduled for 10 Dec 2026.",
    status: "pending",
    date: "-",
    icon: "bi bi-calendar-event",
  },
  {
    title: "Interview Completed",
    description: "Wait for your interview to be conducted.",
    status: "pending",
    date: "-",
    icon: "bi bi-person-check",
  },
  {
    title: "Shortlisted or Rejected",
    description: "The team will decide based on your interview performance.",
    status: "pending",
    date: "-",
    icon: "bi bi-star",
  },
  {
    title: "Offer Letter Status",
    description: "Offer letter will be issued after selection.",
    status: "pending",
    date: "-",
    icon: "bi bi-envelope",
  },
];

const candidate = {
  id: "CAND-101",
  name: "Rahul Sharma",
  email: "rahul@example.com",
  currentStatus: "Document Verification",
};

export default function SelectionStatus() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="ss-page" aria-labelledby="ss-title">
      <nav className="ss-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <Link to="/candidate-module">Candidate Module</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <span id="ss-title">Selection Status</span>
      </nav>

      <div className="ss-layout">
        <aside className="ss-sidebar-wrap">
          <CandidateSidebar />
        </aside>

        <main className="ss-content">
          <div className="ss-header">
            <h1>Selection Status</h1>
            <p>
              Track your application stage by stage, from submission to offer
              letter.
            </p>
          </div>

          <div className="ss-candidate-card">
            <div className="ss-candidate-info">
              <strong>Candidate ID:</strong> {candidate.id}
              <span className="ss-divider">|</span>
              <strong>Candidate Name:</strong> {candidate.name}
              <span className="ss-divider">|</span>
              <strong>Email:</strong> {candidate.email}
            </div>
            <div className="ss-current-status">
              <strong>Current Application Status:</strong>{" "}
              <span className="ss-status-text">{candidate.currentStatus}</span>
            </div>
          </div>

          <div className="ss-timeline">
            <h2>Application Stages</h2>
            <ul className="ss-timeline-list">
              {stages.map((stage, index) => {
                const isDone = stage.status === "done";
                const isLast = index === stages.length - 1;
                return (
                  <li
                    key={stage.title}
                    className={
                      "ss-timeline-item " +
                      (isDone ? "ss-done" : "ss-pending")
                    }
                  >
                    <div className="ss-dot">
                      {isDone ? (
                        <i className="bi bi-check-circle-fill" aria-hidden="true" />
                      ) : (
                        <i className="bi bi-circle" aria-hidden="true" />
                      )}
                    </div>
                    <div className="ss-content">
                      <div className="ss-stage-header">
                        <span className="ss-stage-title">{stage.title}</span>
                        <span className="ss-stage-date">{stage.date}</span>
                      </div>
                      <p className="ss-stage-desc">{stage.description}</p>
                    </div>
                    {!isLast && <span className="ss-line"></span>}
                  </li>
                );
              })}
            </ul>
          </div>

          <Link
            to="/candidate-module"
            className="ss-back"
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

import React from "react";
import { NavLink, Link } from "react-router-dom";
import "../Style/Nisar/CandidateSidebar.css";

const sidebarLinks = [
  { title: "Candidate Dashboard", path: "/candidate-module/dashboard", icon: "house" },
  { title: "Applicant Records", path: "/candidate-module/applicants", icon: "people" },
  { title: "Application Form", path: "/candidate-module/application", icon: "file-earmark-text" },
  { title: "Document Verification", path: "/candidate-module/documents", icon: "file-check" },
  { title: "Interview Schedule", path: "/candidate-module/interviews", icon: "calendar-week" },
  { title: "Selection Status", path: "/candidate-module/status", icon: "check-circle" },
  { title: "Shortlisted Candidates", path: "/candidate-module/shortlisted", icon: "star" },
  { title: "Offer Letters", path: "/candidate-module/offers", icon: "envelope" },
  { title: "Recruitment History", path: "/candidate-module/history", icon: "clock-history" },
];

export default function CandidateSidebar() {
  return (
    <aside className="cs-sidebar">
      <div className="cs-brand">
        <i className="bi bi-person-badge" aria-hidden="true" />
        <div className="cs-brand-text">
          <h2>IAPES</h2>
          <small>Candidate Workspace</small>
        </div>
      </div>

      <div className="cs-label">Candidate Modules</div>

      {sidebarLinks.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            "cs-link " + (isActive ? "cs-active" : "")
          }
        >
          <i className={"bi bi-" + item.icon} aria-hidden="true" />
          <span>{item.title}</span>
        </NavLink>
      ))}

      <Link to="/candidate-module" className="cs-back">
        <i className="bi bi-arrow-left" aria-hidden="true" />
        <span>Back to All Modules</span>
      </Link>
    </aside>
  );
}

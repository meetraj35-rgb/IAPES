import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import CandidateSidebar from "../../Components/CandidateSidebar";
import "../../Style/Nisar/CandidateDashboard.css";

const recentApplications = [
  { id: "CAND-101", name: "Rahul Sharma", department: "Web Development", date: "01 Dec 2026", status: "Shortlisted" },
  { id: "CAND-102", name: "Neha Verma", department: "Software Development", date: "02 Dec 2026", status: "Interview Scheduled" },
  { id: "CAND-103", name: "Amit Singh", department: "Digital Marketing", date: "03 Dec 2026", status: "Applied" },
  { id: "CAND-104", name: "Sneha Reddy", department: "Web Development", date: "04 Dec 2026", status: "Document Verification" },
  { id: "CAND-105", name: "Rohan Patel", department: "Software Development", date: "05 Dec 2026", status: "Applied" },
];

export default function CandidateDashboard() {
  const totalApplications = 5;
  const scheduledInterviews = 2;
  const shortlistedCandidates = 1;
  const offerLetters = 0;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="cd-page" aria-labelledby="cd-title">
      <nav className="cd-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <Link to="/candidate-module">Candidate Module</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <span id="cd-title">Candidate Dashboard</span>
      </nav>

      <div className="cd-layout">
        <aside className="cd-sidebar-wrap">
          <CandidateSidebar />
        </aside>

        <main className="cd-content">
          <div className="cd-header">
            <h1>Candidate Dashboard</h1>
            <p>
              Welcome back, Rahul Sharma. Here is a quick summary of your
              internship application.
            </p>
          </div>

          <div className="cd-stats">
            <div className="cd-stat-card">
              <div className="cd-stat-icon">
                <i className="bi bi-file-earmark-person" aria-hidden="true" />
              </div>
              <span className="cd-stat-number">{totalApplications}</span>
              <span className="cd-stat-label">Total Applications</span>
            </div>
            <div className="cd-stat-card">
              <div className="cd-stat-icon">
                <i className="bi bi-clock" aria-hidden="true" />
              </div>
              <span className="cd-stat-number">{scheduledInterviews}</span>
              <span className="cd-stat-label">Scheduled Interviews</span>
            </div>
            <div className="cd-stat-card">
              <div className="cd-stat-icon">
                <i className="bi bi-star-fill" aria-hidden="true" />
              </div>
              <span className="cd-stat-number">{shortlistedCandidates}</span>
              <span className="cd-stat-label">Shortlisted Candidates</span>
            </div>
            <div className="cd-stat-card">
              <div className="cd-stat-icon">
                <i className="bi bi-envelope" aria-hidden="true" />
              </div>
              <span className="cd-stat-number">{offerLetters}</span>
              <span className="cd-stat-label">Offer Letters</span>
            </div>
          </div>

          <div className="cd-progress-section">
            <h2>Recruitment Progress</h2>
            <div className="cd-progress-item">
              <span className="cd-progress-label">Application Submitted</span>
              <span className="cd-progress-value">100%</span>
            </div>
            <div className="cd-progress-bar">
              <div className="cd-progress-fill" style={{ width: "100%" }}></div>
            </div>

            <div className="cd-progress-item">
              <span className="cd-progress-label">Document Verification</span>
              <span className="cd-progress-value">80%</span>
            </div>
            <div className="cd-progress-bar">
              <div className="cd-progress-fill" style={{ width: "80%" }}></div>
            </div>

            <div className="cd-progress-item">
              <span className="cd-progress-label">Interview Scheduled</span>
              <span className="cd-progress-value">60%</span>
            </div>
            <div className="cd-progress-bar">
              <div className="cd-progress-fill" style={{ width: "60%" }}></div>
            </div>

            <div className="cd-progress-item">
              <span className="cd-progress-label">Offer Letter Issued</span>
              <span className="cd-progress-value">0%</span>
            </div>
            <div className="cd-progress-bar">
              <div className="cd-progress-fill" style={{ width: "0%" }}></div>
            </div>
          </div>

          <div className="cd-table-section">
            <h2>Recent Applications</h2>
            <table className="table table-bordered cd-table">
              <thead>
                <tr>
                  <th>Candidate ID</th>
                  <th>Candidate Name</th>
                  <th>Department</th>
                  <th>Application Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentApplications.map((app) => (
                  <tr key={app.id}>
                    <td>{app.id}</td>
                    <td>{app.name}</td>
                    <td>{app.department}</td>
                    <td>{app.date}</td>
                    <td>
                      <span className="cd-status-badge">{app.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Link
            to="/candidate-module"
            className="cd-back"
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

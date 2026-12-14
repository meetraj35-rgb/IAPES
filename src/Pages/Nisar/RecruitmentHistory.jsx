import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CandidateSidebar from "../../Components/CandidateSidebar";
import "../../Style/Nisar/RecruitmentHistory.css";

const batches = [
  {
    batchName: "Summer 2026 Batch",
    recruitmentDate: "01 May 2026",
    candidateCount: 25,
    finalStatus: "Completed",
  },
  {
    batchName: "Winter 2025 Batch",
    recruitmentDate: "01 Nov 2025",
    candidateCount: 30,
    finalStatus: "Completed",
  },
  {
    batchName: "Spring 2026 Batch",
    recruitmentDate: "01 Feb 2026",
    candidateCount: 22,
    finalStatus: "Completed",
  },
  {
    batchName: "Monsoon 2026 Batch",
    recruitmentDate: "01 Aug 2026",
    candidateCount: 18,
    finalStatus: "In Progress",
  },
];

export default function RecruitmentHistory() {
  const [search, setSearch] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const totalArchived = batches.filter(
    (batch) => batch.finalStatus === "Completed"
  ).length;

  const filtered = batches.filter((batch) =>
    batch.batchName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="rh-page" aria-labelledby="rh-title">
      <nav className="rh-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <Link to="/candidate-module">Candidate Module</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <span id="rh-title">Recruitment History</span>
      </nav>

      <div className="rh-layout">
        <aside className="rh-sidebar-wrap">
          <CandidateSidebar />
        </aside>

        <main className="rh-content">
          <div className="rh-header">
            <h1>Recruitment History</h1>
            <p>
              Review past recruitment cycles and archived candidate records.
            </p>
          </div>

          <div className="rh-stats">
            <div className="rh-stat-card">
              <span className="rh-stat-number">{batches.length}</span>
              <span className="rh-stat-label">Total Recruitment Batches</span>
            </div>
            <div className="rh-stat-card">
              <span className="rh-stat-number">{totalArchived}</span>
              <span className="rh-stat-label">Completed Batches</span>
            </div>
            <div className="rh-stat-card">
              <span className="rh-stat-number">
                {batches.reduce((sum, batch) => sum + batch.candidateCount, 0)}
              </span>
              <span className="rh-stat-label">Total Candidates</span>
            </div>
          </div>

          <div className="rh-search-wrap">
            <label className="rh-search-label">Basic Batch Search</label>
            <div className="rh-search-box">
              <i className="bi bi-search" aria-hidden="true" />
              <input
                type="text"
                className="rh-search-input"
                placeholder="Search batch name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="rh-table-wrap">
            <table className="table table-bordered rh-table">
              <thead>
                <tr>
                  <th>Batch Name</th>
                  <th>Recruitment Date</th>
                  <th>Candidate Count</th>
                  <th>Final Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="rh-empty">
                      No batches found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((batch) => (
                    <tr key={batch.batchName}>
                      <td>{batch.batchName}</td>
                      <td>{batch.recruitmentDate}</td>
                      <td>{batch.candidateCount}</td>
                      <td>
                        <span className="rh-status-badge">
                          {batch.finalStatus}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="rh-activity">
            <h2>Recent Recruitment Activity</h2>
            <ul className="rh-activity-list">
              <li>
                <strong>Summer 2026 Batch</strong> - 4 candidates selected and
                shortlisted.
              </li>
              <li>
                <strong>Winter 2025 Batch</strong> - Recruitment completed,
                offer letters issued.
              </li>
              <li>
                <strong>Monsoon 2026 Batch</strong> - Interviews in progress.
              </li>
            </ul>
          </div>

          <Link
            to="/candidate-module"
            className="rh-back"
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

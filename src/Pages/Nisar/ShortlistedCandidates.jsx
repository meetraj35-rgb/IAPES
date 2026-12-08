import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import CandidateSidebar from "../../Components/CandidateSidebar";
import "../../Style/Nisar/ShortlistedCandidates.css";

const shortlisted = [
  {
    id: "CAND-104",
    name: "Sneha Reddy",
    college: "Hyderabad Women's College",
    qualification: "BCA",
    department: "Web Development",
    result: "Selected",
    status: "Shortlisted",
    offerIssued: true,
  },
  {
    id: "CAND-101",
    name: "Rahul Sharma",
    college: "Delhi College of Technology",
    qualification: "BCA",
    department: "Web Development",
    result: "Selected",
    status: "Shortlisted",
    offerIssued: false,
  },
  {
    id: "CAND-102",
    name: "Neha Verma",
    college: "Mumbai Institute of Technology",
    qualification: "BSc IT",
    department: "Software Development",
    result: "Selected",
    status: "Shortlisted",
    offerIssued: false,
  },
];

export default function ShortlistedCandidates() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="sc-page" aria-labelledby="sc-title">
      <nav className="sc-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <Link to="/candidate-module">Candidate Module</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <span id="sc-title">Shortlisted Candidates</span>
      </nav>

      <div className="sc-layout">
        <aside className="sc-sidebar-wrap">
          <CandidateSidebar />
        </aside>

        <main className="sc-content">
          <div className="sc-header">
            <h1>Shortlisted Candidates</h1>
            <p>
              View the profiles of candidates shortlisted for the internship.
            </p>
          </div>

          <div className="sc-cards">
            {shortlisted.map((candidate) => (
              <div
                key={candidate.id}
                className="sc-card"
              >
                <div className="sc-profile-section">
                  <div className="sc-profile-icon">
                    <i className="bi bi-person-circle" aria-hidden="true" />
                  </div>
                  <div className="sc-name">{candidate.name}</div>
                  <div className="sc-id">Candidate ID: {candidate.id}</div>
                </div>
                <div className="sc-body">
                  <div className="sc-detail">
                    <i className="bi bi-building" aria-hidden="true" />
                    <span>{candidate.college}</span>
                  </div>
                  <div className="sc-detail">
                    <i className="bi bi-book" aria-hidden="true" />
                    <span>{candidate.qualification}</span>
                  </div>
                  <div className="sc-detail">
                    <i className="bi bi-building" aria-hidden="true" />
                    <span>{candidate.department}</span>
                  </div>
                  <div className="sc-detail">
                    <i className="bi bi-file-earmark-check" aria-hidden="true" />
                    <span>{candidate.result}</span>
                  </div>
                  <span className="sc-status">{candidate.status}</span>
                  <button
                    className="sc-view-btn"
                    type="button"
                    onClick={() =>
                      alert(
                        "Candidate Details\n\nName: " +
                          candidate.name +
                          "\nID: " +
                          candidate.id +
                          "\nCollege: " +
                          candidate.college +
                          "\nQualification: " +
                          candidate.qualification +
                          "\nDepartment: " +
                          candidate.department +
                          "\nInterview Result: " +
                          candidate.result +
                          "\nStatus: " +
                          candidate.status
                      )
                    }
                  >
                    View Details
                  </button>
                  {candidate.offerIssued && (
                    <Link
                      to="/candidate-module/offers"
                      className="sc-offer-link"
                    >
                      <i className="bi bi-envelope" aria-hidden="true" />
                      View Offer Letter
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/candidate-module"
            className="sc-back"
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

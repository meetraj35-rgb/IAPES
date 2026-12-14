import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import CandidateSidebar from "../../Components/CandidateSidebar";
import "../../Style/Nisar/DocumentVerification.css";

const candidate = {
  id: "CAND-101",
  name: "Rahul Sharma",
  email: "rahul@example.com",
  mobile: "9876543210",
  college: "Delhi College of Technology",
  qualification: "BCA",
  department: "Web Development",
  applicationDate: "01 Dec 2026",
  applicationStatus: "Document Verification",
};

const documents = [
  {
    name: "Resume",
    type: "PDF",
    status: "Verified",
    detail: "resume_rahul.pdf - Uploaded on 01 Dec 2026",
  },
  {
    name: "College ID Card",
    type: "Image",
    status: "Pending",
    detail: "id_card.jpg - Uploaded on 01 Dec 2026",
  },
  {
    name: "Bonafide Certificate",
    type: "PDF",
    status: "Pending",
    detail: "bonafide.pdf - Uploaded on 01 Dec 2026",
  },
  {
    name: "Passport Size Photograph",
    type: "Image",
    status: "Verified",
    detail: "photo.jpg - Uploaded on 01 Dec 2026",
  },
];

const verifiedCount = documents.filter(
  (doc) => doc.status === "Verified"
).length;
const progress = Math.round((verifiedCount / documents.length) * 100);

export default function DocumentVerification() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="dv-page" aria-labelledby="dv-title">
      <nav className="dv-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <Link to="/candidate-module">Candidate Module</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <span id="dv-title">Document Verification</span>
      </nav>

      <div className="dv-layout">
        <aside className="dv-sidebar-wrap">
          <CandidateSidebar />
        </aside>

        <main className="dv-content">
          <div className="dv-header">
            <h1>Document Verification</h1>
            <p>
              Check the verification status of your uploaded documents.
            </p>
          </div>

          <div className="dv-candidate-card">
            <h2>Candidate Information</h2>
            <div className="dv-info-grid">
              <div className="dv-info-item">
                <strong>Candidate ID:</strong> {candidate.id}
              </div>
              <div className="dv-info-item">
                <strong>Candidate Name:</strong> {candidate.name}
              </div>
              <div className="dv-info-item">
                <strong>Email:</strong> {candidate.email}
              </div>
              <div className="dv-info-item">
                <strong>Mobile Number:</strong> {candidate.mobile}
              </div>
              <div className="dv-info-item">
                <strong>College Name:</strong> {candidate.college}
              </div>
              <div className="dv-info-item">
                <strong>Qualification:</strong> {candidate.qualification}
              </div>
              <div className="dv-info-item">
                <strong>Internship Department:</strong>{" "}
                {candidate.department}
              </div>
              <div className="dv-info-item">
                <strong>Application Date:</strong> {candidate.applicationDate}
              </div>
              <div className="dv-info-item">
                <strong>Application Status:</strong>{" "}
                <span className="dv-status-text">{candidate.applicationStatus}</span>
              </div>
            </div>
          </div>

          <div className="dv-documents-section">
            <h2>Uploaded Documents</h2>
            <div className="dv-cards">
              {documents.map((doc) => (
                <div
                  key={doc.name}
                  className="dv-card"
                >
                  <div className="dv-card-icon">
                    {doc.type === "PDF" ? (
                      <i className="bi bi-file-earmark-pdf" aria-hidden="true" />
                    ) : (
                      <i className="bi bi-image" aria-hidden="true" />
                    )}
                  </div>
                  <div className="dv-card-body">
                    <div className="dv-card-name">
                      {doc.name}
                      <span className="dv-card-type">({doc.type})</span>
                    </div>
                    <div className="dv-card-detail">{doc.detail}</div>
                    <span
                      className={
                        "dv-doc-status dv-status-" +
                        doc.status.toLowerCase()
                      }
                    >
                      {doc.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dv-progress-section">
            <h2>Verification Progress</h2>
            <div className="dv-progress-label-row">
              <span>Documents Verified</span>
              <span>{verifiedCount} of {documents.length}</span>
            </div>
            <div className="dv-progress-bar">
              <div
                className="dv-progress-fill"
                style={{ width: progress + "%" }}
              ></div>
            </div>
            <p className="dv-progress-text">
              {progress}% of your documents have been verified.
            </p>
          </div>

          <Link
            to="/candidate-module"
            className="dv-back"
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

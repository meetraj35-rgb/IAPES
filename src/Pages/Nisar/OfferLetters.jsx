import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import CandidateSidebar from "../../Components/CandidateSidebar";
import "../../Style/Nisar/OfferLetters.css";

const offer = {
  candidateName: "Sneha Reddy",
  candidateId: "CAND-104",
  referenceNumber: "IAPES/OL/2026/004",
  department: "Web Development",
  startDate: "15 Dec 2026",
  duration: "3 Months",
  mode: "In-Person",
  offerStatus: "Accepted",
};

const offerLetterText =
  "IAPES - Internship Management System\n" +
  "----------------------------------------\n\n" +
  "OFFER LETTER (SAMPLE)\n\n" +
  "Date: 08 Dec 2026\n" +
  "Reference No: " + offer.referenceNumber + "\n\n" +
  "To,\n" +
  offer.candidateName + "\n" +
  "Candidate ID: " + offer.candidateId + "\n\n" +
  "Subject: Internship Offer Letter - " + offer.department + "\n\n" +
  "Dear " + offer.candidateName + ",\n\n" +
  "We are pleased to offer you an internship position in the " +
  offer.department + " department at IAPES.\n\n" +
  "Internship Details:\n" +
  "- Start Date: " + offer.startDate + "\n" +
  "- Duration: " + offer.duration + "\n" +
  "- Mode: " + offer.mode + "\n" +
  "- Status: " + offer.offerStatus + "\n\n" +
  "This is a sample offer letter for demonstration purposes only.\n\n" +
  "Regards,\nIAPES Internship Team";

export default function OfferLetters() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function printLetter() {
    window.print();
  }

  return (
    <section className="ol-page" aria-labelledby="ol-title">
      <nav className="ol-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <Link to="/candidate-module">Candidate Module</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <span id="ol-title">Offer Letters</span>
      </nav>

      <div className="ol-layout">
        <aside className="ol-sidebar-wrap">
          <CandidateSidebar />
        </aside>

        <main className="ol-content">
          <div className="ol-header">
            <h1>Offer Letters</h1>
            <p>
              View your internship offer letter details and preview.
            </p>
          </div>

          <div className="ol-info-grid">
            <div className="ol-info-item">
              <strong>Candidate Name:</strong> {offer.candidateName}
            </div>
            <div className="ol-info-item">
              <strong>Candidate ID:</strong> {offer.candidateId}
            </div>
            <div className="ol-info-item">
              <strong>Offer Reference Number:</strong>{" "}
              {offer.referenceNumber}
            </div>
            <div className="ol-info-item">
              <strong>Internship Department:</strong> {offer.department}
            </div>
            <div className="ol-info-item">
              <strong>Internship Start Date:</strong> {offer.startDate}
            </div>
            <div className="ol-info-item">
              <strong>Internship Duration:</strong> {offer.duration}
            </div>
            <div className="ol-info-item">
              <strong>Internship Mode:</strong> {offer.mode}
            </div>
            <div className="ol-info-item">
              <strong>Offer Status:</strong>
              <span className="ol-status">{offer.offerStatus}</span>
            </div>
          </div>

          <div className="ol-preview-section">
            <h2>Sample Offer Letter Preview</h2>
            <p className="ol-sample-label">
              This is a sample offer letter for demonstration purposes.
            </p>
            <div className="ol-letter">
              {offerLetterText.split("\n").map((line, index) => (
                <div key={index}>{line}</div>
              ))}
            </div>
            <button className="ol-print-btn" type="button" onClick={printLetter}>
              <i className="bi bi-printer" aria-hidden="true" />
              Print Offer Letter
            </button>
          </div>

          <Link
            to="/candidate-module"
            className="ol-back"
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

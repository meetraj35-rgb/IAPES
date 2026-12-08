import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CandidateSidebar from "../../Components/CandidateSidebar";
import "../../Style/Nisar/ApplicantRecords.css";

const candidates = [
  {
    id: "CAND-101",
    name: "Rahul Sharma",
    email: "rahul@example.com",
    mobile: "9876543210",
    college: "Delhi College of Technology",
    qualification: "BCA",
    department: "Web Development",
    date: "01 Dec 2026",
    status: "Applied",
    details: {
      fatherName: "Mr. Rajesh Sharma",
      address: "123, MG Road, New Delhi - 110001",
      tenthMarks: "85%",
      twelfthMarks: "78%",
      graduationMarks: "7.6 CGPA",
      skills: "HTML, CSS, JavaScript, React JS",
      resume: "resume_rahul.pdf",
    },
  },
  {
    id: "CAND-102",
    name: "Neha Verma",
    email: "neha@example.com",
    mobile: "9123456780",
    college: "Mumbai Institute of Technology",
    qualification: "BSc IT",
    department: "Software Development",
    date: "02 Dec 2026",
    status: "Interview Scheduled",
    details: {
      fatherName: "Mr. Suresh Verma",
      address: "45, Linking Road, Mumbai - 400050",
      tenthMarks: "90%",
      twelfthMarks: "85%",
      graduationMarks: "8.1 CGPA",
      skills: "Java, Python, MySQL",
      resume: "resume_neha.pdf",
    },
  },
  {
    id: "CAND-103",
    name: "Amit Singh",
    email: "amit@example.com",
    mobile: "9988776655",
    college: "Bangalore University",
    qualification: "BTech",
    department: "Digital Marketing",
    date: "03 Dec 2026",
    status: "Applied",
    details: {
      fatherName: "Mr. Vikram Singh",
      address: "77, Residency Road, Bangalore - 560001",
      tenthMarks: "82%",
      twelfthMarks: "74%",
      graduationMarks: "7.2 CGPA",
      skills: "SEO, Social Media, Google Ads",
      resume: "resume_amit.pdf",
    },
  },
  {
    id: "CAND-104",
    name: "Sneha Reddy",
    email: "sneha@example.com",
    mobile: "9001122334",
    college: "Hyderabad Women's College",
    qualification: "BCA",
    department: "Web Development",
    date: "04 Dec 2026",
    status: "Shortlisted",
    details: {
      fatherName: "Mr. Ravi Reddy",
      address: "10, Banjara Hills, Hyderabad - 500034",
      tenthMarks: "88%",
      twelfthMarks: "80%",
      graduationMarks: "7.9 CGPA",
      skills: "React, Node.js, MongoDB",
      resume: "resume_sneha.pdf",
    },
  },
  {
    id: "CAND-105",
    name: "Rohan Patel",
    email: "rohan@example.com",
    mobile: "9334455667",
    college: "Pune Engineering College",
    qualification: "BSc IT",
    department: "Software Development",
    date: "05 Dec 2026",
    status: "Document Verification",
    details: {
      fatherName: "Mr. Sunil Patel",
      address: "55, Fergusson College Road, Pune - 411004",
      tenthMarks: "79%",
      twelfthMarks: "76%",
      graduationMarks: "7.0 CGPA",
      skills: "C++, Java, Spring Boot",
      resume: "resume_rohan.pdf",
    },
  },
];

export default function ApplicantRecords() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered = candidates.filter((candidate) =>
    candidate.name.toLowerCase().includes(search.toLowerCase()) ||
    candidate.email.toLowerCase().includes(search.toLowerCase()) ||
    candidate.id.toLowerCase().includes(search.toLowerCase())
  );

  function viewDetails(candidate) {
    setSelected(candidate);
  }

  function closeDetails() {
    setSelected(null);
  }

  return (
    <section className="ar-page" aria-labelledby="ar-title">
      <nav className="ar-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <Link to="/candidate-module">Candidate Module</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <span id="ar-title">Applicant Records</span>
      </nav>

      <div className="ar-layout">
        <aside className="ar-sidebar-wrap">
          <CandidateSidebar />
        </aside>

        <main className="ar-content">
          <div className="ar-header">
            <h1>Applicant Records</h1>
            <p>
              Search and view the list of candidates who applied for the
              internship.
            </p>
          </div>

          <div className="ar-search-wrap">
            <label className="ar-search-label">Search Candidate</label>
            <div className="ar-search-box">
              <i className="bi bi-search" aria-hidden="true" />
              <input
                type="text"
                className="ar-search-input"
                placeholder="Search by name, email or candidate ID"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <span className="ar-count">
              {filtered.length} candidate(s) found
            </span>
          </div>

          <div className="ar-table-wrap">
            <table className="table table-bordered ar-table">
              <thead>
                <tr>
                  <th>Candidate ID</th>
                  <th>Candidate Name</th>
                  <th>Email</th>
                  <th>Mobile Number</th>
                  <th>College Name</th>
                  <th>Qualification</th>
                  <th>Internship Department</th>
                  <th>Application Date</th>
                  <th>Application Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="ar-empty">
                      No candidates found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((candidate) => (
                    <tr key={candidate.id}>
                      <td>{candidate.id}</td>
                      <td>{candidate.name}</td>
                      <td>{candidate.email}</td>
                      <td>{candidate.mobile}</td>
                      <td>{candidate.college}</td>
                      <td>{candidate.qualification}</td>
                      <td>{candidate.department}</td>
                      <td>{candidate.date}</td>
                      <td>
                        <span className="ar-status-badge">
                          {candidate.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="ar-view-btn"
                          type="button"
                          onClick={() => viewDetails(candidate)}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {selected !== null && (
            <div className="ar-details">
              <button
                className="ar-close-btn"
                type="button"
                onClick={closeDetails}
              >
                <i className="bi bi-x" aria-hidden="true" />
                Close Details
              </button>
              <h2>Candidate Details - {selected.name}</h2>
              <div className="ar-details-grid">
                <div className="ar-detail-item">
                  <strong>Candidate ID:</strong> {selected.id}
                </div>
                <div className="ar-detail-item">
                  <strong>Name:</strong> {selected.name}
                </div>
                <div className="ar-detail-item">
                  <strong>Email:</strong> {selected.email}
                </div>
                <div className="ar-detail-item">
                  <strong>Mobile Number:</strong> {selected.mobile}
                </div>
                <div className="ar-detail-item">
                  <strong>College Name:</strong> {selected.college}
                </div>
                <div className="ar-detail-item">
                  <strong>Qualification:</strong> {selected.qualification}
                </div>
                <div className="ar-detail-item">
                  <strong>Internship Department:</strong>{" "}
                  {selected.department}
                </div>
                <div className="ar-detail-item">
                  <strong>Application Date:</strong> {selected.date}
                </div>
                <div className="ar-detail-item">
                  <strong>Application Status:</strong> {selected.status}
                </div>
                <div className="ar-detail-item">
                  <strong>Father Name:</strong> {selected.details.fatherName}
                </div>
                <div className="ar-detail-item">
                  <strong>Address:</strong> {selected.details.address}
                </div>
                <div className="ar-detail-item">
                  <strong>10th Marks:</strong> {selected.details.tenthMarks}
                </div>
                <div className="ar-detail-item">
                  <strong>12th Marks:</strong> {selected.details.twelfthMarks}
                </div>
                <div className="ar-detail-item">
                  <strong>Graduation:</strong> {selected.details.graduationMarks}
                </div>
                <div className="ar-detail-item">
                  <strong>Skills:</strong> {selected.details.skills}
                </div>
                <div className="ar-detail-item">
                  <strong>Resume File:</strong> {selected.details.resume}
                </div>
              </div>
            </div>
          )}

          <Link
            to="/candidate-module"
            className="ar-back"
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

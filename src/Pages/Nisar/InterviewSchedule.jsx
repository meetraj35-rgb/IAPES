import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import CandidateSidebar from "../../Components/CandidateSidebar";
import "../../Style/Nisar/InterviewSchedule.css";

const interviews = [
  {
    candidate: "Rahul Sharma",
    department: "Web Development",
    date: "10 Dec 2026",
    day: "Thursday",
    time: "10:00 AM",
    location: "Room 301, Main Building",
    mode: "In-Person",
    status: "Scheduled",
    instructions:
      "Please carry your college ID card and a printed copy of your resume.",
  },
  {
    candidate: "Neha Verma",
    department: "Software Development",
    date: "11 Dec 2026",
    day: "Friday",
    time: "11:30 AM",
    location: "Online (Google Meet)",
    mode: "Virtual",
    status: "Scheduled",
    instructions:
      "The meeting link will be shared on your email 30 minutes before the interview.",
  },
  {
    candidate: "Amit Singh",
    department: "Digital Marketing",
    date: "12 Dec 2026",
    day: "Saturday",
    time: "02:00 PM",
    location: "Room 205, Main Building",
    mode: "In-Person",
    status: "Completed",
    instructions:
      "Interview completed. Wait for the selection result on your email.",
  },
  {
    candidate: "Sneha Reddy",
    department: "Web Development",
    date: "08 Dec 2026",
    day: "Tuesday",
    time: "09:00 AM",
    location: "Online (Zoom)",
    mode: "Virtual",
    status: "Completed",
    instructions:
      "Interview completed. You have been shortlisted for the next round.",
  },
];

export default function InterviewSchedule() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="is-page" aria-labelledby="is-title">
      <nav className="is-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <Link to="/candidate-module">Candidate Module</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <span id="is-title">Interview Schedule</span>
      </nav>

      <div className="is-layout">
        <aside className="is-sidebar-wrap">
          <CandidateSidebar />
        </aside>

        <main className="is-content">
          <div className="is-header">
            <h1>Interview Schedule</h1>
            <p>
              View your upcoming and completed interview dates and slots.
            </p>
          </div>

          <div className="is-cards">
            {interviews.map((interview) => (
              <div
                key={interview.candidate + interview.date}
                className="is-card"
              >
                <div className="is-card-date">
                  <span className="is-card-day">{interview.day}</span>
                  <span className="is-card-date-text">{interview.date}</span>
                </div>

                <div className="is-card-body">
                  <div className="is-card-row">
                    <i className="bi bi-person" aria-hidden="true" />
                    <span>{interview.candidate}</span>
                  </div>
                  <div className="is-card-row">
                    <i className="bi bi-building" aria-hidden="true" />
                    <span>{interview.department}</span>
                  </div>
                  <div className="is-card-row">
                    <i className="bi bi-clock" aria-hidden="true" />
                    <span>{interview.time}</span>
                  </div>
                  <div className="is-card-row">
                    <i className="bi bi-geo-alt" aria-hidden="true" />
                    <span>{interview.location}</span>
                  </div>
                  <div className="is-card-row">
                    <i className="bi bi-laptop" aria-hidden="true" />
                    <span>{interview.mode}</span>
                  </div>
                  <div className="is-card-instructions">
                    <i className="bi bi-info-circle" aria-hidden="true" />
                    {interview.instructions}
                  </div>
                </div>

                <span
                  className={
                    "is-status is-status-" +
                    interview.status.toLowerCase()
                  }
                >
                  {interview.status}
                </span>
              </div>
            ))}
          </div>

          <Link
            to="/candidate-module"
            className="is-back"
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

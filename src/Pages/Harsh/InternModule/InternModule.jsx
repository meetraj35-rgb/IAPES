
import React, { useState } from "react";
import { Link } from "react-router-dom";

import "../../../Style/Harsh/About.css";
import "../../../Style/Harsh/InternModule.css";

const modules = [
  {
    id: 1,
    title: "Intern Dashboard",
    icon: "bi-speedometer2",
    color: "#25282D",
    description:
      "View internship activities, progress and important updates.",
    reference: "Combined Module Summary",
    image: null,
    details: [
      ["Attendance", "90%"],
      ["Completed Tasks", "4 / 6"],
      ["Daily Logs", "12"],
      ["Project Progress", "67%"]
    ]
  },
  {
    id: 2,
    title: "My Profile",
    icon: "bi-person-circle",
    color: "#25282D",
    description:
      "View personal information, internship role and assigned batch.",
    reference: "05a - Intern Batches",
    image: "intern-batches.png",
    details: [
      ["Intern Name", "Demo Intern"],
      ["Internship Domain", "Web Development"],
      ["Batch", "Batch 2"],
      ["Shift Start", "02:00 AM"],
      ["Shift End", "06:30 PM"]
    ]
  },
  {
    id: 3,
    title: "Attendance",
    icon: "bi-calendar-check",
    color: "#25282D",
    description:
      "Track attendance, present days, leaves and absence records.",
    reference: "08 - Attendance Hub",
    image: "attendance.png",
    details: [
      ["Monday", "Present"],
      ["Tuesday", "Present"],
      ["Wednesday", "WFH"],
      ["Thursday", "Leave"],
      ["Friday", "Present"]
    ]
  },
  {
    id: 4,
    title: "My Tasks",
    icon: "bi-list-task",
    color: "#25282D",
    description:
      "View assigned tasks, deadlines and submission status.",
    reference: "10a - Tasks & Evaluation Hub",
    image: "tasks.png",
    details: [
      ["Task", "Develop Intern Module"],
      ["Assigned By", "Mentor"],
      ["Due Date", "10 December 2026"],
      ["Submission Status", "In Progress"]
    ]
  },
  {
    id: 5,
    title: "Daily Logbook",
    icon: "bi-journal-text",
    color: "#25282D",
    description:
      "Record daily work, completed activities and learning progress.",
    reference: "09 - Intern Logbook Hub",
    image: "logbook.png",
    details: [
      ["Date", "04 December 2026"],
      ["Today's Work", "React Component Development"],
      ["Technology", "React JS and CSS"],
      ["Learning", "Reusable Components"],
      ["Logbook Status", "Submitted"]
    ]
  },
  {
    id: 6,
    title: "Project Team",
    icon: "bi-people",
    color: "#25282D",
    description:
      "View project information, team members and assigned mentors.",
    reference: "07a - Project Teams",
    image: "project-teams.png",
    details: [
      ["Project Name", "IAPES"],
      ["Domain", "Web Development"],
      ["Team Member 1", "Meetraj"],
      ["Team Member 2", "Harsh"],
      ["Team Member 3", "Nisaruddin"],
      ["Mentor", "Vidhi Patel"]
    ]
  },
  {
    id: 7,
    title: "Performance",
    icon: "bi-bar-chart-line",
    color: "#25282D",
    description:
      "Understand task evaluations, feedback and internship progress.",
    reference: "10a - Tasks & Evaluation Hub",
    image: "tasks.png",
    details: [
      ["Completed Tasks", "4 / 6"],
      ["Project Progress", "67%"],
      ["Evaluation Status", "Pending"],
      ["Feedback", "Improve responsive design"]
    ]
  },
  {
    id: 8,
    title: "Certificates",
    icon: "bi-award",
    color: "#25282D",
    description:
      "View internship completion certificate and letter status.",
    reference: "11 - Completion Certificates & Letters",
    image: "certificates.png",
    details: [
      ["Internship Certificate", "Pending"],
      ["Completion Letter", "Pending"],
      ["Document Verification", "Pending"]
    ]
  }
];

export default function InternModule() {

  const [selected, setSelected] = useState(null);
  const [imageError, setImageError] = useState(false);

  function openModule(module) {
    setSelected(module);
    setImageError(false);
  }

  function closeModule() {
    setSelected(null);
  }

  return (
    <main className="hsh-page hsh-intern">

      {/* Hero Section */}

      <section className="hsh-wrap hsh-center-hero">

        <span className="hsh-eyebrow">
          INTERN SIDE MODULE
        </span>

        <h1>
          Your Internship.
          <span> Your Progress.</span>
        </h1>

        <p>
          Manage your internship activities, attendance,
          tasks, daily logbook and learning progress
          through a centralized platform.
        </p>

        <div className="hsh-actions">
          <a href="#intern-features" className="hsh-btn">
            Explore Modules
          </a>

          <Link
            to="/how-to-apply"
            className="hsh-btn hsh-btn-outline"
          >
            How to Apply
          </Link>
        </div>

      </section>

      {/* Eight Module Cards */}

      <section
        className="hsh-wrap hsh-section"
        id="intern-features"
      >

        <div className="hsh-heading">

          <span className="hsh-eyebrow">
            EXPLORE THE MODULE
          </span>

          <h2>Everything an intern needs</h2>

          <p>
            Discover all the essential features
            designed for your internship journey.
          </p>

        </div>

        <div className="hsh-ref-grid">

          {modules.map((module) => (

            <button
              type="button"
              key={module.id}
              className={`hsh-ref-card ${
                selected?.id === module.id ? "active" : ""
              }`}
              style={{ "--module-color": module.color }}
              onClick={() => openModule(module)}
              aria-expanded={selected?.id === module.id}
            >

              <div className="hsh-ref-icon">
                <i className={`bi ${module.icon}`}></i>
              </div>

              <h3>{module.title}</h3>

              <p>{module.description}</p>

              <div className="hsh-ref-link">
                Explore Module
                <i className="bi bi-arrow-right"></i>
              </div>

            </button>

          ))}

        </div>

        {/* Selected Module Details */}

        {selected && (

          <div
            className="hsh-ref-details"
            style={{ "--module-color": selected.color }}
          >

            <div className="hsh-ref-header">

              <div className="hsh-ref-title">

                <div className="hsh-ref-icon">
                  <i className={`bi ${selected.icon}`}></i>
                </div>

                <div>
                  <span className="hsh-eyebrow">
                    MODULE OVERVIEW
                  </span>

                  <h2>{selected.title}</h2>
                </div>

              </div>

              <button
                type="button"
                className="hsh-ref-close"
                onClick={closeModule}
                aria-label="Close module details"
              >
                <i className="bi bi-x-lg"></i>
              </button>

            </div>

            <p>{selected.description}</p>

            <div className="hsh-ref-demo-label">
              Student-side preview — Sample Data
            </div>

            {/* Student Details */}

            <div className="hsh-ref-data">

              {selected.details.map(([label, value]) => (

                <div
                  className="hsh-ref-data-card"
                  key={label}
                >
                  <span>{label}</span>
                  <strong className="iap-badge">{value}</strong>
                </div>

              ))}

            </div>

            {/* Performance Progress Bar */}

            {selected.id === 7 && (

              <div className="hsh-ref-progress">

                <div className="hsh-ref-progress-title">
                  <span>Overall Progress</span>
                  <strong>67%</strong>
                </div>

                <div className="hsh-ref-track">
                  <div style={{ width: "67%" }}></div>
                </div>

              </div>

            )}

            {/* Original Reference Screenshot */}

            {selected.image && (

              <div className="hsh-ref-image-section">

                <span className="hsh-eyebrow">
                  ADMIN SIDE REFERENCE
                </span>

                <h3>{selected.reference}</h3>

                {!imageError ? (

                  <img
                    src={`${process.env.PUBLIC_URL}/images/Harsh/${selected.image}`}
                    alt={selected.reference}
                    className="hsh-ref-image"
                    onError={() => setImageError(true)}
                  />

                ) : (

                  <div className="hsh-ref-missing">
                    <i className="bi bi-image"></i>
                    <p>
                      Reference image not available.
                      Add {selected.image} to
                      public/images/Harsh/.
                    </p>
                  </div>

                )}

                <p className="hsh-ref-caption">
                  Admin-side screenshot used to explain
                  the corresponding student-side feature.
                </p>

              </div>

            )}

          </div>

        )}

      </section>

      {/* Bottom CTA */}

      <section className="hsh-wrap hsh-section">

        <div className="hsh-banner">

          <div>
            <h2>Ready to begin your internship?</h2>
            <p>Explore our application process.</p>
          </div>

          <Link to="/how-to-apply" className="hsh-btn">
            How to Apply
          </Link>

        </div>

      </section>

    </main>
  );
}

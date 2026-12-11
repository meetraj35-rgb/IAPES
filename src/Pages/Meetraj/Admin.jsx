import React from "react";
import { Link } from "react-router-dom";
import "../../Style/Meetraj/AdminModules.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const modules = [
  {
    title: "Enterprise Dashboard",
    icon: "speedometer2",
    description: "View the complete internship lifecycle.",
    path: "enterprise-dashboard"
  },
  {
    title: "Candidates",
    icon: "people",
    description: "Manage candidates and internship applications.",
    path: "candidates"
  },
  {
    title: "Interview Batches",
    icon: "calendar-event",
    description: "Organize and schedule candidate interviews.",
    path: "interview-batches"
  },
  {
    title: "Offer Letters",
    icon: "envelope-paper",
    description: "Manage internship offer letters and acceptance.",
    path: "offer-letters"
  },
  {
    title: "Intern Batches / Cohorts",
    icon: "collection",
    description: "Organize interns into training batches.",
    path: "intern-batches"
  },
  {
    title: "Interns Directory",
    icon: "person-vcard",
    description: "Access and manage complete intern profiles.",
    path: "interns-directory"
  },
  {
    title: "Project Teams",
    icon: "diagram-3",
    description: "Create teams and assign projects and mentors.",
    path: "project-teams"
  },
  {
    title: "Attendance Hub",
    icon: "calendar-check",
    description: "Monitor daily attendance and participation.",
    path: "attendance-hub"
  },
  {
    title: "Intern Logbook Hub",
    icon: "journal-text",
    description: "Review daily work logs submitted by interns.",
    path: "intern-logbook-hub"
  },
  {
    title: "Tasks & Evaluation Hub",
    icon: "clipboard-check",
    description: "Assign tasks and evaluate intern performance.",
    path: "tasks-evaluation-hub"
  },
  {
    title: "Completion Certificates & Letters",
    icon: "award",
    description: "Manage internship completion documents.",
    path: "completion-certificates"
  },
  {
    title: "Manual Certificates",
    icon: "file-earmark-check",
    description: "Prepare customized internship certificates.",
    path: "manual-certificates"
  }
];

export default function Admin() {
  return (
    <div className="mr-admin-page">

      <div className="mr-admin-container">

        {/* Hero Section */}

        <section className="mr-admin-hero">

          <div>

            <span className="mr-admin-label">
              <i className="bi bi-shield-check" />
              ADMINISTRATION PORTAL
            </span>

            <h1>Admin Management Modules</h1>

            <p>
              Manage the complete internship lifecycle,
              from candidate recruitment to internship
              completion.
            </p>

          </div>

          <div className="mr-admin-hero-icon">
            <i className="bi bi-shield-lock" />
          </div>

        </section>


        {/* All 12 Clickable Module Cards */}

        <div className="mr-admin-grid">

          {modules.map((module) => (

            <Link
              key={module.path}
              to={`/admin/modules/${module.path}`}
              className="mr-admin-card"
            >

              {/* Module Icon */}

              <div className="mr-admin-card-top">

                <div className="mr-admin-stat-icon">
                  <i className={`bi bi-${module.icon}`} />
                </div>

              </div>


              {/* Module Title */}

              <h3>{module.title}</h3>


              {/* Module Description */}

              <p>{module.description}</p>


              {/* Explore Module */}

              <div className="mr-admin-explore">

                <span>Explore Module</span>

                <i className="bi bi-arrow-right" />

              </div>

            </Link>

          ))}

        </div>

      </div>

    </div>
  );
}
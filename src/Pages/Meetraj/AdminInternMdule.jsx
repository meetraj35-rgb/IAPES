import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../Style/Meetraj/AdminInternModules.css";

const internModules = [
  {
    title: "Intern Batches",
    icon: "collection",
    description:
      "Create and manage internship batches and organize interns into different cohorts.",
    features: [
      "Create new internship batches",
      "Allocate interns to batches",
      "Manage batch duration",
      "Monitor batch progress",
    ],
    workflow: [
      "Create Batch",
      "Add Interns",
      "Assign Duration",
      "Track Progress",
    ],
  },
  {
    title: "Interns Directory",
    icon: "person-vcard",
    description:
      "Access a centralized directory containing intern profiles and internship details.",
    features: [
      "View complete intern profiles",
      "Search and filter interns",
      "Manage intern information",
      "Track internship status",
    ],
    workflow: [
      "Find Intern",
      "View Profile",
      "Review Details",
      "Update Status",
    ],
  },
  {
    title: "Project Teams",
    icon: "diagram-3",
    description:
      "Organize interns into project teams and assign mentors for effective collaboration.",
    features: [
      "Create project teams",
      "Allocate team members",
      "Assign projects",
      "Assign team leaders and mentors",
    ],
    workflow: [
      "Create Team",
      "Add Members",
      "Assign Project",
      "Assign Mentor",
    ],
  },
  {
    title: "Attendance Hub",
    icon: "calendar-check",
    description:
      "Track and manage daily internship attendance efficiently.",
    features: [
      "Mark daily attendance",
      "View attendance history",
      "Monitor attendance percentage",
      "Generate attendance reports",
    ],
    workflow: [
      "Select Batch",
      "Select Date",
      "Mark Attendance",
      "Review Report",
    ],
  },
  {
    title: "Intern Logbook",
    icon: "journal-text",
    description:
      "Review daily work records and monitor the learning progress of interns.",
    features: [
      "View daily work logs",
      "Review submitted logbooks",
      "Approve or request changes",
      "Provide mentor feedback",
    ],
    workflow: [
      "Select Intern",
      "Review Logbook",
      "Provide Feedback",
      "Approve Submission",
    ],
  },
  {
    title: "Tasks & Evaluation",
    icon: "clipboard-check",
    description:
      "Assign tasks and evaluate the skills and performance of interns.",
    features: [
      "Create and assign tasks",
      "Set task deadlines",
      "Review task submissions",
      "Evaluate intern performance",
    ],
    workflow: [
      "Create Task",
      "Assign Intern",
      "Review Submission",
      "Evaluate Performance",
    ],
  },
  {
    title: "Completion Documents",
    icon: "award",
    description:
      "Manage internship completion certificates and official completion letters.",
    features: [
      "Verify internship completion",
      "Review attendance and performance",
      "Prepare completion certificates",
      "Prepare completion letters",
    ],
    workflow: [
      "Verify Intern",
      "Review Records",
      "Prepare Document",
      "Issue Certificate",
    ],
  },
  {
    title: "Manual Certificates",
    icon: "file-earmark-check",
    description:
      "Prepare customized internship certificates using manually entered information.",
    features: [
      "Enter intern personal details",
      "Specify internship dates",
      "Enter internship designation",
      "Prepare customized certificates",
    ],
    workflow: [
      "Enter Details",
      "Set Duration",
      "Preview Certificate",
      "Issue Certificate",
    ],
  },
];

function AdminInternMdule() {
  const [activeModule, setActiveModule] = useState(0);
  const current = internModules[activeModule];

  return (
    <div className="mr-intern-page">
      <div className="mr-intern-container">

        {/* Breadcrumb */}
        <div className="mr-intern-breadcrumb">
          <Link to="/">
            <i className="bi bi-house-door"></i> Home
          </Link>

          <i className="bi bi-chevron-right"></i>

          <Link to="/admin">Admin</Link>

          <i className="bi bi-chevron-right"></i>

          <span>Intern Management</span>
        </div>

        {/* Hero */}
        <section className="mr-intern-hero">
          <div>
            <span className="mr-intern-label">
              ADMIN MANAGEMENT SYSTEM
            </span>

            <h1>
              Intern Management <span>Hub</span>
            </h1>

            <p>
              Manage intern batches, projects, attendance,
              evaluations and completion certificates from one place.
            </p>
          </div>

          <div className="mr-intern-hero-icon">
            <i className="bi bi-person-workspace"></i>
          </div>
        </section>

        {/* Overview */}
        <div className="mr-intern-stats">
          {[
            ["grid", "08", "Management Modules"],
            ["diagram-3", "04", "Workflow Steps / Module"],
            ["award", "02", "Document Modules"],
          ].map(([icon, number, label]) => (
            <div className="mr-intern-stat" key={label}>
              <i className={`bi bi-${icon}`}></i>
              <div>
                <h2>{number}</h2>
                <p>{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar + Module Content */}
        <div className="mr-intern-layout">

          <aside className="mr-intern-sidebar">
            <div className="mr-intern-sidebar-heading">
              <i className="bi bi-grid"></i>
              Management Modules
            </div>

            {internModules.map((module, index) => (
              <button
                key={module.title}
                className={`mr-intern-menu ${
                  activeModule === index ? "mr-intern-active" : ""
                }`}
                onClick={() => setActiveModule(index)}
                aria-pressed={activeModule === index}
              >
                <i className={`bi bi-${module.icon}`}></i>
                <span>{module.title}</span>
                <i className="bi bi-chevron-right"></i>
              </button>
            ))}

            <Link to="/admin" className="mr-intern-back">
              <i className="bi bi-arrow-left"></i>
              Back to Admin
            </Link>
          </aside>

          {/* Dynamic Content */}
          <section className="mr-intern-content">
            <div className="mr-intern-content-top">
              <div className="mr-intern-content-icon">
                <i className={`bi bi-${current.icon}`}></i>
              </div>

              <span className="mr-intern-module-number">
                MODULE {String(activeModule + 5).padStart(2, "0")}
              </span>
            </div>

            <h2>{current.title}</h2>
            <p className="mr-intern-description">
              {current.description}
            </p>

            <div className="mr-intern-divider"></div>

            <h3>
              <i className="bi bi-stars"></i> Key Features
            </h3>

            <div className="mr-intern-feature-grid">
              {current.features.map((feature) => (
                <div className="mr-intern-feature" key={feature}>
                  <i className="bi bi-check-circle-fill"></i>
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <h3 className="mr-intern-workflow-title">
              <i className="bi bi-diagram-3"></i> Module Workflow
            </h3>

            <div className="mr-intern-workflow">
              {current.workflow.map((step, index) => (
                <div className="mr-intern-workflow-step" key={step}>
                  <div className="mr-intern-step-circle">
                    {index + 1}
                  </div>
                  <p>{step}</p>
                </div>
              ))}
            </div>

            {/* Module Navigation */}
            <div className="mr-intern-navigation">
              <button
                disabled={activeModule === 0}
                onClick={() =>
                  setActiveModule((previous) => previous - 1)
                }
              >
                <i className="bi bi-arrow-left"></i>
                Previous
              </button>

              <span>
                {activeModule + 1} / {internModules.length}
              </span>

              <button
                disabled={activeModule === internModules.length - 1}
                onClick={() =>
                  setActiveModule((previous) => previous + 1)
                }
              >
                Next Module
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

export default AdminInternMdule;
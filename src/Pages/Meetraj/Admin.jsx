import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../Style/Meetraj/AdminModules.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const modules = [
  {
    title: "Enterprise Dashboard",
    icon: "speedometer2",
    category: "Recruitment",
    description: "View the complete internship lifecycle.",
    path: "enterprise-dashboard"
  },
  {
    title: "Candidates",
    icon: "people",
    category: "Recruitment",
    description: "Manage candidates and internship applications.",
    path: "candidates"
  },
  {
    title: "Interview Batches",
    icon: "calendar-event",
    category: "Recruitment",
    description: "Organize and schedule candidate interviews.",
    path: "interview-batches"
  },
  {
    title: "Offer Letters",
    icon: "envelope-paper",
    category: "Recruitment",
    description: "Manage internship offer letters and acceptance.",
    path: "offer-letters"
  },
  {
    title: "Intern Batches / Cohorts",
    icon: "collection",
    category: "Intern Management",
    description: "Organize interns into training batches.",
    path: "intern-batches"
  },
  {
    title: "Interns Directory",
    icon: "person-vcard",
    category: "Intern Management",
    description: "Access and manage complete intern profiles.",
    path: "interns-directory"
  },
  {
    title: "Project Teams",
    icon: "diagram-3",
    category: "Intern Management",
    description: "Create teams and assign projects and mentors.",
    path: "project-teams"
  },
  {
    title: "Attendance Hub",
    icon: "calendar-check",
    category: "Intern Management",
    description: "Monitor daily attendance and participation.",
    path: "attendance-hub"
  },
  {
    title: "Intern Logbook Hub",
    icon: "journal-text",
    category: "Intern Management",
    description: "Review daily work logs submitted by interns.",
    path: "intern-logbook-hub"
  },
  {
    title: "Tasks & Evaluation Hub",
    icon: "clipboard-check",
    category: "Intern Management",
    description: "Assign tasks and evaluate intern performance.",
    path: "tasks-evaluation-hub"
  },
  {
    title: "Completion Certificates & Letters",
    icon: "award",
    category: "Intern Management",
    description: "Manage internship completion documents.",
    path: "completion-certificates"
  },
  {
    title: "Manual Certificates",
    icon: "file-earmark-check",
    category: "Intern Management",
    description: "Prepare customized internship certificates.",
    path: "manual-certificates"
  }
];

export default function Admin() {

  const [category, setCategory] = useState("All Modules");
  const [search, setSearch] = useState("");

  const filteredModules = modules.filter((module) => {

    const matchCategory =
      category === "All Modules" ||
      module.category === category;

    const matchSearch = module.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;

  });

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


        {/* Statistics */}

        <div className="mr-admin-stats">

          {[
            ["grid", "12", "Total Modules"],
            ["people", "4", "Dashboard & Recruitment"],
            ["mortarboard", "8", "Intern Management"]
          ].map(([icon, number, label]) => (

            <div className="mr-admin-stat" key={label}>

              <div className="mr-admin-stat-icon">
                <i className={`bi bi-${icon}`} />
              </div>

              <div>
                <h2>{number}</h2>
                <p>{label}</p>
              </div>

            </div>

          ))}

        </div>


        {/* Search and Filters */}

        <div className="mr-admin-toolbar">

          <div className="mr-admin-tabs">

            {[
              "All Modules",
              "Recruitment",
              "Intern Management"
            ].map((item) => (

              <button
                type="button"
                key={item}
                className={
                  category === item ? "mr-tab-active" : ""
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>

            ))}

          </div>

          <div className="mr-admin-search">

            <i className="bi bi-search" />

            <input
              type="search"
              aria-label="Search modules"
              placeholder="Search modules..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

        </div>


        {/* All 12 Clickable Module Cards */}

        <div className="mr-admin-grid">

          {filteredModules.map((module) => (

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


        {/* Empty Search Result */}

        {filteredModules.length === 0 && (

          <div className="mr-admin-empty">

            <i className="bi bi-search" />

            <h3>No Modules Found</h3>

            <p>Try searching for another module.</p>

          </div>

        )}

      </div>

    </div>
  );
}
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../Style/Meetraj/AdminModules.css";

const modules = [
  {
    title: "Enterprise Dashboard",
    icon: "speedometer2",
    category: "Recruitment",
    description: "View the complete internship lifecycle.",
    features: ["Overview", "Statistics", "Activity reports"],
  },
  {
    title: "Candidates",
    icon: "people",
    category: "Recruitment",
    description: "Manage candidates and their internship applications.",
    features: ["Candidate records", "Shortlisting", "Application status"],
  },
  {
    title: "Interview Batches",
    icon: "calendar-event",
    category: "Recruitment",
    description: "Organize and schedule candidate interviews.",
    features: ["Interview scheduling", "Batch creation", "Results"],
  },
  {
    title: "Offer Letters",
    icon: "envelope-paper",
    category: "Recruitment",
    description: "Manage internship offer letters and acceptance.",
    features: ["Offer generation", "Offer status", "Acceptance"],
  },
  {
    title: "Intern Batches / Cohorts",
    icon: "collection",
    category: "Intern Management",
    description: "Organize interns into different training batches.",
    features: ["Batch creation", "Intern allocation", "Batch tracking"],
  },
  {
    title: "Interns Directory",
    icon: "person-vcard",
    category: "Intern Management",
    description: "Access and manage complete intern profiles.",
    features: ["Personal details", "Search interns", "Intern status"],
  },
  {
    title: "Project Teams",
    icon: "diagram-3",
    category: "Intern Management",
    description: "Create teams and assign projects and mentors.",
    features: ["Team allocation", "Project assignment", "Mentor allocation"],
  },
  {
    title: "Attendance Hub",
    icon: "calendar-check",
    category: "Intern Management",
    description: "Monitor daily attendance and internship participation.",
    features: ["Daily attendance", "Attendance history", "Reports"],
  },
  {
    title: "Intern Logbook Hub",
    icon: "journal-text",
    category: "Intern Management",
    description: "Review daily work logs submitted by interns.",
    features: ["Daily logbook", "Review submissions", "Feedback"],
  },
  {
    title: "Tasks & Evaluation Hub",
    icon: "clipboard-check",
    category: "Intern Management",
    description: "Assign tasks and evaluate intern performance.",
    features: ["Task assignment", "Deadlines", "Performance evaluation"],
  },
  {
    title: "Completion Certificates & Letters",
    icon: "award",
    category: "Intern Management",
    description: "Manage internship completion documents.",
    features: ["Completion verification", "Certificates", "Completion letters"],
  },
  {
    title: "Manual Certificates",
    icon: "file-earmark-check",
    category: "Intern Management",
    description: "Prepare customized internship certificates manually.",
    features: ["Intern details", "Internship dates", "Certificate creation"],
  },
];

function ModuleScreenshot({ number, title }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="mr-admin-image-placeholder">
        <i className="bi bi-image"></i>
        <small>Module screenshot not added yet</small>
      </div>
    );
  }

  return (
    <img
      className="mr-admin-screenshot"
      src={`${process.env.PUBLIC_URL}/images/admin/module-${number}.png`}
      alt={`${title} reference screenshot`}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}

function Admin() {
  const [category, setCategory] = useState("All Modules");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filteredModules = modules.filter((module) => {
    const matchesCategory =
      category === "All Modules" || module.category === category;

    const matchesSearch = module.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="mr-admin-page">
      <div className="mr-admin-container">

        {/* Page Heading */}
        <section className="mr-admin-hero">
          <div>
            <span className="mr-admin-label">
              <i className="bi bi-shield-check"></i>
              ADMINISTRATION PORTAL
            </span>

            <h1>Admin <span>Dashboard</span></h1>

            <p>
              Manage the complete internship lifecycle, from
              candidate recruitment to internship completion.
            </p>
          </div>

          <div className="mr-admin-hero-icon">
            <i className="bi bi-shield-lock"></i>
          </div>
        </section>

        {/* Statistics */}
        <div className="mr-admin-stats">
          {[
            ["grid", "12", "Total Modules"],
            ["people", "4", "Dashboard & Recruitment"],
            ["mortarboard", "8", "Intern Management"],
          ].map(([icon, number, label]) => (
            <div className="mr-admin-stat" key={label}>
              <div className="mr-admin-stat-icon">
                <i className={`bi bi-${icon}`}></i>
              </div>
              <div>
                <h2>{number}</h2>
                <p>{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mr-admin-toolbar">
          <div className="mr-admin-tabs">
            {["All Modules", "Recruitment", "Intern Management"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={category === item ? "mr-tab-active" : ""}
                >
                  {item}
                </button>
              )
            )}
          </div>

          <div className="mr-admin-search">
            <i className="bi bi-search"></i>
            <input
              type="search"
              placeholder="Search modules..."
              aria-label="Search modules"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* 12 Admin Modules */}
        <div className="mr-admin-grid">
          {filteredModules.map((module) => {
            const number = String(
              modules.indexOf(module) + 1
            ).padStart(2, "0");

            return (
              <article className="mr-admin-card" key={module.title}>
                <div className="mr-admin-card-top">
                  <div className="mr-admin-stat-icon">
                    <i className={`bi bi-${module.icon}`}></i>
                  </div>
                  <span>{number}</span>
                </div>

                <small>{module.category}</small>
                <h3>{module.title}</h3>
                <p>{module.description}</p>

                <ul>
                  {module.features.map((feature) => (
                    <li key={feature}>
                      <i className="bi bi-check2-circle"></i>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className="mr-admin-detail-btn"
                  aria-expanded={selected === module.title}
                  onClick={() =>
                    setSelected(
                      selected === module.title ? null : module.title
                    )
                  }
                >
                  {selected === module.title
                    ? "Hide Details"
                    : "View Details"}

                  <i className="bi bi-arrow-right"></i>
                </button>

                {selected === module.title && (
                  <div className="mr-admin-detail">
                    <ModuleScreenshot
                      key={number}
                      number={number}
                      title={module.title}
                    />

                    {module.category === "Intern Management" ? (
                      <Link to="/admin/intern-module">
                        Explore Admin Intern Module
                      </Link>
                    ) : module.title !== "Enterprise Dashboard" ? (
                      <Link to="/candidate-module">
                        Explore Candidate Module
                      </Link>
                    ) : (
                      <p>Overview of all administration modules.</p>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {filteredModules.length === 0 && (
          <div className="mr-admin-empty">
            <i className="bi bi-search"></i>
            <h3>No modules found</h3>
            <p>Try searching for a different module.</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Admin;
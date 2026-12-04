import React from "react";
import { Link } from "react-router-dom";
import "../../Style/Meetraj/Home.css";

const modules = [
  {
    icon: "people-fill",
    title: "Candidate Module",
    description:
      "Manage internship applications, interview schedules and offer letters.",
    path: "/candidate-module",
  },
  {
    icon: "mortarboard-fill",
    title: "Intern Module",
    description:
      "Track daily tasks, attendance, projects and internship progress.",
    path: "/intern-module",
  },
  {
    icon: "grid-1x2-fill",
    title: "Admin Module",
    description:
      "Manage candidates, interns, evaluations and certificates from one platform.",
    path: "/admin",
  },
];

const steps = [
  {
    icon: "file-earmark-person",
    title: "Apply",
    text: "Submit your internship application.",
  },
  {
    icon: "person-video3",
    title: "Interview",
    text: "Complete the selection process.",
  },
  {
    icon: "briefcase",
    title: "Work & Learn",
    text: "Gain practical project experience.",
  },
  {
    icon: "award",
    title: "Get Certified",
    text: "Complete your internship requirements.",
  },
];

function Home() {
  return (
    <div className="mr-home">

      {/* Hero Section */}
      <section className="mr-home-hero">
        <div className="mr-hero-content">
          <div className="mr-home-tag">
            <i className="bi bi-stars"></i>
            SMART INTERNSHIP MANAGEMENT
          </div>

          <h1>
            Empowering <br />
            Internships.
            <span> Building Careers.</span>
          </h1>

          <p>
            Welcome to IAPES — a centralized platform designed
            to simplify internship applications, candidate selection,
            project management and professional development.
          </p>

          <div className="mr-home-actions">
            <a href="#mr-modules" className="mr-home-btn">
              Explore Modules
              <i className="bi bi-arrow-right"></i>
            </a>

            <Link to="/about" className="mr-home-outline">
              Learn More
            </Link>
          </div>

          <div className="mr-hero-features">
            <span>
              <i className="bi bi-check-circle"></i> Easy Management
            </span>
            <span>
              <i className="bi bi-check-circle"></i> Smart Tracking
            </span>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="mr-preview">
          <div className="mr-preview-header">
            <div>
              <span>PLATFORM OVERVIEW</span>
              <h3>Internship Dashboard</h3>
            </div>
            <i className="bi bi-bar-chart-line-fill"></i>
          </div>

          <div className="mr-preview-grid">
            {[
              ["people", "Candidates", "01"],
              ["mortarboard", "Interns", "02"],
              ["shield-check", "Admin", "03"],
              ["grid", "Admin Modules", "12"],
            ].map(([icon, label, value]) => (
              <div className="mr-preview-card" key={label}>
                <i className={`bi bi-${icon}`}></i>
                <h3>{value}</h3>
                <p>{label}</p>
              </div>
            ))}
          </div>

          <div className="mr-preview-bottom">
            <div>
              <span>Application workflow</span>
              <small>Illustrative preview</small>
            </div>

            <div className="mr-progress">
              <div></div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Modules */}
      <section className="mr-home-section" id="mr-modules">
        <div className="mr-section-heading">
          <span>OUR PLATFORM</span>
          <h2>Explore Our Modules</h2>
          <p>
            Everything you need for a complete internship lifecycle.
          </p>
        </div>

        <div className="mr-module-grid">
          {modules.map((module) => (
            <article className="mr-module-card" key={module.title}>
              <div className="mr-module-icon">
                <i className={`bi bi-${module.icon}`}></i>
              </div>

              <h3>{module.title}</h3>
              <p>{module.description}</p>

              <Link to={module.path}>
                Explore Module
                <i className="bi bi-arrow-up-right"></i>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="mr-home-section">
        <div className="mr-section-heading">
          <span>SIMPLE PROCESS</span>
          <h2>How IAPES Works</h2>
          <p>Four steps towards your professional journey.</p>
        </div>

        <div className="mr-step-grid">
          {steps.map((step, index) => (
            <div className="mr-step-card" key={step.title}>
              <span className="mr-step-number">
                0{index + 1}
              </span>

              <i className={`bi bi-${step.icon}`}></i>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;
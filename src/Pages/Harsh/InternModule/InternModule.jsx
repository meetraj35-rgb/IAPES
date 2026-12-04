
import React from "react";
import { Link } from "react-router-dom";
import "../../../Style/Harsh/About.css";
import "../../../Style/Harsh/InternModule.css";

const features = [
  {
    id: "01",
    icon: "bi-speedometer2",
    title: "Intern Dashboard",
    description: "View internship activities, progress and important updates."
  },
  {
    id: "02",
    icon: "bi-person-circle",
    title: "My Profile",
    description: "View personal information, internship role and assigned batch."
  },
  {
    id: "03",
    icon: "bi-calendar-check",
    title: "Attendance",
    description: "Track attendance, present days, leaves and absence records."
  },
  {
    id: "04",
    icon: "bi-list-task",
    title: "My Tasks",
    description: "Understand assigned tasks, deadlines and submission status."
  },
  {
    id: "05",
    icon: "bi-journal-text",
    title: "Daily Logbook",
    description: "Record daily work, completed activities and learning progress."
  },
  {
    id: "06",
    icon: "bi-people",
    title: "Project Team",
    description: "View project information, team members and assigned mentors."
  },
  {
    id: "07",
    icon: "bi-bar-chart-line",
    title: "Performance",
    description: "Understand task evaluations, feedback and internship progress."
  },
  {
    id: "08",
    icon: "bi-award",
    title: "Certificates",
    description: "Learn about internship completion certificates and letters."
  }
];

const attendance = [
  { day: "Mon", status: "P" },
  { day: "Tue", status: "P" },
  { day: "Wed", status: "P" },
  { day: "Thu", status: "L" },
  { day: "Fri", status: "P" }
];

const workflow = [
  {
    id: "01",
    title: "Check Your Activities",
    description: "Review attendance information and assigned tasks."
  },
  {
    id: "02",
    title: "Complete Your Work",
    description: "Complete tasks and record your daily learning."
  },
  {
    id: "03",
    title: "Review Your Progress",
    description: "Understand your performance and completion milestones."
  }
];

export default function InternModule() {
  return (
    <main className="hsh-page hsh-intern">

      {/* Hero Section */}

      <section className="hsh-wrap hsh-hero">

        <div>
          <span className="hsh-eyebrow">
            INTERN SIDE MODULE
          </span>

          <h1>
            Your Internship.
            <span> Your Progress.</span>
          </h1>

          <p>
            Explore your internship activities, attendance,
            assigned tasks, daily work and learning milestones
            through a centralized digital platform.
          </p>

          <div className="hsh-actions">
            <a href="#intern-features" className="hsh-btn">
              Explore Features
            </a>

            <Link
              to="/how-to-apply"
              className="hsh-btn hsh-btn-outline"
            >
              How to Apply
            </Link>
          </div>
        </div>

        {/* Dashboard Preview */}

        <div className="hsh-card hsh-dashboard">

          <div className="hsh-demo-header">
            <strong>
              <i className="bi bi-speedometer2"></i>
              {" "}Intern Dashboard
            </strong>

            <span className="hsh-demo-label">
              DEMO PREVIEW
            </span>
          </div>

          <p className="hsh-demo-caption">
            Illustrative dashboard with sample data
          </p>

          {/* Statistics */}

          <div className="hsh-demo-stats">
            <div>
              <small>Attendance</small>
              <strong>90%</strong>
            </div>

            <div>
              <small>Tasks Done</small>
              <strong>4/6</strong>
            </div>

            <div>
              <small>Daily Logs</small>
              <strong>12</strong>
            </div>
          </div>

          {/* Weekly Attendance */}

          <div className="hsh-demo-panel">
            <strong>Weekly Attendance</strong>

            <div className="hsh-demo-week">
              {attendance.map((item) => (
                <div key={item.day}>
                  <small>{item.day}</small>

                  <span
                    className={
                      item.status === "L" ? "hsh-leave" : ""
                    }
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>

            <small>P = Present | L = Leave</small>
          </div>

          {/* Progress Bar */}

          <div className="hsh-demo-panel">
            <div className="hsh-demo-header">
              <strong>Project Progress</strong>
              <span>67%</span>
            </div>

            <div className="hsh-demo-track">
              <div style={{ width: "67%" }}></div>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}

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
            Discover the features of the proposed intern-side
            experience and understand your internship workflow.
          </p>
        </div>

        <div className="hsh-grid hsh-intern-grid">

          {features.map((feature) => (
            <article
              className="hsh-card hsh-feature"
              key={feature.id}
            >
              <div className="hsh-feature-icon">
                <i className={`bi ${feature.icon}`}></i>
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}

        </div>
      </section>

      {/* Daily Workflow */}

      <section className="hsh-wrap hsh-section">

        <div className="hsh-heading">
          <span className="hsh-eyebrow">
            DAILY WORKFLOW
          </span>

          <h2>Learn, Submit and Improve</h2>
        </div>

        <div className="hsh-grid hsh-grid-three">
          {workflow.map((item) => (
            <article className="hsh-card" key={item.id}>
              <span className="hsh-index">
                STEP {item.id}
              </span>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}

      <section className="hsh-wrap hsh-section">
        <div className="hsh-banner">

          <div>
            <h2>Have questions about the intern module?</h2>
            <p>Explore our frequently asked questions.</p>
          </div>

          <Link to="/faqs" className="hsh-btn">
            Read FAQs
          </Link>

        </div>
      </section>

    </main>
  );
}

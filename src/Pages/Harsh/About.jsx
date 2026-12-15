import React from "react";
import { Link } from "react-router-dom";
import "../../Style/Harsh/About.css";

const lifecycle = [
  {
    icon: "bi-people",
    title: "Recruitment & Selection",
  },
  {
    icon: "bi-person-check",
    title: "Onboarding & Batch Allocation",
  },
  {
    icon: "bi-calendar3",
    title: "Attendance & Daily Logbook",
  },
  {
    icon: "bi-clipboard-check",
    title: "Tasks & Performance Evaluation",
  },
  {
    icon: "bi-award",
    title: "Completion & Certification",
  },
];

export default function About() {
  return (
    <section className="iap-about-section">
      <div className="iap-about-container">

        {/* LEFT CONTENT */}
        <div className="iap-about-content">

          <div className="iap-about-label">
            ABOUT IAPES
          </div>

          <h1>
            Building a better{" "}
            <span>internship experience.</span>
          </h1>

          <p className="iap-about-intro">
            IAPES stands for Internship Administration &
            Performance Evaluation System. It brings the
            complete internship lifecycle into a structured
            digital workflow.
          </p>

          <p className="iap-about-description">
            From applying for an internship to receiving a
            completion certificate, IAPES helps candidates,
            interns and administrators manage every step
            in one place.
          </p>

          {/* ADDITIONAL CONTENT */}

          <div className="iap-about-extra">

            <h3>
              Connecting learning with opportunity.
            </h3>

            <p>
              Our platform simplifies attendance, assignments,
              project collaboration and performance tracking,
              helping students develop practical skills and
              prepare for their professional careers.
            </p>

            <div className="iap-about-tagline">
              Empowering students. Simplifying management.
              Building careers.
            </div>

          </div>

          {/* BUTTONS */}

          <div className="iap-about-buttons">

            <Link
              to="/intern-module"
              className="iap-about-primary"
            >
              Explore Intern Module
              <i className="bi bi-arrow-right" />
            </Link>

            <Link
              to="/how-to-apply"
              className="iap-about-secondary"
            >
              How to Apply
            </Link>

          </div>

        </div>

        {/* ORIGINAL IMAGE */}

        <div className="iap-about-image">

          <div className="iap-about-image-frame">

            <img
              src={`${process.env.PUBLIC_URL}/images/about-internship.png`}
              alt="Internship students working together"
            />

          </div>

        </div>

        {/* INTERNSHIP LIFECYCLE */}

        <div className="iap-about-lifecycle">

          <div className="iap-lifecycle-heading">

            <div className="iap-lifecycle-heading-icon">
              <i className="bi bi-calendar-check" />
            </div>

            <h2>THE INTERNSHIP LIFECYCLE</h2>

          </div>

          <div className="iap-lifecycle-list">

            {lifecycle.map((item, index) => (
              <div
                className="iap-lifecycle-item"
                key={item.title}
              >

                <span className="iap-step-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <i
                  className={`bi ${item.icon} iap-step-icon`}
                  aria-hidden="true"
                />

                <span className="iap-step-title">
                  {item.title}
                </span>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}
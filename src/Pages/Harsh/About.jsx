import React from "react";
import { Link } from "react-router-dom";
import "../../Style/Harsh/About.css";

export default function About() {
  return (
    <section className="iap-about-section">

      <div className="iap-about-container">

        {/* LEFT CONTENT */}

        <div className="iap-about-content">

          <div className="iap-about-label">
            ABOUT IAPES
            <span></span>
          </div>

          <h1>
            Building a better
            <br />
            <span>
              internship experience.
            </span>
          </h1>

          <p>
            IAPES stands for Internship Administration &
            Performance Evaluation System. It brings the
            complete internship lifecycle into a structured
            digital workflow.
          </p>

          {/* Buttons */}

          <div className="iap-about-buttons">

            <Link
              to="/intern-module"
              className="iap-about-primary"
            >
              Explore Intern Module
              <i className="bi bi-arrow-right"></i>
            </Link>

            <Link
              to="/how-to-apply"
              className="iap-about-secondary"
            >
              <i className="bi bi-play-circle"></i>
              How to Apply
            </Link>

          </div>

          {/* Features */}

          <div className="iap-about-features">

            <div className="iap-about-feature">
              <i className="bi bi-mortarboard"></i>
              <span>Student<br />Focused</span>
            </div>

            <div className="iap-about-feature">
              <i className="bi bi-lightning-charge"></i>
              <span>Process<br />Simplified</span>
            </div>

            <div className="iap-about-feature">
              <i className="bi bi-graph-up-arrow"></i>
              <span>Career<br />Growth</span>
            </div>

          </div>

        </div>


        {/* CENTER IMAGE */}

        <div className="iap-about-image">

          <div className="iap-about-image-frame">

            <img
              src={`${process.env.PUBLIC_URL}/images/about-internship.png`}
              alt="Internship students working together"
            />

          </div>

        </div>


        {/* RIGHT LIFECYCLE SECTION */}

        <div className="iap-about-lifecycle">

          <div className="iap-lifecycle-heading">

            <div className="iap-lifecycle-heading-icon">
              <i className="bi bi-calendar-check"></i>
            </div>

            <h2>THE INTERNSHIP LIFECYCLE</h2>

          </div>


          <div className="iap-lifecycle-list">

            <div className="iap-lifecycle-item">
              <span className="iap-step-number">01</span>
              <i className="bi bi-people"></i>
              <span>Recruitment & Selection</span>
              <i className="bi bi-chevron-right"></i>
            </div>


            <div className="iap-lifecycle-item">
              <span className="iap-step-number">02</span>
              <i className="bi bi-person-check"></i>
              <span>Onboarding & Batch Allocation</span>
              <i className="bi bi-chevron-right"></i>
            </div>


            <div className="iap-lifecycle-item">
              <span className="iap-step-number">03</span>
              <i className="bi bi-calendar3"></i>
              <span>Attendance & Daily Logbook</span>
              <i className="bi bi-chevron-right"></i>
            </div>


            <div className="iap-lifecycle-item">
              <span className="iap-step-number">04</span>
              <i className="bi bi-clipboard-check"></i>
              <span>Tasks & Performance Evaluation</span>
              <i className="bi bi-chevron-right"></i>
            </div>


            <div className="iap-lifecycle-item">
              <span className="iap-step-number">05</span>
              <i className="bi bi-award"></i>
              <span>Completion & Certification</span>
              <i className="bi bi-chevron-right"></i>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
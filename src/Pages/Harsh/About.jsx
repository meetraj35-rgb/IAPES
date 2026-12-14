import React from "react";
import { Link } from "react-router-dom";
import "../../Style/Harsh/About.css";

export default function About() {
  return (
    <div className="iap-about-page">
    <section className="iap-about-section">

      <div className="iap-about-container">

        {/* LEFT CONTENT */}

        <div className="iap-about-content">

          <div className="iap-about-label">
            ABOUT IAPES
            <span></span>
          </div>

          <h1>
            A simpler
            <br />
            <span>
              internship journey.
            </span>
          </h1>

          <p>
            IAPES helps students, interns and staff follow every
            step in one place—from applying to finishing the
            internship and receiving a certificate.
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

    <section className="iap-about-details-section">
      <div className="iap-about-details-wrap">
        <div className="iap-about-section-heading">
          <span>WHAT IAPES CONNECTS</span>
          <h2>Tools for each part of the internship</h2>
          <p>Move through recruitment, daily learning and completion with a clear next step.</p>
        </div>

        <div className="iap-about-details-grid">
          <article className="iap-about-detail-card">
            <div className="iap-about-detail-icon"><i className="bi bi-people" /></div>
            <h3>Recruitment & selection</h3>
            <p>Review applications, organize interviews, follow selection status and prepare offer letters.</p>
          </article>
          <article className="iap-about-detail-card">
            <div className="iap-about-detail-icon"><i className="bi bi-mortarboard" /></div>
            <h3>Learning & daily work</h3>
            <p>Keep attendance, tasks, project teams and daily learning notes together.</p>
          </article>
          <article className="iap-about-detail-card">
            <div className="iap-about-detail-icon"><i className="bi bi-award" /></div>
            <h3>Progress & completion</h3>
            <p>Review submitted work, track progress and prepare completion documents.</p>
          </article>
        </div>
      </div>
    </section>

    <section className="iap-about-people-section">
      <div className="iap-about-people-card">
        <img
          src={`${process.env.PUBLIC_URL || ""}/images/9.png`}
          alt="Interns collaborating on a project in a modern workspace"
          loading="lazy"
        />
        <div className="iap-about-people-copy">
          <span>BUILT FOR THE WHOLE TEAM</span>
          <h2>Everyone can see what comes next</h2>
          <div className="iap-about-role-list">
            <p><i className="bi bi-check-circle-fill" /><span><strong>Applicants</strong> can follow their application journey.</span></p>
            <p><i className="bi bi-check-circle-fill" /><span><strong>Interns</strong> can keep daily work and learning up to date.</span></p>
            <p><i className="bi bi-check-circle-fill" /><span><strong>Coordinators</strong> can review progress and manage records.</span></p>
          </div>
          <Link to="/how-to-apply" className="iap-about-people-link">
            See how to apply <i className="bi bi-arrow-right" />
          </Link>
        </div>
      </div>
    </section>
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";

import "../../Style/Meetraj/Home.css";

// ==========================================
// MAIN MODULES
// ==========================================

const modules = [
  {
    icon: "people-fill",
    title: "Candidate Module",
    description:
      "See applications, interview dates and offer letters in one place.",
    path: "/candidate-module",
  },
  {
    icon: "mortarboard-fill",
    title: "Intern Module",
    description:
      "Check your daily work, attendance, project and progress.",
    path: "/intern-module",
  },
  {
    icon: "grid-1x2-fill",
    title: "Admin Module",
    description:
      "Help candidates and interns, review their work and prepare certificates.",
    path: "/admin",
  },
];

// ==========================================
// INTERNSHIP PROCESS
// ==========================================

const steps = [
  {
    icon: "file-earmark-person",
    title: "Apply",
    text: "Send your details to apply.",
  },
  {
    icon: "person-video3",
    title: "Interview",
    text: "Meet the team and hear what happens next.",
  },
  {
    icon: "briefcase",
    title: "Work & Learn",
    text: "Learn by working on real tasks and projects.",
  },
  {
    icon: "award",
    title: "Get Certified",
    text: "Finish your work and receive your certificate.",
  },
];

// ==========================================
// HOME COMPONENT
// ==========================================

function Home() {
  return (
    <div className="mr-home">

      {/* ==================================
          HERO SECTION
      ================================== */}

      <section
        className="mr-home-hero"
        style={{
          "--home-hero-image":
            `url("${process.env.PUBLIC_URL}/images/home-hero-bg.png")`,
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(15, 28, 38, 0.95) 0%,
              rgba(15, 28, 38, 0.65) 50%,
              rgba(15, 28, 38, 0.40) 100%
            ),
            url("${process.env.PUBLIC_URL}/images/home-hero-bg.png")
          `,

          "--mobile-hero-image":
            `url("${process.env.PUBLIC_URL}/images/mobile-hero.png")`,
        }}
      >

        <div className="mr-hero-content">

          {/* Hero Heading */}

          <h1>
            Introduction to the IAPES{" "}

            <br className="mr-desktop-break" />

            <span>Internship System</span>
          </h1>

          {/* Hero Description */}

          <p>
            Find clear steps for applying, learning on the job,
            keeping track of your progress and completing an internship.
          </p>

          {/* Hero Buttons */}

          <div className="mr-home-actions">

            <a
              href="#mr-modules"
              className="mr-home-btn"
            >
              Explore Modules

              <i className="bi bi-arrow-right" />
            </a>

            <Link
              to="/about"
              className="mr-home-outline"
            >
              Learn More
            </Link>

          </div>

        </div>

      </section>


      {/* ==================================
          MAIN MODULES SECTION
      ================================== */}

      <section
        className="mr-home-section"
        id="mr-modules"
      >

        {/* Section Heading */}

        <div className="mr-section-heading">

          <span>OUR PLATFORM</span>

          <h2>Explore Our Modules</h2>

          <p>
            Simple tools that help candidates, interns and staff at every step.
          </p>

        </div>

        {/* Modules Grid */}

        <div className="mr-module-grid">

          {modules.map((module) => (

            <article
              className="mr-module-card"
              key={module.title}
            >

              {/* Module Badge */}

              <span
                className={
                  "mr-module-badge " +
                  (
                    module.title === "Intern Module"
                      ? "mr-module-badge-green"
                      : ""
                  )
                }
              >
                {
                  module.title === "Intern Module"
                    ? "LEARNING"
                    : module.title === "Admin Module"
                    ? "MANAGEMENT"
                    : "RECRUITMENT"
                }
              </span>

              {/* Module Icon */}

              <div className="mr-module-icon">

                <i className={`bi bi-${module.icon}`} />

              </div>

              {/* Module Title */}

              <h3>{module.title}</h3>

              {/* Module Description */}

              <p>{module.description}</p>

              {/* Module Link */}

              <Link to={module.path}>

                Learn More

                <i className="bi bi-arrow-up-right" />

              </Link>

            </article>

          ))}

        </div>

      </section>


      {/* ==================================
          HOW IAPES WORKS
      ================================== */}

      <section className="mr-home-section">

        {/* Section Heading */}

        <div className="mr-section-heading">

          <span>SIMPLE PROCESS</span>

          <h2>How IAPES Works</h2>

          <p>
            Four steps towards your professional journey.
          </p>

        </div>

        {/* Steps Grid */}

        <div className="mr-step-grid">

          {steps.map((step, index) => (

            <div
              className="mr-step-card"
              key={step.title}
            >

              {/* Step Number */}

              <span className="mr-step-number">
                0{index + 1}
              </span>

              {/* Step Icon */}

              <i className={`bi bi-${step.icon}`} />

              {/* Step Title */}

              <h3>{step.title}</h3>

              {/* Step Description */}

              <p>{step.text}</p>

            </div>

          ))}

        </div>

      </section>

      <section className="mr-home-section mr-home-journey">
        <div className="mr-journey-card">
          <div className="mr-journey-copy">
            <span className="mr-journey-kicker">ONE CONNECTED JOURNEY</span>
            <h2>Keep every internship step in one place</h2>
            <p>
              Follow applications, attendance, daily learning, tasks,
              feedback and completion records through one organized workflow.
            </p>
            <ul>
              <li><i className="bi bi-check-circle-fill" /> Know what needs attention next</li>
              <li><i className="bi bi-check-circle-fill" /> Keep progress and feedback together</li>
              <li><i className="bi bi-check-circle-fill" /> Find completion records when you need them</li>
            </ul>
            <Link to="/about" className="mr-journey-link">
              Learn about IAPES <i className="bi bi-arrow-right" />
            </Link>
          </div>
          <img
            className="mr-journey-image"
            src={`${process.env.PUBLIC_URL || ""}/images/2.png`}
            alt="An instructor guiding interns through a project presentation"
            loading="lazy"
          />
        </div>
      </section>

      <section className="mr-home-section mr-home-help">
        <div className="mr-home-help-card">
          <div>
            <span>NEED A HAND?</span>
            <h2>Start with a simple guide</h2>
            <p>Find the next step, get answers, or contact the IAPES team.</p>
          </div>
          <div className="mr-home-help-links">
            <Link to="/how-to-apply"><i className="bi bi-list-check" /> How to apply</Link>
            <Link to="/faqs"><i className="bi bi-question-circle" /> Frequently asked questions</Link>
            <Link to="/contact"><i className="bi bi-chat-dots" /> Contact us</Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;

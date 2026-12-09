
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

      <section
  className="mr-home-hero"
  style={{
    backgroundImage: `
      linear-gradient(
        90deg,
        rgba(15, 28, 38, 0.75) 0%,
        rgba(15, 28, 38, 0.20) 50%,
        rgba(15, 28, 38, 0.05) 100%
      ),
      url("${process.env.PUBLIC_URL}/images/home-hero-bg.png")
    `,
    "--mobile-hero-image":
      `url("${process.env.PUBLIC_URL}/images/mobile-hero.png")`
  }}
>

        <div className="mr-hero-content">

          <h1>
            Introduction to the IAPES{" "}
            <br className="mr-desktop-break" />
            <span>Internship System</span>
          </h1>

          <p>
            Discover a smarter approach to internship
            management, from candidate selection and
            practical learning to progress tracking
            and professional development.
          </p>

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


      {/* Main Modules */}

      <section
        className="mr-home-section"
        id="mr-modules"
      >

        <div className="mr-section-heading">

          <span>OUR PLATFORM</span>

          <h2>Explore Our Modules</h2>

          <p>
            Everything you need for a complete
            internship lifecycle.
          </p>

        </div>

        <div className="mr-module-grid">

          {modules.map((module) => (

            <article
              className="mr-module-card"
              key={module.title}
            >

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

              <div className="mr-module-icon">
                <i className={`bi bi-${module.icon}`} />
              </div>

              <h3>{module.title}</h3>

              <p>{module.description}</p>

              <Link to={module.path}>
                Learn More
                <i className="bi bi-arrow-up-right" />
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

          <p>
            Four steps towards your professional journey.
          </p>

        </div>

        <div className="mr-step-grid">

          {steps.map((step, index) => (

            <div
              className="mr-step-card"
              key={step.title}
            >

              <span className="mr-step-number">
                0{index + 1}
              </span>

              <i className={`bi bi-${step.icon}`} />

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

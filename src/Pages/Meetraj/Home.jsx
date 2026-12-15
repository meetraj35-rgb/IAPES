import React from "react";
import { Link } from "react-router-dom";
import "../../Style/Meetraj/Home.css";

const modules = [
  {
    icon: "people-fill",
    title: "Candidate Module",
    tag: "Recruitment",
    description:
      "Manage internship applications, interview schedules and offer letters.",
    path: "/candidate-module",
  },
  {
    icon: "mortarboard-fill",
    title: "Intern Module",
    tag: "Learning",
    description:
      "Track daily tasks, attendance, projects and internship progress.",
    path: "/intern-module",
  },
  {
    icon: "grid-1x2-fill",
    title: "Admin Module",
    tag: "Management",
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
    <div className="ip-home">
      <section className="ip-hero">
        <div className="ip-intro">
          <span className="ip-kicker">
            <i className="bi bi-stars" aria-hidden="true" /> Internship to career
          </span>
          <h1>
            Introduction to the <br />IAPES <br />
            <span>Internship System</span>
          </h1>
          <p>
            Discover a smarter approach to internship management, from candidate
            selection and practical learning to progress tracking and professional
            development.
          </p>
          <div className="ip-actions">
            <a href="#mr-modules" className="ip-button">
              Explore Modules <i className="bi bi-arrow-right" aria-hidden="true" />
            </a>
            <Link to="/about" className="ip-button ip-outline">Learn More</Link>
          </div>
          <div className="ip-counts">
            <span><strong>{modules.length}</strong> Platform modules</span>
            <span><strong>{steps.length}</strong> Learning steps</span>
          </div>
        </div>

        <figure className="ip-team">
          <img
            src={process.env.PUBLIC_URL + "/images/intern-team.webp"}
            alt="Three interns working together on a laptop"
            width="1774"
            height="887"
            fetchPriority="high"
          />
          <figcaption>
            <i className="bi bi-mortarboard-fill" aria-hidden="true" />
            <div>
              <strong>From internship to career</strong>
              <span>Recruitment · Learning · Management</span>
            </div>
          </figcaption>
        </figure>
      </section>

      <section className="ip-section" id="mr-modules">
        <span className="ip-eyebrow">Our platform</span>
        <h2>Explore Our Modules</h2>
        <p>Everything you need for a complete internship lifecycle.</p>

        <div className="ip-modules">
          {modules.map((module, index) => (
            <article key={module.path} className="ip-module">
              <span className="ip-tag">{module.tag}</span>
              <span className="ip-index" aria-hidden="true">0{index + 1}</span>
              <i className={"ip-icon bi bi-" + module.icon} aria-hidden="true" />
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <Link to={module.path} aria-label={"Learn more about the " + module.title}>
                Learn More <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="ip-section">
        <span className="ip-eyebrow">Simple process</span>
        <h2>How IAPES Works</h2>
        <p>Four steps towards your professional journey.</p>

        <ol className="ip-steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="ip-tag" aria-hidden="true">0{index + 1}</span>
              <i className={"ip-icon bi bi-" + step.icon} aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export default Home;

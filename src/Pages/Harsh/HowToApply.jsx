
import React from "react";
import { Link } from "react-router-dom";
import "../../Style/Harsh/HowToApply.css";

const steps = [
  {
    id: "01",
    title: "Submit Application",
    description: "Fill in your basic details, college information and the internship area you are interested in."
  },
  {
    id: "02",
    title: "Application Review",
    description: "The team checks your details and confirms whether you can move to the next step."
  },
  {
    id: "03",
    title: "Interview Scheduling",
    description: "If you are shortlisted, you will receive your interview date and time."
  },
  {
    id: "04",
    title: "Candidate Selection",
    description: "The team reviews interviews and lets candidates know the result."
  },
  {
    id: "05",
    title: "Receive Offer Letter",
    description: "Selected candidates receive an offer letter with their role, dates and joining details."
  },
  {
    id: "06",
    title: "Join Internship",
    description: "Accept the offer and join your group to begin learning and working on projects."
  }
];

const documents = [
  "Personal and contact details",
  "College and course details",
  "Your latest resume",
  "Preferred internship area",
  "When you are available"
];

export default function HowToApply() {
  return (
    <main className="hsh-page hsh-apply">

      {/* Hero */}
      <section className="hsh-wrap hsh-center-hero">
        <div className="hsh-apply-hero-copy">
          <span className="hsh-eyebrow">START YOUR JOURNEY</span>
          <h1>How to <span>Apply</span></h1>
          <p>
            See what happens after you apply, what to keep ready, and how to get started.
          </p>
          <div className="hsh-actions">
            <a href="#application-steps" className="hsh-btn">
              View Application Steps
            </a>
            <Link to="/contact" className="hsh-btn hsh-btn-outline">
              Contact Us
            </Link>
          </div>
        </div>

        <figure className="hsh-apply-hero-photo">
          <img
            src={`${process.env.PUBLIC_URL}/images/2.png`}
            alt="Interns learning together during a project presentation"
          />
          <figcaption>One clear step at a time, from applying to joining your internship.</figcaption>
        </figure>
      </section>

      {/* Application Process */}

      <section
        className="hsh-wrap hsh-section hsh-apply-layout"
        id="application-steps"
      >
        <div>
          <div className="hsh-heading hsh-heading-left">
            <span className="hsh-eyebrow">WHAT HAPPENS AFTER YOU APPLY</span>

            <h2>What happens next</h2>
          </div>

          <ol className="hsh-timeline">
            {steps.map((step) => (
              <li key={step.id}>
                <span className="hsh-step-number">
                  {step.id}
                </span>

                <article className="hsh-card">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>

        {/* Documents Checklist */}

        <aside className="hsh-card hsh-apply-aside">

          <span className="hsh-eyebrow">
            BE PREPARED
          </span>

          <h2>Documents Checklist</h2>

          <p>
            Keep these details nearby. You can ask the team if you are unsure about anything.
          </p>

          <ul>
            {documents.map((document) => (
              <li key={document}>{document}</li>
            ))}
          </ul>

          <p className="hsh-apply-note">
            The team will confirm the required documents and important dates with you.
          </p>

          <Link to="/contact" className="hsh-btn">
            Ask About Applying
          </Link>

        </aside>

      </section>

      {/* FAQ CTA */}

      <section className="hsh-wrap hsh-section">
        <div className="hsh-banner">

          <div>
            <h2>Need more information?</h2>
            <p>Read our FAQs before applying.</p>
          </div>

          <Link to="/faqs" className="hsh-btn">
            View FAQs
          </Link>

        </div>
      </section>

    </main>
  );
}


import React from "react";
import { Link } from "react-router-dom";
import "../../Style/Harsh/About.css";
import "../../Style/Harsh/HowToApply.css";

const steps = [
  {
    id: "01",
    title: "Submit Application",
    description: "Submit your personal, educational and contact details using the official internship application process."
  },
  {
    id: "02",
    title: "Application Review",
    description: "The recruitment team reviews your application and eligibility."
  },
  {
    id: "03",
    title: "Interview Scheduling",
    description: "Eligible candidates may be assigned to an interview batch with a scheduled date and time."
  },
  {
    id: "04",
    title: "Candidate Selection",
    description: "Candidates are shortlisted based on the organization's selection process."
  },
  {
    id: "05",
    title: "Receive Offer Letter",
    description: "Selected candidates may receive an official internship offer containing their role, duration and joining details."
  },
  {
    id: "06",
    title: "Join Internship",
    description: "Accept the internship offer and join your assigned batch to begin your learning journey."
  }
];

const documents = [
  "Personal and Contact Details",
  "College and Course Details",
  "Updated Resume",
  "Preferred Internship Domain",
  "Internship Availability"
];

export default function HowToApply() {
  return (
    <main className="hsh-page hsh-apply">

      {/* Hero */}
      <section className="hsh-wrap hsh-center-hero">
        <span className="hsh-eyebrow">
          START YOUR JOURNEY
        </span>

        <h1>How to <span>Apply</span></h1>

        <p>
          Follow the internship recruitment process,
          from submitting your application to joining
          your assigned internship batch.
        </p>

        <div className="hsh-actions">
          <a href="#application-steps" className="hsh-btn">
            View Application Steps
          </a>

          <Link
            to="/contact"
            className="hsh-btn hsh-btn-outline"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* Application Process */}

      <section
        className="hsh-wrap hsh-section hsh-apply-layout"
        id="application-steps"
      >
        <div>
          <div className="hsh-heading hsh-heading-left">
            <span className="hsh-eyebrow">
              RECRUITMENT PROCESS
            </span>

            <h2>Six steps to get started</h2>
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
            Keep these suggested details ready before applying.
          </p>

          <ul>
            {documents.map((document) => (
              <li key={document}>{document}</li>
            ))}
          </ul>

          <p className="hsh-apply-note">
            Confirm eligibility, required documents and
            application deadlines with the organization.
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

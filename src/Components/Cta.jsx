import React from "react";
import { Link } from "react-router-dom";
import "../Style/Meetraj/Cta.css";

export default function Cta() {
  return (
    <section className="mr-cta">
      <div
        className="mr-cta-container"
        style={{
         backgroundImage: `
          linear-gradient(
           90deg,
          rgba(15, 28, 38, 0.75),
          rgba(15, 28, 38, 0.25)
          ),
         url("${process.env.PUBLIC_URL}/images/cta-bg.png")
          `,
       
         "--mobile-cta-image":
        `url("${process.env.PUBLIC_URL}/images/mobile-cta.png")`
        }}
      >
        <div className="mr-cta-icon">
          <i className="bi bi-rocket-takeoff"></i>
        </div>

        <span className="mr-cta-label">
          YOUR FUTURE STARTS HERE
        </span>

        <h2>
          Ready to Start Your
          <br />
          <span>Internship Journey?</span>
        </h2>

        <p>
          Discover opportunities, gain practical experience
          and take the next step towards your professional career.
        </p>

        <div className="mr-cta-buttons">

          <Link to="/apply-now" className="mr-cta-primary">
            Apply Now <i className="bi bi-arrow-right"></i>
          </Link>

          <Link to="/contact" className="mr-cta-secondary">
            <i className="bi bi-chat-dots"></i> Contact Us
          </Link>

        </div>
      </div>
    </section>
  );
}
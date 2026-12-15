import React from "react";
import { Link } from "react-router-dom";
import "../Style/Meetraj/Cta.css";

export default function Cta() {
  return (
    <section className="ip-cta">
      <img
        src={process.env.PUBLIC_URL + "/images/intern-journey.webp"}
        alt=""
        width="1915"
        height="821"
        loading="lazy"
      />
      <div className="ip-cta-copy">
        <i className="bi bi-rocket-takeoff" aria-hidden="true" />
        <span className="ip-cta-label">Your future starts here</span>
        <h2>
          Ready to Start Your <br />
          <span>Internship Journey</span>?
        </h2>
        <p>
          Discover opportunities, gain practical experience and take the next
          step towards your professional career.
        </p>
        <div className="ip-actions">
          <Link to="/apply-now" className="ip-button">
            Apply Now <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
          <Link to="/contact" className="ip-button ip-outline">
            <i className="bi bi-chat-dots" aria-hidden="true" /> Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

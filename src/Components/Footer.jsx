import React from "react";
import { Link } from "react-router-dom";
import "../Style/Nisar/Footer.css";

export default function Footer() {
  return (
    <footer className="iap-footer">

      <div className="iap-footer-grid">

        <div>
          <h3>IAPES</h3>
          <p>Internship Management System</p>
          <p>
            Supporting the internship journey
            from application to certification.
          </p>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/about">About us</Link>
          <Link to="/how-to-apply">How to apply</Link>
          <Link to="/gallery">Gallery</Link>
        </div>

        <div>
          <h4>Modules</h4>
          <Link to="/candidate-module">
            Candidate module
          </Link>
          <Link to="/intern-module">
            Intern module
          </Link>
          <Link to="/admin">Admin module</Link>
        </div>

        <div>
          <h4>Support</h4>
          <Link to="/faqs">FAQs</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/intern-login">Intern login</Link>
        </div>

      </div>

      <div className="iap-footer-bottom">
        © 2026 IAPES. All Rights Reserved.
      </div>

    </footer>
  );
}
import React from "react";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../../Style/Harsh/InternWorkspace.css";

function WorkspaceLayout({ title, description, children }) {
  return (
    <div className="iw-page">

      <div className="iw-layout">

        <section className="iw-content">

          <div className="iw-breadcrumb">
            <Link to="/intern-module">Intern Modules</Link>
            <i className="bi bi-chevron-right"></i>
            <span>{title}</span>
          </div>

          <div className="iw-heading">
            <div>
              <span className="iw-eyebrow">INTERN PORTAL</span>
              <h1>{title}</h1>
              <p>{description}</p>
            </div>

            <div className="iw-user-icon">
              <i className="bi bi-person-circle"></i>
            </div>
          </div>

          {children}

        </section>

      </div>
    </div>
  );
}

export default WorkspaceLayout;
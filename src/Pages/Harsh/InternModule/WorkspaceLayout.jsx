import React from "react";
import { NavLink, Link } from "react-router-dom";
import { modules } from "./WorkspaceData";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../../Style/Harsh/InternWorkspace.css";

function WorkspaceLayout({ title, description, children }) {
  return (
    <div className="iw-page">

      <div className="iw-layout">

        <aside className="iw-sidebar">

          <div className="iw-brand">
            <i className="bi bi-mortarboard-fill"></i>
            <div>
              <h2>IAPES</h2>
              <small>Intern Workspace</small>
            </div>
          </div>

          <div className="iw-menu-label">WORKSPACE</div>

          {modules.map((module) => (
            <NavLink
              key={module.path}
              to={`/intern-module/${module.path}`}
              className={({ isActive }) =>
                `iw-nav-link ${isActive ? "iw-active" : ""}`
              }
            >
              <i className={`bi bi-${module.icon}`}></i>
              <span>{module.title}</span>
            </NavLink>
          ))}

          <Link to="/intern-module" className="iw-back">
            <i className="bi bi-arrow-left"></i>
            All Modules
          </Link>

        </aside>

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
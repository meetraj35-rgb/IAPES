import React from "react";
import { Link } from "react-router-dom";
import { modules } from "./WorkspaceData";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../../Style/Harsh/InternModule.css";

function InternModule() {
  return (
    <div className="im-home">

      <div className="im-container">

        <div className="im-heading">
          <span>IAPES INTERN PORTAL</span>
          <h1>Intern Management Modules</h1>
          <p>
            Everything you need to manage your internship journey.
          </p>
        </div>

        <div className="im-grid">

          {modules.map((module) => (
            <Link
              to={`/intern-module/${module.path}`}
              className="im-card"
              key={module.path}
            >

              <div className="im-icon">
                <i className={`bi bi-${module.icon}`}></i>
              </div>

              <h2>{module.title}</h2>

              <p>{module.description}</p>

              <div className="im-card-footer">
                <span>Explore Module</span>
                <i className="bi bi-arrow-right"></i>
              </div>

            </Link>
          ))}

        </div>

      </div>

    </div>
  );
}

export default InternModule;
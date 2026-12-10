import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import "../../../Style/Meetraj/AdminWorkspace.css";

export const adminMenu = [
  {
    path: "enterprise-dashboard",
    title: "Enterprise Dashboard",
    icon: "speedometer2"
  },
  {
    path: "candidates",
    title: "Candidates",
    icon: "people"
  },
  {
    path: "interview-batches",
    title: "Interview Batches",
    icon: "calendar-event"
  },
  {
    path: "offer-letters",
    title: "Offer Letters",
    icon: "envelope-paper"
  },
  {
    path: "intern-batches",
    title: "Intern Batches / Cohorts",
    icon: "briefcase"
  },
  {
    path: "interns-directory",
    title: "Interns Directory",
    icon: "person-vcard"
  },
  {
    path: "project-teams",
    title: "Project Teams",
    icon: "people-fill"
  },
  {
    path: "attendance-hub",
    title: "Attendance Hub",
    icon: "calendar-check"
  },
  {
    path: "intern-logbook-hub",
    title: "Intern Logbook Hub",
    icon: "journal-text"
  },
  {
    path: "tasks-evaluation-hub",
    title: "Tasks & Evaluation",
    icon: "list-task"
  },
  {
    path: "completion-certificates",
    title: "Completion Certificates",
    icon: "award"
  },
  {
    path: "manual-certificates",
    title: "Manual Certificates",
    icon: "file-earmark-check"
  }
];

function AdminWorkspace() {
  const [open, setOpen] = useState(false);

  return (
    <div className="adw-layout">

      {/* LEFT SIDEBAR */}

      <aside className="adw-sidebar">

        {/* Sidebar Heading */}

        <div className="adw-brand">

          <div className="adw-brand-icon">
            <i className="bi bi-shield-check"></i>
          </div>

          <div className="adw-brand-text">
            <h3>IAPES</h3>
            <p>Admin Workspace</p>
          </div>

          <button
            type="button"
            className="adw-mobile-toggle"
            aria-label="Toggle sidebar"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <i
              className={
                open ? "bi bi-x-lg" : "bi bi-list"
              }
            ></i>
          </button>

        </div>

        {/* Sidebar Navigation */}

        <nav
          className={`adw-navigation ${
            open ? "adw-open" : ""
          }`}
        >

          <NavLink
            to="/admin"
            end
            className="adw-back-link"
            onClick={() => setOpen(false)}
          >
            <i className="bi bi-arrow-left"></i>
            <span>All Modules</span>
          </NavLink>

          <p className="adw-menu-label">
            ADMIN WORKSPACE
          </p>

          {adminMenu.map((item) => (

            <NavLink
              key={item.path}
              to={`/admin/modules/${item.path}`}
              end
              className="adw-sidebar-link"
              onClick={() => setOpen(false)}
            >

              <i className={`bi bi-${item.icon}`}></i>

              <span>{item.title}</span>

            </NavLink>

          ))}

        </nav>

      </aside>

      {/* RIGHT SIDE MODULE CONTENT */}

      <div className="adw-content">
        <Outlet />
      </div>

    </div>
  );
}

export default AdminWorkspace;
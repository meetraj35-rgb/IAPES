import React, { useState } from "react";

import { NavLink, Outlet } from "react-router-dom";

import "../../../Style/Meetraj/AdminWorkspace.css";


// ==========================================
// ADMIN SIDEBAR MODULES
// ==========================================

export const adminMenu = [

  {
    path: "enterprise-dashboard",
    title: "Enterprise Dashboard",
    icon: "speedometer2",
  },

  {
    path: "candidates",
    title: "Candidates",
    icon: "people",
  },

  {
    path: "interview-batches",
    title: "Interview Batches",
    icon: "calendar-event",
  },

  {
    path: "offer-letters",
    title: "Offer Letters",
    icon: "envelope-open",
  },

  {
    path: "intern-batches",
    title: "Intern Batches / Cohorts",
    icon: "briefcase",
  },

  {
    path: "interns-directory",
    title: "Interns Directory",
    icon: "person-badge",
  },

  {
    path: "project-teams",
    title: "Project Teams",
    icon: "people-fill",
  },

  {
    path: "attendance-hub",
    title: "Attendance Hub",
    icon: "calendar-check",
  },

  {
    path: "intern-logbook-hub",
    title: "Intern Logbook Hub",
    icon: "journal-text",
  },

  {
    path: "tasks-evaluation-hub",
    title: "Tasks & Evaluation",
    icon: "list-task",
  },

  {
    path: "completion-certificates",
    title: "Completion Certificates",
    icon: "award",
  },

  {
    path: "manual-certificates",
    title: "Manual Certificates",
    icon: "file-earmark-check",
  },

  // New Contact Enquiries Module

  {
    path: "contact-enquiries",
    title: "Contact Enquiries",
    icon: "envelope-fill",
  },

];


// ==========================================
// ADMIN WORKSPACE COMPONENT
// ==========================================

function AdminWorkspace() {

  // Mobile Sidebar State

  const [open, setOpen] = useState(false);

  return (

    <div className="adw-layout">

      {/* ==================================
          LEFT SIDEBAR
      ================================== */}

      <aside className="adw-sidebar">

        {/* Sidebar Heading */}

        <div className="adw-brand">

          {/* Admin Icon */}

          <div className="adw-brand-icon">

            <i className="bi bi-shield-check"></i>

          </div>


          {/* Sidebar Title */}

          <div className="adw-brand-text">

            <h3>IAPES</h3>

            <p>Admin Workspace</p>

          </div>


          {/* Mobile Sidebar Toggle */}

          <button

            type="button"

            className="adw-mobile-toggle"

            aria-label="Toggle sidebar"

            aria-expanded={open}

            onClick={() => setOpen(!open)}

          >

            <i

              className={
                open
                  ? "bi bi-x-lg"
                  : "bi bi-list"
              }

            ></i>

          </button>

        </div>


        {/* ==================================
            SIDEBAR NAVIGATION
        ================================== */}

        <nav

          className={`adw-navigation ${
            open ? "adw-open" : ""
          }`}

        >

          {/* Back to Admin Dashboard */}

          <NavLink

            to="/admin"

            end

            className="adw-back-link"

            onClick={() => setOpen(false)}

          >

            <i className="bi bi-arrow-left"></i>

            <span>All Modules</span>

          </NavLink>


          {/* Sidebar Menu Heading */}

          <p className="adw-menu-label">

            ADMIN WORKSPACE

          </p>


          {/* All 13 Admin Modules */}

          {adminMenu.map((item) => (

            <NavLink

              key={item.path}

              to={`/admin/modules/${item.path}`}

              end

              className="adw-sidebar-link"

              onClick={() => setOpen(false)}

            >

              {/* Module Icon */}

              <i className={`bi bi-${item.icon}`}></i>


              {/* Module Title */}

              <span>{item.title}</span>

            </NavLink>

          ))}

        </nav>

      </aside>


      {/* ==================================
          RIGHT SIDE MODULE CONTENT
      ================================== */}

      <div className="adw-content">

        <Outlet />

      </div>

    </div>

  );

}

export default AdminWorkspace;
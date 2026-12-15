import React from "react";

import { Link, Outlet } from "react-router-dom";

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
  return (
    <div className="adw-layout">
      <div className="adw-content">
        <Link to="/admin" className="iap-fullpage-back">
          <i className="bi bi-arrow-left" aria-hidden="true" /> All Admin Modules
        </Link>
        <Outlet />
      </div>
    </div>
  );
}

export default AdminWorkspace;

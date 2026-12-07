import React from "react";
import { Link } from "react-router-dom";
import { readRecords } from "./ModulePage";
import "../../../Style/Meetraj/AdminWorkspace.css";

const statistics = [
  ["Candidates", "candidates", "people"],
  ["Interview Batches", "interviews", "calendar-event"],
  ["Offer Letters", "offers", "envelope-paper"],
  ["Intern Batches", "batches", "collection"],
  ["Registered Interns", "interns", "person-vcard"],
  ["Project Teams", "teams", "diagram-3"],
  ["Attendance Records", "attendance", "calendar-check"],
  ["Logbook Entries", "logbook", "journal-text"],
  ["Assigned Tasks", "tasks", "clipboard-check"],
  ["Completion Documents", "completion", "award"],
  ["Manual Certificates", "manual", "file-earmark-check"]
];

export default function EnterpriseDashboard() {
  const candidates = readRecords("candidates");
  const interns = readRecords("interns");
  const tasks = readRecords("tasks");

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const progress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  return (
    <div className="am-page">
      <div className="am-container">

        <Link to="/admin" className="am-back">
          <i className="bi bi-arrow-left" />
          Back to Admin Dashboard
        </Link>

        <section className="am-hero">

          <div className="am-hero-icon">
            <i className="bi bi-speedometer2" />
          </div>

          <div className="am-hero-text">
            <span>ENTERPRISE OVERVIEW</span>
            <h1>Enterprise Dashboard</h1>
            <p>
              Monitor recruitment, internship records
              and overall performance.
            </p>
          </div>

        </section>

        <div className="am-stats">

          {statistics.map(([label, key, icon]) => (
            <div className="am-stat" key={key}>

              <i className={`bi bi-${icon}`} />

              <div>
                <p>{label}</p>
                <h2>{readRecords(key).length}</h2>
              </div>

            </div>
          ))}

        </div>

        <section className="am-panel">

          <h2>Internship Task Progress</h2>

          <div className="am-toolbar">
            <p>{completedTasks} of {tasks.length} tasks completed</p>
            <strong>{progress}%</strong>
          </div>

          <div className="am-progress">
            <div style={{ width: `${progress}%` }} />
          </div>

        </section>

        <section className="am-panel">

          <h2>Quick Overview</h2>

          <div className="am-overview">

            <div>
              <h3>Shortlisted Candidates</h3>
              <h2>
                {candidates.filter(
                  (item) => item.status === "Shortlisted"
                ).length}
              </h2>
            </div>

            <div>
              <h3>Active Interns</h3>
              <h2>
                {interns.filter(
                  (item) => item.status === "Active"
                ).length}
              </h2>
            </div>

            <div>
              <h3>Completed Tasks</h3>
              <h2>{completedTasks}</h2>
            </div>

          </div>

        </section>

      </div>
    </div>
  );
}
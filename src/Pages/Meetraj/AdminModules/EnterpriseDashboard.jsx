
import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import { Link } from "react-router-dom";

import supabase from "../../../config/supabase";

import "../../../Style/Meetraj/AdminWorkspace.css";


// =====================================
// DASHBOARD STATISTICS
// =====================================

const statistics = [
  ["Candidates", "total_candidates", "people"],

  ["Interview Batches", "total_interview_batches", "calendar-event"],

  ["Offer Letters", "total_offer_letters", "envelope-paper"],

  ["Intern Batches", "total_batches", "collection"],

  ["Registered Interns", "total_interns", "person-vcard"],

  ["Project Teams", "total_projects", "diagram-3"],

  ["Attendance Records", "attendance_records", "calendar-check"],

  ["Logbook Entries", "logbook_entries", "journal-text"],

  ["Working Hours", "total_working_hours", "clock"],

  ["Assigned Tasks", "total_tasks", "clipboard-check"],

  ["Evaluated Interns", "evaluated_interns", "graph-up"],

  ["Completion Documents", "completion_documents", "award"],

  ["Manual Certificates", "total_manual_certificates", "patch-check"],
];


// =====================================
// QUICK ACCESS MODULES
// =====================================

const quickLinks = [
  ["Candidates", "candidates", "people"],
  ["Interview Batches", "interview-batches", "calendar-event"],
  ["Offer Letters", "offer-letters", "envelope-paper"],
  ["Intern Batches", "intern-batches", "collection"],
  ["Interns Directory", "interns-directory", "person-vcard"],
  ["Project Teams", "project-teams", "diagram-3"],
  ["Attendance Hub", "attendance-hub", "calendar-check"],
  ["Intern Logbook Hub", "intern-logbook-hub", "journal-text"],
  ["Tasks & Evaluation", "tasks-evaluation-hub", "clipboard-check"],
  ["Completion Certificates", "completion-certificates", "award"],
  ["Manual Certificates", "manual-certificates", "patch-check"],
];


export default function EnterpriseDashboard() {

  const [stats, setStats] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [lastUpdated, setLastUpdated] = useState(null);


  // =====================================
  // FETCH DASHBOARD DATA FROM SUPABASE
  // =====================================

  const fetchDashboard = useCallback(async () => {

    setLoading(true);
    setError("");

    try {

      const { data, error } = await supabase.rpc(
        "get_enterprise_dashboard_with_offers"
      );

      if (error) throw error;

      if (!data) {
        throw new Error("Dashboard data not available.");
      }

      setStats(data);

      setLastUpdated(new Date());

    } catch (err) {

      console.error(
        "Enterprise Dashboard Error:",
        err
      );

      setStats(null);

      setLastUpdated(null);

      setError(
        err.message || "Unable to load dashboard data."
      );

    } finally {

      setLoading(false);

    }

  }, []);


  useEffect(() => {

    fetchDashboard();

  }, [fetchDashboard]);


  // =====================================
  // GET STATISTIC VALUE
  // =====================================

  function getValue(key) {

    if (!key || !stats || stats[key] == null) {
      return "—";
    }

    return Number(stats[key]).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  }

  function getNumber(key) {

    return Number(stats?.[key] || 0);

  }

  function calculatePercentage(value, total) {

    if (!total) return 0;

    return Math.min(
      100,
      Math.max(0, Math.round((value / total) * 100))
    );

  }


  // =====================================
  // TASK PROGRESS
  // =====================================

  const totalTasks = getNumber("total_tasks");

  const completedTasks = getNumber("completed_tasks");

  const pendingTasks = getNumber("pending_tasks");

  const inProgressTasks = getNumber("in_progress_tasks");

  const taskProgress = calculatePercentage(
    completedTasks,
    totalTasks
  );


  // =====================================
  // ATTENDANCE ANALYTICS
  // =====================================

  const totalAttendance = getNumber("attendance_records");

  const presentRecords = getNumber("present_records");

  const absentRecords = getNumber("absent_records");

  const leaveRecords = getNumber("leave_records");

  const attendancePercentage = calculatePercentage(
    presentRecords,
    totalAttendance
  );


  const attendanceData = [
    {
      label: "Present",
      value: presentRecords,
      color: "#16a34a",
    },
    {
      label: "Absent",
      value: absentRecords,
      color: "#dc2626",
    },
    {
      label: "Leave",
      value: leaveRecords,
      color: "#f59e0b",
    },
  ];


  // =====================================
  // TASK DONUT CHART
  // =====================================

  const taskData = [
    {
      label: "Completed",
      value: completedTasks,
      color: "#16a34a",
    },
    {
      label: "In Progress",
      value: inProgressTasks,
      color: "#2563eb",
    },
    {
      label: "Pending",
      value: pendingTasks,
      color: "#f59e0b",
    },
  ];

  const completedAngle = totalTasks
    ? (completedTasks / totalTasks) * 100
    : 0;

  const progressAngle = totalTasks
    ? ((completedTasks + inProgressTasks) / totalTasks) * 100
    : 0;

  const donutBackground = totalTasks

    ? `conic-gradient(
        #16a34a 0% ${completedAngle}%,
        #2563eb ${completedAngle}% ${progressAngle}%,
        #f59e0b ${progressAngle}% 100%
      )`

    : "#e2e8f0";


  // =====================================
  // QUICK OVERVIEW
  // =====================================

  const overview = [
    ["Active Interns", "active_interns"],
    ["Pending Interns", "pending_interns"],
    ["Inactive Interns", "inactive_interns"],
    ["Present Today", "present_today"],
    ["Active Batches", "active_batches"],
    ["Upcoming Batches", "upcoming_batches"],
    ["Completed Batches", "completed_batches"],
    ["Batch Assigned Interns", "batch_assigned_interns"],
    ["Completed Tasks", "completed_tasks"],
    ["Approved Logbooks", "approved_logbooks"],
    ["Issued Certificates", "issued_certificates"],
    ["Manual Certificate Drafts", "manual_certificate_drafts"],
  ];


  // =====================================
  // MAIN DASHBOARD UI
  // =====================================

  return (

    <div className="am-page">

      <div className="am-container">

        {/* Back Button */}

        <Link to="/admin" className="am-back">

          <i className="bi bi-arrow-left" />

          {" "}Back to Admin Dashboard

        </Link>


        {/* Hero Section */}

        <section className="am-hero">

          <div className="am-hero-icon">

            <i className="bi bi-speedometer2" />

          </div>

          <div className="am-hero-text">

            <span>ENTERPRISE OVERVIEW</span>

            <h1>Enterprise Dashboard</h1>

            <p>

              Monitor recruitment, internship records,
              attendance, performance and certificates
              from one centralized dashboard.

            </p>

          </div>

        </section>


        {/* Database Connection Status */}

        <div className="ed-database-toolbar">

          <div>

            <span
              className={`ed-connection ${
                loading
                  ? "loading"
                  : error
                  ? "failed"
                  : "connected"
              }`}
            >

              <i
                className={`bi ${
                  loading
                    ? "bi-arrow-repeat"
                    : error
                    ? "bi-x-circle-fill"
                    : "bi-check-circle-fill"
                }`}
              />

              {loading

                ? "Connecting to Supabase..."

                : error

                ? "Dashboard Load Failed"

                : "Supabase Database Connected"}

            </span>

            {lastUpdated && (

              <p className="ed-last-updated">

                Last updated:{" "}

                {lastUpdated.toLocaleString("en-IN", {
                  timeZone: "Asia/Kolkata",
                })}

              </p>

            )}

          </div>

          <button

            type="button"

            className="ed-refresh"

            disabled={loading}

            onClick={fetchDashboard}

          >

            <i className="bi bi-arrow-clockwise" />

            {loading ? "Loading..." : "Refresh Data"}

          </button>

        </div>


        {/* Error Message */}

        {error && (

          <div className="alert alert-danger" role="alert">

            <i className="bi bi-exclamation-triangle-fill" />

            {" "}{error}

          </div>

        )}


        {/* Dashboard Statistics */}

        <div className="am-stats">

          {statistics.map(([label, key, icon]) => (

            <div className="am-stat" key={label}>

              <i className={`bi bi-${icon}`} />

              <div>

                <p>{label}</p>

                <h2>

                  {loading && key
                    ? "..."
                    : getValue(key)}

                </h2>

                {!key && (

                  <small className="ed-not-connected">

                    Integration pending

                  </small>

                )}

              </div>

            </div>

          ))}

        </div>


        {/* Internship Task Progress */}

        <section className="am-panel">

          <h2>Internship Task Progress</h2>

          <div className="am-toolbar">

            <p>

              {getValue("completed_tasks")} of{" "}

              {getValue("total_tasks")} tasks completed

            </p>

            <strong>

              {stats && totalTasks
                ? `${taskProgress}%`
                : "—"}

            </strong>

          </div>

          <div
            className="am-progress"
            role="progressbar"
            aria-label="Task completion"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={stats && totalTasks
              ? taskProgress
              : undefined}
          >

            <div
              style={{
                width: `${taskProgress}%`,
              }}
            />

          </div>

        </section>


        {/* Attendance and Task Analytics */}

        <div className="ed-analytics-grid">

          {/* Attendance Analytics */}

          <section className="am-panel">

            <h2>

              <i className="bi bi-calendar-check" />

              {" "}Attendance Analytics

            </h2>

            <div className="ed-attendance-score">

              <h1>

                {stats && totalAttendance
                  ? `${attendancePercentage}%`
                  : "—"}

              </h1>

              <p>Overall Attendance Rate</p>

            </div>

            {attendanceData.map(item => (

              <div
                className="ed-analytics-row"
                key={item.label}
              >

                <div className="ed-analytics-label">

                  <span>{item.label}</span>

                  <strong>

                    {stats ? item.value : "—"}

                    {" / "}

                    {getValue("attendance_records")}

                  </strong>

                </div>

                <div className="ed-analytics-track">

                  <div

                    style={{

                      width: `${calculatePercentage(
                        item.value,
                        totalAttendance
                      )}%`,

                      background: item.color,

                    }}

                  />

                </div>

              </div>

            ))}

            <p className="ed-chart-caption">

              Total recorded attendance:{" "}

              {getValue("attendance_records")}

            </p>

          </section>


          {/* Task Distribution */}

          <section className="am-panel">

            <h2>

              <i className="bi bi-pie-chart" />

              {" "}Task Distribution

            </h2>

            <div
              className="ed-donut-chart"
              style={{
                background: donutBackground,
              }}
              role="img"
              aria-label={`Tasks: ${getValue("completed_tasks")} completed, ${getValue("in_progress_tasks")} in progress, ${getValue("pending_tasks")} pending`}
            >

              <div className="ed-donut-center">

                <h1>

                  {getValue("total_tasks")}

                </h1>

                <p>Total Tasks</p>

              </div>

            </div>

            <div className="ed-chart-legend">

              {taskData.map(item => (

                <div
                  className="ed-legend-row"
                  key={item.label}
                >

                  <span
                    className="ed-legend-dot"
                    style={{
                      background: item.color,
                    }}
                  />

                  <span>{item.label}</span>

                  <strong>

                    {stats ? item.value : "—"}

                  </strong>

                </div>

              ))}

            </div>

          </section>

        </div>


        {/* Logbook Overview */}

        <section className="am-panel">

          <h2>

            <i className="bi bi-journal-text" />

            {" "}Daily Logbook Overview

          </h2>

          <div className="am-overview">

            <div>

              <h3>Total Logbook Entries</h3>

              <h2>

                {getValue("logbook_entries")}

              </h2>

            </div>

            <div>

              <h3>Total Working Hours</h3>

              <h2>

                {getValue("total_working_hours")}

                {" hrs"}

              </h2>

            </div>

            <div>

              <h3>Approved Logbooks</h3>

              <h2>

                {getValue("approved_logbooks")}

              </h2>

            </div>

          </div>

        </section>


        {/* Certificate Overview */}

        <section className="am-panel">

          <h2>

            <i className="bi bi-award" />

            {" "}Certificate Management Overview

          </h2>

          <div className="am-overview">

            <div>

              <h3>Issued Offer Letters</h3>

              <h2>

                {getValue("offer_letters")}

              </h2>

            </div>

            <div>

              <h3>Completion Documents</h3>

              <h2>

                {getValue("completion_documents")}

              </h2>

            </div>

            <div>

              <h3>Total Manual Certificates</h3>

              <h2>

                {getValue("total_manual_certificates")}

              </h2>

            </div>

            <div>

              <h3>Official Manual Certificates</h3>

              <h2>

                {getValue("manual_certificates")}

              </h2>

            </div>

            <div>

              <h3>Techstrota Manual Certificates</h3>

              <h2>

                {getValue("demo_manual_certificates")}

              </h2>

            </div>

            <div>

              <h3>Revoked Manual Certificates</h3>

              <h2>

                {getValue("revoked_manual_certificates")}

              </h2>

            </div>

          </div>

        </section>


        {/* Quick Overview */}

        <section className="am-panel">

          <h2>

            <i className="bi bi-grid" />

            {" "}Quick Overview

          </h2>

          <div className="am-overview">

            {overview.map(([label, key]) => (

              <div key={key}>

                <h3>{label}</h3>

                <h2>

                  {loading
                    ? "..."
                    : getValue(key)}

                </h2>

              </div>

            ))}

          </div>

        </section>


        {/* Quick Access Links */}

        <section className="am-panel">

          <h2>

            <i className="bi bi-lightning-charge" />

            {" "}Quick Access Modules

          </h2>

          <div className="ed-quick-links">

            {quickLinks.map(([label, path, icon]) => (

              <Link

                key={path}

                to={`/admin/modules/${path}`}

                className="ed-quick-link"

              >

                <i className={`bi bi-${icon}`} />

                <span>{label}</span>

                <i className="bi bi-arrow-right" />

              </Link>

            ))}

          </div>

        </section>

      </div>

    </div>

  );

}

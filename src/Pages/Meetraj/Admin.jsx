import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import { Link } from "react-router-dom";

import supabase from "../../config/supabase";

import "../../Style/Meetraj/AdminModules.css";
import "bootstrap-icons/font/bootstrap-icons.css";

// ==========================================
// ALL 13 ADMIN MODULES
// ==========================================

const modules = [
  {
    title: "Enterprise Dashboard",
    icon: "speedometer2",
    category: "Recruitment",
    description:
      "View the complete internship lifecycle.",
    features: [
      "Overview",
      "Statistics",
      "Activity reports",
    ],
    path: "enterprise-dashboard",
  },
  {
    title: "Candidates",
    icon: "people",
    category: "Recruitment",
    description:
      "Manage candidates and internship applications.",
    features: [
      "Candidate records",
      "Shortlisting",
      "Application status",
    ],
    path: "candidates",
  },
  {
    title: "Interview Batches",
    icon: "calendar-event",
    category: "Recruitment",
    description:
      "Organize and schedule candidate interviews.",
    features: [
      "Interview scheduling",
      "Batch creation",
      "Results",
    ],
    path: "interview-batches",
  },
  {
    title: "Offer Letters",
    icon: "envelope-open",
    category: "Recruitment",
    description:
      "Manage internship offer letters and acceptance.",
    features: [
      "Offer generation",
      "Offer status",
      "Acceptance",
    ],
    path: "offer-letters",
  },
  {
    title: "Intern Batches / Cohorts",
    icon: "collection",
    category: "Intern Management",
    description:
      "Organize interns into training batches.",
    features: [
      "Batch creation",
      "Intern allocation",
      "Batch tracking",
    ],
    path: "intern-batches",
  },
  {
    title: "Interns Directory",
    icon: "person-badge",
    category: "Intern Management",
    description:
      "Access and manage complete intern profiles.",
    features: [
      "Personal details",
      "Search interns",
      "Intern status",
    ],
    path: "interns-directory",
  },
  {
    title: "Project Teams",
    icon: "diagram-3",
    category: "Intern Management",
    description:
      "Create teams and assign projects and mentors.",
    features: [
      "Team allocation",
      "Project assignment",
      "Mentor allocation",
    ],
    path: "project-teams",
  },
  {
    title: "Attendance Hub",
    icon: "calendar-check",
    category: "Intern Management",
    description:
      "Monitor daily attendance and participation.",
    features: [
      "Daily attendance",
      "Attendance history",
      "Reports",
    ],
    path: "attendance-hub",
  },
  {
    title: "Intern Logbook Hub",
    icon: "journal-text",
    category: "Intern Management",
    description:
      "Review daily work logs submitted by interns.",
    features: [
      "Daily logbook",
      "Review submissions",
      "Feedback",
    ],
    path: "intern-logbook-hub",
  },
  {
    title: "Tasks & Evaluation Hub",
    icon: "clipboard-check",
    category: "Intern Management",
    description:
      "Assign tasks and evaluate intern performance.",
    features: [
      "Task assignment",
      "Deadlines",
      "Performance evaluation",
    ],
    path: "tasks-evaluation-hub",
  },
  {
    title: "Completion Certificates & Letters",
    icon: "award",
    category: "Intern Management",
    description:
      "Manage internship completion documents.",
    features: [
      "Completion verification",
      "Certificates",
      "Completion letters",
    ],
    path: "completion-certificates",
  },
  {
    title: "Manual Certificates",
    icon: "file-earmark-check",
    category: "Intern Management",
    description:
      "Prepare customized internship certificates.",
    features: [
      "Intern details",
      "Internship dates",
      "Certificate creation",
    ],
    path: "manual-certificates",
  },

  // =====================================
  // NEW CONTACT ENQUIRIES MODULE
  // =====================================

  {
    title: "Contact Enquiries",
    icon: "envelope-fill",
    category: "Recruitment",
    description:
      "Manage contact messages and internship enquiries received from the website.",
    features: [
      "View contact messages",
      "Reply to enquiries",
      "Manage enquiry status",
    ],
    path: "contact-enquiries",
  },
];

// ==========================================
// ADMIN DASHBOARD COMPONENT
// ==========================================

export default function Admin() {

  // Search and Filter States

  const [category, setCategory] =
    useState("All Modules");

  const [search, setSearch] = useState("");

  // Database States

  const [stats, setStats] = useState(null);

  const [adminName, setAdminName] =
    useState("Administrator");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [lastUpdated, setLastUpdated] =
    useState(null);

  // ========================================
  // FETCH ADMIN DASHBOARD
  // ========================================

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {

      // Get Current User

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        throw new Error(
          "Administrator login required."
        );
      }

      // Get Administrator Profile

      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("name, role, status")
          .eq("id", authData.user.id)
          .single();

      if (profileError) {
        throw profileError;
      }

      // Check Administrator Permission

      if (
        profile.role !== "admin" ||
        profile.status !== "active"
      ) {
        throw new Error(
          "Unauthorized administrator access."
        );
      }

      setAdminName(
        profile.name || "Administrator"
      );

      // Get All Database Statistics

      const { data, error: statsError } =
        await supabase.rpc(
          "get_admin_dashboard_stats"
        );

      if (statsError) {
        throw statsError;
      }

      setStats(data);

      setLastUpdated(new Date());

    } catch (err) {

      console.error(
        "Admin Dashboard Error:",
        err.message
      );

      setStats(null);
      setLastUpdated(null);
      setError(err.message);

    } finally {

      setLoading(false);

    }

  }, []);

  // Load Dashboard on Page Open

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // ========================================
  // DATABASE STATISTICS CARDS
  // ========================================

  const dashboardStats = [
    [
      "people-fill",
      stats?.total_interns,
      "Total Interns",
      "blue",
      "interns-directory",
    ],
    [
      "person-check-fill",
      stats?.active_interns,
      "Active Interns",
      "green",
      "interns-directory",
    ],
    [
      "hourglass-split",
      stats?.pending_interns,
      "Pending Approval",
      "orange",
      "interns-directory",
    ],
    [
      "person-x-fill",
      stats?.inactive_interns,
      "Inactive Interns",
      "red",
      "interns-directory",
    ],
    [
      "clipboard",
      stats?.total_tasks,
      "Assigned Tasks",
      "blue",
      "tasks-evaluation-hub",
    ],
    [
      "clipboard-check",
      stats?.completed_tasks,
      "Completed Tasks",
      "green",
      "tasks-evaluation-hub",
    ],
    [
      "calendar-check",
      stats?.present_today,
      "Present Today",
      "green",
      "attendance-hub",
    ],
    [
      "diagram-3",
      stats?.total_projects,
      "Project Teams",
      "purple",
      "project-teams",
    ],
    [
      "award",
      stats?.issued_certificates,
      "Issued Certificates",
      "blue",
      "completion-certificates",
    ],
  ];

  // ========================================
  // CALCULATE TASK PROGRESS
  // ========================================

  const taskProgress =
    stats?.total_tasks > 0
      ? Math.round(
          (stats.completed_tasks /
            stats.total_tasks) *
            100
        )
      : 0;

  // ========================================
  // SEARCH AND CATEGORY FILTER
  // ========================================

  const filteredModules = modules.filter(
    (module) => {

      const matchCategory =
        category === "All Modules" ||
        module.category === category;

      const matchSearch = module.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      return matchCategory && matchSearch;

    }
  );

  return (
    <div className="mr-admin-page">

      <div className="mr-admin-container">

        {/* ==================================
            HERO SECTION
        ================================== */}

        <section className="mr-admin-hero">

          <div>

            <span className="mr-admin-label">
              <i className="bi bi-shield-check" />

              ADMINISTRATION PORTAL
            </span>

            <h1>
              Admin <span>Dashboard</span>
            </h1>

            <h4 className="mr-admin-welcome">
              Welcome back, {adminName}!
            </h4>

            <p>
              Manage the complete internship lifecycle,
              from candidate recruitment to internship
              completion.
            </p>

          </div>

          <div className="mr-admin-hero-icon">
            <i className="bi bi-shield-lock" />
          </div>

        </section>

        {/* ==================================
            DATABASE OVERVIEW HEADING
        ================================== */}

        <div className="mr-db-heading">

          <div>

            <h2>Database Overview</h2>

            <p>
              Live internship statistics from Supabase.
            </p>

          </div>

          <button
            type="button"
            className="mr-db-refresh"
            onClick={fetchDashboard}
            disabled={loading}
          >
            <i className="bi bi-arrow-clockwise" />

            {loading ? "Loading..." : "Refresh Data"}

          </button>

        </div>

        {/* ==================================
            DATABASE CONNECTION STATUS
        ================================== */}

        <div className="mr-db-connection">

          <span
            className={
              error
                ? "mr-db-offline"
                : loading
                ? "mr-db-loading"
                : "mr-db-online"
            }
          >

            <i
              className={
                error
                  ? "bi bi-exclamation-circle"
                  : loading
                  ? "bi bi-arrow-repeat"
                  : "bi bi-check-circle-fill"
              }
            />

            {error
              ? "Database Error"
              : loading
              ? "Connecting..."
              : "Supabase Connected"}

          </span>

          {lastUpdated && (

            <small>

              Last updated:{" "}

              {lastUpdated.toLocaleTimeString(
                "en-IN",
                {
                  timeZone: "Asia/Kolkata",
                }
              )}

            </small>

          )}

        </div>

        {/* ==================================
            ERROR MESSAGE
        ================================== */}

        {error && (

          <div
            className="alert alert-danger"
            role="alert"
          >

            <i className="bi bi-exclamation-circle" />

            {" "}{error}

          </div>

        )}

        {/* ==================================
            LIVE DATABASE STATISTICS
        ================================== */}

        <div className="mr-admin-stats mr-db-stats">

          {dashboardStats.map(
            ([icon, number, label, color, path]) => (

              <Link
                to={`/admin/modules/${path}`}
                className="mr-admin-stat mr-db-stat-link"
                key={label}
              >

                <div
                  className={`mr-admin-stat-icon mr-db-icon-${color}`}
                >

                  <i className={`bi bi-${icon}`} />

                </div>

                <div>

                  <h2>

                    {loading
                      ? "..."
                      : number ?? "—"}

                  </h2>

                  <p>{label}</p>

                </div>

              </Link>

            )
          )}

        </div>

        {/* ==================================
            TASK COMPLETION PROGRESS
        ================================== */}

        {stats && !loading && (

          <section className="mr-db-progress-card">

            <div className="mr-db-progress-heading">

              <h3>
                <i className="bi bi-clipboard-check" />

                Task Completion Progress
              </h3>

              <strong>

                {stats.total_tasks
                  ? `${taskProgress}%`
                  : "No tasks"}

              </strong>

            </div>

            <div
              className="mr-db-progress"
              role="progressbar"
              aria-label="Task completion"
              aria-valuenow={taskProgress}
              aria-valuemin={0}
              aria-valuemax={100}
            >

              <div
                style={{
                  width: `${taskProgress}%`,
                }}
              />

            </div>

            <p>
              {stats.completed_tasks} of{" "}
              {stats.total_tasks} tasks completed.
            </p>

          </section>

        )}

        {/* ==================================
            ADMIN MODULE STATISTICS
        ================================== */}

        <div className="mr-admin-stats">

          {[
            [
              "grid",
              modules.length,
              "Total Modules",
            ],
            [
              "people",
              modules.filter(
                (m) =>
                  m.category === "Recruitment"
              ).length,
              "Dashboard & Recruitment",
            ],
            [
              "mortarboard",
              modules.filter(
                (m) =>
                  m.category === "Intern Management"
              ).length,
              "Intern Management",
            ],
          ].map(([icon, number, label]) => (

            <div
              className="mr-admin-stat"
              key={label}
            >

              <div className="mr-admin-stat-icon">

                <i className={`bi bi-${icon}`} />

              </div>

              <div>

                <h2>{number}</h2>

                <p>{label}</p>

              </div>

            </div>

          ))}

        </div>

        {/* ==================================
            SEARCH AND FILTERS
        ================================== */}

        <div className="mr-admin-toolbar">

          {/* Category Filters */}

          <div className="mr-admin-tabs">

            {[
              "All Modules",
              "Recruitment",
              "Intern Management",
            ].map((item) => (

              <button
                type="button"
                key={item}
                className={
                  category === item
                    ? "mr-tab-active"
                    : ""
                }
                onClick={() => setCategory(item)}
              >

                {item}

              </button>

            ))}

          </div>

          {/* Search Box */}

          <div className="mr-admin-search">

            <i className="bi bi-search" />

            <input
              type="search"
              aria-label="Search modules"
              placeholder="Search modules..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

        </div>

        {/* ==================================
            ALL 13 ADMIN MODULE CARDS
        ================================== */}

        <div className="mr-admin-grid">

          {filteredModules.map((module) => {

            const number = String(
              modules.indexOf(module) + 1
            ).padStart(2, "0");

            return (

              <article
                className="mr-admin-card"
                key={module.path}
              >

                {/* Card Icon and Number */}

                <div className="mr-admin-card-top">

                  <div className="mr-admin-stat-icon">

                    <i className={`bi bi-${module.icon}`} />

                  </div>

                  <span>{number}</span>

                </div>

                {/* Module Category */}

                <small>{module.category}</small>

                {/* Module Title */}

                <h3>{module.title}</h3>

                {/* Module Description */}

                <p>{module.description}</p>

                {/* Module Features */}

                <ul>

                  {module.features.map((feature) => (

                    <li key={feature}>

                      <i className="bi bi-check2-circle" />

                      {feature}

                    </li>

                  ))}

                </ul>

                {/* View Details Button */}

                <Link
                  to={`/admin/modules/${module.path}`}
                  className="mr-admin-detail-btn"
                >

                  View Details

                  <i className="bi bi-arrow-right" />

                </Link>

              </article>

            );

          })}

        </div>

        {/* ==================================
            EMPTY SEARCH RESULT
        ================================== */}

        {filteredModules.length === 0 && (

          <div className="mr-admin-empty">

            <i className="bi bi-search" />

            <h3>No Modules Found</h3>

            <p>
              Try searching for another module.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}
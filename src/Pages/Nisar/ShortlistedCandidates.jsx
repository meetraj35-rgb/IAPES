import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";

import CandidateSidebar from "../../Components/CandidateSidebar";

import supabase from "../../config/supabase";

import "../../Style/Nisar/ShortlistedCandidates.css";

// ==========================================
// DATE FORMAT
// ==========================================

function formatDate(value) {
  if (!value) return "Not specified";

  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

// ==========================================
// SHORTLISTED CANDIDATES
// ==========================================

export default function ShortlistedCandidates() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [refresh, setRefresh] = useState(0);

  const authVersion = useRef(0);

  // ========================================
  // AUTHENTICATION
  // ========================================

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange(
      (event) => {
        if (
          event === "SIGNED_IN" ||
          event === "SIGNED_OUT" ||
          event === "USER_UPDATED"
        ) {
          authVersion.current += 1;

          setApplications([]);
          setLoggedIn(false);
          setLoading(true);
          setRefresh((value) => value + 1);
        }
      }
    );

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  // ========================================
  // FETCH APPLICATIONS
  // ========================================

  useEffect(() => {
    let cancelled = false;

    const version = authVersion.current;

    const isCurrent = () =>
      !cancelled && version === authVersion.current;

    async function fetchCandidates() {
      setLoading(true);
      setError("");

      try {
        const {
          data: authData,
          error: authError,
        } = await supabase.auth.getUser();

        if (!isCurrent()) return;

        if (!authData?.user) {
          setLoggedIn(false);
          setApplications([]);
          return;
        }

        if (authError) throw authError;

        setLoggedIn(true);

        const { data, error } = await supabase.rpc(
          "get_my_candidate_applications"
        );

        if (error) throw error;

        if (isCurrent()) {
          setApplications(data || []);
        }

      } catch (err) {
        if (isCurrent()) {
          setApplications([]);

          setError(
            err.message || "Unable to load applications."
          );
        }

      } finally {
        if (isCurrent()) {
          setLoading(false);
        }
      }
    }

    fetchCandidates();

    return () => {
      cancelled = true;
    };
  }, [refresh]);

  // ========================================
  // FILTER SHORTLISTED APPLICATIONS
  // ========================================

  const shortlisted = applications.filter(
    (item) =>
      String(item.status || "")
        .trim()
        .toLowerCase() === "shortlisted"
  );

  const selectedCount = applications.filter(
    (item) =>
      String(item.status || "")
        .trim()
        .toLowerCase() === "selected"
  ).length;

  const appliedCount = applications.filter(
    (item) =>
      String(item.status || "")
        .trim()
        .toLowerCase() === "applied"
  ).length;

  // ========================================
  // SEARCH
  // ========================================

  const filteredCandidates = shortlisted.filter(
    (item) =>
      [
        item.name,
        item.reference,
        item.college,
        item.course,
        item.domain,
      ].some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(search.trim().toLowerCase())
      )
  );

  // ========================================
  // STATISTICS
  // ========================================

  const statistics = [
    [
      "people",
      "Total Applications",
      applications.length,
    ],
    [
      "hourglass-split",
      "Applied",
      appliedCount,
    ],
    [
      "person-check",
      "Shortlisted",
      shortlisted.length,
    ],
    [
      "trophy",
      "Selected",
      selectedCount,
    ],
  ];

  return (
    <div className="nsc-page">

      <div className="nsc-layout">

        {/* Candidate Sidebar */}

        <aside className="nsc-sidebar">
          <CandidateSidebar />
        </aside>

        <main className="nsc-content">

          {/* Hero Section */}

          <section className="nsc-hero">

            <div>
              <span>CANDIDATE PORTAL</span>

              <h1>Shortlisted Candidates</h1>

              <p>
                View your shortlisted internship
                applications and recruitment progress.
              </p>
            </div>

            <i className="bi bi-person-check-fill" />

          </section>

          {/* Loading State */}

          {loading ? (

            <div className="nsc-empty">

              <i className="bi bi-arrow-repeat" />

              <h3>Loading Applications...</h3>

            </div>

          ) : error ? (

            <div className="nsc-error" role="alert">

              <p>{error}</p>

              <button
                type="button"
                className="nsc-btn"
                onClick={() =>
                  setRefresh((value) => value + 1)
                }
              >
                Try Again
              </button>

            </div>

          ) : !loggedIn ? (

            <div className="nsc-empty">

              <i className="bi bi-shield-lock" />

              <h3>Login Required</h3>

              <p>
                Sign in using your verified email address.
              </p>

              <Link
                to="/intern-login"
                className="nsc-btn"
              >
                Login
              </Link>

            </div>

          ) : (

            <>

              {/* Statistics Cards */}

              <div className="nsc-stats">

                {statistics.map(
                  ([icon, title, value]) => (

                    <article
                      className="nsc-stat"
                      key={title}
                    >

                      <div className="nsc-icon">

                        <i className={`bi bi-${icon}`} />

                      </div>

                      <p>{title}</p>

                      <h2>{value}</h2>

                    </article>

                  )
                )}

              </div>

              {/* Shortlisted Applications Panel */}

              <section className="nsc-panel">

                <div className="nsc-toolbar">

                  <h2>My Shortlisted Applications</h2>

                  <button
                    type="button"
                    className="nsc-btn"
                    onClick={() =>
                      setRefresh((value) => value + 1)
                    }
                  >

                    <i className="bi bi-arrow-clockwise" />

                    Refresh

                  </button>

                </div>

                {/* Search Box */}

                <div className="nsc-search">

                  <i className="bi bi-search" />

                  <input
                    type="search"
                    placeholder="Search shortlisted applications..."
                    aria-label="Search shortlisted applications"
                    value={search}
                    onChange={(event) =>
                      setSearch(event.target.value)
                    }
                  />

                </div>

                <p className="nsc-count">

                  Showing {filteredCandidates.length} of{" "}
                  {shortlisted.length} shortlisted applications.

                </p>

                {/* Candidate Cards */}

                {filteredCandidates.length > 0 ? (

                  <div className="nsc-grid">

                    {filteredCandidates.map((item) => (

                      <article
                        className="nsc-card"
                        key={item.reference}
                      >

                        {/* Profile Header */}

                        <div className="nsc-profile">

                          <div className="nsc-avatar">

                            {item.name
                              ?.charAt(0)
                              .toUpperCase() || "C"}

                          </div>

                          <div>

                            <h3>{item.name}</h3>

                            <p>{item.domain}</p>

                          </div>

                        </div>

                        <span className="nsc-status">

                          <i className="bi bi-check-circle" />

                          Shortlisted

                        </span>

                        {/* Application Details */}

                        <div className="nsc-details">

                          {[
                            [
                              "file-earmark-text",
                              "Application Reference",
                              item.reference,
                            ],
                            [
                              "building",
                              "College",
                              item.college,
                            ],
                            [
                              "mortarboard",
                              "Course",
                              item.course,
                            ],
                            [
                              "laptop",
                              "Internship Domain",
                              item.domain,
                            ],
                            [
                              "calendar-event",
                              "Applied Date",
                              formatDate(item.created_at),
                            ],
                          ].map(([icon, title, value]) => (

                            <div
                              className="nsc-detail"
                              key={title}
                            >

                              <i className={`bi bi-${icon}`} />

                              <div>

                                <small>{title}</small>

                                <strong>
                                  {value || "Not provided"}
                                </strong>

                              </div>

                            </div>

                          ))}

                        </div>

                        {/* Shortlisted Message */}

                        <div className="nsc-message">

                          <i className="bi bi-check-circle-fill" />

                          <p>
                            Your application has been
                            shortlisted. Check your interview
                            schedule for further updates.
                          </p>

                        </div>

                        <Link
                          to="/candidate-module/interviews"
                          className="nsc-btn nsc-full-btn"
                        >

                          View Interview Schedule

                          <i className="bi bi-arrow-right" />

                        </Link>

                      </article>

                    ))}

                  </div>

                ) : (

                  <div className="nsc-empty">

                    <i className="bi bi-person-check" />

                    <h3>No Shortlisted Applications</h3>

                    <p>
                      {shortlisted.length === 0
                        ? "Your shortlisted applications will appear here once your application status is updated by the internship team."
                        : "No shortlisted applications match your search."}
                    </p>

                    <Link
                      to="/candidate-module/dashboard"
                      className="nsc-btn"
                    >

                      <i className="bi bi-arrow-left" />

                      Candidate Dashboard

                    </Link>

                  </div>

                )}

              </section>

            </>

          )}

          {/* Back Button */}

          <Link
            to="/candidate-module"
            className="nsc-btn"
          >

            <i className="bi bi-arrow-left" />

            Back to All Modules

          </Link>

        </main>

      </div>

    </div>
  );
}
import React, { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import CandidateSidebar from "../../Components/CandidateSidebar";

import supabase from "../../config/supabase";

import "../../Style/Nisar/InterviewSchedule.css";

// ==========================================
// DATE FORMAT
// ==========================================

function formatDate(value) {
  if (!value) return "Not scheduled";

  return new Date(`${value}T00:00:00`)
    .toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
}

// ==========================================
// TIME FORMAT
// ==========================================

function formatTime(value) {
  if (!value) return "Not specified";

  const [hours, minutes] = value.split(":");

  const hour = Number(hours);

  const period = hour >= 12 ? "PM" : "AM";

  return `${hour % 12 || 12}:${minutes} ${period} IST`;
}

// ==========================================
// INTERVIEW SCHEDULE COMPONENT
// ==========================================

export default function InterviewSchedule() {

  const [interviews, setInterviews] = useState([]);

  const [loading, setLoading] = useState(true);

  const [loggedIn, setLoggedIn] = useState(false);

  const [error, setError] = useState("");

  const [filter, setFilter] = useState("All");

  const [search, setSearch] = useState("");

  const [refresh, setRefresh] = useState(0);

  // ========================================
  // AUTHENTICATION
  // ========================================

  useEffect(() => {

    const { data } =
      supabase.auth.onAuthStateChange((event) => {

        if (
          event === "SIGNED_IN" ||
          event === "SIGNED_OUT" ||
          event === "USER_UPDATED"
        ) {

          setInterviews([]);

          setLoggedIn(false);

          setLoading(true);

          setRefresh((value) => value + 1);

        }

      });

    return () => {
      data.subscription.unsubscribe();
    };

  }, []);

  // ========================================
  // FETCH INTERVIEW DATA
  // ========================================

  useEffect(() => {

    let cancelled = false;

    async function fetchInterviews() {

      setLoading(true);
      setError("");

      try {

        const {
          data: authData,
          error: authError,
        } = await supabase.auth.getUser();

        if (cancelled) return;

        if (!authData?.user) {

          setLoggedIn(false);

          setInterviews([]);

          return;

        }

        if (authError) throw authError;

        setLoggedIn(true);

        const { data, error } = await supabase.rpc(
          "get_my_candidate_interviews"
        );

        if (error) throw error;

        if (!cancelled) {
          setInterviews(data || []);
        }

      } catch (err) {

        if (!cancelled) {

          setInterviews([]);

          setError(
            err.message || "Unable to load interviews."
          );

        }

      } finally {

        if (!cancelled) {
          setLoading(false);
        }

      }

    }

    fetchInterviews();

    return () => {
      cancelled = true;
    };

  }, [refresh]);

  // ========================================
  // STATISTICS
  // ========================================

  const statistics = [

    [
      "calendar-week",
      "Total Interviews",
      interviews.length,
    ],

    [
      "calendar-event",
      "Scheduled",
      interviews.filter(
        (item) => item.result === "Scheduled"
      ).length,
    ],

    [
      "clipboard-check",
      "Completed",
      interviews.filter(
        (item) =>
          ["Completed", "Selected", "Rejected"]
            .includes(item.result)
      ).length,
    ],

    [
      "person-check",
      "Selected",
      interviews.filter(
        (item) => item.result === "Selected"
      ).length,
    ],

  ];

  // ========================================
  // SEARCH AND FILTER
  // ========================================

  const filteredInterviews = interviews.filter(
    (item) => {

      const matchesSearch = [
        item.reference,
        item.batch_name,
        item.domain,
        item.interviewer,
        item.venue,
      ].some((value) =>

        String(value || "")
          .toLowerCase()
          .includes(search.trim().toLowerCase())

      );

      const matchesFilter =
        filter === "All" ||
        item.result === filter;

      return matchesSearch && matchesFilter;

    }
  );

  // ========================================
  // MAIN PAGE
  // ========================================

  return (

    <div className="nis-page">

      <div className="nis-layout">

        {/* Candidate Sidebar */}

        <aside className="nis-sidebar">

          <CandidateSidebar />

        </aside>

        <main className="nis-content">

          {/* Hero Section */}

          <section className="nis-hero">

            <div>

              <span>CANDIDATE PORTAL</span>

              <h1>Interview Schedule</h1>

              <p>
                View your assigned interviews,
                schedules and recruitment results.
              </p>

            </div>

            <i className="bi bi-calendar-week" />

          </section>

          {/* Loading State */}

          {loading ? (

            <div className="nis-empty">

              <i className="bi bi-arrow-repeat" />

              <h3>Loading Interviews...</h3>

            </div>

          ) : !loggedIn ? (

            <div className="nis-empty">

              <i className="bi bi-shield-lock" />

              <h3>Login Required</h3>

              <p>
                Sign in using your verified email.
              </p>

              <Link
                to="/intern-login"
                className="nis-btn"
              >
                Login
              </Link>

            </div>

          ) : error ? (

            <div className="nis-error" role="alert">

              <p>{error}</p>

              <button
                type="button"
                className="nis-btn"
                onClick={() =>
                  setRefresh((value) => value + 1)
                }
              >
                Try Again
              </button>

            </div>

          ) : (

            <>

              {/* Statistics */}

              <div className="nis-stats">

                {statistics.map(
                  ([icon, title, value]) => (

                    <article
                      className="nis-stat"
                      key={title}
                    >

                      <div className="nis-icon">

                        <i className={`bi bi-${icon}`} />

                      </div>

                      <p>{title}</p>

                      <h2>{value}</h2>

                    </article>

                  )
                )}

              </div>

              {/* Interview Records */}

              <section className="nis-panel">

                <div className="nis-toolbar">

                  <h2>My Interviews</h2>

                  <button
                    type="button"
                    className="nis-btn"
                    onClick={() =>
                      setRefresh((value) => value + 1)
                    }
                  >

                    <i className="bi bi-arrow-clockwise" />

                    Refresh

                  </button>

                </div>

                {/* Search and Filter */}

                <div className="nis-filters">

                  <div className="nis-search">

                    <i className="bi bi-search" />

                    <input
                      type="search"
                      placeholder="Search interviews..."
                      aria-label="Search interviews"
                      value={search}
                      onChange={(event) =>
                        setSearch(event.target.value)
                      }
                    />

                  </div>

                  <select
                    value={filter}
                    aria-label="Filter interview result"
                    onChange={(event) =>
                      setFilter(event.target.value)
                    }
                  >

                    <option value="All">
                      All Status
                    </option>

                    {[
                      ...new Set([
                        "Scheduled",
                        "Completed",
                        "Selected",
                        "Rejected",
                        ...interviews
                          .map((item) => item.result)
                          .filter(Boolean),
                      ]),
                    ].map((status) => (

                      <option
                        key={status}
                        value={status}
                      >
                        {status}
                      </option>

                    ))}

                  </select>

                </div>

                {/* Interview Cards */}

                {filteredInterviews.length > 0 ? (

                  <div className="nis-grid">

                    {filteredInterviews.map((item) => (

                      <article
                        className="nis-card"
                        key={item.id}
                      >

                        {/* Interview Date */}

                        <div className="nis-card-date">

                          <i className="bi bi-calendar-event" />

                          <h3>
                            {formatDate(item.interview_date)}
                          </h3>

                          <p>
                            {formatTime(item.interview_time)}
                          </p>

                        </div>

                        {/* Interview Details */}

                        <div className="nis-card-body">

                          <h3>{item.batch_name}</h3>

                          <span
                            className={
                              `nis-status nis-${
                                (item.result || "pending")
                                  .toLowerCase()
                              }`
                            }
                          >
                            {item.result || "Pending"}
                          </span>

                          {[
                            [
                              "person",
                              "Candidate",
                              item.candidate_name,
                            ],

                            [
                              "file-earmark-text",
                              "Application",
                              item.reference,
                            ],

                            [
                              "laptop",
                              "Domain",
                              item.domain,
                            ],

                            [
                              "person-badge",
                              "Interviewer",
                              item.interviewer,
                            ],

                            [
                              "camera-video",
                              "Interview Mode",
                              item.mode,
                            ],

                            [
                              "geo-alt",
                              "Venue / Meeting",
                              item.venue,
                            ],

                          ].map(([icon, title, value]) => (

                            <div
                              className="nis-detail"
                              key={title}
                            >

                              <i className={`bi bi-${icon}`} />

                              <div>

                                <small>{title}</small>

                                <strong>
                                  {value || "Not specified"}
                                </strong>

                              </div>

                            </div>

                          ))}

                          {/* Interview Instructions */}

                          <div className="nis-instructions">

                            <h4>

                              <i className="bi bi-info-circle" />

                              {" "}Interview Instructions

                            </h4>

                            <p>
                              {item.instructions ||
                                "No additional instructions."}
                            </p>

                          </div>

                        </div>

                      </article>

                    ))}

                  </div>

                ) : (

                  <div className="nis-empty">

                    <i className="bi bi-calendar-x" />

                    <h3>No Interviews Found</h3>

                    <p>
                      {interviews.length === 0
                        ? "Your interview schedule will appear here once assigned by the internship team."
                        : "No interviews match your search or filter."}
                    </p>

                    <Link
                      to="/candidate-module/dashboard"
                      className="nis-btn"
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
            className="nis-btn"
          >

            <i className="bi bi-arrow-left" />

            Back to All Modules

          </Link>

        </main>

      </div>

    </div>

  );

}
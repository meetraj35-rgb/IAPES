import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import CandidateSidebar from "../../Components/CandidateSidebar";
import supabase from "../../config/supabase";

import "../../Style/Nisar/SelectionStatus.css";

// ========================================
// STATUS INFORMATION
// ========================================

function getStatusInfo(status) {
  switch (String(status || "").toLowerCase()) {
    case "applied":
      return {
        icon: "file-earmark-check",
        color: "blue",
        message:
          "Your application has been submitted successfully.",
      };

    case "shortlisted":
      return {
        icon: "person-check",
        color: "green",
        message:
          "Your application has been shortlisted.",
      };

    case "interview scheduled":
      return {
        icon: "calendar-event",
        color: "yellow",
        message:
          "Check Interview Schedule for further details.",
      };

    case "selected":
      return {
        icon: "trophy",
        color: "green",
        message:
          "Congratulations! Your application has been selected.",
      };

    case "rejected":
      return {
        icon: "x-circle",
        color: "red",
        message:
          "Your application has not been selected.",
      };

    default:
      return {
        icon: "hourglass-split",
        color: "yellow",
        message:
          "Please check your application status for updates.",
      };
  }
}

function formatDate(value) {
  if (!value) return "Not specified";

  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

// ========================================
// SELECTION STATUS COMPONENT
// ========================================

export default function SelectionStatus() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [selected, setSelected] = useState("");

  // Authentication changes

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange(
      (event) => {
        if (
          event === "SIGNED_IN" ||
          event === "SIGNED_OUT" ||
          event === "USER_UPDATED"
        ) {
          setApplications([]);
          setSelected("");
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

  // Fetch candidate applications

  useEffect(() => {
    let cancelled = false;

    async function fetchStatus() {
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
          setApplications([]);
          return;
        }

        if (authError) throw authError;

        setLoggedIn(true);

        const { data, error } = await supabase.rpc(
          "get_my_candidate_applications"
        );

        if (error) throw error;

        if (cancelled) return;

        const records = data || [];

        setApplications(records);

        setSelected((previous) =>
          records.some(
            (item) => item.reference === previous
          )
            ? previous
            : records[0]?.reference || ""
        );

      } catch (err) {
        if (!cancelled) {
          setApplications([]);
          setError(
            err.message || "Unable to load selection status."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchStatus();

    return () => {
      cancelled = true;
    };
  }, [refresh]);

  const application = applications.find(
    (item) => item.reference === selected
  );

  const statusInfo = getStatusInfo(application?.status);

  const countStatus = (status) =>
    applications.filter(
      (item) =>
        String(item.status).toLowerCase() === status
    ).length;

  const stats = [
    [
      "files",
      "Total Applications",
      applications.length,
    ],
    [
      "person-check",
      "Shortlisted",
      countStatus("shortlisted"),
    ],
    [
      "trophy",
      "Selected",
      countStatus("selected"),
    ],
    [
      "x-circle",
      "Rejected",
      countStatus("rejected"),
    ],
  ];

  return (
    <div className="nss-page">

      <div className="nss-layout">

        {/* Candidate Sidebar */}

        <aside className="nss-sidebar">
          <CandidateSidebar />
        </aside>

        <main className="nss-content">

          {/* Hero Section */}

          <section className="nss-hero">

            <div>
              <span>CANDIDATE PORTAL</span>

              <h1>Selection Status</h1>

              <p>
                Track your internship application
                and selection progress.
              </p>
            </div>

            <i className="bi bi-person-check-fill" />

          </section>

          {/* Loading */}

          {loading ? (

            <div className="nss-empty">

              <i className="bi bi-arrow-repeat" />

              <h3>Loading Selection Status...</h3>

            </div>

          ) : error ? (

            <div className="nss-error" role="alert">

              <p>{error}</p>

              <button
                type="button"
                className="nss-btn"
                onClick={() =>
                  setRefresh((value) => value + 1)
                }
              >
                Try Again
              </button>

            </div>

          ) : !loggedIn ? (

            <div className="nss-empty">

              <i className="bi bi-shield-lock" />

              <h3>Login Required</h3>

              <p>
                Sign in using your verified email.
              </p>

              <Link
                to="/intern-login"
                className="nss-btn"
              >
                Login
              </Link>

            </div>

          ) : (

            <>

              {/* Statistics */}

              <div className="nss-stats">

                {stats.map(([icon, title, value]) => (

                  <article
                    className="nss-stat"
                    key={title}
                  >

                    <div className="nss-icon">

                      <i className={`bi bi-${icon}`} />

                    </div>

                    <p>{title}</p>

                    <h2>{value}</h2>

                  </article>

                ))}

              </div>

              {/* Select Application */}

              <section className="nss-panel">

                <div className="nss-toolbar">

                  <h2>My Selection Status</h2>

                  <button
                    type="button"
                    className="nss-btn"
                    onClick={() =>
                      setRefresh((value) => value + 1)
                    }
                  >

                    <i className="bi bi-arrow-clockwise" />

                    Refresh

                  </button>

                </div>

                {applications.length > 0 ? (

                  <>

                    <label className="nss-field">

                      Select Application

                      <select
                        value={selected}
                        onChange={(event) =>
                          setSelected(event.target.value)
                        }
                      >

                        {applications.map((item) => (

                          <option
                            key={item.reference}
                            value={item.reference}
                          >

                            {item.reference} — {item.domain}

                          </option>

                        ))}

                      </select>

                    </label>

                    {application && (

                      <>

                        {/* Current Status Card */}

                        <div
                          className={`nss-result nss-${statusInfo.color}`}
                        >

                          <i
                            className={`bi bi-${statusInfo.icon}`}
                          />

                          <span>Current Application Status</span>

                          <h2>{application.status || "Unknown"}</h2>

                          <p>{statusInfo.message}</p>

                        </div>

                        {/* Application Details */}

                        <h2 className="nss-details-title">
                          Application Details
                        </h2>

                        <div className="nss-details">

                          {[
                            [
                              "Candidate Name",
                              application.name,
                            ],
                            [
                              "Application Reference",
                              application.reference,
                            ],
                            [
                              "College",
                              application.college,
                            ],
                            [
                              "Course",
                              application.course,
                            ],
                            [
                              "Internship Domain",
                              application.domain,
                            ],
                            [
                              "Applied Date",
                              formatDate(
                                application.created_at
                              ),
                            ],
                            [
                              "Preferred Start Date",
                              formatDate(
                                application.preferred_start_date
                              ),
                            ],
                            [
                              "Selection Status",
                              application.status,
                            ],
                          ].map(([title, value]) => (

                            <div
                              className="nss-detail"
                              key={title}
                            >

                              <span>{title}</span>

                              <strong>
                                {value || "Not provided"}
                              </strong>

                            </div>

                          ))}

                        </div>

                      </>

                    )}

                  </>

                ) : (

                  <div className="nss-empty">

                    <i className="bi bi-folder2-open" />

                    <h3>No Applications Found</h3>

                    <p>
                      Submit your internship application
                      to track its status.
                    </p>

                    <Link
                      to="/apply-now"
                      className="nss-btn"
                    >
                      Apply Now
                    </Link>

                  </div>

                )}

              </section>

            </>

          )}

          {/* Back Button */}

          <Link
            to="/candidate-module"
            className="nss-btn"
          >

            <i className="bi bi-arrow-left" />

            Back to All Modules

          </Link>

        </main>

      </div>

    </div>
  );
}
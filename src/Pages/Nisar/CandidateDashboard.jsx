import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import supabase from "../../config/supabase";

import "../../Style/Nisar/CandidateDashboard.css";

export default function CandidateDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  // ======================================
  // AUTH SESSION
  // ======================================

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange(
      (event) => {
        if (
          event === "SIGNED_IN" ||
          event === "SIGNED_OUT" ||
          event === "USER_UPDATED"
        ) {
          setApplications([]);
          setLoading(true);
          setRefresh((value) => value + 1);
        }
      }
    );

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  // ======================================
  // FETCH CANDIDATE APPLICATIONS
  // ======================================

  useEffect(() => {
    let cancelled = false;

    async function fetchApplications() {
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

        if (!cancelled) {
          setApplications(data || []);
        }
      } catch (err) {
        if (!cancelled) {
          setApplications([]);
          setError(
            err.message || "Unable to load applications."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchApplications();

    return () => {
      cancelled = true;
    };
  }, [refresh]);

  // ======================================
  // FORMAT APPLICATION DATE
  // ======================================

  function formatDate(value) {
    if (!value) return "Not specified";

    return new Date(value).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      }
    );
  }

  const latest = applications[0];

  const stats = [
    {
      icon: "file-earmark-text",
      title: "Applications",
      value: applications.length,
    },
    {
      icon: "clipboard-check",
      title: "Latest Status",
      value: latest?.status || "—",
    },
    {
      icon: "laptop",
      title: "Internship Domain",
      value: latest?.domain || "—",
    },
    {
      icon: "calendar-event",
      title: "Preferred Start Date",
      value: formatDate(latest?.preferred_start_date),
    },
  ];

  return (
    <div className="ncd-page">

      {/* Hero Section */}

      <section className="ncd-hero">

        <div>
          <span>CANDIDATE PORTAL</span>

          <h1>Candidate Dashboard</h1>

          <p>
            Track your internship applications
            and recruitment progress.
          </p>
        </div>

        <i className="bi bi-person-vcard" />

      </section>

      {/* Loading */}

      {loading ? (
        <div className="ncd-empty">
          <i className="bi bi-arrow-repeat" />
          <h3>Loading Dashboard...</h3>
        </div>
      ) : !loggedIn ? (

        <div className="ncd-empty">

          <i className="bi bi-shield-lock" />

          <h3>Verified Login Required</h3>

          <p>
            Sign in using the verified email address
            associated with your application.
          </p>

          <Link
            to="/intern-login"
            className="ncd-button"
          >
            Login
          </Link>

        </div>

      ) : error ? (

        <div className="ncd-error" role="alert">

          <p>{error}</p>

          <button
            className="ncd-button"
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

          <div className="ncd-stats">

            {stats.map((item) => (

              <article
                className="ncd-stat-card"
                key={item.title}
              >

                <div className="ncd-icon">

                  <i className={`bi bi-${item.icon}`} />

                </div>

                <p>{item.title}</p>

                <h3>{item.value}</h3>

              </article>

            ))}

          </div>

          {/* Applications Panel */}

          <section className="ncd-panel">

            <div className="ncd-toolbar">

              <div>

                <h2>My Applications</h2>

                <p>
                  Your latest internship application records.
                </p>

              </div>

              <button
                type="button"
                className="ncd-button"
                onClick={() =>
                  setRefresh((value) => value + 1)
                }
              >
                <i className="bi bi-arrow-clockwise" />
                Refresh
              </button>

            </div>

            {applications.length === 0 ? (

              <div className="ncd-empty">

                <i className="bi bi-folder2-open" />

                <h3>No Applications Found</h3>

                <p>
                  Submit an application using your
                  verified email address.
                </p>

                <Link
                  to="/apply-now"
                  className="ncd-button"
                >
                  Apply Now
                </Link>

              </div>

            ) : (

              <div className="ncd-table-wrap">

                <table className="ncd-table">

                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>Name</th>
                      <th>College</th>
                      <th>Domain</th>
                      <th>Applied Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    {applications.map((item, index) => (

                      <tr
                        key={`${item.reference}-${index}`}
                      >

                        <td>{item.reference}</td>

                        <td>{item.name}</td>

                        <td>{item.college}</td>

                        <td>{item.domain}</td>

                        <td>
                          {formatDate(item.created_at)}
                        </td>

                        <td>

                          <span className="ncd-status">
                            {item.status}
                          </span>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </section>

        </>

      )}

    </div>
  );
}
import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";

import supabase from "../../config/supabase";

import "../../Style/Nisar/ApplicantRecords.css";

const formatDate = (value) => {
  if (!value) return "Not specified";

  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
};

export default function ApplicantRecords() {
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selected, setSelected] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  const dialogRef = useRef(null);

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
          setRecords([]);
          setSelected(null);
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

  // ======================================
  // FETCH APPLICANT RECORDS
  // ======================================

  useEffect(() => {
    let cancelled = false;

    async function fetchRecords() {
      setLoading(true);
      setError("");

      try {
        const { data: authData, error: authError } =
          await supabase.auth.getUser();

        if (cancelled) return;

        if (!authData?.user) {
          setLoggedIn(false);
          setRecords([]);
          return;
        }

        if (authError) throw authError;

        setLoggedIn(true);

        const { data, error } = await supabase.rpc(
          "get_my_candidate_applications"
        );

        if (error) throw error;

        if (!cancelled) {
          setRecords(data || []);
        }
      } catch (err) {
        if (!cancelled) {
          setRecords([]);
          setError(
            err.message || "Unable to load records."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchRecords();

    return () => {
      cancelled = true;
    };
  }, [refresh]);

  // ======================================
  // SEARCH AND STATUS FILTER
  // ======================================

  const statuses = [
    "All",
    ...new Set(
      records.map((item) => item.status).filter(Boolean)
    ),
  ];

  const filteredRecords = records.filter((item) => {
    const matchSearch = [
      item.reference,
      item.name,
      item.college,
      item.course,
      item.domain,
    ].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    );

    const matchStatus =
      status === "All" || item.status === status;

    return matchSearch && matchStatus;
  });

  // ======================================
  // APPLICATION DETAILS POPUP
  // ======================================

  useEffect(() => {
    if (selected && dialogRef.current) {
      if (!dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    }
  }, [selected]);

  function closePopup() {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }

    setSelected(null);
  }

  // ======================================
  // MAIN PAGE
  // ======================================

  return (
    <main className="nar-page">

      {/* Hero Section */}

      <section className="nar-hero">

        <div>
          <span>CANDIDATE PORTAL</span>

          <h1>Applicant Records</h1>

          <p>
            View and track your submitted internship
            applications.
          </p>
        </div>

        <i className="bi bi-folder2-open" />

      </section>

      {/* Loading State */}

      {loading ? (

        <div className="nar-empty">
          <i className="bi bi-arrow-repeat" />
          <h3>Loading Records...</h3>
        </div>

      ) : !loggedIn ? (

        <div className="nar-empty">

          <i className="bi bi-shield-lock" />

          <h3>Login Required</h3>

          <p>
            Sign in using your verified email address.
          </p>

          <Link
            to="/intern-login"
            className="nar-btn"
          >
            Login
          </Link>

        </div>

      ) : error ? (

        <div className="nar-error" role="alert">

          <p>{error}</p>

          <button
            type="button"
            className="nar-btn"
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

          <div className="nar-stats">

            {[
              ["files", "Applications Loaded", records.length],

              [
                "clipboard-check",
                "Latest Status",
                records[0]?.status || "—",
              ],

              [
                "laptop",
                "Internship Domain",
                records[0]?.domain || "—",
              ],

            ].map(([icon, title, value]) => (

              <article className="nar-stat" key={title}>

                <i className={`bi bi-${icon}`} />

                <p>{title}</p>

                <h2>{value}</h2>

              </article>

            ))}

          </div>

          {/* Records Panel */}

          <section className="nar-panel">

            <div className="nar-toolbar">

              <h2>My Applicant Records</h2>

              <button
                type="button"
                className="nar-btn"
                onClick={() =>
                  setRefresh((value) => value + 1)
                }
              >
                <i className="bi bi-arrow-clockwise" />
                Refresh
              </button>

            </div>

            {/* Search and Filter */}

            <div className="nar-filters">

              <div className="nar-search">

                <i className="bi bi-search" />

                <input
                  type="search"
                  placeholder="Search applications..."
                  aria-label="Search applications"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />

              </div>

              <select
                value={status}
                aria-label="Filter application status"
                onChange={(event) =>
                  setStatus(event.target.value)
                }
              >

                {statuses.map((item) => (

                  <option key={item} value={item}>
                    {item === "All" ? "All Status" : item}
                  </option>

                ))}

              </select>

            </div>

            <p className="nar-count">

              Showing {filteredRecords.length} of{" "}
              {records.length} loaded applications.

            </p>

            {/* Records Table */}

            {filteredRecords.length > 0 ? (

              <div className="nar-table-wrap">

                <table className="nar-table">

                  <thead>

                    <tr>
                      <th>No.</th>
                      <th>Reference</th>
                      <th>Candidate Name</th>
                      <th>College</th>
                      <th>Domain</th>
                      <th>Applied Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>

                  </thead>

                  <tbody>

                    {filteredRecords.map((item, index) => (

                      <tr key={item.reference}>

                        <td>{index + 1}</td>

                        <td>{item.reference}</td>

                        <td>{item.name}</td>

                        <td>{item.college}</td>

                        <td>{item.domain}</td>

                        <td>
                          {formatDate(item.created_at)}
                        </td>

                        <td>

                          <span className="nar-status">
                            {item.status}
                          </span>

                        </td>

                        <td>

                          <button
                            type="button"
                            className="nar-eye"
                            title="View application"
                            aria-label="View application details"
                            onClick={() => setSelected(item)}
                          >
                            <i className="bi bi-eye-fill" />
                          </button>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            ) : (

              <div className="nar-empty">

                <i className="bi bi-folder2-open" />

                <h3>No Records Found</h3>

                <p>
                  {records.length === 0
                    ? "Submit an internship application first."
                    : "Try changing your search or filter."}
                </p>

                {records.length === 0 && (

                  <Link
                    to="/apply-now"
                    className="nar-btn"
                  >
                    Apply Now
                  </Link>

                )}

              </div>

            )}

          </section>

        </>

      )}

      {/* Application Details Dialog */}

      {selected && (

        <dialog
          ref={dialogRef}
          className="nar-dialog"
          aria-labelledby="nar-dialog-title"
          onCancel={(event) => {
            event.preventDefault();
            closePopup();
          }}
        >

          <div className="nar-dialog-header">

            <h2 id="nar-dialog-title">
              Application Details
            </h2>

            <button
              type="button"
              className="nar-eye"
              aria-label="Close application details"
              onClick={closePopup}
            >
              <i className="bi bi-x-lg" />
            </button>

          </div>

          <div className="nar-dialog-body">

            {[
              ["Application Reference", selected.reference],
              ["Candidate Name", selected.name],
              ["College Name", selected.college],
              ["Course", selected.course],
              ["Internship Domain", selected.domain],
              [
                "Preferred Start Date",
                formatDate(selected.preferred_start_date),
              ],
              [
                "Applied Date",
                formatDate(selected.created_at),
              ],
              ["Application Status", selected.status],

            ].map(([label, value]) => (

              <div className="nar-field" key={label}>

                <span>{label}</span>

                <strong>
                  {value || "Not provided"}
                </strong>

              </div>

            ))}

          </div>

          <div className="nar-dialog-footer">

            <button
              type="button"
              className="nar-btn"
              onClick={closePopup}
            >
              Close
            </button>

          </div>

        </dialog>

      )}

    </main>
  );
}
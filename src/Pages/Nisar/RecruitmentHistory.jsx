import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";

import CandidateSidebar from "../../Components/CandidateSidebar";
import supabase from "../../config/supabase";

import "../../Style/Nisar/RecruitmentHistory.css";

// ==========================================
// DATE FORMAT
// ==========================================

function formatDate(value) {
  if (!value) return "Not specified";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not specified";
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

// ==========================================
// RECRUITMENT HISTORY
// ==========================================

export default function RecruitmentHistory() {
  const [applications, setApplications] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [offers, setOffers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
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
          setDocuments([]);
          setInterviews([]);
          setOffers([]);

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
  // FETCH DATABASE RECORDS
  // ========================================

  useEffect(() => {
    let cancelled = false;

    const version = authVersion.current;

    const isCurrent = () =>
      !cancelled && version === authVersion.current;

    async function fetchHistory() {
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
          return;
        }

        if (authError) throw authError;

        setLoggedIn(true);

        const results = await Promise.all([
          supabase.rpc(
            "get_my_candidate_applications"
          ),

          supabase.rpc(
            "get_my_candidate_interviews"
          ),

          supabase.rpc(
            "get_my_candidate_offer_letters"
          ),

          supabase.rpc(
            "get_my_document_applications"
          ),

          supabase
            .from("candidate_documents")
            .select(
              "id, application_id, document_type, file_name, status, uploaded_at"
            )
            .eq("uploaded_by", authData.user.id)
            .order("uploaded_at", {
              ascending: false,
            }),
        ]);

        for (const result of results) {
          if (result.error) {
            throw result.error;
          }
        }

        if (!isCurrent()) return;

        const applicationMap = new Map(
          (results[3].data || []).map((item) => [
            item.id,
            item.reference,
          ])
        );

        const documentRecords = (
          results[4].data || []
        ).map((item) => ({
          ...item,
          reference:
            applicationMap.get(item.application_id) || "",
        }));

        setApplications(results[0].data || []);
        setInterviews(results[1].data || []);
        setOffers(results[2].data || []);
        setDocuments(documentRecords);

      } catch (err) {
        if (isCurrent()) {
          setApplications([]);
          setDocuments([]);
          setInterviews([]);
          setOffers([]);

          setError(
            err.message || "Unable to load recruitment history."
          );
        }
      } finally {
        if (isCurrent()) {
          setLoading(false);
        }
      }
    }

    fetchHistory();

    return () => {
      cancelled = true;
    };
  }, [refresh]);

  // ========================================
  // BUILD RECRUITMENT TIMELINE
  // ========================================

  const applicationHistory = applications.map((item) => ({
    id: `application-${item.reference}`,
    type: "Application",
    icon: "file-earmark-check",
    title: "Application Submitted",
    description:
      `Internship application for ${item.domain || "Internship"}.`,
    reference: item.reference,
    date: item.created_at,
    status: item.status,
    statusLabel: "Current application status",
    color: "blue",
  }));

  const documentHistory = documents.map((item) => ({
    id: `document-${item.id}`,
    type: "Document",
    icon: "cloud-check",
    title: `${item.document_type} Uploaded`,
    description: item.file_name,
    reference: item.reference,
    date: item.uploaded_at,
    status: item.status,
    statusLabel: "Current verification status",
    color: "yellow",
  }));

  const interviewHistory = interviews.map((item) => ({
    id: `interview-${item.id}`,
    type: "Interview",
    icon: "calendar-event",
    title: "Interview Appointment",
    description:
      `${item.batch_name || "Interview"} — ${
        item.mode || "Mode not specified"
      }`,
    reference: item.reference,
    date: item.interview_date,
    status: item.result,
    statusLabel: "Current interview result",
    color: "purple",
  }));

  const offerHistory = offers.map((item) => ({
    id: `offer-${item.id}`,
    type: "Offer",
    icon: "envelope-check",
    title: "Offer Letter Issued",
    description:
      `${item.position || "Internship"} — ${
        item.organization || "IAPES"
      }`,
    reference: item.reference,
    date: item.issue_date,
    status: item.status,
    statusLabel: "Current offer status",
    color: "green",
  }));

  const history = [
    ...applicationHistory,
    ...documentHistory,
    ...interviewHistory,
    ...offerHistory,
  ].sort(
    (a, b) =>
      new Date(b.date || 0).getTime() -
      new Date(a.date || 0).getTime()
  );

  // ========================================
  // SEARCH AND FILTER
  // ========================================

  const filteredHistory = history.filter((item) => {
    const matchFilter =
      filter === "All" || item.type === filter;

    const matchSearch = [
      item.title,
      item.description,
      item.reference,
      item.status,
      item.type,
    ].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    );

    return matchFilter && matchSearch;
  });

  // ========================================
  // STATISTICS
  // ========================================

  const statistics = [
    ["file-earmark-text", "Applications", applications.length],
    ["folder-check", "Document Uploads", documents.length],
    ["calendar-event", "Interviews", interviews.length],
    ["envelope-paper", "Offer Letters", offers.length],
  ];

  return (
    <div className="nrh-page">

      <div className="nrh-layout">

        {/* Candidate Sidebar */}

        <aside className="nrh-sidebar">
          <CandidateSidebar />
        </aside>

        <main className="nrh-content">

          {/* Hero Section */}

          <section className="nrh-hero">
            <div>
              <span>CANDIDATE PORTAL</span>

              <h1>Recruitment History</h1>

              <p>
                Track your internship application and
                recruitment journey.
              </p>
            </div>

            <i className="bi bi-clock-history" />
          </section>

          {/* Loading */}

          {loading ? (
            <div className="nrh-empty">
              <i className="bi bi-arrow-repeat" />

              <h3>Loading Recruitment History...</h3>
            </div>

          ) : error ? (

            <div className="nrh-error" role="alert">
              <p>{error}</p>

              <button
                type="button"
                className="nrh-btn"
                onClick={() =>
                  setRefresh((value) => value + 1)
                }
              >
                Try Again
              </button>
            </div>

          ) : !loggedIn ? (

            <div className="nrh-empty">
              <i className="bi bi-shield-lock" />

              <h3>Login Required</h3>

              <p>
                Sign in using your verified email address.
              </p>

              <Link
                to="/intern-login"
                className="nrh-btn"
              >
                Login
              </Link>
            </div>

          ) : (

            <>

              {/* Statistics Cards */}

              <div className="nrh-stats">
                {statistics.map(([icon, title, value]) => (
                  <article
                    className="nrh-stat"
                    key={title}
                  >
                    <div className="nrh-icon">
                      <i className={`bi bi-${icon}`} />
                    </div>

                    <p>{title}</p>

                    <h2>{value}</h2>
                  </article>
                ))}
              </div>

              {/* Recruitment Timeline */}

              <section className="nrh-panel">

                <div className="nrh-toolbar">
                  <h2>My Recruitment Timeline</h2>

                  <button
                    type="button"
                    className="nrh-btn"
                    onClick={() =>
                      setRefresh((value) => value + 1)
                    }
                  >
                    <i className="bi bi-arrow-clockwise" />
                    Refresh
                  </button>
                </div>

                {/* Search and Filter */}

                <div className="nrh-filters">

                  <div className="nrh-search">
                    <i className="bi bi-search" />

                    <input
                      type="search"
                      placeholder="Search recruitment history..."
                      aria-label="Search recruitment history"
                      value={search}
                      onChange={(event) =>
                        setSearch(event.target.value)
                      }
                    />
                  </div>

                  <select
                    value={filter}
                    aria-label="Filter recruitment history"
                    onChange={(event) =>
                      setFilter(event.target.value)
                    }
                  >
                    <option value="All">All Activities</option>
                    <option value="Application">Applications</option>
                    <option value="Document">Documents</option>
                    <option value="Interview">Interviews</option>
                    <option value="Offer">Offer Letters</option>
                  </select>

                </div>

                <p className="nrh-count">
                  Showing {filteredHistory.length} of{" "}
                  {history.length} records
                </p>

                {/* Timeline Records */}

                {filteredHistory.length > 0 ? (

                  <div className="nrh-timeline">

                    {filteredHistory.map((item) => (

                      <article
                        className="nrh-event"
                        key={item.id}
                      >

                        <div
                          className={`nrh-event-icon nrh-${item.color}`}
                        >
                          <i className={`bi bi-${item.icon}`} />
                        </div>

                        <div className="nrh-event-card">

                          <div className="nrh-event-header">
                            <span>{item.type}</span>

                            <small>
                              <i className="bi bi-calendar3" />
                              {" "}{formatDate(item.date)}
                            </small>
                          </div>

                          <h3>{item.title}</h3>

                          <p>{item.description}</p>

                          {item.reference && (
                            <div className="nrh-reference">
                              Reference: {item.reference}
                            </div>
                          )}

                          <div className="nrh-event-status">
                            <small>{item.statusLabel}</small>

                            <span className="nrh-status">
                              {item.status || "Not specified"}
                            </span>
                          </div>

                        </div>

                      </article>

                    ))}

                  </div>

                ) : (

                  <div className="nrh-empty">

                    <i className="bi bi-clock-history" />

                    <h3>No Recruitment Records Found</h3>

                    <p>
                      {history.length === 0
                        ? "Your recruitment journey will appear here."
                        : "No records match your search or filter."}
                    </p>

                    <Link
                      to="/candidate-module/dashboard"
                      className="nrh-btn"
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
            className="nrh-btn"
          >
            <i className="bi bi-arrow-left" />

            Back to All Modules
          </Link>

        </main>

      </div>

    </div>
  );
}
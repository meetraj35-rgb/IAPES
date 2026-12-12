
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import { Link } from "react-router-dom";
import supabase from "../../../config/supabase";
import "../../../Style/Meetraj/AdminWorkspace.css";

const statuses = [
  "Submitted",
  "Under Review",
  "Approved",
  "Needs Revision",
];

export default function InternLogbookHub() {

  const [records, setRecords] = useState([]);

  const [search, setSearch] = useState("");

  const [batch, setBatch] = useState("All");

  const [filter, setFilter] = useState("All");

  const [fromDate, setFromDate] = useState("");

  const [toDate, setToDate] = useState("");

  const [selectedLog, setSelectedLog] =
    useState(null);

  const [reviewStatus, setReviewStatus] =
    useState("Submitted");

  const [feedback, setFeedback] = useState("");

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  const reviewRef = useRef(null);


  // =====================================
  // FETCH LOGBOOK RECORDS
  // =====================================

  const fetchData = useCallback(async () => {

    setLoading(true);
    setError("");

    try {

      const { data, error } = await supabase.rpc(

        "get_admin_logbook",

        {
          p_from: null,
          p_to: null,
        }

      );

      if (error) throw error;

      setRecords(data || []);

    } catch (err) {

      setRecords([]);
      setError(err.message);

    } finally {

      setLoading(false);

    }

  }, []);


  useEffect(() => {
    fetchData();
  }, [fetchData]);


  // Automatically Scroll to Review Form

  useEffect(() => {

    if (selectedLog) {

      reviewRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

    }

  }, [selectedLog]);


  // =====================================
  // FILTER LOGBOOK RECORDS
  // =====================================

  const batches = [

    ...new Set(

      records
        .map((record) => record.batch)
        .filter(Boolean)

    ),

  ];


  const filteredRecords = records.filter(
    (record) => {

      const matchesSearch = [

        record.name,
        record.email,
        record.domain,
        record.activity,
        record.learning,

      ].some((value) =>

        String(value || "")
          .toLowerCase()
          .includes(search.trim().toLowerCase())

      );


      const matchesBatch =

        batch === "All" ||
        record.batch === batch;


      const matchesStatus =

        filter === "All" ||
        record.status === filter;


      const matchesFromDate =

        !fromDate ||
        record.date >= fromDate;


      const matchesToDate =

        !toDate ||
        record.date <= toDate;


      return (

        matchesSearch &&
        matchesBatch &&
        matchesStatus &&
        matchesFromDate &&
        matchesToDate

      );

    }
  );


  // =====================================
  // LOGBOOK STATISTICS
  // =====================================

  const totalHours = filteredRecords.reduce(

    (total, record) =>
      total + Number(record.hours || 0),

    0

  );


  const approvedCount = filteredRecords.filter(

    (record) => record.status === "Approved"

  ).length;


  const pendingCount = filteredRecords.filter(

    (record) =>
      record.status === "Submitted" ||
      record.status === "Under Review"

  ).length;


  const revisionCount = filteredRecords.filter(

    (record) => record.status === "Needs Revision"

  ).length;


  const statistics = [

    [
      "journal-text",
      "Total Entries",
      filteredRecords.length,
    ],

    [
      "clock",
      "Working Hours",
      Number(totalHours.toFixed(2)),
    ],

    [
      "check-circle",
      "Approved",
      approvedCount,
    ],

    [
      "hourglass-split",
      "Pending Review",
      pendingCount,
    ],

    [
      "arrow-repeat",
      "Needs Revision",
      revisionCount,
    ],

  ];


  // =====================================
  // OPEN REVIEW FORM
  // =====================================

  function openReview(record) {

    setSelectedLog(record);

    setReviewStatus(
      record.status || "Submitted"
    );

    setFeedback(
      record.feedback || ""
    );

    setMessage("");
    setError("");

  }


  // Close Review

  function closeReview() {

    setSelectedLog(null);

    setFeedback("");

    setReviewStatus("Submitted");

  }


  // =====================================
  // SAVE ADMIN REVIEW
  // =====================================

  async function saveReview(e) {

    e.preventDefault();

    if (!selectedLog || saving) return;

    setError("");
    setMessage("");

    if (
      reviewStatus === "Needs Revision" &&
      !feedback.trim()
    ) {

      setError(
        "Please enter feedback for revision."
      );

      return;

    }

    setSaving(true);

    try {

      const { error } = await supabase.rpc(

        "save_admin_logbook_review",

        {

          p_log_id: selectedLog.id,

          p_status: reviewStatus,

          p_feedback: feedback.trim(),

        }

      );

      if (error) throw error;

      closeReview();

      await fetchData();

      setMessage(
        "Logbook review saved successfully."
      );

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }


  // =====================================
  // RESET FILTERS
  // =====================================

  function resetFilters() {

    setSearch("");

    setBatch("All");

    setFilter("All");

    setFromDate("");

    setToDate("");

  }


  // =====================================
  // EXPORT CSV REPORT
  // =====================================

  function exportCSV() {

    if (!filteredRecords.length) {

      setError("No logbook entries to export.");

      return;

    }


    function csvValue(value) {

      let text = String(value ?? "");

      // Prevent spreadsheet formula injection

      if (/^[\s]*[=+\-@]|^[\t\r\n]/.test(text)) {

        text = "'" + text;

      }

      return `"${text.replace(/"/g, '""')}"`;

    }


    const headers = [

      "Intern Name",
      "Email",
      "Batch",
      "Domain",
      "Work Date",
      "Working Hours",
      "Work Activity",
      "Learning Outcomes",
      "Review Status",
      "Mentor Feedback",

    ];


    const rows = filteredRecords.map(
      (record) => [

        record.name,
        record.email,
        record.batch,
        record.domain,
        record.date,
        record.hours,
        record.activity,
        record.learning,
        record.status,
        record.feedback,

      ]
    );


    const csv = [headers, ...rows]

      .map((row) =>
        row.map(csvValue).join(",")
      )

      .join("\r\n");


    const blob = new Blob(

      ["\uFEFF", csv],

      {
        type: "text/csv;charset=utf-8;",
      }

    );


    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "IAPES-Intern-Logbook.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );

  }


  // =====================================
  // MAIN UI
  // =====================================

  return (

    <div className="am-page">

      <div className="am-container">

        {/* Back Button */}

        <Link to="/admin" className="am-back">

          <i className="bi bi-arrow-left" />

          Back to Admin Dashboard

        </Link>


        {/* Hero Section */}

        <section className="am-hero">

          <div className="am-hero-icon">

            <i className="bi bi-journal-text" />

          </div>

          <div className="am-hero-text">

            <span>ADMIN MANAGEMENT</span>

            <h1>Intern Logbook Hub</h1>

            <p>

              Monitor daily work submissions,
              learning outcomes, working hours
              and mentor feedback.

            </p>

          </div>

        </section>


        {/* Statistics */}

        <div className="am-stats">

          {statistics.map(
            ([icon, label, value]) => (

              <div
                className="am-stat"
                key={label}
              >

                <i className={`bi bi-${icon}`} />

                <div>

                  <p>{label}</p>

                  <h2>

                    {loading
                      ? "..."
                      : error && !records.length
                      ? "—"
                      : value}

                  </h2>

                </div>

              </div>

            )
          )}

        </div>


        {/* Success and Error Messages */}

        {error && (

          <div
            className="alert alert-danger"
            role="alert"
          >

            <i className="bi bi-exclamation-circle" />

            {" "}{error}

          </div>

        )}

        {message && (

          <div
            className="alert alert-success"
            role="status"
          >

            <i className="bi bi-check-circle" />

            {" "}{message}

          </div>

        )}


        {/* Review Form */}

        {selectedLog && (

          <section
            className="am-panel"
            ref={reviewRef}
            style={{
              scrollMarginTop: "100px",
            }}
          >

            <div className="am-toolbar">

              <h2>Review Logbook Entry</h2>

              <button
                type="button"
                className="am-outline"
                disabled={saving}
                onClick={closeReview}
              >

                <i className="bi bi-x-lg" />

                Close

              </button>

            </div>


            {/* Intern Details */}

            <div className="am-form-grid">

              <div className="am-field">

                <span>Intern Name</span>

                <input
                  value={selectedLog.name || ""}
                  readOnly
                />

              </div>

              <div className="am-field">

                <span>Work Date</span>

                <input
                  value={selectedLog.date || ""}
                  readOnly
                />

              </div>

              <div className="am-field">

                <span>Working Hours</span>

                <input
                  value={selectedLog.hours ?? ""}
                  readOnly
                />

              </div>

              <div className="am-field">

                <span>Internship Domain</span>

                <input
                  value={selectedLog.domain || "Not assigned"}
                  readOnly
                />

              </div>

            </div>


            {/* Submitted Work */}

            <label className="am-field">

              <span>Work Activity</span>

              <textarea
                rows="4"
                value={selectedLog.activity || ""}
                readOnly
              />

            </label>


            <label className="am-field">

              <span>Learning Outcomes</span>

              <textarea
                rows="4"
                value={selectedLog.learning || ""}
                readOnly
              />

            </label>


            {/* Admin Review */}

            <form onSubmit={saveReview}>

              <label className="am-field">

                <span>Review Status</span>

                <select
                  value={reviewStatus}
                  disabled={saving}
                  onChange={(e) =>
                    setReviewStatus(e.target.value)
                  }
                  required
                >

                  {statuses.map((status) => (

                    <option key={status}>

                      {status}

                    </option>

                  ))}

                </select>

              </label>


              <label className="am-field">

                <span>Mentor Feedback</span>

                <textarea
                  rows="4"
                  placeholder="Enter feedback for this intern..."
                  value={feedback}
                  disabled={saving}
                  onChange={(e) =>
                    setFeedback(e.target.value)
                  }
                  required={
                    reviewStatus === "Needs Revision"
                  }
                />

              </label>


              {/* Reset and Save */}

              <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">

                <button
                  type="button"
                  className="am-outline"
                  disabled={saving}
                  style={{
                    minWidth: "170px",
                    minHeight: "45px",
                  }}
                  onClick={() => {

                    setReviewStatus(
                      selectedLog.status
                    );

                    setFeedback(
                      selectedLog.feedback || ""
                    );

                  }}
                >

                  <i className="bi bi-arrow-counterclockwise" />

                  Reset

                </button>


                <button
                  type="submit"
                  className="am-btn"
                  disabled={saving}
                  style={{
                    minWidth: "170px",
                    minHeight: "45px",
                  }}
                >

                  <i className="bi bi-check-lg" />

                  {saving
                    ? "Saving..."
                    : "Save Review"}

                </button>

              </div>

            </form>

          </section>

        )}


        {/* Logbook Filters */}

        <section className="am-panel">

          <h2>Logbook Filters</h2>

          <div className="am-form-grid">

            <label className="am-field">

              <span>Search Intern</span>

              <input
                type="search"
                placeholder="Search name, email or activity..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </label>


            <label className="am-field">

              <span>Filter by Batch</span>

              <select
                value={batch}
                onChange={(e) =>
                  setBatch(e.target.value)
                }
              >

                <option value="All">
                  All Batches
                </option>

                {batches.map((item) => (

                  <option key={item}>
                    {item}
                  </option>

                ))}

              </select>

            </label>


            <label className="am-field">

              <span>Review Status</span>

              <select
                value={filter}
                onChange={(e) =>
                  setFilter(e.target.value)
                }
              >

                <option>All</option>

                {statuses.map((status) => (

                  <option key={status}>
                    {status}
                  </option>

                ))}

              </select>

            </label>


            <label className="am-field">

              <span>From Date</span>

              <input
                type="date"
                value={fromDate}
                max={toDate || undefined}
                onChange={(e) =>
                  setFromDate(e.target.value)
                }
              />

            </label>


            <label className="am-field">

              <span>To Date</span>

              <input
                type="date"
                value={toDate}
                min={fromDate || undefined}
                onChange={(e) =>
                  setToDate(e.target.value)
                }
              />

            </label>

          </div>


          <div className="d-flex flex-wrap gap-3">

            <button
              type="button"
              className="am-outline"
              onClick={resetFilters}
            >

              <i className="bi bi-arrow-counterclockwise" />

              Reset Filters

            </button>


            <button
              type="button"
              className="am-outline"
              disabled={loading || saving}
              onClick={() => {

                closeReview();
                fetchData();

              }}
            >

              <i className="bi bi-arrow-clockwise" />

              Refresh Data

            </button>


            <button
              type="button"
              className="am-btn"
              disabled={
                loading ||
                saving ||
                !filteredRecords.length
              }
              onClick={exportCSV}
            >

              <i className="bi bi-download" />

              Export CSV

            </button>

          </div>

        </section>


        {/* Logbook Directory */}

        <section className="am-panel">

          <div className="am-toolbar">

            <h2>Daily Logbook Entries</h2>

            <span className="am-badge">

              {filteredRecords.length} Entries

            </span>

          </div>


          {loading ? (

            <div className="text-center py-5">

              <div
                className="spinner-border text-primary"
                role="status"
              />

              <p className="mt-3">

                Loading logbook entries...

              </p>

            </div>

          ) : (

            <div className="am-table-wrap">

              <table className="am-table">

                <thead>

                  <tr>

                    <th>Intern Name</th>

                    <th>Batch</th>

                    <th>Work Date</th>

                    <th>Hours</th>

                    <th>Work Activity</th>

                    <th>Status</th>

                    <th>Actions</th>

                  </tr>

                </thead>

                <tbody>

                  {filteredRecords.map(
                    (record) => (

                      <tr key={record.id}>

                        <td>

                          <strong>

                            {record.name || "Intern"}

                          </strong>

                          <br />

                          <small>

                            {record.email}

                          </small>

                        </td>


                        <td>

                          {record.batch ||
                            "Not assigned"}

                        </td>


                        <td>{record.date}</td>


                        <td>

                          {record.hours} hrs

                        </td>


                        <td>

                          <div
                            style={{
                              maxWidth: "280px",
                              overflowWrap: "anywhere",
                            }}
                          >

                            {record.activity?.length > 100
                              ? `${record.activity.slice(0, 100)}...`
                              : record.activity}

                          </div>

                        </td>


                        <td>

                          <span
                            className="am-badge"
                            style={{

                              background:

                                record.status === "Approved"
                                  ? "#dcfce7"
                                  : record.status === "Needs Revision"
                                  ? "#fee2e2"
                                  : record.status === "Under Review"
                                  ? "#dbeafe"
                                  : "#fef3c7",

                              color:

                                record.status === "Approved"
                                  ? "#166534"
                                  : record.status === "Needs Revision"
                                  ? "#991b1b"
                                  : record.status === "Under Review"
                                  ? "#1d4ed8"
                                  : "#92400e",

                            }}
                          >

                            {record.status}

                          </span>

                        </td>


                        <td>

                          <button
                            type="button"
                            className="am-outline"
                            disabled={saving}
                            onClick={() =>
                              openReview(record)
                            }
                          >

                            <i className="bi bi-eye" />

                            Review

                          </button>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>


              {!filteredRecords.length && (

                <div className="text-center py-5">

                  <i className="bi bi-journal-x fs-1" />

                  <h4 className="mt-3">

                    No Logbook Entries Found

                  </h4>

                  <p>

                    Interns must submit daily work
                    entries before they appear here.

                  </p>

                </div>

              )}

            </div>

          )}

        </section>

      </div>

    </div>

  );

}

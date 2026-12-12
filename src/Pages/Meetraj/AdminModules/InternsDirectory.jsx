import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import { createPortal } from "react-dom";
import { Link } from "react-router-dom";

import supabase from "../../../config/supabase";

import "../../../Style/Meetraj/InternsDirectory.css";

// Format Date

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

// Format Account Status

function formatStatus(status) {
  if (!status) return "—";

  return status.charAt(0).toUpperCase() + status.slice(1);
}

export default function InternsDirectory() {

  // States

  const [interns, setInterns] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [selectedIntern, setSelectedIntern] = useState(null);
  const [newStatus, setNewStatus] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [modalError, setModalError] = useState("");
  const [message, setMessage] = useState("");

  const dialogRef = useRef(null);

  // =====================================
  // FETCH INTERNS FROM SUPABASE
  // =====================================

  const fetchInterns = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase.rpc(
        "admin_list_intern_directory"
      );

      if (error) throw error;

      setInterns(Array.isArray(data) ? data : []);

    } catch (err) {
      setError(err.message || "Unable to load interns.");
      setInterns([]);

    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch Data on Page Load

  useEffect(() => {
    fetchInterns();
  }, [fetchInterns]);

  // =====================================
  // OPEN PROFILE POPUP
  // =====================================

  function viewIntern(intern) {
    setSelectedIntern({ ...intern });
    setNewStatus(intern.status);
    setModalError("");
    setMessage("");
  }

  // Automatically Open Native Dialog

  useEffect(() => {
    if (
      selectedIntern &&
      dialogRef.current &&
      !dialogRef.current.open
    ) {
      dialogRef.current.showModal();
    }
  }, [selectedIntern]);

  // Close Popup

  function closeProfile() {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }

    setSelectedIntern(null);
    setNewStatus("");
    setModalError("");
  }

  // =====================================
  // UPDATE INTERN ACCOUNT STATUS
  // =====================================

  async function updateStatus(e) {
    e.preventDefault();

    if (!selectedIntern || saving) return;

    if (!["pending", "active", "inactive"].includes(newStatus)) {
      setModalError("Please select a valid account status.");
      return;
    }

    if (newStatus === "active" && !selectedIntern.email_verified) {
      setModalError(
        "Intern must verify their email before approval."
      );
      return;
    }

    if (newStatus === selectedIntern.status) {
      setModalError("Please select a different status.");
      return;
    }

    setSaving(true);
    setModalError("");
    setMessage("");

    try {
      const { error } = await supabase.rpc(
        "admin_set_directory_status",
        {
          p_intern_id: selectedIntern.id,
          p_status: newStatus,
        }
      );

      if (error) throw error;

      setMessage(
        `${selectedIntern.name || "Intern"} account is now ${formatStatus(newStatus)}.`
      );

      closeProfile();

      await fetchInterns();

    } catch (err) {
      setModalError(
        err.message || "Unable to update account status."
      );

    } finally {
      setSaving(false);
    }
  }

  // =====================================
  // SEARCH AND FILTER
  // =====================================

  const filteredInterns = interns.filter((intern) => {
    const matchesSearch = [
      intern.id,
      intern.name,
      intern.email,
      intern.mobile,
      intern.college,
      intern.course,
      intern.domain,
      intern.batch,
    ].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    );

    const matchesFilter =
      filter === "All" || intern.status === filter;

    return matchesSearch && matchesFilter;
  });

  // =====================================
  // STATISTICS
  // =====================================

  const statistics = [
    {
      title: "Total Interns",
      value: interns.length,
      icon: "people-fill",
      color: "blue",
    },
    {
      title: "Active Interns",
      value: interns.filter(
        (intern) => intern.status === "active"
      ).length,
      icon: "check-circle-fill",
      color: "green",
    },
    {
      title: "Pending Interns",
      value: interns.filter(
        (intern) => intern.status === "pending"
      ).length,
      icon: "clock-history",
      color: "yellow",
    },
    {
      title: "Inactive Interns",
      value: interns.filter(
        (intern) => intern.status === "inactive"
      ).length,
      icon: "person-x-fill",
      color: "red",
    },
  ];

  return (
    <div className="idg-page">

      <div className="idg-container">

        {/* Back Button */}

        <Link to="/admin" className="idg-back">
          <i className="bi bi-arrow-left" />
          Back to Admin Dashboard
        </Link>

        {/* Hero Section */}

        <section className="idg-hero">

          <div className="idg-hero-icon">
            <i className="bi bi-person-badge" />
          </div>

          <div className="idg-hero-text">

            <span>ADMIN MANAGEMENT</span>

            <h1>Interns Directory</h1>

            <p>
              Access and manage registered internship
              student profiles.
            </p>

          </div>

          <button
            type="button"
            className="idg-btn"
            disabled={loading || saving}
            onClick={() => {
              setMessage("");
              fetchInterns();
            }}
          >
            <i className="bi bi-arrow-clockwise" />

            {loading ? "Loading..." : "Refresh Data"}
          </button>

        </section>

        {/* Statistics Cards */}

        <div className="idg-stats">

          {statistics.map((item) => (

            <div
              className="idg-stat"
              key={item.title}
            >

              <div className={`idg-stat-icon idg-${item.color}`}>
                <i className={`bi bi-${item.icon}`} />
              </div>

              <div>

                <p>{item.title}</p>

                <h2>
                  {loading || error ? "—" : item.value}
                </h2>

              </div>

            </div>

          ))}

        </div>

        {/* Error Message */}

        {error && (
          <div className="idg-error" role="alert">
            <i className="bi bi-exclamation-circle" />
            {" "}{error}
          </div>
        )}

        {/* Success Message */}

        {message && (
          <div className="idg-success" role="status">
            <i className="bi bi-check-circle-fill" />
            {" "}{message}
          </div>
        )}

        {/* Registered Interns */}

        <section className="idg-panel">

          <div className="idg-toolbar">

            <h2>Registered Interns</h2>

            <div className="idg-controls">

              {/* Search Input */}

              <div className="idg-search">

                <i className="bi bi-search" />

                <input
                  type="search"
                  placeholder="Search interns..."
                  aria-label="Search interns"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

              </div>

              {/* Status Filter */}

              <select
                className="idg-filter"
                value={filter}
                aria-label="Filter by account status"
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All Status</option>

                <option value="active">Active</option>

                <option value="pending">Pending</option>

                <option value="inactive">Inactive</option>
              </select>

            </div>

          </div>

          {/* Loading State */}

          {loading ? (

            <div className="idg-empty">

              <i className="bi bi-arrow-repeat idg-spin" />

              <h3>Loading Interns...</h3>

              <p>Fetching records from Supabase.</p>

            </div>

          ) : error ? (

            <div className="idg-empty">

              <i className="bi bi-exclamation-circle" />

              <h3>Unable to Load Interns</h3>

              <button
                type="button"
                className="idg-btn"
                onClick={fetchInterns}
              >
                Try Again
              </button>

            </div>

          ) : (

            <>

              <p className="idg-count">
                Showing {filteredInterns.length} of
                {" "}{interns.length} interns
              </p>

              {/* Intern Table */}

              <div className="idg-table-wrap">

                <table className="idg-table">

                  <thead>
                    <tr>
                      <th>No.</th>
                      <th>Intern Name</th>
                      <th>Email</th>
                      <th>Mobile</th>
                      <th>College</th>
                      <th>Domain</th>
                      <th>Batch</th>
                      <th>Verification</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredInterns.map((intern, index) => (

                      <tr key={intern.id}>

                        <td>{index + 1}</td>

                        <td>

                          <div className="idg-person">

                            <div className="idg-avatar">
                              {(intern.name || "I")
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            <strong>{intern.name || "—"}</strong>

                          </div>

                        </td>

                        <td>{intern.email || "—"}</td>

                        <td>{intern.mobile || "—"}</td>

                        <td>{intern.college || "—"}</td>

                        <td>{intern.domain || "—"}</td>

                        <td>
                          {intern.batch || "Not Assigned"}
                        </td>

                        {/* Email Verification */}

                        <td>

                          <span
                            className={`idg-badge ${
                              intern.email_verified
                                ? "idg-active"
                                : "idg-pending"
                            }`}
                          >
                            {intern.email_verified
                              ? "Verified"
                              : "Unverified"}
                          </span>

                        </td>

                        {/* Account Status */}

                        <td>

                          <span
                            className={`idg-badge idg-${intern.status}`}
                          >
                            {formatStatus(intern.status)}
                          </span>

                        </td>

                        {/* Eye Button - Fixed */}

                        <td>

                          <button
                            type="button"
                            className="idg-view-btn"
                            title="View Intern Profile"
                            aria-label={`View profile of ${intern.name || "intern"}`}
                            disabled={saving}
                            onClick={() => viewIntern(intern)}
                          >
                            <i className="bi bi-eye-fill" />
                          </button>

                        </td>

                      </tr>

                    ))}

                    {filteredInterns.length === 0 && (

                      <tr>

                        <td colSpan={10}>

                          <div className="idg-empty">

                            <i className="bi bi-people" />

                            <h3>No Interns Found</h3>

                            <p>
                              {interns.length === 0
                                ? "Registered interns will appear here."
                                : "No interns match your search."}
                            </p>

                          </div>

                        </td>

                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            </>

          )}

        </section>

      </div>

      {/* =====================================
          INTERN PROFILE POPUP
      ===================================== */}

      {selectedIntern && createPortal(

        <dialog
          ref={dialogRef}
          className="idg-dialog"
          aria-labelledby="idg-profile-title"
          onCancel={(e) => {
            e.preventDefault();

            if (!saving) closeProfile();
          }}
        >

          {/* Popup Header */}

          <div className="idg-modal-header">

            <div>

              <h2 id="idg-profile-title">
                Intern Profile
              </h2>

              <p>View and manage intern account details.</p>

            </div>

            <button
              type="button"
              className="idg-close"
              aria-label="Close profile"
              disabled={saving}
              onClick={closeProfile}
            >
              <i className="bi bi-x-lg" />
            </button>

          </div>

          {/* Popup Content */}

          <form onSubmit={updateStatus}>

            <div className="idg-modal-body">

              {/* Profile Avatar */}

              <div className="idg-profile">

                <div className="idg-profile-avatar">

                  {(selectedIntern.name || "I")
                    .charAt(0)
                    .toUpperCase()}

                </div>

                <div>

                  <h3>
                    {selectedIntern.name || "Intern"}
                  </h3>

                  <p>
                    {selectedIntern.email || "—"}
                  </p>

                  <span
                    className={`idg-badge idg-${selectedIntern.status}`}
                  >
                    {formatStatus(selectedIntern.status)}
                  </span>

                </div>

              </div>

              {/* Intern Details */}

              <div className="idg-form-grid">

                {[
                  ["Intern ID", selectedIntern.id],
                  ["Full Name", selectedIntern.name],
                  ["Email Address", selectedIntern.email],
                  ["Mobile Number", selectedIntern.mobile],
                  ["College Name", selectedIntern.college],
                  ["Course", selectedIntern.course],
                  ["Internship Domain", selectedIntern.domain],
                  ["Batch", selectedIntern.batch || "Not Assigned"],
                  [
                    "Registration Date",
                    formatDate(selectedIntern.created_at),
                  ],
                  [
                    "Email Verification",
                    selectedIntern.email_verified
                      ? "Verified"
                      : "Not Verified",
                  ],
                ].map(([label, value]) => (

                  <label
                    className="idg-field"
                    key={label}
                  >

                    <span>{label}</span>

                    <input
                      type="text"
                      value={value || "Not Provided"}
                      readOnly
                    />

                  </label>

                ))}

              </div>

              {/* Account Status Management */}

              <div className="idg-status-section">

                <h3>
                  <i className="bi bi-shield-check" />
                  {" "}Account Status Management
                </h3>

                <div className="idg-form-grid">

                  <label className="idg-field">

                    <span>Current Account Status</span>

                    <input
                      type="text"
                      value={formatStatus(selectedIntern.status)}
                      readOnly
                    />

                  </label>

                  <label className="idg-field">

                    <span>Change Account Status</span>

                    <select
                      value={newStatus}
                      disabled={saving}
                      onChange={(e) => {
                        setNewStatus(e.target.value);
                        setModalError("");
                      }}
                      required
                    >

                      <option value="pending">
                        Pending Approval
                      </option>

                      <option
                        value="active"
                        disabled={!selectedIntern.email_verified}
                      >
                        Active / Approved
                      </option>

                      <option value="inactive">
                        Inactive
                      </option>

                    </select>

                  </label>

                </div>

                {!selectedIntern.email_verified && (

                  <p className="idg-warning">

                    <i className="bi bi-exclamation-triangle" />

                    {" "}Email verification is required
                    before approval.

                  </p>

                )}

              </div>

              {/* Popup Error */}

              {modalError && (

                <div className="idg-error" role="alert">

                  <i className="bi bi-exclamation-circle" />

                  {" "}{modalError}

                </div>

              )}

            </div>

            {/* Popup Footer */}

            <div className="idg-modal-footer">

              <button
                type="button"
                className="idg-cancel"
                disabled={saving}
                onClick={closeProfile}
              >
                <i className="bi bi-x-lg" />
                Cancel
              </button>

              <button
                type="submit"
                className="idg-btn"
                disabled={
                  saving ||
                  newStatus === selectedIntern.status
                }
              >
                <i className="bi bi-check-lg" />

                {saving ? "Updating..." : "Update Status"}
              </button>

            </div>

          </form>

        </dialog>,

        document.body

      )}

    </div>
  );
}
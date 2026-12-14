import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import { createPortal } from "react-dom";

import { Link } from "react-router-dom";

import supabase from "../../../config/supabase";

import "../../../Style/Meetraj/ContactEnquiries.css";


// ==========================================
// FORMAT DATE AND TIME
// ==========================================

function formatDate(value) {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
}


// ==========================================
// CONTACT ENQUIRIES COMPONENT
// ==========================================

export default function ContactEnquiries() {

  // States

  const [enquiries, setEnquiries] = useState([]);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");

  const [selected, setSelected] = useState(null);

  const [newStatus, setNewStatus] = useState("New");

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [authorized, setAuthorized] = useState(false);

  const [error, setError] = useState("");

  const [modalError, setModalError] = useState("");

  const [success, setSuccess] = useState("");

  const dialogRef = useRef(null);


  // ========================================
  // FETCH CONTACT ENQUIRIES
  // ========================================

  const fetchEnquiries = useCallback(async () => {

    setLoading(true);
    setError("");
    setAuthorized(false);

    try {

      // Check Active Administrator

      const {
        data: isAdmin,
        error: permissionError,
      } = await supabase.rpc("is_contact_admin");

      if (permissionError) {
        throw permissionError;
      }

      if (isAdmin !== true) {
        throw new Error(
          "Active administrator login required."
        );
      }

      setAuthorized(true);


      // Fetch Database Records in Pages

      const allRecords = [];

      let offset = 0;

      const pageSize = 200;

      while (true) {

        const { data, error } = await supabase

          .from("contact_enquiries")

          .select(
            "id, name, email, mobile, subject, message, status, created_at"
          )

          .order("created_at", {
            ascending: false,
          })

          .order("id", {
            ascending: false,
          })

          .range(offset, offset + pageSize - 1);

        if (error) throw error;

        const records = data || [];

        allRecords.push(...records);

        if (records.length < pageSize) {
          break;
        }

        offset += records.length;

      }

      setEnquiries(allRecords);

    } catch (err) {

      console.error(
        "Contact Enquiries Error:",
        err.message
      );

      setError(
        err.message || "Unable to load enquiries."
      );

      setEnquiries([]);

    } finally {

      setLoading(false);

    }

  }, []);


  // Load Enquiries When Page Opens

  useEffect(() => {

    fetchEnquiries();

  }, [fetchEnquiries]);


  // Clear Data on Logout

  useEffect(() => {

    const { data } = supabase.auth.onAuthStateChange(
      (event) => {

        if (event === "SIGNED_OUT") {

          setAuthorized(false);

          setEnquiries([]);

          setSelected(null);

          setError("Administrator login required.");

        }

      }
    );

    return () => {
      data.subscription.unsubscribe();
    };

  }, []);


  // ========================================
  // OPEN ENQUIRY POPUP
  // ========================================

  function viewEnquiry(enquiry) {

    setSelected({ ...enquiry });

    setNewStatus(enquiry.status);

    setModalError("");

    setSuccess("");

  }


  // Automatically Open Native Dialog

  useEffect(() => {

    if (
      selected &&
      dialogRef.current &&
      !dialogRef.current.open
    ) {

      dialogRef.current.showModal();

    }

  }, [selected]);


  // ========================================
  // CLOSE POPUP
  // ========================================

  function closeEnquiry() {

    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }

    setSelected(null);

    setModalError("");

  }


  // ========================================
  // UPDATE ENQUIRY STATUS
  // ========================================

  async function updateStatus(event) {

    event.preventDefault();

    if (!selected || saving) return;

    if (!["New", "Read", "Replied"].includes(newStatus)) {

      setModalError("Invalid enquiry status.");

      return;

    }

    if (newStatus === selected.status) {

      setModalError(
        "Please select a different status."
      );

      return;

    }

    setSaving(true);

    setModalError("");

    setSuccess("");

    try {

      const { data, error } = await supabase

        .from("contact_enquiries")

        .update({
          status: newStatus,
        })

        .eq("id", selected.id)

        .select("id, status")

        .single();

      if (error) throw error;


      // Update Displayed Records

      setEnquiries((previous) =>

        previous.map((item) =>

          item.id === data.id

            ? {
                ...item,
                status: data.status,
              }

            : item

        )

      );

      setSuccess(
        "Enquiry status updated successfully."
      );

      closeEnquiry();

    } catch (err) {

      setModalError(
        err.message || "Unable to update enquiry."
      );

    } finally {

      setSaving(false);

    }

  }


  // ========================================
  // REPLY THROUGH EMAIL APPLICATION
  // ========================================

  function replyEmail(enquiry) {

    const subject = encodeURIComponent(
      `Re: ${enquiry.subject}`
    );

    const body = encodeURIComponent(

      `Dear ${enquiry.name},\n\n` +

      `Thank you for contacting IAPES.\n\n` +

      `\n\nRegards,\n` +

      `IAPES Internship Team`

    );

    const email = encodeURIComponent(
      enquiry.email
    ).replace(/%40/g, "@");

    window.location.href =
      `mailto:${email}?subject=${subject}&body=${body}`;

  }


  // ========================================
  // SEARCH AND FILTER
  // ========================================

  const filteredEnquiries = enquiries.filter(
    (item) => {

      const matchesSearch = [

        item.name,

        item.email,

        item.mobile,

        item.subject,

        item.message,

      ].some((value) =>

        String(value || "")
          .toLowerCase()
          .includes(search.trim().toLowerCase())

      );

      const matchesFilter =

        filter === "All" ||

        item.status === filter;

      return matchesSearch && matchesFilter;

    }
  );


  // ========================================
  // ENQUIRY STATISTICS
  // ========================================

  const statistics = [

    {
      title: "Total Enquiries",
      value: enquiries.length,
      icon: "envelope-fill",
      color: "cream",
    },

    {
      title: "New Enquiries",
      value: enquiries.filter(
        (item) => item.status === "New"
      ).length,
      icon: "envelope-plus",
      color: "yellow",
    },

    {
      title: "Read Enquiries",
      value: enquiries.filter(
        (item) => item.status === "Read"
      ).length,
      icon: "envelope-open",
      color: "blue",
    },

    {
      title: "Replied Enquiries",
      value: enquiries.filter(
        (item) => item.status === "Replied"
      ).length,
      icon: "check-circle-fill",
      color: "green",
    },

  ];


  // ========================================
  // ADMIN ACCESS CHECK
  // ========================================

  if (!loading && !authorized) {

    return (

      <div className="ce-page">

        <div className="ce-panel ce-empty">

          <i className="bi bi-shield-lock" />

          <h2>Administrator Access Required</h2>

          <p>{error}</p>

          <Link
            to="/admin-login"
            className="ce-btn"
          >
            Admin Login
          </Link>

        </div>

      </div>

    );

  }


  // ========================================
  // MAIN PAGE
  // ========================================

  return (

    <div className="ce-page">

      <div className="ce-container">


        {/* Back Button */}

        <Link
          to="/admin"
          className="ce-back"
        >

          <i className="bi bi-arrow-left" />

          Back to Admin Dashboard

        </Link>


        {/* Hero Section */}

        <section className="ce-hero">

          <div className="ce-hero-icon">

            <i className="bi bi-envelope-paper" />

          </div>

          <div className="ce-hero-content">

            <span>ADMIN MANAGEMENT</span>

            <h1>Contact Enquiries</h1>

            <p>

              View and manage messages received
              from the IAPES website.

            </p>

          </div>

          <button

            type="button"

            className="ce-btn"

            disabled={loading || saving}

            onClick={() => {

              setSuccess("");

              fetchEnquiries();

            }}

          >

            <i className="bi bi-arrow-clockwise" />

            {loading ? "Loading..." : "Refresh Data"}

          </button>

        </section>


        {/* Statistics Cards */}

        <div className="ce-stats">

          {statistics.map((item) => (

            <div
              className="ce-stat"
              key={item.title}
            >

              <div
                className={`ce-stat-icon ce-${item.color}`}
              >

                <i className={`bi bi-${item.icon}`} />

              </div>

              <div>

                <p>{item.title}</p>

                <h2>

                  {loading || error
                    ? "—"
                    : item.value}

                </h2>

              </div>

            </div>

          ))}

        </div>


        {/* Success Message */}

        {success && (

          <div className="ce-success" role="status">

            <i className="bi bi-check-circle-fill" />

            {" "}{success}

          </div>

        )}


        {/* Error Message */}

        {error && (

          <div className="ce-error" role="alert">

            <i className="bi bi-exclamation-circle" />

            {" "}{error}

          </div>

        )}


        {/* Main Enquiries Panel */}

        <section className="ce-panel">

          <div className="ce-toolbar">

            <h2>All Enquiries</h2>

            <div className="ce-controls">


              {/* Search Input */}

              <div className="ce-search">

                <i className="bi bi-search" />

                <input

                  type="search"

                  placeholder="Search enquiries..."

                  aria-label="Search enquiries"

                  value={search}

                  onChange={(e) =>
                    setSearch(e.target.value)
                  }

                />

              </div>


              {/* Status Filter */}

              <select

                className="ce-filter"

                aria-label="Filter enquiries by status"

                value={filter}

                onChange={(e) =>
                  setFilter(e.target.value)
                }

              >

                <option value="All">
                  All Status
                </option>

                <option value="New">
                  New
                </option>

                <option value="Read">
                  Read
                </option>

                <option value="Replied">
                  Replied
                </option>

              </select>

            </div>

          </div>


          {/* Loading State */}

          {loading ? (

            <div className="ce-empty">

              <i className="bi bi-arrow-repeat ce-spin" />

              <h3>Loading Enquiries...</h3>

              <p>Fetching messages from Supabase.</p>

            </div>

          ) : error ? (

            <div className="ce-empty">

              <i className="bi bi-exclamation-circle" />

              <h3>Unable to Load Enquiries</h3>

              <button
                type="button"
                className="ce-btn"
                onClick={fetchEnquiries}
              >
                Try Again
              </button>

            </div>

          ) : (

            <>

              <p className="ce-count">

                Showing {filteredEnquiries.length} of
                {" "}{enquiries.length} enquiries

              </p>


              {/* Enquiries Table */}

              <div className="ce-table-wrap">

                <table className="ce-table">

                  <thead>

                    <tr>

                      <th>No.</th>

                      <th>Full Name</th>

                      <th>Email</th>

                      <th>Mobile</th>

                      <th>Subject</th>

                      <th>Date & Time</th>

                      <th>Status</th>

                      <th>Action</th>

                    </tr>

                  </thead>

                  <tbody>

                    {filteredEnquiries.map(
                      (item, index) => (

                        <tr key={item.id}>

                          <td>{index + 1}</td>

                          <td>

                            <div className="ce-person">

                              <div className="ce-avatar">

                                {item.name
                                  .charAt(0)
                                  .toUpperCase()}

                              </div>

                              <strong>{item.name}</strong>

                            </div>

                          </td>

                          <td>{item.email}</td>

                          <td>{item.mobile || "—"}</td>

                          <td>{item.subject}</td>

                          <td>

                            {formatDate(item.created_at)}

                          </td>

                          <td>

                            <span
                              className={`ce-badge ce-status-${item.status.toLowerCase()}`}
                            >

                              {item.status}

                            </span>

                          </td>

                          <td>

                            <div className="ce-actions">


                              {/* View Button */}

                              <button

                                type="button"

                                className="ce-icon-btn"

                                title="View enquiry"

                                aria-label={`View enquiry from ${item.name}`}

                                onClick={() =>
                                  viewEnquiry(item)
                                }

                              >

                                <i className="bi bi-eye-fill" />

                              </button>


                              {/* Reply Button */}

                              <button

                                type="button"

                                className="ce-icon-btn"

                                title="Reply by email"

                                aria-label={`Reply to ${item.name}`}

                                onClick={() =>
                                  replyEmail(item)
                                }

                              >

                                <i className="bi bi-reply-fill" />

                              </button>

                            </div>

                          </td>

                        </tr>

                      )
                    )}


                    {/* Empty Records */}

                    {filteredEnquiries.length === 0 && (

                      <tr>

                        <td colSpan={8}>

                          <div className="ce-empty">

                            <i className="bi bi-envelope" />

                            <h3>No Enquiries Found</h3>

                            <p>

                              Website messages will appear here.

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
          VIEW ENQUIRY POPUP
      ===================================== */}

      {selected && authorized && createPortal(

        <dialog

          ref={dialogRef}

          className="ce-dialog"

          aria-labelledby="ce-dialog-title"

          onCancel={(event) => {

            event.preventDefault();

            if (!saving) {

              closeEnquiry();

            }

          }}

        >


          {/* Popup Header */}

          <div className="ce-dialog-header">

            <div>

              <h2 id="ce-dialog-title">

                Contact Enquiry

              </h2>

              <p>View complete enquiry details.</p>

            </div>

            <button

              type="button"

              className="ce-icon-btn"

              aria-label="Close enquiry"

              disabled={saving}

              onClick={closeEnquiry}

            >

              <i className="bi bi-x-lg" />

            </button>

          </div>


          {/* Popup Content */}

          <form onSubmit={updateStatus}>

            <div className="ce-dialog-body">


              {/* Sender Profile */}

              <div className="ce-profile">

                <div className="ce-profile-avatar">

                  {selected.name
                    .charAt(0)
                    .toUpperCase()}

                </div>

                <div>

                  <h3>{selected.name}</h3>

                  <p>{selected.email}</p>

                  <span
                    className={`ce-badge ce-status-${selected.status.toLowerCase()}`}
                  >

                    {selected.status}

                  </span>

                </div>

              </div>


              {/* Enquiry Information */}

              <div className="ce-form-grid">

                {[

                  ["Full Name", selected.name],

                  ["Email Address", selected.email],

                  ["Mobile Number", selected.mobile],

                  ["Subject", selected.subject],

                  [
                    "Received At",
                    formatDate(selected.created_at),
                  ],

                  ["Current Status", selected.status],

                ].map(([label, value]) => (

                  <label

                    className="ce-field"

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


              {/* Complete Message */}

              <div className="ce-message-box">

                <h3>

                  <i className="bi bi-chat-left-text" />

                  {" "}Message

                </h3>

                <p>{selected.message}</p>

              </div>


              {/* Change Status */}

              <div className="ce-status-section">

                <label className="ce-field">

                  <span>Change Enquiry Status</span>

                  <select

                    value={newStatus}

                    disabled={saving}

                    onChange={(event) => {

                      setNewStatus(event.target.value);

                      setModalError("");

                    }}

                  >

                    <option value="New">
                      New
                    </option>

                    <option value="Read">
                      Read
                    </option>

                    <option value="Replied">
                      Replied
                    </option>

                  </select>

                </label>

              </div>


              {/* Modal Error */}

              {modalError && (

                <div className="ce-error" role="alert">

                  {modalError}

                </div>

              )}

            </div>


            {/* Popup Footer */}

            <div className="ce-dialog-footer">

              <button

                type="button"

                className="ce-outline"

                disabled={saving}

                onClick={() =>
                  replyEmail(selected)
                }

              >

                <i className="bi bi-reply-fill" />

                Reply Email

              </button>

              <button

                type="submit"

                className="ce-btn"

                disabled={

                  saving ||

                  newStatus === selected.status

                }

              >

                <i className="bi bi-check-lg" />

                {saving
                  ? "Updating..."
                  : "Update Status"}

              </button>

            </div>

          </form>

        </dialog>,

        document.body

      )}

    </div>

  );

}
import React, {
  useEffect,
  useState,
  useRef,
} from "react";

import { Link } from "react-router-dom";

import CandidateSidebar from "../../Components/CandidateSidebar";

import supabase from "../../config/supabase";

import "../../Style/Nisar/OfferLetters.css";

// ==========================================
// DATE FORMAT
// ==========================================

function formatDate(value) {
  if (!value) return "Not specified";

  return new Date(`${value}T00:00:00`)
    .toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
}

// ==========================================
// OFFER LETTER COMPONENT
// ==========================================

export default function OfferLetters() {

  const [offers, setOffers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [loggedIn, setLoggedIn] = useState(false);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [selected, setSelected] = useState(null);

  const [refresh, setRefresh] = useState(0);

  const dialogRef = useRef(null);

  const authVersion = useRef(0);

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

          authVersion.current += 1;

          setOffers([]);
          setSelected(null);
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
  // FETCH OFFER LETTERS
  // ========================================

  useEffect(() => {

    let cancelled = false;

    const version = authVersion.current;

    const isCurrent = () =>
      !cancelled &&
      version === authVersion.current;

    async function fetchOffers() {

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
          setOffers([]);

          return;

        }

        if (authError) throw authError;

        setLoggedIn(true);

        const { data, error } =
          await supabase.rpc(
            "get_my_candidate_offer_letters"
          );

        if (error) throw error;

        if (isCurrent()) {

          setOffers(data || []);

        }

      } catch (err) {

        if (isCurrent()) {

          setOffers([]);

          setError(
            err.message ||
            "Unable to load offer letters."
          );

        }

      } finally {

        if (isCurrent()) {
          setLoading(false);
        }

      }

    }

    fetchOffers();

    return () => {
      cancelled = true;
    };

  }, [refresh]);

  // ========================================
  // SEARCH OFFER LETTERS
  // ========================================

  const filteredOffers = offers.filter((item) =>

    [
      item.document_number,
      item.recipient_name,
      item.domain,
      item.position,
      item.organization,
      item.status,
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
      "envelope-paper",
      "Total Offer Letters",
      offers.length,
    ],

    [
      "file-earmark-check",
      "Issued Offers",
      offers.filter(
        (item) =>
          item.status?.toLowerCase() === "issued"
      ).length,
    ],

    [
      "check-circle",
      "Accepted Offers",
      offers.filter(
        (item) =>
          item.status?.toLowerCase() === "accepted"
      ).length,
    ],

  ];

  // ========================================
  // OFFER LETTER PREVIEW
  // ========================================

  useEffect(() => {

    if (
      selected &&
      dialogRef.current &&
      !dialogRef.current.open
    ) {

      dialogRef.current.showModal();

    }

  }, [selected]);

  function closePreview() {

    if (dialogRef.current?.open) {

      dialogRef.current.close();

    }

    setSelected(null);

  }

  // ========================================
  // PRINT / SAVE AS PDF
  // ========================================

  function printOffer(offer) {

    const printWindow = window.open(
      "",
      "_blank",
      "width=850,height=900"
    );

    if (!printWindow) {

      setError("Please allow browser popups.");

      return;

    }

    printWindow.opener = null;

    const doc = printWindow.document;

    doc.title =
      `Offer ${offer.document_number}`;

    const style = doc.createElement("style");

    style.textContent = `
      @page {
        size: A4;
        margin: 18mm;
      }

      body {
        font-family: Arial, sans-serif;
        color: #172630;
        background: white;
        padding: 35px;
        line-height: 1.8;
      }

      h1, h2 {
        text-align: center;
      }

      h1 {
        font-size: 28px;
      }

      h2 {
        font-size: 22px;
        border-bottom: 2px solid #172630;
        padding-bottom: 18px;
      }

      p {
        overflow-wrap: anywhere;
      }

      button {
        padding: 12px 24px;
        background: #172630;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
      }

      @media print {
        body {
          padding: 0;
        }

        button {
          display: none;
        }
      }
    `;

    doc.head.appendChild(style);

    function addText(tag, value) {

      const element = doc.createElement(tag);

      element.textContent = value;

      doc.body.appendChild(element);

    }

    addText(
      "h1",
      offer.organization || "IAPES"
    );

    addText(
      "h2",
      "Internship Offer Letter — Record Copy"
    );

    addText(
      "p",
      `Reference: ${offer.document_number}`
    );

    addText(
      "p",
      `Issue Date: ${formatDate(offer.issue_date)}`
    );

    addText(
      "p",
      `Candidate: ${offer.recipient_name}`
    );

    addText(
      "p",
      `Position: ${offer.position || "Not specified"}`
    );

    addText(
      "p",
      `Internship Domain: ${offer.domain || "Not specified"}`
    );

    addText(
      "p",
      `Start Date: ${formatDate(offer.start_date)}`
    );

    addText(
      "p",
      `End Date: ${formatDate(offer.end_date)}`
    );

    addText(
      "p",
      `Internship Mode: ${offer.mode || "Not specified"}`
    );

    addText(
      "p",
      `Offer Status: ${offer.status}`
    );

    addText(
      "p",
      `Authorized By: ${offer.authorized_by || "Not specified"}`
    );

    addText(
      "p",
      "This is a computer-generated copy of the offer record stored in IAPES."
    );

    const printButton =
      doc.createElement("button");

    printButton.textContent =
      "Print / Save as PDF";

    printButton.onclick = () => {

      printWindow.print();

    };

    doc.body.appendChild(printButton);

  }

  // ========================================
  // MAIN PAGE
  // ========================================

  return (

    <div className="nol-page">

      <div className="nol-layout">

        {/* Candidate Sidebar */}

        <aside className="nol-sidebar">

          <CandidateSidebar />

        </aside>

        <main className="nol-content">

          {/* Hero Section */}

          <section className="nol-hero">

            <div>

              <span>CANDIDATE PORTAL</span>

              <h1>Offer Letters</h1>

              <p>
                View your internship offer letters
                and joining information.
              </p>

            </div>

            <i className="bi bi-envelope-paper" />

          </section>

          {/* Loading State */}

          {loading ? (

            <div className="nol-empty">

              <i className="bi bi-arrow-repeat" />

              <h3>Loading Offer Letters...</h3>

            </div>

          ) : !loggedIn ? (

            <div className="nol-empty">

              <i className="bi bi-shield-lock" />

              <h3>Login Required</h3>

              <p>
                Sign in using your verified email.
              </p>

              <Link
                to="/intern-login"
                className="nol-btn"
              >
                Login
              </Link>

            </div>

          ) : (

            <>

              {/* Error Message */}

              {error && (

                <div className="nol-error" role="alert">

                  <p>{error}</p>

                  <button
                    type="button"
                    className="nol-btn"
                    onClick={() =>
                      setRefresh((value) => value + 1)
                    }
                  >
                    Try Again
                  </button>

                </div>

              )}

              {/* Statistics Cards */}

              <div className="nol-stats">

                {statistics.map(
                  ([icon, title, value]) => (

                    <article
                      className="nol-stat"
                      key={title}
                    >

                      <div className="nol-icon">

                        <i className={`bi bi-${icon}`} />

                      </div>

                      <p>{title}</p>

                      <h2>{error ? "—" : value}</h2>

                    </article>

                  )
                )}

              </div>

              {/* Offer Letters Panel */}

              <section className="nol-panel">

                <div className="nol-toolbar">

                  <h2>My Offer Letters</h2>

                  <button
                    type="button"
                    className="nol-btn"
                    onClick={() =>
                      setRefresh((value) => value + 1)
                    }
                  >

                    <i className="bi bi-arrow-clockwise" />

                    Refresh

                  </button>

                </div>

                {/* Search Box */}

                <div className="nol-search">

                  <i className="bi bi-search" />

                  <input
                    type="search"
                    placeholder="Search offer letters..."
                    aria-label="Search offer letters"
                    value={search}
                    onChange={(event) =>
                      setSearch(event.target.value)
                    }
                  />

                </div>

                {/* Offer Letter Cards */}

                {filteredOffers.length > 0 ? (

                  <div className="nol-grid">

                    {filteredOffers.map((item) => (

                      <article
                        className="nol-card"
                        key={item.id}
                      >

                        <div className="nol-card-header">

                          <div className="nol-icon">

                            <i className="bi bi-envelope-check" />

                          </div>

                          <span className="nol-status">

                            {item.status}

                          </span>

                        </div>

                        <h3>
                          Internship Offer Letter
                        </h3>

                        <p>
                          {item.document_number}
                        </p>

                        {/* Details */}

                        <div className="nol-details">

                          {[
                            [
                              "Candidate Name",
                              item.recipient_name,
                            ],
                            [
                              "Organization",
                              item.organization,
                            ],
                            [
                              "Position",
                              item.position,
                            ],
                            [
                              "Domain",
                              item.domain,
                            ],
                            [
                              "Start Date",
                              formatDate(item.start_date),
                            ],
                            [
                              "End Date",
                              formatDate(item.end_date),
                            ],
                            [
                              "Mode",
                              item.mode,
                            ],
                            [
                              "Issue Date",
                              formatDate(item.issue_date),
                            ],
                          ].map(([label, value]) => (

                            <div
                              className="nol-detail"
                              key={label}
                            >

                              <small>{label}</small>

                              <strong>
                                {value || "Not specified"}
                              </strong>

                            </div>

                          ))}

                        </div>

                        {/* Action Buttons */}

                        <div className="nol-actions">

                          <button
                            type="button"
                            className="nol-outline"
                            onClick={() =>
                              setSelected(item)
                            }
                          >

                            <i className="bi bi-eye-fill" />

                            Preview

                          </button>

                          <button
                            type="button"
                            className="nol-btn"
                            onClick={() =>
                              printOffer(item)
                            }
                          >

                            <i className="bi bi-download" />

                            Save as PDF

                          </button>

                        </div>

                      </article>

                    ))}

                  </div>

                ) : !error && (

                  <div className="nol-empty">

                    <i className="bi bi-envelope-open" />

                    <h3>No Offer Letters Found</h3>

                    <p>

                      {offers.length === 0
                        ? "Your offer letter will appear here once issued by the internship team."
                        : "No offer letters match your search."}

                    </p>

                    <Link
                      to="/candidate-module/dashboard"
                      className="nol-btn"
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
            className="nol-btn"
          >

            <i className="bi bi-arrow-left" />

            Back to All Modules

          </Link>

        </main>

      </div>

      {/* =====================================
          OFFER LETTER PREVIEW POPUP
      ===================================== */}

      {selected && loggedIn && (

        <dialog
          ref={dialogRef}
          className="nol-dialog"
          aria-labelledby="nol-dialog-title"
          onCancel={(event) => {

            event.preventDefault();

            closePreview();

          }}
        >

          <div className="nol-dialog-header">

            <h2 id="nol-dialog-title">
              Offer Letter Preview
            </h2>

            <button
              type="button"
              className="nol-outline"
              aria-label="Close preview"
              onClick={closePreview}
            >

              <i className="bi bi-x-lg" />

            </button>

          </div>

          {/* Letter Record */}

          <div className="nol-paper">

            <header className="nol-paper-heading">

              <i className="bi bi-mortarboard-fill" />

              <h1>
                {selected.organization || "IAPES"}
              </h1>

              <p>
                Internship Management System
              </p>

              <h2>INTERNSHIP OFFER LETTER</h2>

              <small>Database record copy</small>

            </header>

            <div className="nol-paper-reference">

              <p>
                <strong>Reference:</strong>{" "}
                {selected.document_number}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {formatDate(selected.issue_date)}
              </p>

            </div>

            <h3>{selected.recipient_name}</h3>

            <p>
              Your internship offer details are
              recorded as follows:
            </p>

            <table className="nol-paper-table">

              <tbody>

                {[
                  [
                    "Internship Position",
                    selected.position,
                  ],
                  [
                    "Internship Domain",
                    selected.domain,
                  ],
                  [
                    "Start Date",
                    formatDate(selected.start_date),
                  ],
                  [
                    "End Date",
                    formatDate(selected.end_date),
                  ],
                  [
                    "Internship Mode",
                    selected.mode,
                  ],
                  [
                    "Offer Status",
                    selected.status,
                  ],
                ].map(([label, value]) => (

                  <tr key={label}>

                    <th>{label}</th>

                    <td>
                      {value || "Not specified"}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

            <div className="nol-signature">

              <strong>
                {selected.authorized_by ||
                  "Not specified"}
              </strong>

              <p>Authorized By (database record)</p>

            </div>

            <footer className="nol-paper-footer">

              Computer-generated offer record copy.

            </footer>

          </div>

          {/* Popup Actions */}

          <div className="nol-dialog-footer">

            <button
              type="button"
              className="nol-outline"
              onClick={closePreview}
            >
              Close
            </button>

            <button
              type="button"
              className="nol-btn"
              onClick={() => printOffer(selected)}
            >

              <i className="bi bi-printer" />

              Print / Save as PDF

            </button>

          </div>

        </dialog>

      )}

    </div>

  );

}
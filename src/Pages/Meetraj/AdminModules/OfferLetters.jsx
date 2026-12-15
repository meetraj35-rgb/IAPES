
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import { Link } from "react-router-dom";
import supabase from "../../../config/supabase";
import "../../../Style/Meetraj/AdminWorkspace.css";

const emptyForm = {
  id: null,
  candidate_id: "",
  position: "",
  organization: "IAPES",
  start_date: "",
  end_date: "",
  mode: "Offline",
  authorized_by: "",
  is_demo: true,
  verified: false,
};

const statuses = [
  "Draft",
  "Issued",
  "Accepted",
  "Declined",
  "Revoked",
];

function formatDate(date) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`)
    .toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
}

function getDuration(start, end) {
  if (!start || !end || end < start) return 0;

  return (
    Math.round(
      (
        Date.parse(`${end}T00:00:00Z`) -
        Date.parse(`${start}T00:00:00Z`)
      ) / 86400000
    ) + 1
  );
}

function canPrint(record) {
  return ["Issued", "Accepted"].includes(record.status);
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export default function OfferLetters() {

  const [offers, setOffers] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [interns, setInterns] = useState([]);

  const [form, setForm] = useState(emptyForm);
  const [preview, setPreview] = useState(null);

  const [linkSelections, setLinkSelections] = useState({});

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const previewRef = useRef(null);

  // =====================================
  // FETCH DATABASE RECORDS
  // =====================================

  const fetchData = useCallback(async () => {

    setLoading(true);
    setLoadFailed(false);
    setError("");

    try {

      const { data, error } = await supabase.rpc(
        "get_admin_offer_letters"
      );

      if (error) throw error;

      setOffers(data?.offers || []);
      setCandidates(data?.candidates || []);
      setInterns(data?.interns || []);

      setPreview(null);

    } catch (err) {

      setOffers([]);
      setCandidates([]);
      setInterns([]);

      setLoadFailed(true);
      setError(err.message);

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (preview) {
      previewRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [preview]);

  // =====================================
  // AUTO-FILL CANDIDATE DETAILS
  // =====================================

  const selectedCandidate = candidates.find(
    candidate => candidate.id === form.candidate_id
  );

  const availableCandidates = candidates.filter(
    candidate =>
      (
        candidate.status === "Selected" &&
        !candidate.offer_id
      ) ||
      (
        form.id &&
        candidate.id === form.candidate_id
      )
  );

  function selectCandidate(id) {

    const candidate = candidates.find(
      item => item.id === id
    );

    setForm(previous => ({
      ...previous,
      candidate_id: id,

      position: candidate
        ? `${candidate.domain} Intern`
        : "",

      start_date:
        candidate?.preferred_start_date || "",

      end_date: "",
      verified: false,
    }));

  }

  function handleChange(e) {

    const { name, value, checked, type } =
      e.target;

    setForm(previous => ({
      ...previous,

      [name]:
        type === "checkbox" ? checked : value,

      ...(name !== "verified"
        ? { verified: false }
        : {}),
    }));

  }

  function resetForm() {
    setForm({ ...emptyForm });
  }

  // =====================================
  // SAVE DRAFT OR ISSUE LETTER
  // =====================================

  async function saveOffer(e) {

    e.preventDefault();

    if (saving || loading || loadFailed) return;

    setError("");
    setMessage("");

    const issue =
      e.nativeEvent.submitter?.value === "issue";

    if (
      issue &&
      !form.is_demo &&
      !form.verified
    ) {

      setError(
        "Verify candidate and offer details first."
      );

      return;

    }

    if (
      issue &&
      !window.confirm(
        form.is_demo
          ? "Issue this Techstrota offer letter?"
          : "Issue this official offer letter?"
      )
    ) return;

    setSaving(true);

    try {

      const { error } = await supabase.rpc(
        "manage_offer_letter",
        {
          p_action: issue ? "issue" : "save_draft",

          p_id: form.id,

          p_fields: {
            candidate_id: form.candidate_id,
            position: form.position,
            organization: form.organization,
            start_date: form.start_date,
            end_date: form.end_date,
            mode: form.mode,
            authorized_by: form.authorized_by,
            is_demo: form.is_demo,
          },

          p_intern_id: null,

          p_verified: form.verified,
        }
      );

      if (error) throw error;

      resetForm();

      await fetchData();

      setMessage(
        issue
          ? "Offer letter issued successfully."
          : "Offer draft saved successfully."
      );

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // EDIT EXISTING DRAFT
  // =====================================

  function editOffer(record) {

    setForm({
      ...emptyForm,
      ...record,
      verified: false,
    });

    setError("");
    setMessage("");
    setPreview(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  }

  // =====================================
  // ACCEPT / DECLINE / REVOKE / DELETE
  // =====================================

  async function manageOffer(
    record,
    action,
    internId = null
  ) {

    if (saving || loading || loadFailed) return;

    const prompts = {
      accept:
        "Confirm that the candidate has accepted this offer?",

      decline:
        "Confirm that the candidate has declined this offer?",

      revoke:
        "Revoke this offer letter?",

      delete:
        "Delete this draft offer letter?",

      link:
        "Confirm that you verified the candidate's identity and this matching intern account?",
    };

    if (action === "link" && !internId) {

      setError("Select a verified intern account.");

      return;

    }

    if (!window.confirm(prompts[action])) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {

      const { error } = await supabase.rpc(
        "manage_offer_letter",
        {
          p_action: action,
          p_id: record.id,
          p_fields: {},
          p_intern_id: internId,
          p_verified: action === "link",
        }
      );

      if (error) throw error;

      resetForm();

      await fetchData();

      const messages = {
        accept: "Offer marked as accepted.",
        decline: "Offer marked as declined.",
        revoke: "Offer letter revoked successfully.",
        delete: "Draft deleted successfully.",
        link: "Offer linked to intern successfully.",
      };

      setMessage(messages[action]);

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // PRINT / SAVE PDF
  // =====================================

  async function printOffer(record) {

    if (
      saving ||
      loading ||
      loadFailed ||
      !canPrint(record)
    ) return;

    const printWindow = window.open(
      "",
      "_blank",
      "width=1000,height=850"
    );

    if (!printWindow) {
      setError("Please allow browser pop-ups.");
      return;
    }

    printWindow.opener = null;

    setSaving(true);
    setError("");

    try {

      const { data, error } = await supabase.rpc(
        "get_admin_offer_letters"
      );

      if (error) throw error;

      const current = data?.offers?.find(
        item =>
          item.id === record.id &&
          canPrint(item)
      );

      if (!current) {
        throw new Error(
          "This offer is no longer available."
        );
      }

      const doc = printWindow.document;

      doc.title = current.document_number;

      const style = doc.createElement("style");

      style.textContent = `
        @page {
          size: A4 portrait;
          margin: 18mm;
        }

        * {
          box-sizing: border-box;
          print-color-adjust: exact;
          -webkit-print-color-adjust: exact;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
          color: #172554;
          background: white;
        }

        .letter {
          padding: 30px;
          border: 3px solid #204db2;
          overflow-wrap: anywhere;
        }

        h1 {
          text-align: center;
          font-size: 34px;
          margin-bottom: 10px;
        }

        h2 {
          text-align: center;
          color: #204db2;
          border-bottom: 2px solid #204db2;
          padding-bottom: 18px;
        }

        p {
          font-size: 14px;
          line-height: 1.8;
          margin: 10px 0;
        }

        .demo {
          color: #dc2626;
          font-weight: bold;
          text-align: center;
        }
      `;

      doc.head.appendChild(style);

      const paper = doc.createElement("div");
      paper.className = "letter";

      function add(tag, text, className) {

        const element = doc.createElement(tag);

        element.textContent = text;

        if (className) {
          element.className = className;
        }

        paper.appendChild(element);

      }

      if (current.is_demo) {
        add(
          "p",
          "Techstrota DOCUMENT — NOT OFFICIAL",
          "demo"
        );
      }

      add("h1", current.organization);
      add("h2", "INTERNSHIP OFFER LETTER");

      add(
        "p",
        `Reference: ${current.document_number}`
      );

      add(
        "p",
        `Date: ${formatDate(current.issue_date)}`
      );

      add("p", `Dear ${current.recipient_name},`);

      add(
        "p",
        `We are pleased to offer you the position of ${current.position} in the ${current.domain} domain at ${current.organization}.`
      );

      add("p", `Position: ${current.position}`);
      add("p", `Department: ${current.domain}`);

      add(
        "p",
        `Joining Date: ${formatDate(current.start_date)}`
      );

      add(
        "p",
        `End Date: ${formatDate(current.end_date)}`
      );

      add(
        "p",
        `Duration: ${getDuration(
          current.start_date,
          current.end_date
        )} calendar days`
      );

      add("p", `Mode: ${current.mode}`);

      add("p", `Offer Status: ${current.status}`);

      add(
        "p",
        "We look forward to your participation in the internship program."
      );

      add("p", "Regards,");
      add("p", current.authorized_by);
      add("p", "Authorized Signatory");
      add("p", current.organization);

      doc.body.replaceChildren(paper);

      printWindow.focus();
      printWindow.print();

    } catch (err) {

      printWindow.close();
      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // SEARCH AND FILTER
  // =====================================

  const filteredOffers = offers.filter(record => {

    const matchesSearch = [
      record.recipient_name,
      record.email,
      record.document_number,
      record.domain,
      record.position,
    ].some(value =>
      String(value || "")
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    );

    return (
      matchesSearch &&
      (filter === "All" || record.status === filter)
    );

  });

  const countStatus = status =>
    offers.filter(item => item.status === status).length;

  const statistics = [
    ["files", "Total Offers", offers.length],
    ["file-earmark-text", "Drafts", countStatus("Draft")],
    ["envelope-check", "Issued", countStatus("Issued")],
    ["check-circle", "Accepted", countStatus("Accepted")],
    ["person-x", "Declined", countStatus("Declined")],
    ["x-circle", "Revoked", countStatus("Revoked")],
  ];

  // =====================================
  // MAIN UI
  // =====================================

  return (

    <div className="am-page">

      <div className="am-container">

        <Link to="/admin" className="am-back">
          <i className="bi bi-arrow-left" />
          {" "}Back to Admin Dashboard
        </Link>

        {/* Hero Section */}

        <section className="am-hero">

          <div className="am-hero-icon">
            <i className="bi bi-envelope-paper" />
          </div>

          <div className="am-hero-text">

            <span>ADMIN MANAGEMENT</span>

            <h1>Offer Letters Management</h1>

            <p>
              Create internship offer letters,
              manage acceptance and link intern accounts.
            </p>

          </div>

        </section>

        {/* Statistics */}

        <div className="am-stats">

          {statistics.map(([icon, title, value]) => (

            <div className="am-stat" key={title}>

              <i className={`bi bi-${icon}`} />

              <div>
                <p>{title}</p>
                <h2>
                  {loading || loadFailed ? "—" : value}
                </h2>
              </div>

            </div>

          ))}

        </div>

        {/* Messages */}

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {message && (
          <div className="alert alert-success" role="status">
            {message}
          </div>
        )}

        {/* Offer Letter Form */}

        <section className="am-panel">

          <h2>
            {form.id
              ? "Edit Draft Offer"
              : "Create Offer Letter"}
          </h2>

          <form onSubmit={saveOffer}>

            <fieldset
              disabled={loading || saving || loadFailed}
            >

              <div className="am-form-grid">

                <label className="am-field">

                  <span>Select Candidate</span>

                  <select
                    value={form.candidate_id}
                    onChange={e =>
                      selectCandidate(e.target.value)
                    }
                    disabled={Boolean(form.id)}
                    required
                  >

                    <option value="">
                      Select candidate
                    </option>

                    {availableCandidates.map(candidate => (

                      <option
                        key={candidate.id}
                        value={candidate.id}
                      >
                        {candidate.name} — {candidate.email}
                      </option>

                    ))}

                  </select>

                </label>

                <label className="am-field">

                  <span>Candidate Email</span>

                  <input
                    value={selectedCandidate?.email || ""}
                    readOnly
                  />

                </label>

                <label className="am-field">

                  <span>Internship Domain</span>

                  <input
                    value={selectedCandidate?.domain || ""}
                    readOnly
                  />

                </label>

                <label className="am-field">

                  <span>Internship Position</span>

                  <input
                    name="position"
                    value={form.position}
                    onChange={handleChange}
                    required
                  />

                </label>

                <label className="am-field">

                  <span>Organization</span>

                  <input
                    name="organization"
                    value={form.organization}
                    onChange={handleChange}
                    required
                  />

                </label>

                <label className="am-field">

                  <span>Joining Date</span>

                  <input
                    type="date"
                    name="start_date"
                    value={form.start_date}
                    onChange={handleChange}
                    required
                  />

                </label>

                <label className="am-field">

                  <span>End Date</span>

                  <input
                    type="date"
                    name="end_date"
                    min={form.start_date || undefined}
                    value={form.end_date}
                    onChange={handleChange}
                    required
                  />

                </label>

                <label className="am-field">

                  <span>Internship Duration</span>

                  <input
                    value={`${getDuration(
                      form.start_date,
                      form.end_date
                    )} Calendar Days`}
                    readOnly
                  />

                </label>

                <label className="am-field">

                  <span>Internship Mode</span>

                  <select
                    name="mode"
                    value={form.mode}
                    onChange={handleChange}
                  >
                    <option>Offline</option>
                    <option>Online</option>
                    <option>Hybrid</option>
                  </select>

                </label>

                <label className="am-field">

                  <span>Authorized By</span>

                  <input
                    name="authorized_by"
                    value={form.authorized_by}
                    onChange={handleChange}
                    placeholder="Authorized person name"
                    required
                  />

                </label>

              </div>

              {!availableCandidates.length && (

                <div className="alert alert-info">

                  No selected candidates available
                  without an existing offer.

                  {" "}

                  <Link to="/admin/modules/candidates">
                    Open Candidates Management
                  </Link>

                </div>

              )}

              {/* Demo Option */}

              <label className="form-check mb-3">

                <input
                  type="checkbox"
                  className="form-check-input"
                  name="is_demo"
                  checked={form.is_demo}
                  onChange={handleChange}
                />

                <span className="form-check-label">
                  Create as Techstrota Offer Letter
                </span>

              </label>

              {!form.is_demo && (

                <label className="form-check mb-3">

                  <input
                    type="checkbox"
                    className="form-check-input"
                    name="verified"
                    checked={form.verified}
                    onChange={handleChange}
                  />

                  <span className="form-check-label">

                    I have verified the candidate
                    and offer letter details.

                  </span>

                </label>

              )}

              {/* Form Buttons */}

              <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">

                <button
                  type="button"
                  className="am-outline"
                  onClick={resetForm}
                >
                  <i className="bi bi-arrow-counterclockwise" />
                  {" "}Reset
                </button>

                <button
                  type="submit"
                  value="draft"
                  className="am-outline"
                  disabled={!form.candidate_id}
                >
                  <i className="bi bi-save" />
                  {" "}Save Draft
                </button>

                <button
                  type="submit"
                  value="issue"
                  className="am-btn"
                  disabled={!form.candidate_id}
                >
                  <i className="bi bi-envelope-check" />
                  {" "}{saving ? "Saving..." : "Issue Offer"}
                </button>

              </div>

            </fieldset>

          </form>

        </section>

        {/* Offer Letter Preview */}

        {preview && (

          <section
            className="am-panel"
            ref={previewRef}
            style={{ scrollMarginTop: "100px" }}
          >

            <div className="am-toolbar">

              <h2>Offer Letter Preview</h2>

              <button
                type="button"
                className="am-outline"
                onClick={() => setPreview(null)}
              >
                Close
              </button>

            </div>

            <div className="cc-certificate text-start">

              {preview.is_demo && (

                <p className="cc-watermark text-center">
                  Techstrota DOCUMENT — NOT OFFICIAL
                </p>

              )}

              {!canPrint(preview) && (

                <p className="cc-watermark text-center">
                  {preview.status.toUpperCase()}
                </p>

              )}

              <h1 className="text-center">
                {preview.organization}
              </h1>

              <h2 className="text-center">
                Internship Offer Letter
              </h2>

              <p>
                Reference: {preview.document_number}
              </p>

              <p>
                Date: {formatDate(preview.issue_date)}
              </p>

              <p>
                Dear <strong>{preview.recipient_name}</strong>,
              </p>

              <p>

                We are pleased to offer you the position
                of <strong>{preview.position}</strong> in
                the {preview.domain} domain at
                {" "}{preview.organization}.

              </p>

              <p>
                <strong>Joining Date:</strong>
                {" "}{formatDate(preview.start_date)}
              </p>

              <p>
                <strong>End Date:</strong>
                {" "}{formatDate(preview.end_date)}
              </p>

              <p>
                <strong>Duration:</strong>
                {" "}{getDuration(
                  preview.start_date,
                  preview.end_date
                )} calendar days
              </p>

              <p>
                <strong>Mode:</strong> {preview.mode}
              </p>

              <p>
                <strong>Offer Status:</strong> {preview.status}
              </p>

              <p>
                We look forward to your participation
                in the internship program.
              </p>

              <p>Regards,</p>

              <strong>{preview.authorized_by}</strong>

              <p>Authorized Signatory</p>

            </div>

            <div className="d-flex justify-content-center mt-4">

              <button
                type="button"
                className="am-btn"
                disabled={
                  saving ||
                  loading ||
                  !canPrint(preview)
                }
                onClick={() => printOffer(preview)}
              >
                <i className="bi bi-printer" />
                {" "}Print / Save PDF
              </button>

            </div>

          </section>

        )}

        {/* Offer Letter Directory */}

        <section className="am-panel">

          <div className="am-toolbar">

            <h2>Offer Letter Records</h2>

            <button
              type="button"
              className="am-outline"
              disabled={loading || saving}
              onClick={fetchData}
            >
              <i className="bi bi-arrow-clockwise" />
              {" "}Refresh Data
            </button>

          </div>

          <div className="am-form-grid">

            <label className="am-field">

              <span>Search Offer</span>

              <input
                type="search"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search candidate or reference..."
              />

            </label>

            <label className="am-field">

              <span>Filter Status</span>

              <select
                value={filter}
                onChange={e => setFilter(e.target.value)}
              >
                <option>All</option>

                {statuses.map(status => (
                  <option key={status}>
                    {status}
                  </option>
                ))}

              </select>

            </label>

          </div>

          {loading ? (

            <p>Loading offer letters...</p>

          ) : loadFailed ? (

            <p>Unable to load offer letter records.</p>

          ) : (

            <div className="am-table-wrap">

              <table className="am-table">

                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Offer Reference</th>
                    <th>Position</th>
                    <th>Joining Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredOffers.map(record => (

                    <tr key={record.id}>

                      <td>
                        <strong>{record.recipient_name}</strong>
                        <small className="d-block">
                          {record.email}
                        </small>
                      </td>

                      <td>{record.document_number}</td>

                      <td>{record.position}</td>

                      <td>{formatDate(record.start_date)}</td>

                      <td>

                        <span className="am-badge">
                          {record.status}
                        </span>

                        {record.is_demo && (
                          <small className="d-block text-danger">
                            Techstrota
                          </small>
                        )}

                      </td>

                      <td>

                        <div className="am-actions flex-wrap">

                          <button
                            type="button"
                            className="am-edit"
                            title="Preview"
                            aria-label="Preview offer"
                            disabled={saving}
                            onClick={() => setPreview(record)}
                          >
                            <i className="bi bi-eye" />
                          </button>

                          {record.status === "Draft" && (

                            <>

                              <button
                                type="button"
                                className="am-edit"
                                title="Edit"
                                aria-label="Edit offer"
                                disabled={saving}
                                onClick={() => editOffer(record)}
                              >
                                <i className="bi bi-pencil-square" />
                              </button>

                              <button
                                type="button"
                                className="am-delete"
                                title="Delete Draft"
                                aria-label="Delete draft"
                                disabled={saving}
                                onClick={() =>
                                  manageOffer(record, "delete")
                                }
                              >
                                <i className="bi bi-trash" />
                              </button>

                            </>

                          )}

                          {canPrint(record) && (

                            <>

                              <button
                                type="button"
                                className="am-edit"
                                title="Print Offer"
                                aria-label="Print offer"
                                disabled={saving}
                                onClick={() => printOffer(record)}
                              >
                                <i className="bi bi-printer" />
                              </button>

                              <button
                                type="button"
                                className="am-delete"
                                title="Revoke Offer"
                                aria-label="Revoke offer"
                                disabled={saving}
                                onClick={() =>
                                  manageOffer(record, "revoke")
                                }
                              >
                                <i className="bi bi-x-circle" />
                              </button>

                            </>

                          )}

                          {record.status === "Issued" && (

                            <>

                              <button
                                type="button"
                                className="am-outline"
                                disabled={saving}
                                onClick={() =>
                                  manageOffer(record, "accept")
                                }
                              >
                                Accept
                              </button>

                              <button
                                type="button"
                                className="am-outline"
                                disabled={saving}
                                onClick={() =>
                                  manageOffer(record, "decline")
                                }
                              >
                                Decline
                              </button>

                            </>

                          )}

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

              {!filteredOffers.length && (
                <p className="text-center py-4">
                  No offer letters found.
                </p>
              )}

            </div>

          )}

        </section>

        {/* Link Verified Intern Account */}

        <section className="am-panel">

          <h2>
            <i className="bi bi-person-check" />
            {" "}Intern Account Synchronization
          </h2>

          <p>

            Link issued offers to verified, active intern
            accounts with matching email addresses.

          </p>

          {offers.filter(canPrint).map(record => {

            const matchingInterns = interns.filter(
              intern =>
                normalizeEmail(intern.email) ===
                normalizeEmail(record.email)
            );

            return (

              <div
                className="am-panel"
                key={record.id}
              >

                <h3>{record.recipient_name}</h3>

                <p>{record.email}</p>

                {record.linked_certificate_id ? (

                  <div className="text-success">
                    <i className="bi bi-check-circle-fill" />
                    {" "}Linked to Intern Certificates
                  </div>

                ) : matchingInterns.length ? (

                  <div className="d-flex flex-wrap gap-3">

                    <select
                      className="form-select"
                      style={{ maxWidth: "360px" }}
                      value={linkSelections[record.id] || ""}
                      onChange={e =>
                        setLinkSelections(previous => ({
                          ...previous,
                          [record.id]: e.target.value,
                        }))
                      }
                    >

                      <option value="">
                        Select verified intern
                      </option>

                      {matchingInterns.map(intern => (

                        <option key={intern.id} value={intern.id}>
                          {intern.name} — {intern.email}
                        </option>

                      ))}

                    </select>

                    <button
                      type="button"
                      className="am-btn"
                      disabled={
                        saving ||
                        loading ||
                        !linkSelections[record.id]
                      }
                      onClick={() =>
                        manageOffer(
                          record,
                          "link",
                          linkSelections[record.id]
                        )
                      }
                    >
                      Link Intern Account
                    </button>

                  </div>

                ) : (

                  <p className="text-muted">
                    No matching verified active intern
                    account available.
                  </p>

                )}

              </div>

            );

          })}

          {!offers.some(canPrint) && (
            <p>No issued offers available for linking.</p>
          )}

        </section>

      </div>

    </div>

  );

}

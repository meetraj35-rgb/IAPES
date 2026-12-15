
import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import { Link } from "react-router-dom";
import supabase from "../../../config/supabase";
import "../../../Style/Meetraj/AdminWorkspace.css";

const documentTypes = [
  "Completion Certificate",
  "Completion Letter",
];

const emptyForm = {
  intern_id: "",
  document_type: "Completion Certificate",
  domain: "",
  organization: "IAPES",
  start_date: "",
  end_date: "",
  authorized_by: "",
  is_demo: true,
  verified: false,
};

function formatDate(date) {

  if (!date) return "Not specified";

  return new Date(`${date}T00:00:00`)
    .toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

}

function percentage(value) {
  return value == null ? "Not recorded" : `${value}%`;
}

export default function CompletionCertificates() {

  const [interns, setInterns] = useState([]);
  const [documents, setDocuments] = useState([]);

  const [form, setForm] = useState(emptyForm);

  const [preview, setPreview] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // =====================================
  // FETCH INTERNS AND DOCUMENTS
  // =====================================

  const fetchData = useCallback(async () => {

    setLoading(true);
    setError("");

    try {

      const { data, error } = await supabase.rpc(
        "get_admin_completion_documents"
      );

      if (error) throw error;

      setInterns(data?.interns || []);
      setDocuments(data?.documents || []);

    } catch (err) {

      setInterns([]);
      setDocuments([]);
      setError(err.message);

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {

    fetchData();

  }, [fetchData]);

  // SELECTED INTERN

  const selectedIntern = interns.find(
    intern => intern.id === form.intern_id
  );

  const existingDocument = documents.find(
    document =>
      document.intern_id === form.intern_id &&
      document.document_type === form.document_type
  );

  const locked = Boolean(

    existingDocument &&

    (
      existingDocument.status === "Revoked" ||

      (
        existingDocument.status === "Issued" &&
        !existingDocument.is_demo
      )
    )

  );

  // =====================================
  // AUTO-FILL INTERN DETAILS
  // =====================================

  function selectDocument(internId, documentType) {

    const intern = interns.find(
      item => item.id === internId
    );

    const existing = documents.find(
      item =>
        item.intern_id === internId &&
        item.document_type === documentType
    );

    setForm({

      ...emptyForm,

      intern_id: internId,

      document_type: documentType,

      domain:
        existing?.domain ||
        intern?.domain || "",

      organization:
        existing?.organization || "IAPES",

      start_date:
        existing?.start_date ||
        intern?.start_date || "",

      end_date:
        existing?.end_date ||
        intern?.end_date || "",

      authorized_by:
        existing?.authorized_by || "",

      is_demo:
        existing?.is_demo ?? true,

      verified: false,

    });

    setError("");
    setMessage("");
    setPreview(null);

  }

  // HANDLE FORM INPUTS

  function handleChange(e) {

    const { name, value, checked, type } =
      e.target;

    setForm(previous => ({

      ...previous,

      [name]:
        type === "checkbox" ? checked : value,

    }));

  }

  function resetForm() {

    setForm({ ...emptyForm });

    setPreview(null);
    setError("");
    setMessage("");

  }

  // =====================================
  // SAVE DRAFT OR ISSUE DOCUMENT
  // =====================================

  async function saveDocument(e, issue) {

    e.preventDefault();

    if (saving || loading || locked) return;

    setError("");
    setMessage("");

    if (!form.intern_id) {

      setError("Please select an intern.");

      return;

    }

    if (
      !form.domain.trim() ||
      !form.organization.trim() ||
      !form.start_date ||
      !form.end_date ||
      !form.authorized_by.trim()
    ) {

      setError("Please complete all document fields.");

      return;

    }

    if (form.end_date < form.start_date) {

      setError("Invalid internship date range.");

      return;

    }

    if (
      issue &&
      !form.is_demo &&
      !form.verified
    ) {

      setError(
        "Verify internship completion before issuing."
      );

      return;

    }

    if (
      existingDocument?.is_demo &&
      existingDocument?.status === "Issued"
    ) {

      if (!window.confirm(
        "Replace the existing Techstrota document?"
      )) return;

    }

    if (issue) {

      const confirmed = window.confirm(

        form.is_demo

          ? "Issue this Techstrota document?"

          : "Issue this official completion document?"

      );

      if (!confirmed) return;

    }

    setSaving(true);

    try {

      const { error } = await supabase.rpc(

        "save_completion_document",

        {

          p_intern_id: form.intern_id,

          p_document_type: form.document_type,

          p_domain: form.domain.trim(),

          p_organization: form.organization.trim(),

          p_start_date: form.start_date,

          p_end_date: form.end_date,

          p_authorized_by:
            form.authorized_by.trim(),

          p_issue: issue,

          p_is_demo: form.is_demo,

          p_verified: form.verified,

        }

      );

      if (error) throw error;

      setForm({ ...emptyForm });
      setPreview(null);

      await fetchData();

      setMessage(

        issue

          ? "Document issued successfully."

          : "Draft saved successfully."

      );

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // EDIT EXISTING DRAFT OR DEMO
  // =====================================

  function editDocument(document) {

    selectDocument(
      document.intern_id,
      document.document_type
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  }

  // =====================================
  // REVOKE CERTIFICATE
  // =====================================

  async function revokeDocument(document) {

    if (saving || loading) return;

    if (!window.confirm(
      `Revoke ${document.document_number}? This cannot be undone here.`
    )) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {

      const { error } = await supabase.rpc(

        "revoke_completion_document",

        {

          p_document_id: document.id,

        }

      );

      if (error) throw error;

      setPreview(null);
      setForm({ ...emptyForm });

      await fetchData();

      setMessage(
        "Document revoked successfully."
      );

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // PRINT / SAVE AS PDF
  // =====================================

  async function printDocument(record) {

    if (saving || loading || record.status !== "Issued") {
      return;
    }

    const printWindow = window.open(

      "",

      "_blank",

      "width=1100,height=800"

    );

    if (!printWindow) {

      setError("Please allow browser pop-ups.");

      return;

    }

    printWindow.opener = null;

    setSaving(true);
    setError("");

    try {

      // Recheck Current Document Status

      const { data, error } = await supabase.rpc(
        "get_admin_completion_documents"
      );

      if (error) throw error;

      const current = data?.documents?.find(

        document =>
          document.id === record.id &&
          document.status === "Issued"

      );

      if (!current) {

        throw new Error(
          "Document is no longer available for printing."
        );

      }

      const doc = printWindow.document;

      doc.title = current.document_number;

      const style = doc.createElement("style");

      style.textContent = `

        @page {
          size: A4 landscape;
          margin: 12mm;
        }

        * {
          box-sizing: border-box;
          print-color-adjust: exact;
          -webkit-print-color-adjust: exact;
        }

        body {
          margin: 0;
          padding: 0;
          color: #172554;
          background: #ffffff;
          font-family: Georgia, serif;
        }

        .certificate {
          border: 9px double #b89548;
          padding: 30px;
          text-align: center;
          overflow-wrap: anywhere;
          break-inside: avoid;
        }

        h1 {
          font-size: 36px;
          margin: 12px 0;
        }

        h2 {
          font-size: 26px;
          color: #a17b32;
        }

        p {
          font-size: 16px;
          line-height: 1.7;
          margin: 12px 0;
        }

        .recipient {
          font-size: 40px;
          font-style: italic;
          color: #a17b32;
        }

        .demo {
          font-weight: bold;
          color: #dc2626;
        }

        .reference {
          color: #64748b;
          font-size: 12px;
        }

      `;

      doc.head.appendChild(style);

      const certificate =
        doc.createElement("div");

      certificate.className = "certificate";

      function addText(tag, text, className) {

        const element = doc.createElement(tag);

        element.textContent = text;

        if (className) {
          element.className = className;
        }

        certificate.appendChild(element);

      }

      if (current.is_demo) {

        addText(
          "p",
          "Techstrota DOCUMENT — NOT OFFICIAL",
          "demo"
        );

      }

      addText("h1", current.organization);

      addText(
        "h2",
        `Internship ${current.document_type}`
      );

      addText(
        "p",
        "This document is presented to"
      );

      addText(
        "h1",
        current.recipient_name,
        "recipient"
      );

      addText(

        "p",

        `For successfully completing the internship in ${current.domain}.`

      );

      addText(

        "p",

        `Internship Duration: ${formatDate(current.start_date)} to ${formatDate(current.end_date)}`

      );

      addText(

        "p",

        `Issue Date: ${formatDate(current.issue_date)}`

      );

      addText(

        "p",

        `Authorized By: ${current.authorized_by}`

      );

      addText(

        "p",

        `Document ID: ${current.document_number}`,

        "reference"

      );

      doc.body.replaceChildren(certificate);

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

  const visibleDocuments = documents.filter(
    document => {

      const matchesSearch = [

        document.recipient_name,

        document.document_number,

        document.domain,

        document.document_type,

      ].some(value =>

        String(value || "")
          .toLowerCase()
          .includes(search.trim().toLowerCase())

      );

      return (

        matchesSearch &&

        (
          filter === "All" ||
          document.status === filter
        )

      );

    }
  );

  // STATISTICS

  const statistics = [

    [
      "files",
      "Total Documents",
      documents.length,
    ],

    [
      "award",
      "Issued",
      documents.filter(
        document => document.status === "Issued"
      ).length,
    ],

    [
      "file-earmark-text",
      "Drafts",
      documents.filter(
        document => document.status === "Draft"
      ).length,
    ],

    [
      "x-circle",
      "Revoked",
      documents.filter(
        document => document.status === "Revoked"
      ).length,
    ],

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

        {/* Hero */}

        <section className="am-hero">

          <div className="am-hero-icon">

            <i className="bi bi-award" />

          </div>

          <div className="am-hero-text">

            <span>ADMIN MANAGEMENT</span>

            <h1>Completion Certificates & Letters</h1>

            <p>
              Generate, issue and manage internship
              completion documents.
            </p>

          </div>

        </section>

        {/* Statistics */}

        <div className="am-stats">

          {statistics.map(([icon, label, value]) => (

            <div className="am-stat" key={label}>

              <i className={`bi bi-${icon}`} />

              <div>

                <p>{label}</p>

                <h2>
                  {loading ? "..." : value}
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

        {/* Create Document Form */}

        <section className="am-panel">

          <h2>Create Completion Document</h2>

          <form
            onSubmit={e => saveDocument(e, false)}
          >

            <fieldset disabled={loading || saving}>

              <div className="am-form-grid">

                <label className="am-field">

                  <span>Select Intern</span>

                  <select

                    value={form.intern_id}

                    onChange={e =>
                      selectDocument(
                        e.target.value,
                        form.document_type
                      )
                    }

                    required

                  >

                    <option value="">
                      Select registered intern
                    </option>

                    {interns.map(intern => (

                      <option
                        key={intern.id}
                        value={intern.id}
                      >

                        {intern.name} — {intern.email}

                      </option>

                    ))}

                  </select>

                </label>

                <label className="am-field">

                  <span>Document Type</span>

                  <select

                    value={form.document_type}

                    onChange={e =>
                      selectDocument(
                        form.intern_id,
                        e.target.value
                      )
                    }

                  >

                    {documentTypes.map(type => (

                      <option key={type}>
                        {type}
                      </option>

                    ))}

                  </select>

                </label>

              </div>

              {/* Internship Verification */}

              {selectedIntern && (

                <div className="am-panel">

                  <h2>Internship Verification</h2>

                  <div className="row g-3">

                    {[
                      [
                        "Intern Name",
                        selectedIntern.name,
                      ],
                      [
                        "Batch",
                        selectedIntern.batch || "Not assigned",
                      ],
                      [
                        "Attendance",
                        percentage(
                          selectedIntern.attendance_percentage
                        ),
                      ],
                      [
                        "Task Completion",
                        percentage(
                          selectedIntern.task_percentage
                        ),
                      ],
                      [
                        "Mentor Evaluation",
                        percentage(
                          selectedIntern.mentor_score
                        ),
                      ],
                      [
                        "Account Status",
                        selectedIntern.status,
                      ],
                    ].map(([label, value]) => (

                      <div
                        className="col-md-4 col-sm-6"
                        key={label}
                      >

                        <small>{label}</small>

                        <h5 className="mt-2">
                          {value}
                        </h5>

                      </div>

                    ))}

                  </div>

                </div>

              )}

              {locked && (

                <div className="alert alert-warning">

                  This document is already officially
                  issued or revoked and cannot be edited.

                </div>

              )}

              {/* Certificate Details */}

              <fieldset disabled={locked}>

                <div className="am-form-grid">

                  <label className="am-field">

                    <span>Internship Domain</span>

                    <input

                      name="domain"

                      value={form.domain}

                      onChange={handleChange}

                      required

                    />

                  </label>

                  <label className="am-field">

                    <span>Organization Name</span>

                    <input

                      name="organization"

                      value={form.organization}

                      onChange={handleChange}

                      required

                    />

                  </label>

                  <label className="am-field">

                    <span>Start Date</span>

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

                      min={form.start_date}

                      value={form.end_date}

                      onChange={handleChange}

                      required

                    />

                  </label>

                  <label className="am-field">

                    <span>Authorized By</span>

                    <input

                      name="authorized_by"

                      value={form.authorized_by}

                      onChange={handleChange}

                      placeholder="Authorized mentor or administrator"

                      required

                    />

                  </label>

                  <div className="am-field">

                    <span>Document Status</span>

                    <input

                      value={
                        existingDocument?.status ||
                        "New Document"
                      }

                      readOnly

                    />

                  </div>

                </div>

                {/* Demo Document Option */}

                <label className="form-check mb-3">

                  <input

                    type="checkbox"

                    className="form-check-input"

                    name="is_demo"

                    checked={form.is_demo}

                    onChange={handleChange}

                  />

                  <span className="form-check-label">

                    Create as Techstrota Document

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

                      I have verified the internship
                      completion and document details.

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

                    className="am-outline"

                  >

                    <i className="bi bi-save" />

                    {" "}Save Draft

                  </button>

                  <button

                    type="button"

                    className="am-btn"

                    onClick={e => {

                      if (e.currentTarget.form.reportValidity()) {

                        saveDocument(e, true);

                      }

                    }}

                  >

                    <i className="bi bi-award" />

                    {" "}{saving ? "Saving..." : "Issue Document"}

                  </button>

                </div>

              </fieldset>

              {locked && (

                <button
                  type="button"
                  className="am-outline mt-3"
                  onClick={resetForm}
                >
                  Reset Selection
                </button>

              )}

            </fieldset>

          </form>

        </section>

        {/* Document Preview */}

        {preview && (

          <section className="am-panel">

            <div className="am-toolbar">

              <h2>Document Preview</h2>

              <button

                type="button"

                className="am-outline"

                disabled={saving}

                onClick={() => setPreview(null)}

              >

                Close

              </button>

            </div>

            <div className="cc-certificate">

              {preview.is_demo && (

                <p className="cc-watermark">

                  Techstrota DOCUMENT — NOT OFFICIAL

                </p>

              )}

              {preview.status !== "Issued" && (

                <p className="cc-watermark">

                  {preview.status.toUpperCase()}

                </p>

              )}

              <i className="bi bi-award cc-award" />

              <h1>{preview.organization}</h1>

              <h2>

                Internship {preview.document_type}

              </h2>

              <p>This document is presented to</p>

              <h3>{preview.recipient_name}</h3>

              <p>

                For successfully completing the internship
                in <strong>{preview.domain}</strong>.

              </p>

              <p>

                Internship Duration:

                {" "}{formatDate(preview.start_date)}

                {" to "}{formatDate(preview.end_date)}

              </p>

              <div className="cc-signature">

                <strong>
                  {preview.authorized_by}
                </strong>

                <p>Authorized Signatory</p>

              </div>

              <p>

                Issue Date:

                {" "}{formatDate(preview.issue_date)}

              </p>

              <small>

                Document ID: {preview.document_number}

              </small>

            </div>

            <div className="d-flex justify-content-center mt-4">

              <button

                type="button"

                className="am-btn"

                disabled={
                  saving ||
                  loading ||
                  preview.status !== "Issued"
                }

                onClick={() => printDocument(preview)}

              >

                <i className="bi bi-printer" />

                {" "}Print / Save PDF

              </button>

            </div>

          </section>

        )}

        {/* Document Directory */}

        <section className="am-panel">

          <div className="am-toolbar">

            <h2>Completion Documents</h2>

            <button

              type="button"

              className="am-outline"

              disabled={loading || saving}

              onClick={() => {

                setPreview(null);

                setForm({ ...emptyForm });

                fetchData();

              }}

            >

              <i className="bi bi-arrow-clockwise" />

              {" "}Refresh

            </button>

          </div>

          {/* Search */}

          <div className="am-form-grid">

            <label className="am-field">

              <span>Search Document</span>

              <input

                type="search"

                placeholder="Search name or document ID..."

                value={search}

                onChange={e => setSearch(e.target.value)}

              />

            </label>

            <label className="am-field">

              <span>Filter Status</span>

              <select

                value={filter}

                onChange={e => setFilter(e.target.value)}

              >

                <option>All</option>

                <option>Draft</option>

                <option>Issued</option>

                <option>Revoked</option>

              </select>

            </label>

          </div>

          {/* Document Table */}

          {loading ? (

            <p className="text-center py-4">

              Loading completion documents...

            </p>

          ) : (

            <div className="am-table-wrap">

              <table className="am-table">

                <thead>

                  <tr>

                    <th>Intern</th>

                    <th>Document ID</th>

                    <th>Type</th>

                    <th>Issue Date</th>

                    <th>Status</th>

                    <th>Actions</th>

                  </tr>

                </thead>

                <tbody>

                  {visibleDocuments.map(document => (

                    <tr key={document.id}>

                      <td>

                        <strong>

                          {document.recipient_name}

                        </strong>

                        <br />

                        <small>{document.domain}</small>

                      </td>

                      <td>{document.document_number}</td>

                      <td>

                        {document.document_type}

                        {document.is_demo && (

                          <small className="d-block text-danger">

                            Techstrota Document

                          </small>

                        )}

                      </td>

                      <td>

                        {formatDate(document.issue_date)}

                      </td>

                      <td>

                        <span className="am-badge">

                          {document.status}

                        </span>

                      </td>

                      <td>

                        <div className="am-actions">

                          <button

                            type="button"

                            className="am-edit"

                            title="Preview"

                            aria-label="Preview document"

                            disabled={saving}

                            onClick={() =>
                              setPreview(document)
                            }

                          >

                            <i className="bi bi-eye" />

                          </button>

                          {(
                            document.status === "Draft" ||

                            (
                              document.status === "Issued" &&
                              document.is_demo
                            )

                          ) && (

                            <button

                              type="button"

                              className="am-edit"

                              title="Edit Document"

                              aria-label="Edit document"

                              disabled={saving}

                              onClick={() =>
                                editDocument(document)
                              }

                            >

                              <i className="bi bi-pencil-square" />

                            </button>

                          )}

                          {document.status === "Issued" && (

                            <>

                              <button

                                type="button"

                                className="am-edit"

                                title="Print / Save PDF"

                                aria-label="Print document"

                                disabled={saving}

                                onClick={() =>
                                  printDocument(document)
                                }

                              >

                                <i className="bi bi-printer" />

                              </button>

                              <button

                                type="button"

                                className="am-delete"

                                title="Revoke Document"

                                aria-label="Revoke document"

                                disabled={saving}

                                onClick={() =>
                                  revokeDocument(document)
                                }

                              >

                                <i className="bi bi-x-circle" />

                              </button>

                            </>

                          )}

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

              {!visibleDocuments.length && (

                <p className="text-center py-5">

                  No completion documents found.

                </p>

              )}

            </div>

          )}

        </section>

      </div>

    </div>

  );

}

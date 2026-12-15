
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import { Link } from "react-router-dom";
import supabase from "../../../config/supabase";
import "../../../Style/Meetraj/AdminWorkspace.css";

const documentTypes = [
  "Internship Certificate",
  "Workshop Certificate",
  "Training Certificate",
  "Participation Certificate",
  "Experience Letter",
];

const emptyForm = {
  id: null,
  recipient_name: "",
  college: "",
  domain: "",
  project_title: "",
  document_type: "Internship Certificate",
  description: "",
  organization: "IAPES",
  start_date: "",
  end_date: "",
  authorized_by: "",
  is_demo: true,
  verified: false,
};

// Format Date

function formatDate(value) {

  if (!value) return "—";

  return new Date(`${value}T00:00:00`)
    .toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

}

export default function ManualCertificates() {

  const [records, setRecords] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const [preview, setPreview] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const previewRef = useRef(null);

  // =====================================
  // FETCH CERTIFICATES
  // =====================================

  const fetchData = useCallback(async () => {

    setLoading(true);
    setError("");

    try {

      const { data, error } = await supabase.rpc(
        "get_manual_certificates"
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

  useEffect(() => {

    if (preview) {

      previewRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

    }

  }, [preview]);

  // =====================================
  // FORM INPUTS
  // =====================================

  function handleChange(e) {

    const { name, value, type, checked } =
      e.target;

    setForm(previous => ({

      ...previous,

      [name]:
        type === "checkbox"
          ? checked
          : value,

      ...(name !== "verified"
        ? { verified: false }
        : {}),

    }));

  }

  function resetForm() {

    setForm({ ...emptyForm });
    setPreview(null);
    setError("");
    setMessage("");

  }

  // =====================================
  // SAVE DRAFT OR ISSUE CERTIFICATE
  // =====================================

  async function saveCertificate(e) {

    e.preventDefault();

    if (saving || loading) return;

    const issue =
      e.nativeEvent.submitter?.value === "issue";

    setError("");
    setMessage("");

    if (
      issue &&
      !form.is_demo &&
      !form.verified
    ) {

      setError(
        "Verify participant details before issuing."
      );

      return;

    }

    if (issue) {

      const confirmed = window.confirm(

        form.is_demo

          ? "Issue this Techstrota certificate?"

          : "Issue this official certificate?"

      );

      if (!confirmed) return;

    }

    setSaving(true);

    try {

      const { error } = await supabase.rpc(

        "save_manual_certificate",

        {
          p_id: form.id,

          p_fields: {
            recipient_name: form.recipient_name,
            college: form.college,
            domain: form.domain,
            project_title: form.project_title,
            document_type: form.document_type,
            description: form.description,
            organization: form.organization,
            start_date: form.start_date || null,
            end_date: form.end_date || null,
            authorized_by: form.authorized_by,
            is_demo: form.is_demo,
          },

          p_issue: issue,

          p_verified: form.verified,
        }

      );

      if (error) throw error;

      setForm({ ...emptyForm });
      setPreview(null);

      await fetchData();

      setMessage(

        issue

          ? "Certificate issued successfully."

          : "Draft saved successfully."

      );

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // EDIT DRAFT CERTIFICATE
  // =====================================

  function editCertificate(record) {

    setForm({
      ...emptyForm,
      ...record,

      college: record.college || "",
      project_title: record.project_title || "",
      start_date: record.start_date || "",
      end_date: record.end_date || "",

      verified: false,
    });

    setPreview(null);
    setError("");
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  }

  // =====================================
  // DELETE DRAFT OR REVOKE ISSUED RECORD
  // =====================================

  async function changeCertificate(record, revoke) {

    if (saving || loading) return;

    const confirmed = window.confirm(

      revoke

        ? `Revoke certificate ${record.document_number}?`

        : `Delete draft for ${record.recipient_name}?`

    );

    if (!confirmed) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {

      const { error } = await supabase.rpc(

        revoke

          ? "revoke_manual_certificate"

          : "delete_manual_certificate",

        {
          p_id: record.id,
        }

      );

      if (error) throw error;

      setPreview(null);
      setForm({ ...emptyForm });

      await fetchData();

      setMessage(

        revoke

          ? "Certificate revoked successfully."

          : "Draft deleted successfully."

      );

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // PRINT / SAVE PDF
  // =====================================

  async function printCertificate(record) {

    if (
      saving ||
      loading ||
      record.status !== "Issued"
    ) return;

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

      // Verify current certificate status

      const { data, error } = await supabase.rpc(
        "get_manual_certificates"
      );

      if (error) throw error;

      const current = (data || []).find(
        item =>
          item.id === record.id &&
          item.status === "Issued"
      );

      if (!current) {

        setRecords(data || []);
        setPreview(null);

        throw new Error(
          "Certificate is no longer issued."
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
          background: #fff;
          color: #172554;
          font-family: Georgia, serif;
        }

        .certificate {
          border: 9px double #b89548;
          background: #fffdf5;
          padding: 24px;
          text-align: center;
          overflow-wrap: anywhere;
          white-space: pre-wrap;
        }

        h1 {
          font-size: 34px;
          margin: 10px 0;
        }

        h2 {
          font-size: 26px;
          color: #a17b32;
          margin: 14px 0;
        }

        p {
          font-size: 15px;
          line-height: 1.5;
          margin: 8px 0;
        }

        .name {
          font-size: 38px;
          font-style: italic;
          color: #a17b32;
        }

        .demo {
          color: #dc2626;
          font-weight: bold;
        }

        .reference {
          font-size: 11px;
          color: #64748b;
        }

      `;

      doc.head.appendChild(style);

      const paper = doc.createElement("div");

      paper.className = "certificate";

      function addText(tag, text, className) {

        const element = doc.createElement(tag);

        element.textContent = text;

        if (className) {
          element.className = className;
        }

        paper.appendChild(element);

      }

      if (current.is_demo) {

        addText(
          "p",
          "Techstrota DOCUMENT — NOT OFFICIAL",
          "demo"
        );

      }

      addText("h1", current.organization);

      addText("h2", current.document_type);

      addText("p", "Presented to");

      addText(
        "h1",
        current.recipient_name,
        "name"
      );

      if (current.college) {
        addText("p", current.college);
      }

      addText("h2", current.domain);

      addText("p", current.description);

      if (current.project_title) {

        addText(
          "p",
          `Project: ${current.project_title}`
        );

      }

      if (current.start_date && current.end_date) {

        addText(

          "p",

          `Duration: ${formatDate(current.start_date)} to ${formatDate(current.end_date)}`

        );

      }

      addText(

        "p",

        `Authorized By: ${current.authorized_by}`

      );

      addText(

        "p",

        `Issue Date: ${formatDate(current.issue_date)}`

      );

      addText(

        "p",

        `Certificate No: ${current.document_number}`,

        "reference"

      );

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

  const visibleRecords = records.filter(record => {

    const matchesSearch = [

      record.recipient_name,
      record.document_number,
      record.domain,
      record.college,
      record.document_type,

    ].some(value =>

      String(value || "")
        .toLowerCase()
        .includes(search.trim().toLowerCase())

    );

    return (

      matchesSearch &&

      (
        filter === "All" ||
        record.status === filter
      )

    );

  });

  // STATISTICS

  const statistics = [

    [
      "files",
      "Total Certificates",
      records.length,
    ],

    [
      "award",
      "Issued",
      records.filter(
        r => r.status === "Issued"
      ).length,
    ],

    [
      "file-earmark-text",
      "Drafts",
      records.filter(
        r => r.status === "Draft"
      ).length,
    ],

    [
      "x-circle",
      "Revoked",
      records.filter(
        r => r.status === "Revoked"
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

        {/* Hero Section */}

        <section className="am-hero">

          <div className="am-hero-icon">

            <i className="bi bi-file-earmark-check" />

          </div>

          <div className="am-hero-text">

            <span>ADMIN MANAGEMENT</span>

            <h1>Manual Certificates</h1>

            <p>

              Create and manage customized certificates
              for students and external participants.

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

        {/* Certificate Form */}

        <section className="am-panel">

          <h2>

            {form.id
              ? "Edit Draft Certificate"
              : "Create Manual Certificate"}

          </h2>

          <form onSubmit={saveCertificate}>

            <fieldset disabled={loading || saving}>

              <div className="am-form-grid">

                <label className="am-field">

                  <span>Student Full Name</span>

                  <input
                    name="recipient_name"
                    value={form.recipient_name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    required
                  />

                </label>

                <label className="am-field">

                  <span>College Name</span>

                  <input
                    name="college"
                    value={form.college}
                    onChange={handleChange}
                    placeholder="Enter college name"
                  />

                </label>

                <label className="am-field">

                  <span>Certificate Type</span>

                  <select
                    name="document_type"
                    value={form.document_type}
                    onChange={handleChange}
                  >

                    {documentTypes.map(type => (

                      <option key={type}>
                        {type}
                      </option>

                    ))}

                  </select>

                </label>

                <label className="am-field">

                  <span>Internship / Training Domain</span>

                  <input
                    name="domain"
                    value={form.domain}
                    onChange={handleChange}
                    placeholder="Web Development"
                    required
                  />

                </label>

                <label className="am-field">

                  <span>Project Title</span>

                  <input
                    name="project_title"
                    value={form.project_title}
                    onChange={handleChange}
                    placeholder="Enter project title"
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
                    required={Boolean(form.end_date)}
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
                    required={Boolean(form.start_date)}
                  />

                </label>

                <label className="am-field">

                  <span>Authorized Person</span>

                  <input
                    name="authorized_by"
                    value={form.authorized_by}
                    onChange={handleChange}
                    placeholder="Enter authorized person's name"
                    required
                  />

                </label>

                <div className="am-field">

                  <span>Certificate Number</span>

                  <input
                    value={
                      form.document_number ||
                      "Auto Generated"
                    }
                    readOnly
                  />

                </div>

              </div>

              {/* Description */}

              <label className="am-field">

                <span>Certificate Description</span>

                <textarea
                  name="description"
                  rows="4"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Enter certificate description..."
                  required
                />

              </label>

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

                  Create as Techstrota Certificate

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

                    I have verified the participant
                    and certificate details.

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
                >

                  <i className="bi bi-save" />

                  {" "}Save Draft

                </button>

                <button
                  type="submit"
                  value="issue"
                  className="am-btn"
                >

                  <i className="bi bi-award" />

                  {" "}{saving
                    ? "Saving..."
                    : "Issue Certificate"}

                </button>

              </div>

            </fieldset>

          </form>

        </section>

        {/* Certificate Preview */}

        {preview && (

          <section
            className="am-panel"
            ref={previewRef}
            style={{ scrollMarginTop: "100px" }}
          >

            <div className="am-toolbar">

              <h2>Certificate Preview</h2>

              <button
                type="button"
                className="am-outline"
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

              <h2>{preview.document_type}</h2>

              <p>This certificate is presented to</p>

              <h3>{preview.recipient_name}</h3>

              {preview.college && (

                <p>{preview.college}</p>

              )}

              <p>

                <strong>{preview.domain}</strong>

              </p>

              <p style={{ whiteSpace: "pre-wrap" }}>

                {preview.description}

              </p>

              {preview.project_title && (

                <p>

                  Project: {preview.project_title}

                </p>

              )}

              {preview.start_date && preview.end_date && (

                <p>

                  Duration:

                  {" "}{formatDate(preview.start_date)}

                  {" to "}{formatDate(preview.end_date)}

                </p>

              )}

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

                Certificate No:

                {" "}{preview.document_number}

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
                onClick={() =>
                  printCertificate(preview)
                }
              >

                <i className="bi bi-printer" />

                {" "}Print / Save PDF

              </button>

            </div>

          </section>

        )}

        {/* Certificate Records */}

        <section className="am-panel">

          <div className="am-toolbar">

            <h2>Certificate Directory</h2>

            <button
              type="button"
              className="am-outline"
              disabled={loading || saving}
              onClick={() => {

                resetForm();
                fetchData();

              }}
            >

              <i className="bi bi-arrow-clockwise" />

              {" "}Refresh

            </button>

          </div>

          {/* Search and Filter */}

          <div className="am-form-grid">

            <label className="am-field">

              <span>Search Certificate</span>

              <input
                type="search"
                value={search}
                onChange={e =>
                  setSearch(e.target.value)
                }
                placeholder="Search name or certificate number..."
              />

            </label>

            <label className="am-field">

              <span>Filter Status</span>

              <select
                value={filter}
                onChange={e =>
                  setFilter(e.target.value)
                }
              >

                <option>All</option>
                <option>Draft</option>
                <option>Issued</option>
                <option>Revoked</option>

              </select>

            </label>

          </div>

          {/* Table */}

          {loading ? (

            <p className="text-center py-4">

              Loading certificates...

            </p>

          ) : (

            <div className="am-table-wrap">

              <table className="am-table">

                <thead>

                  <tr>

                    <th>Student Name</th>
                    <th>Certificate Number</th>
                    <th>Certificate Type</th>
                    <th>Domain</th>
                    <th>Issue Date</th>
                    <th>Status</th>
                    <th>Actions</th>

                  </tr>

                </thead>

                <tbody>

                  {visibleRecords.map(record => (

                    <tr key={record.id}>

                      <td>

                        <strong>

                          {record.recipient_name}

                        </strong>

                        <br />

                        <small>{record.college}</small>

                      </td>

                      <td>

                        {record.document_number}

                      </td>

                      <td>

                        {record.document_type}

                        {record.is_demo && (

                          <small className="d-block text-danger">

                            Techstrota

                          </small>

                        )}

                      </td>

                      <td>{record.domain}</td>

                      <td>

                        {formatDate(record.issue_date)}

                      </td>

                      <td>

                        <span className="am-badge">

                          {record.status}

                        </span>

                      </td>

                      <td>

                        <div className="am-actions">

                          {/* Preview */}

                          <button
                            type="button"
                            className="am-edit"
                            title="Preview"
                            aria-label="Preview certificate"
                            disabled={saving}
                            onClick={() =>
                              setPreview(record)
                            }
                          >

                            <i className="bi bi-eye" />

                          </button>

                          {/* Draft Actions */}

                          {record.status === "Draft" && (

                            <>

                              <button
                                type="button"
                                className="am-edit"
                                title="Edit"
                                aria-label="Edit certificate"
                                disabled={saving}
                                onClick={() =>
                                  editCertificate(record)
                                }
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
                                  changeCertificate(
                                    record,
                                    false
                                  )
                                }
                              >

                                <i className="bi bi-trash" />

                              </button>

                            </>

                          )}

                          {/* Issued Actions */}

                          {record.status === "Issued" && (

                            <>

                              <button
                                type="button"
                                className="am-edit"
                                title="Print / Save PDF"
                                aria-label="Print certificate"
                                disabled={saving}
                                onClick={() =>
                                  printCertificate(record)
                                }
                              >

                                <i className="bi bi-printer" />

                              </button>

                              <button
                                type="button"
                                className="am-delete"
                                title="Revoke"
                                aria-label="Revoke certificate"
                                disabled={saving}
                                onClick={() =>
                                  changeCertificate(
                                    record,
                                    true
                                  )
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

              {!visibleRecords.length && (

                <p className="text-center py-5">

                  No manual certificates found.

                </p>

              )}

            </div>

          )}

        </section>

      </div>

    </div>

  );

}

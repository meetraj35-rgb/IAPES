import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../../../Style/Meetraj/AdminWorkspace.css";

export function readRecords(moduleKey) {
  try {
    const data = JSON.parse(
      localStorage.getItem("iapes-admin-" + moduleKey) || "[]"
    );

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function ModulePage({
  title,
  subtitle,
  icon,
  moduleKey,
  fields,
  addLabel = "Add Record",
  documentTitle
}) {
  const emptyForm = () =>
    Object.fromEntries(
      fields.map(([key]) => [key, ""])
    );

  const [records, setRecords] = useState(
    () => readRecords(moduleKey)
  );

  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function saveRecords(nextRecords) {
    try {
      localStorage.setItem(
        "iapes-admin-" + moduleKey,
        JSON.stringify(nextRecords)
      );

      setRecords(nextRecords);
      return true;
    } catch {
      setMessage("Unable to save data in browser storage.");
      return false;
    }
  }

  function resetForm() {
    setForm(emptyForm());
    setEditing(null);
    setShowForm(false);
  }

  function openForm() {
    setForm(emptyForm());
    setEditing(null);
    setShowForm(true);
    setMessage("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    const cleanForm = Object.fromEntries(
      fields.map(([key]) => [
        key,
        String(form[key] || "").trim()
      ])
    );

    if (fields.some(([key]) => !cleanForm[key])) {
      setMessage("Please complete all required fields.");
      return;
    }

    const record = {
      ...cleanForm,
      id: editing || crypto.randomUUID()
    };

    const nextRecords = editing
      ? records.map((item) =>
          item.id === editing ? record : item
        )
      : [...records, record];

    if (saveRecords(nextRecords)) {
      setMessage(
        editing
          ? "Record updated successfully."
          : "Record added successfully."
      );

      setPreview(null);
      resetForm();
    }
  }

  function editRecord(record) {
    setForm({ ...emptyForm(), ...record });
    setEditing(record.id);
    setShowForm(true);
    setMessage("");
  }

  function deleteRecord(id) {
    if (!window.confirm("Delete this record?")) {
      return;
    }

    const nextRecords = records.filter(
      (record) => record.id !== id
    );

    if (saveRecords(nextRecords)) {
      setPreview(null);

      if (editing === id) {
        resetForm();
      }

      setMessage("Record deleted successfully.");
    }
  }

  const filteredRecords = records.filter((record) =>
    fields.some(([key]) =>
      String(record[key] || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  );

  return (
    <div className="am-page">
      <div className="am-container">

        <Link to="/admin" className="am-back">
          <i className="bi bi-arrow-left" />
          Back to Admin Dashboard
        </Link>

        {/* Page Header */}

        <section className="am-hero">

          <div className="am-hero-icon">
            <i className={`bi bi-${icon}`} />
          </div>

          <div className="am-hero-text">
            <span>ADMIN MANAGEMENT</span>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>

          <button
            className="am-btn"
            onClick={openForm}
          >
            <i className="bi bi-plus-lg" />
            {addLabel}
          </button>

        </section>

        {/* Statistics */}

        <div className="am-stats">

          <div className="am-stat">
            <i className="bi bi-folder2-open" />
            <div>
              <p>Total Records</p>
              <h2>{records.length}</h2>
            </div>
          </div>

          <div className="am-stat">
            <i className="bi bi-search" />
            <div>
              <p>Search Results</p>
              <h2>{filteredRecords.length}</h2>
            </div>
          </div>

        </div>

        {message && (
          <div className="am-notice" role="status">
            {message}
          </div>
        )}

        {/* Add and Edit Form */}

        {showForm && (
          <section className="am-panel">

            <div className="am-toolbar">
              <h2>
                {editing ? "Edit Record" : addLabel}
              </h2>

              <button
                className="am-outline"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="am-form-grid">

                {fields.map(
                  ([key, label, type = "text", options = []]) => (
                    <label className="am-field" key={key}>

                      <span>{label}</span>

                      {type === "select" ? (

                        <select
                          required
                          value={form[key] || ""}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              [key]: e.target.value
                            })
                          }
                        >
                          <option value="">
                            Select {label}
                          </option>

                          {options.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>

                      ) : type === "textarea" ? (

                        <textarea
                          required
                          rows="4"
                          value={form[key] || ""}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              [key]: e.target.value
                            })
                          }
                        />

                      ) : (

                        <input
                          type={type}
                          required
                          placeholder={`Enter ${label}`}
                          value={form[key] || ""}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              [key]: e.target.value
                            })
                          }
                        />

                      )}

                    </label>
                  )
                )}

              </div>

              <button type="submit" className="am-btn">
                <i className="bi bi-check-lg" />
                {editing ? "Update Record" : "Save Record"}
              </button>

            </form>

          </section>
        )}

        {/* Records Table */}

        <section className="am-panel">

          <div className="am-toolbar">

            <h2>{title} Records</h2>

            <div className="am-search">
              <i className="bi bi-search" />

              <input
                type="search"
                aria-label="Search records"
                placeholder="Search records..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

          </div>

          <div className="am-table-wrap">

            <table className="am-table">

              <thead>
                <tr>
                  <th>No.</th>

                  {fields.map(([key, label]) => (
                    <th key={key}>{label}</th>
                  ))}

                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredRecords.map((record, index) => (
                  <tr key={record.id}>

                    <td>{index + 1}</td>

                    {fields.map(([key]) => (
                      <td key={key}>
                        {key === "status" ? (
                          <span className="am-badge">
                            {record[key]}
                          </span>
                        ) : (
                          record[key]
                        )}
                      </td>
                    ))}

                    <td>
                      <div className="am-actions">

                        {documentTitle && (
                          <button
                            className="am-edit"
                            title="Preview document"
                            aria-label="Preview document"
                            onClick={() => setPreview(record)}
                          >
                            <i className="bi bi-file-earmark-text" />
                          </button>
                        )}

                        <button
                          className="am-edit"
                          title="Edit"
                          aria-label="Edit record"
                          onClick={() => editRecord(record)}
                        >
                          <i className="bi bi-pencil-square" />
                        </button>

                        <button
                          className="am-delete"
                          title="Delete"
                          aria-label="Delete record"
                          onClick={() => deleteRecord(record.id)}
                        >
                          <i className="bi bi-trash" />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

                {filteredRecords.length === 0 && (
                  <tr>
                    <td colSpan={fields.length + 2}>
                      <div className="am-empty">
                        <i className="bi bi-inbox" />
                        <h3>No records found</h3>
                        <p>Add a record to get started.</p>
                      </div>
                    </td>
                  </tr>
                )}

              </tbody>
            </table>

          </div>
        </section>

        {/* Document Preview */}

        {documentTitle && preview && (
          <section className="am-panel">

            <div className="am-toolbar">

              <h2>Document Preview</h2>

              <div className="am-actions">
                <button
                  className="am-btn"
                  onClick={() => window.print()}
                >
                  <i className="bi bi-printer" />
                  Print / Save PDF
                </button>

                <button
                  className="am-outline"
                  onClick={() => setPreview(null)}
                >
                  Close
                </button>
              </div>

            </div>

            <div className="am-document am-print">

              <small>Techstrota SAMPLE DOCUMENT — NOT OFFICIAL</small>

              <i className="bi bi-award" />

              <h2>IAPES</h2>
              <h1>{documentTitle}</h1>

              {fields.map(([key, label]) => (
                <p key={key}>
                  <strong>{label}: </strong>
                  {preview[key]}
                </p>
              ))}

              <p>Internship Management System</p>

            </div>

          </section>
        )}

      </div>
    </div>
  );
}
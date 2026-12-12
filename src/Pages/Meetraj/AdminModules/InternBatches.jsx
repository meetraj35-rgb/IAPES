
import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import { Link } from "react-router-dom";

import supabase from "../../../config/supabase";

import "../../../Style/Meetraj/AdminWorkspace.css";


// Empty Batch Form

const emptyForm = {
  batch_code: "",
  batch_name: "",
  domain: "",
  mentor_name: "",
  start_date: "",
  end_date: "",
  mode: "Offline",
  capacity: 10,
  status: "Upcoming",
};


export default function InternBatches() {

  const [batches, setBatches] = useState([]);

  const [interns, setInterns] = useState([]);

  const [form, setForm] = useState(emptyForm);

  const [showForm, setShowForm] = useState(false);

  const [editing, setEditing] = useState(false);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");

  const [selectedBatch, setSelectedBatch] =
    useState(null);

  const [selectedInterns, setSelectedInterns] =
    useState([]);

  const [internSearch, setInternSearch] =
    useState("");

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");


  // =====================================
  // FETCH BATCHES AND INTERNS
  // =====================================

  const fetchData = useCallback(async () => {

    setLoading(true);
    setError("");

    try {

      const { data, error } = await supabase.rpc(
        "get_admin_batches"
      );

      if (error) throw error;

      setBatches(data?.batches || []);

      setInterns(data?.interns || []);

    } catch (err) {

      setError(err.message);

      setBatches([]);
      setInterns([]);

    } finally {

      setLoading(false);

    }

  }, []);


  useEffect(() => {
    fetchData();
  }, [fetchData]);


  // =====================================
  // CREATE NEW BATCH
  // =====================================

  function openForm() {

    setForm({ ...emptyForm });

    setEditing(false);

    setSelectedBatch(null);

    setShowForm(true);

    setError("");
    setMessage("");

  }


  // Edit Existing Batch

  function editBatch(batch) {

    setForm({ ...batch });

    setEditing(true);

    setSelectedBatch(null);

    setShowForm(true);

    setError("");
    setMessage("");

  }


  // Reset Form

  function resetForm() {

    setForm({ ...emptyForm });

    setEditing(false);

    setShowForm(false);

  }


  // Update Input Fields

  function handleChange(e) {

    const { name, value } = e.target;

    setForm((previous) => ({

      ...previous,

      [name]: name === "batch_code"
        ? value.toUpperCase()
        : value,

    }));

  }


  // =====================================
  // SAVE BATCH TO DATABASE
  // =====================================

  async function handleSubmit(e) {

    e.preventDefault();

    if (saving) return;

    setSaving(true);

    setError("");
    setMessage("");

    try {

      const { error } = await supabase.rpc(
        "save_intern_batch",
        {
          p_batch_code: form.batch_code.trim(),

          p_batch_name: form.batch_name.trim(),

          p_domain: form.domain.trim(),

          p_mentor_name: form.mentor_name.trim(),

          p_start_date: form.start_date,

          p_end_date: form.end_date,

          p_mode: form.mode,

          p_capacity: Number(form.capacity),

          p_status: form.status,

          p_edit: editing,
        }
      );

      if (error) throw error;

      setMessage(
        editing
          ? "Batch updated successfully."
          : "Batch created successfully."
      );

      resetForm();

      await fetchData();

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }


  // =====================================
  // OPEN ASSIGN INTERNS PANEL
  // =====================================

  function openAssignment(batch) {

    setShowForm(false);

    setSelectedBatch(batch);

    setSelectedInterns(

      interns
        .filter(
          (intern) => intern.batch === batch.batch_code
        )
        .map((intern) => intern.id)

    );

    setInternSearch("");

    setError("");
    setMessage("");

  }


  // Select or Deselect Intern

  function toggleIntern(id) {

    setSelectedInterns((previous) =>

      previous.includes(id)

        ? previous.filter((item) => item !== id)

        : [...previous, id]

    );

  }


  // =====================================
  // SAVE INTERN ASSIGNMENTS
  // =====================================

  async function saveAssignments() {

    if (!selectedBatch || saving) return;

    if (
      selectedInterns.length > selectedBatch.capacity
    ) {

      setError("Batch capacity exceeded.");

      return;

    }

    setSaving(true);

    setError("");
    setMessage("");

    try {

      const { error } = await supabase.rpc(
        "assign_batch_interns",
        {
          p_batch_code: selectedBatch.batch_code,

          p_intern_ids: selectedInterns,
        }
      );

      if (error) throw error;

      setMessage(
        "Intern assignments saved successfully."
      );

      setSelectedBatch(null);

      setSelectedInterns([]);

      await fetchData();

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }


  // =====================================
  // DELETE BATCH
  // =====================================

  async function deleteBatch(batch) {

    if (saving) return;

    if (batch.assigned_count > 0) {

      setError(
        "Remove assigned interns before deleting the batch."
      );

      return;

    }

    if (
      !window.confirm(
        `Delete batch ${batch.batch_name}?`
      )
    ) {
      return;
    }

    setSaving(true);

    setError("");
    setMessage("");

    try {

      const { error } = await supabase.rpc(
        "delete_intern_batch",
        {
          p_batch_code: batch.batch_code,
        }
      );

      if (error) throw error;

      setMessage("Batch deleted successfully.");

      resetForm();

      setSelectedBatch(null);

      await fetchData();

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }


  // =====================================
  // FILTER BATCH RECORDS
  // =====================================

  const filteredBatches = batches.filter((batch) => {

    const matchesSearch = [

      batch.batch_code,
      batch.batch_name,
      batch.domain,
      batch.mentor_name,

    ].some((value) =>

      String(value || "")
        .toLowerCase()
        .includes(search.toLowerCase())

    );

    const matchesStatus =

      filter === "All" ||
      batch.status === filter;

    return matchesSearch && matchesStatus;

  });


  // Filter Available Interns

  const availableInterns = interns.filter((intern) => {

    if (!selectedBatch) return false;

    const alreadyAssigned =

      intern.batch === selectedBatch.batch_code;

    const assignedElsewhere = batches.some(

      (batch) =>
        batch.batch_code === intern.batch &&
        batch.batch_code !== selectedBatch.batch_code

    );

    const matchesSearch = [

      intern.name,
      intern.email,
      intern.domain,

    ].some((value) =>

      String(value || "")
        .toLowerCase()
        .includes(internSearch.toLowerCase())

    );

    return (

      matchesSearch &&

      (
        alreadyAssigned ||
        (
          intern.status === "active" &&
          !assignedElsewhere
        )
      )

    );

  });


  // Batch Statistics

  const totalAssigned = batches.reduce(

    (total, batch) =>
      total + Number(batch.assigned_count || 0),

    0

  );

  const statistics = [

    [
      "collection",
      "Total Batches",
      batches.length,
    ],

    [
      "check-circle",
      "Active Batches",
      batches.filter(
        (batch) => batch.status === "Active"
      ).length,
    ],

    [
      "people",
      "Assigned Interns",
      totalAssigned,
    ],

    [
      "award",
      "Completed Batches",
      batches.filter(
        (batch) => batch.status === "Completed"
      ).length,
    ],

  ];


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

            <i className="bi bi-collection" />

          </div>

          <div className="am-hero-text">

            <span>ADMIN MANAGEMENT</span>

            <h1>Intern Batches / Cohorts</h1>

            <p>
              Create and manage internship training
              batches and assign registered interns.
            </p>

          </div>

          <button
            type="button"
            className="am-btn"
            onClick={openForm}
            disabled={loading || saving}
          >

            <i className="bi bi-plus-lg" />

            Create Batch

          </button>

        </section>


        {/* Statistics */}

        <div className="am-stats">

          {statistics.map(([icon, label, value]) => (

            <div className="am-stat" key={label}>

              <i className={`bi bi-${icon}`} />

              <div>

                <p>{label}</p>

                <h2>
                  {loading ? "..." : error && !batches.length
                    ? "—"
                    : value}
                </h2>

              </div>

            </div>

          ))}

        </div>


        {/* Messages */}

        {error && (

          <div className="alert alert-danger" role="alert">

            <i className="bi bi-exclamation-circle" />

            {" "}{error}

          </div>

        )}

        {message && (

          <div className="alert alert-success" role="status">

            <i className="bi bi-check-circle" />

            {" "}{message}

          </div>

        )}


        {/* Create / Edit Batch Form */}

        {showForm && (

          <section className="am-panel">

            <div className="am-toolbar">

              <h2>

                {editing ? "Edit Batch" : "Create New Batch"}

              </h2>

              <button
                type="button"
                className="am-outline"
                onClick={resetForm}
                disabled={saving}
              >

                Cancel

              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <fieldset disabled={saving}>

                <div className="am-form-grid">

                  <label className="am-field">

                    <span>Batch ID</span>

                    <input
                      name="batch_code"
                      value={form.batch_code}
                      onChange={handleChange}
                      placeholder="IAPES-2026-01"
                      pattern="[A-Z0-9_\-]+"
                      disabled={editing}
                      required
                    />

                  </label>


                  <label className="am-field">

                    <span>Batch Name</span>

                    <input
                      name="batch_name"
                      value={form.batch_name}
                      onChange={handleChange}
                      placeholder="Web Development Batch"
                      required
                    />

                  </label>


                  <label className="am-field">

                    <span>Internship Domain</span>

                    <input
                      name="domain"
                      value={form.domain}
                      onChange={handleChange}
                      placeholder="Web Development"
                      required
                    />

                  </label>


                  <label className="am-field">

                    <span>Mentor Name</span>

                    <input
                      name="mentor_name"
                      value={form.mentor_name}
                      onChange={handleChange}
                      placeholder="Enter mentor name"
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
                      value={form.end_date}
                      min={form.start_date}
                      onChange={handleChange}
                      required
                    />

                  </label>


                  <label className="am-field">

                    <span>Internship Mode</span>

                    <select
                      name="mode"
                      value={form.mode}
                      onChange={handleChange}
                      required
                    >

                      <option>Offline</option>

                      <option>Online</option>

                      <option>Hybrid</option>

                    </select>

                  </label>


                  <label className="am-field">

                    <span>Batch Capacity</span>

                    <input
                      type="number"
                      name="capacity"
                      value={form.capacity}
                      onChange={handleChange}
                      min="1"
                      step="1"
                      required
                    />

                  </label>


                  <label className="am-field">

                    <span>Batch Status</span>

                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      required
                    >

                      <option>Upcoming</option>

                      <option>Active</option>

                      <option>Completed</option>

                    </select>

                  </label>

                </div>

                <div className="d-flex justify-content-center gap-3">

                  <button
                    type="button"
                    className="am-outline"
                    onClick={() =>
                      setForm(
                        editing
                          ? { ...batches.find(
                              (batch) =>
                                batch.batch_code === form.batch_code
                            ) }
                          : { ...emptyForm }
                      )
                    }
                  >

                    <i className="bi bi-arrow-counterclockwise" />

                    Reset

                  </button>

                  <button
                    type="submit"
                    className="am-btn"
                    disabled={saving}
                  >

                    <i className="bi bi-check-lg" />

                    {saving
                      ? "Saving..."
                      : editing
                      ? "Update Batch"
                      : "Create Batch"}

                  </button>

                </div>

              </fieldset>

            </form>

          </section>

        )}


        {/* Assign Interns Section */}

        {selectedBatch && (

          <section className="am-panel">

            <div className="am-toolbar">

              <h2>Assign Interns</h2>

              <button
                type="button"
                className="am-outline"
                onClick={() => setSelectedBatch(null)}
                disabled={saving}
              >

                Close

              </button>

            </div>


            <h4>{selectedBatch.batch_name}</h4>

            <p>

              Batch ID: {selectedBatch.batch_code}

            </p>

            <p>

              Selected Interns:

              {" "}

              <strong>

                {selectedInterns.length} /
                {selectedBatch.capacity}

              </strong>

            </p>


            <div className="am-search mb-3">

              <i className="bi bi-search" />

              <input
                type="search"
                placeholder="Search interns..."
                value={internSearch}
                onChange={(e) =>
                  setInternSearch(e.target.value)
                }
              />

            </div>


            <div className="am-table-wrap">

              <table className="am-table">

                <thead>

                  <tr>

                    <th>Select</th>

                    <th>Intern Name</th>

                    <th>Email</th>

                    <th>Domain</th>

                    <th>Status</th>

                  </tr>

                </thead>

                <tbody>

                  {availableInterns.map((intern) => {

                    const checked =
                      selectedInterns.includes(intern.id);

                    return (

                      <tr key={intern.id}>

                        <td>

                          <input
                            type="checkbox"
                            className="form-check-input"
                            aria-label={`Select ${intern.name || "intern"}`}
                            checked={checked}
                            disabled={
                              saving ||
                              (
                                !checked &&
                                selectedInterns.length >=
                                selectedBatch.capacity
                              )
                            }
                            onChange={() =>
                              toggleIntern(intern.id)
                            }
                          />

                        </td>

                        <td>{intern.name || "Intern"}</td>

                        <td>{intern.email}</td>

                        <td>

                          {intern.domain || "Not assigned"}

                        </td>

                        <td>

                          <span className="am-badge">

                            {intern.status}

                          </span>

                        </td>

                      </tr>

                    );

                  })}

                </tbody>

              </table>

              {availableInterns.length === 0 && (

                <p className="text-center py-4">

                  No available interns found.

                </p>

              )}

            </div>


            <div className="d-flex justify-content-end mt-4">

              <button
                type="button"
                className="am-btn"
                disabled={saving || loading}
                onClick={saveAssignments}
              >

                <i className="bi bi-person-check" />

                {saving
                  ? "Saving..."
                  : "Save Assignments"}

              </button>

            </div>

          </section>

        )}


        {/* Batch Directory */}

        <section className="am-panel">

          <div className="am-toolbar">

            <h2>Batch Directory</h2>

            <button
              type="button"
              className="am-outline"
              disabled={loading || saving}
              onClick={() => {
                setSelectedBatch(null);
                resetForm();
                fetchData();
              }}
            >

              <i className="bi bi-arrow-clockwise" />

              Refresh

            </button>

          </div>


          {/* Search and Filter */}

          <div className="am-toolbar">

            <div className="am-search">

              <i className="bi bi-search" />

              <input
                type="search"
                placeholder="Search batches..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </div>

            <label className="am-field">

              <select
                aria-label="Filter batch status"
                value={filter}
                onChange={(e) =>
                  setFilter(e.target.value)
                }
              >

                <option>All</option>

                <option>Upcoming</option>

                <option>Active</option>

                <option>Completed</option>

              </select>

            </label>

          </div>


          {/* Database Records */}

          {loading ? (

            <div className="text-center py-5">

              <div
                className="spinner-border text-primary"
                role="status"
              />

              <p className="mt-3">

                Loading internship batches...

              </p>

            </div>

          ) : (

            <div className="am-table-wrap">

              <table className="am-table">

                <thead>

                  <tr>

                    <th>Batch ID</th>

                    <th>Batch Name</th>

                    <th>Domain</th>

                    <th>Mentor</th>

                    <th>Start Date</th>

                    <th>End Date</th>

                    <th>Mode</th>

                    <th>Interns</th>

                    <th>Status</th>

                    <th>Actions</th>

                  </tr>

                </thead>

                <tbody>

                  {filteredBatches.map((batch) => (

                    <tr key={batch.batch_code}>

                      <td>{batch.batch_code}</td>

                      <td>{batch.batch_name}</td>

                      <td>{batch.domain}</td>

                      <td>{batch.mentor_name}</td>

                      <td>{batch.start_date}</td>

                      <td>{batch.end_date}</td>

                      <td>{batch.mode}</td>

                      <td>

                        {batch.assigned_count} /
                        {batch.capacity}

                      </td>

                      <td>

                        <span className="am-badge">

                          {batch.status}

                        </span>

                      </td>

                      <td>

                        <div className="am-actions">

                          {/* Assign Interns */}

                          <button
                            type="button"
                            className="am-edit"
                            title="Assign Interns"
                            aria-label="Assign Interns"
                            disabled={saving}
                            onClick={() => {

                              openAssignment(batch);

                              window.scrollTo({
                                top: 0,
                                behavior: "smooth",
                              });

                            }}
                          >

                            <i className="bi bi-person-plus" />

                          </button>


                          {/* Edit */}

                          <button
                            type="button"
                            className="am-edit"
                            title="Edit Batch"
                            aria-label="Edit Batch"
                            disabled={saving}
                            onClick={() => {

                              editBatch(batch);

                              window.scrollTo({
                                top: 0,
                                behavior: "smooth",
                              });

                            }}
                          >

                            <i className="bi bi-pencil-square" />

                          </button>


                          {/* Delete */}

                          <button
                            type="button"
                            className="am-delete"
                            title="Delete Batch"
                            aria-label="Delete Batch"
                            disabled={saving}
                            onClick={() =>
                              deleteBatch(batch)
                            }
                          >

                            <i className="bi bi-trash" />

                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

              {filteredBatches.length === 0 && (

                <p className="text-center py-4">

                  No batch records found.

                </p>

              )}

            </div>

          )}

        </section>

      </div>

    </div>

  );

}


import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import { Link } from "react-router-dom";
import supabase from "../../../config/supabase";
import "../../../Style/Meetraj/AdminWorkspace.css";

const emptyForm = {
  id: null,
  batch_name: "",
  interviewer: "",
  interview_date: "",
  interview_time: "",
  mode: "Offline",
  venue: "",
  instructions: "",
};

const emptyReview = {
  id: "",
  name: "",
  result: "Completed",
  feedback: "",
};

export default function InterviewBatches() {

  const [batches, setBatches] = useState([]);
  const [candidates, setCandidates] = useState([]);

  const [form, setForm] = useState(emptyForm);

  const [selectedCandidates, setSelectedCandidates] =
    useState([]);

  const [review, setReview] = useState(emptyReview);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  // =====================================
  // FETCH INTERVIEW DATA
  // =====================================

  const fetchData = useCallback(async () => {

    setLoading(true);
    setError("");

    try {

      const { data, error } = await supabase.rpc(
        "get_admin_interviews"
      );

      if (error) throw error;

      setBatches(data?.batches || []);

      setCandidates(data?.candidates || []);

    } catch (err) {

      setError(err.message);

      setBatches([]);
      setCandidates([]);

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {

    fetchData();

  }, [fetchData]);

  // =====================================
  // HANDLE FORM INPUTS
  // =====================================

  function handleChange(e) {

    const { name, value } = e.target;

    setForm(previous => ({

      ...previous,

      [name]: value,

    }));

  }

  function resetForm() {

    setForm({ ...emptyForm });

    setSelectedCandidates([]);

  }

  // =====================================
  // AVAILABLE CANDIDATES
  // =====================================

  const availableCandidates = candidates.filter(

    candidate =>

      (
        candidate.status === "Shortlisted" &&
        !candidate.batch_id
      )

      ||

      (
        form.id &&
        candidate.batch_id === form.id
      )

  );

  function toggleCandidate(id) {

    setSelectedCandidates(previous =>

      previous.includes(id)

        ? previous.filter(item => item !== id)

        : [...previous, id]

    );

  }

  // =====================================
  // SAVE INTERVIEW BATCH
  // =====================================

  async function saveBatch(e) {

    e.preventDefault();

    if (saving || loading) return;

    setError("");
    setMessage("");

    if (!selectedCandidates.length) {

      setError(
        "Select at least one shortlisted candidate."
      );

      return;

    }

    setSaving(true);

    try {

      const { error } = await supabase.rpc(

        "save_interview_batch",

        {

          p_id: form.id,

          p_fields: {

            batch_name: form.batch_name,

            interviewer: form.interviewer,

            interview_date: form.interview_date,

            interview_time: form.interview_time,

            mode: form.mode,

            venue: form.venue,

            instructions: form.instructions,

          },

          p_candidate_ids: selectedCandidates,

        }

      );

      if (error) throw error;

      setMessage(

        form.id

          ? "Interview batch updated successfully."

          : "Interview batch scheduled successfully."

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
  // EDIT / RESCHEDULE BATCH
  // =====================================

  function editBatch(batch) {

    setForm({

      id: batch.id,

      batch_name: batch.batch_name,

      interviewer: batch.interviewer,

      interview_date: batch.interview_date,

      interview_time:
        batch.interview_time.slice(0, 5),

      mode: batch.mode,

      venue: batch.venue,

      instructions: batch.instructions || "",

    });

    setSelectedCandidates(

      batch.candidates.map(

        candidate => candidate.candidate_id

      )

    );

    setMessage("");
    setError("");

    window.scrollTo({

      top: 0,

      behavior: "smooth",

    });

  }

  // =====================================
  // DELETE INTERVIEW BATCH
  // =====================================

  async function deleteBatch(batch) {

    if (saving || loading) return;

    if (!window.confirm(

      `Delete interview batch "${batch.batch_name}"?`

    )) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {

      const { error } = await supabase.rpc(

        "delete_interview_batch",

        {

          p_id: batch.id,

        }

      );

      if (error) throw error;

      if (form.id === batch.id) {

        resetForm();

      }

      setReview({ ...emptyReview });

      await fetchData();

      setMessage(
        "Interview batch deleted successfully."
      );

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // OPEN INTERVIEW RESULT
  // =====================================

  function openReview(candidate) {

    setReview({

      id: candidate.id,

      name: candidate.name,

      result: "Completed",

      feedback: candidate.feedback || "",

    });

    setError("");
    setMessage("");

  }

  // =====================================
  // SAVE INTERVIEW RESULT
  // =====================================

  async function saveResult(e) {

    e.preventDefault();

    if (saving || loading) return;

    if (

      ["Selected", "Rejected"].includes(review.result)

      &&

      !window.confirm(

        `Confirm ${review.result} for ${review.name}? Final results cannot be edited here.`

      )

    ) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {

      const { error } = await supabase.rpc(

        "update_interview_result",

        {

          p_id: review.id,

          p_result: review.result,

          p_feedback: review.feedback,

        }

      );

      if (error) throw error;

      setReview({ ...emptyReview });

      resetForm();

      await fetchData();

      setMessage(

        "Interview result saved. Candidate status updated."

      );

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // SEARCH AND FILTER
  // =====================================

  const filteredBatches = batches.filter(batch => {

    const matchesSearch = [

      batch.batch_name,

      batch.interviewer,

      batch.venue,

      ...batch.candidates.map(
        candidate => candidate.name
      ),

    ].some(value =>

      String(value || "")
        .toLowerCase()
        .includes(search.trim().toLowerCase())

    );

    const matchesFilter =

      filter === "All" ||

      batch.candidates.some(

        candidate => candidate.result === filter

      );

    return matchesSearch && matchesFilter;

  });

  // =====================================
  // STATISTICS
  // =====================================

  const allInterviews = batches.flatMap(

    batch => batch.candidates

  );

  const countResult = result =>

    allInterviews.filter(

      candidate => candidate.result === result

    ).length;

  const statistics = [

    ["collection", "Total Batches", batches.length],

    [
      "calendar-event",
      "Scheduled",
      countResult("Scheduled"),
    ],

    [
      "check-circle",
      "Completed",
      countResult("Completed"),
    ],

    [
      "person-check",
      "Selected",
      countResult("Selected"),
    ],

    [
      "person-x",
      "Rejected",
      countResult("Rejected"),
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

            <i className="bi bi-calendar-event" />

          </div>

          <div className="am-hero-text">

            <span>ADMIN MANAGEMENT</span>

            <h1>Interview Batches</h1>

            <p>

              Schedule interviews, assign candidates
              and manage selection results.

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

                <h2>{loading ? "..." : value}</h2>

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

        {/* Interview Schedule Form */}

        <section className="am-panel">

          <h2>

            {form.id

              ? "Edit / Reschedule Interview"

              : "Schedule New Interview Batch"}

          </h2>

          <form onSubmit={saveBatch}>

            <fieldset disabled={saving || loading}>

              <div className="am-form-grid">

                <label className="am-field">

                  <span>Batch Name</span>

                  <input
                    name="batch_name"
                    value={form.batch_name}
                    onChange={handleChange}
                    placeholder="Web Development Batch 01"
                    required
                  />

                </label>

                <label className="am-field">

                  <span>Interviewer Name</span>

                  <input
                    name="interviewer"
                    value={form.interviewer}
                    onChange={handleChange}
                    placeholder="Enter interviewer name"
                    required
                  />

                </label>

                <label className="am-field">

                  <span>Interview Date</span>

                  <input
                    type="date"
                    name="interview_date"
                    value={form.interview_date}
                    onChange={handleChange}
                    required
                  />

                </label>

                <label className="am-field">

                  <span>Interview Time (IST)</span>

                  <input
                    type="time"
                    name="interview_time"
                    value={form.interview_time}
                    onChange={handleChange}
                    required
                  />

                </label>

                <label className="am-field">

                  <span>Interview Mode</span>

                  <select
                    name="mode"
                    value={form.mode}
                    onChange={handleChange}
                  >

                    <option>Offline</option>

                    <option>Online</option>

                  </select>

                </label>

                <label className="am-field">

                  <span>

                    {form.mode === "Online"

                      ? "Meeting Link"

                      : "Interview Venue"}

                  </span>

                  <input
                    type={
                      form.mode === "Online"
                        ? "url"
                        : "text"
                    }
                    name="venue"
                    value={form.venue}
                    onChange={handleChange}
                    placeholder={
                      form.mode === "Online"
                        ? "https://meet.google.com/..."
                        : "Office address or room number"
                    }
                    required
                  />

                </label>

              </div>

              <label className="am-field">

                <span>Interview Instructions</span>

                <textarea
                  name="instructions"
                  rows="4"
                  value={form.instructions}
                  onChange={handleChange}
                  placeholder="Enter interview instructions..."
                />

              </label>

              {/* Candidate Selection */}

              <div className="am-toolbar">

                <h2>Shortlisted Candidates</h2>

                <span className="am-badge">

                  {selectedCandidates.length} Selected

                </span>

              </div>

              {availableCandidates.length > 0 ? (

                <>

                  <button

                    type="button"

                    className="am-outline mb-3"

                    onClick={() => {

                      setSelectedCandidates(

                        selectedCandidates.length ===
                          availableCandidates.length

                          ? []

                          : availableCandidates.map(
                              candidate => candidate.id
                            )

                      );

                    }}

                  >

                    Select / Deselect All

                  </button>

                  <div className="am-table-wrap">

                    <table className="am-table">

                      <thead>

                        <tr>

                          <th>Select</th>

                          <th>Candidate Name</th>

                          <th>Email</th>

                          <th>Domain</th>

                          <th>Status</th>

                        </tr>

                      </thead>

                      <tbody>

                        {availableCandidates.map(candidate => (

                          <tr key={candidate.id}>

                            <td>

                              <input

                                type="checkbox"

                                className="form-check-input"

                                aria-label={`Select ${candidate.name}`}

                                checked={
                                  selectedCandidates.includes(
                                    candidate.id
                                  )
                                }

                                onChange={() =>
                                  toggleCandidate(candidate.id)
                                }

                              />

                            </td>

                            <td>{candidate.name}</td>

                            <td>{candidate.email}</td>

                            <td>{candidate.domain}</td>

                            <td>

                              <span className="am-badge">

                                {candidate.status}

                              </span>

                            </td>

                          </tr>

                        ))}

                      </tbody>

                    </table>

                  </div>

                </>

              ) : (

                <div className="alert alert-info">

                  No available shortlisted candidates.

                  {" "}

                  <Link to="/admin/modules/candidates">

                    Open Candidates Management

                  </Link>

                </div>

              )}

              {/* Form Buttons */}

              <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">

                <button

                  type="button"

                  className="am-outline"

                  style={{ minWidth: "160px" }}

                  onClick={resetForm}

                >

                  <i className="bi bi-arrow-counterclockwise" />

                  {" "}Reset

                </button>

                <button

                  type="submit"

                  className="am-btn"

                  style={{ minWidth: "160px" }}

                  disabled={!selectedCandidates.length}

                >

                  <i className="bi bi-calendar-check" />

                  {" "}

                  {saving

                    ? "Saving..."

                    : form.id

                    ? "Update Batch"

                    : "Schedule Interview"}

                </button>

              </div>

            </fieldset>

          </form>

        </section>

        {/* Interview Result Form */}

        {review.id && (

          <section className="am-panel">

            <div className="am-toolbar">

              <h2>Interview Result</h2>

              <button

                type="button"

                className="am-outline"

                disabled={saving}

                onClick={() =>
                  setReview({ ...emptyReview })
                }

              >

                Close

              </button>

            </div>

            <form onSubmit={saveResult}>

              <fieldset disabled={saving || loading}>

                <div className="am-form-grid">

                  <label className="am-field">

                    <span>Candidate Name</span>

                    <input

                      value={review.name}

                      readOnly

                    />

                  </label>

                  <label className="am-field">

                    <span>Interview Result</span>

                    <select

                      value={review.result}

                      onChange={e =>

                        setReview(previous => ({

                          ...previous,

                          result: e.target.value,

                        }))

                      }

                    >

                      <option>Completed</option>

                      <option>Selected</option>

                      <option>Rejected</option>

                    </select>

                  </label>

                </div>

                <label className="am-field">

                  <span>Interviewer Feedback</span>

                  <textarea

                    rows="4"

                    value={review.feedback}

                    onChange={e =>

                      setReview(previous => ({

                        ...previous,

                        feedback: e.target.value,

                      }))

                    }

                    placeholder="Enter candidate interview feedback..."

                  />

                </label>

                <button

                  type="submit"

                  className="am-btn"

                >

                  {saving

                    ? "Saving..."

                    : "Save Interview Result"}

                </button>

              </fieldset>

            </form>

          </section>

        )}

        {/* Interview Records */}

        <section className="am-panel">

          <div className="am-toolbar">

            <h2>Interview Batch Records</h2>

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

              <span>Search Interview</span>

              <input

                type="search"

                value={search}

                onChange={e =>
                  setSearch(e.target.value)
                }

                placeholder="Search batch or candidate..."

              />

            </label>

            <label className="am-field">

              <span>Filter Result</span>

              <select

                value={filter}

                onChange={e =>
                  setFilter(e.target.value)
                }

              >

                <option>All</option>

                <option>Scheduled</option>

                <option>Completed</option>

                <option>Selected</option>

                <option>Rejected</option>

              </select>

            </label>

          </div>

        </section>

        {/* Interview Batch Cards */}

        {loading ? (

          <p className="text-center py-4">

            Loading interview batches...

          </p>

        ) : (

          filteredBatches.map(batch => {

            const canEdit = batch.candidates.every(

              candidate =>
                candidate.result === "Scheduled"

            );

            return (

              <section

                className="am-panel"

                key={batch.id}

              >

                <div className="am-toolbar">

                  <div>

                    <h2>{batch.batch_name}</h2>

                    <p>

                      {batch.candidates.length} Candidate(s)

                    </p>

                  </div>

                  {canEdit && (

                    <div className="am-actions">

                      <button

                        type="button"

                        className="am-edit"

                        title="Edit / Reschedule"

                        aria-label="Edit interview batch"

                        disabled={saving}

                        onClick={() =>
                          editBatch(batch)
                        }

                      >

                        <i className="bi bi-pencil-square" />

                      </button>

                      <button

                        type="button"

                        className="am-delete"

                        title="Delete Batch"

                        aria-label="Delete interview batch"

                        disabled={saving}

                        onClick={() =>
                          deleteBatch(batch)
                        }

                      >

                        <i className="bi bi-trash" />

                      </button>

                    </div>

                  )}

                </div>

                {/* Interview Details */}

                <div className="am-form-grid">

                  <div>

                    <p>

                      <strong>Interviewer:</strong>

                      {" "}{batch.interviewer}

                    </p>

                    <p>

                      <strong>Date:</strong>

                      {" "}{batch.interview_date}

                    </p>

                    <p>

                      <strong>Time:</strong>

                      {" "}{batch.interview_time.slice(0, 5)} IST

                    </p>

                  </div>

                  <div>

                    <p>

                      <strong>Mode:</strong>

                      {" "}{batch.mode}

                    </p>

                    <p style={{ overflowWrap: "anywhere" }}>

                      <strong>Venue / Link:</strong>

                      {" "}{batch.venue}

                    </p>

                    <p>

                      <strong>Instructions:</strong>

                      {" "}{batch.instructions || "—"}

                    </p>

                  </div>

                </div>

                {/* Candidate Results */}

                <div className="am-table-wrap">

                  <table className="am-table">

                    <thead>

                      <tr>

                        <th>Candidate</th>

                        <th>Domain</th>

                        <th>Result</th>

                        <th>Feedback</th>

                        <th>Action</th>

                      </tr>

                    </thead>

                    <tbody>

                      {batch.candidates.map(candidate => (

                        <tr key={candidate.id}>

                          <td>

                            {candidate.name}

                            <small className="d-block">

                              {candidate.email}

                            </small>

                          </td>

                          <td>{candidate.domain}</td>

                          <td>

                            <span className="am-badge">

                              {candidate.result}

                            </span>

                          </td>

                          <td>

                            {candidate.feedback || "—"}

                          </td>

                          <td>

                            {["Scheduled", "Completed"]
                              .includes(candidate.result) ? (

                              <button

                                type="button"

                                className="am-outline"

                                disabled={saving}

                                onClick={() => {

                                  openReview(candidate);

                                  window.scrollTo({

                                    top: 0,

                                    behavior: "smooth",

                                  });

                                }}

                              >

                                Update Result

                              </button>

                            ) : (

                              <span className="text-muted">

                                Final Result

                              </span>

                            )}

                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              </section>

            );

          })

        )}

        {!loading && !filteredBatches.length && (

          <div className="am-panel text-center">

            <i className="bi bi-calendar-x fs-1" />

            <p className="mt-3">

              {error

                ? "Unable to load interviews or no matching records."

                : "No interview batches found."}

            </p>

          </div>

        )}

      </div>

    </div>

  );

}


import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import WorkspaceLayout from "./WorkspaceLayout";
import supabase from "../../../config/supabase";

// Get Current Indian Date

function getTodayDate() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type) =>
    parts.find((part) => part.type === type).value;

  return `${get("year")}-${get("month")}-${get("day")}`;
}

// Empty Form

function emptyForm() {
  return {
    date: getTodayDate(),
    hours: "",
    activity: "",
    learning: "",
  };
}

export default function DailyLogbook() {

  const [form, setForm] = useState(emptyForm);
  const [logs, setLogs] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // =====================================
  // FETCH LOGBOOK FROM SUPABASE
  // =====================================

  const fetchLogs = useCallback(async () => {

    setLoading(true);
    setError("");

    try {

      const { data, error } = await supabase.rpc(
        "get_my_logbook"
      );

      if (error) throw error;

      setLogs(data || []);

    } catch (err) {

      setLogs([]);
      setError(err.message);

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  // =====================================
  // HANDLE INPUT CHANGE
  // =====================================

  function handleChange(e) {

    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

  }

  // =====================================
  // ADD DAILY LOGBOOK
  // =====================================

  async function handleSubmit(e) {

    e.preventDefault();

    if (saving) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {

      const { error } = await supabase.rpc(
        "add_my_logbook",
        {
          p_date: form.date,
          p_hours: Number(form.hours),
          p_activity: form.activity.trim(),
          p_learning: form.learning.trim(),
        }
      );

      if (error) throw error;

      setForm(emptyForm());

      await fetchLogs();

      setMessage(
        "Daily logbook submitted successfully."
      );

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // DELETE LOGBOOK
  // =====================================

  async function deleteLog(id) {

    if (saving) return;

    if (!window.confirm("Delete this logbook entry?")) {
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    try {

      const { error } = await supabase.rpc(
        "delete_my_logbook",
        {
          p_log_id: id,
        }
      );

      if (error) throw error;

      await fetchLogs();

      setMessage(
        "Logbook entry deleted successfully."
      );

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // RESET FORM
  // =====================================

  function resetForm() {

    setForm(emptyForm());
    setError("");
    setMessage("");

  }

  // Total Working Hours

  const totalHours = logs.reduce(
    (total, log) =>
      total + Number(log.hours || 0),
    0
  );

  const approvedLogs = logs.filter(
    (log) => log.status === "Approved"
  ).length;

  const pendingLogs = logs.filter(
    (log) =>
      log.status === "Submitted" ||
      log.status === "Under Review"
  ).length;

  // =====================================
  // MAIN UI
  // =====================================

  return (

    <WorkspaceLayout
      title="Daily Logbook"
      description="Record daily activities, working hours and learning outcomes."
    >

      {/* Statistics */}

      <div className="iw-stats">

        {[
          ["journal-text", "Total Entries", logs.length],
          ["clock", "Working Hours", Number(totalHours.toFixed(2))],
          ["check-circle", "Approved", approvedLogs],
          ["hourglass-split", "Pending Review", pendingLogs],
        ].map(([icon, label, value]) => (

          <div className="iw-stat" key={label}>

            <i className={`bi bi-${icon}`} />

            <h2>
              {loading ? "..." : value}
            </h2>

            <p>{label}</p>

          </div>

        ))}

      </div>

      {/* Error Message */}

      {error && (

        <div className="alert alert-danger" role="alert">

          <i className="bi bi-exclamation-circle" />

          {" "}{error}

        </div>

      )}

      {/* Success Message */}

      {message && (

        <div className="alert alert-success" role="status">

          <i className="bi bi-check-circle" />

          {" "}{message}

        </div>

      )}

      {/* Daily Logbook Form */}

      <div className="iw-card">

        <h2>Add Daily Work Entry</h2>

        <form onSubmit={handleSubmit}>

          <fieldset disabled={saving || loading}>

            <div className="iw-form-grid">

              <label className="iw-field">

                <span>Work Date</span>

                <input
                  type="date"
                  name="date"
                  value={form.date}
                  max={getTodayDate()}
                  onChange={handleChange}
                  required
                />

              </label>

              <label className="iw-field">

                <span>Working Hours</span>

                <input
                  type="number"
                  name="hours"
                  min="0.5"
                  max="24"
                  step="0.5"
                  value={form.hours}
                  placeholder="Enter working hours"
                  onChange={handleChange}
                  required
                />

              </label>

            </div>

            <label className="iw-field">

              <span>Work Activity</span>

              <textarea
                name="activity"
                rows="4"
                value={form.activity}
                onChange={handleChange}
                placeholder="Describe today's work..."
                required
              />

            </label>

            <label className="iw-field">

              <span>Learning Outcomes</span>

              <textarea
                name="learning"
                rows="4"
                value={form.learning}
                onChange={handleChange}
                placeholder="What did you learn today?"
                required
              />

            </label>

            {/* Reset and Submit */}

            <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">

              <button
                type="button"
                className="iw-btn"
                style={{
                  minWidth: "150px",
                  minHeight: "45px",
                }}
                onClick={resetForm}
              >

                <i className="bi bi-arrow-counterclockwise" />

                {" "}Reset

              </button>

              <button
                type="submit"
                className="iw-btn"
                style={{
                  minWidth: "150px",
                  minHeight: "45px",
                }}
              >

                <i className="bi bi-check-circle" />

                {" "}{saving ? "Saving..." : "Submit"}

              </button>

            </div>

          </fieldset>

        </form>

      </div>

      {/* Previous Logbook Entries */}

      <div className="iw-card">

        <div className="iw-toolbar">

          <h2>Previous Logbook Entries</h2>

          <button
            type="button"
            className="iw-btn"
            onClick={fetchLogs}
            disabled={loading || saving}
          >

            <i className="bi bi-arrow-clockwise" />

            {" "}Refresh

          </button>

        </div>

        {loading ? (

          <p className="iw-empty">
            Loading logbook entries...
          </p>

        ) : logs.length === 0 ? (

          <p className="iw-empty">
            {error
              ? "Unable to load logbook entries."
              : "No logbook entries found."}
          </p>

        ) : (

          logs.map((log) => (

            <div className="iw-log-entry" key={log.id}>

              <div className="iw-toolbar">

                <div>

                  <h3>{log.date}</h3>

                  <p>{log.hours} Working Hours</p>

                </div>

                <span
                  className="iw-badge"
                  style={{
                    background:
                      log.status === "Approved"
                        ? "#dcfce7"
                        : log.status === "Needs Revision"
                        ? "#fee2e2"
                        : "#dbeafe",
                    color:
                      log.status === "Approved"
                        ? "#166534"
                        : log.status === "Needs Revision"
                        ? "#991b1b"
                        : "#1d4ed8",
                  }}
                >

                  {log.status}

                </span>

              </div>

              <h4>Work Activity</h4>

              <p style={{ whiteSpace: "pre-wrap" }}>
                {log.activity}
              </p>

              <h4>Learning Outcomes</h4>

              <p style={{ whiteSpace: "pre-wrap" }}>
                {log.learning}
              </p>

              {/* Admin Feedback */}

              <div className="iw-notice">

                <strong>

                  <i className="bi bi-chat-left-text" />

                  {" "}Mentor Feedback

                </strong>

                <p style={{ whiteSpace: "pre-wrap" }}>

                  {log.feedback ||
                    "No feedback provided yet."}

                </p>

              </div>

              {/* Delete Unreviewed Entry */}

              {log.status === "Submitted" && !log.feedback && (

                <button
                  type="button"
                  className="iw-delete"
                  disabled={saving}
                  aria-label="Delete entry"
                  onClick={() => deleteLog(log.id)}
                >

                  <i className="bi bi-trash" />

                </button>

              )}

            </div>

          ))

        )}

      </div>

    </WorkspaceLayout>

  );

}

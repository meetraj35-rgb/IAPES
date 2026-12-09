
import React, { useState } from "react";
import WorkspaceLayout from "./WorkspaceLayout";
import { useDemoStorage } from "./WorkspaceData";

// Automatically get today's local date
function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Default form values
function emptyForm() {
  return {
    date: getTodayDate(),
    hours: "",
    activity: "",
    learning: "",
  };
}

function DailyLogbook() {
  const [logs, setLogs] = useDemoStorage("iap-logbook", []);
  const [form, setForm] = useState(emptyForm);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function addLog(e) {
    e.preventDefault();

    const newLog = {
      ...form,
      id: Date.now(),
    };

    setLogs((previous) => [newLog, ...previous]);

    // Reset form with today's date
    setForm(emptyForm());
  }

  function deleteLog(id) {
    if (window.confirm("Delete this logbook entry?")) {
      setLogs((previous) =>
        previous.filter((log) => log.id !== id)
      );
    }
  }

  return (
    <WorkspaceLayout
      title="Daily Logbook"
      description="Record your daily activities and learning progress."
    >
      <form className="iw-card" onSubmit={addLog}>

        <h2>Add Daily Work Entry</h2>

        <div className="iw-form-grid">

          <div className="iw-field">
            <label htmlFor="log-date">Work Date</label>

            <input
              id="log-date"
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="iw-field">
            <label htmlFor="log-hours">Working Hours</label>

            <input
              id="log-hours"
              type="number"
              name="hours"
              placeholder="Enter hours"
              min="0.5"
              max="24"
              step="0.5"
              value={form.hours}
              onChange={handleChange}
              required
            />
          </div>

        </div>

        <div className="iw-field">

          <label htmlFor="log-activity">
            Today's Activity
          </label>

          <textarea
            id="log-activity"
            name="activity"
            placeholder="Describe the work completed today..."
            value={form.activity}
            onChange={handleChange}
            rows="4"
            required
          />

        </div>

        <div className="iw-field">

          <label htmlFor="log-learning">
            Learning Outcomes
          </label>

          <textarea
            id="log-learning"
            name="learning"
            placeholder="What did you learn today?"
            value={form.learning}
            onChange={handleChange}
            rows="3"
            required
          />

        </div>

        <button type="submit" className="iw-btn">
          <i className="bi bi-plus-circle"></i>
          Save Logbook
        </button>

      </form>

      <div className="iw-card">

        <h2>Previous Entries ({logs.length})</h2>

        {logs.length === 0 && (
          <p className="iw-empty">
            No logbook entries yet.
          </p>
        )}

        {logs.map((log) => (
          <article className="iw-log-entry" key={log.id}>

            <div className="iw-toolbar">

              <span className="iw-badge">
                {log.date}
              </span>

              <button
                type="button"
                className="iw-delete"
                aria-label={`Delete entry for ${log.date}`}
                onClick={() => deleteLog(log.id)}
              >
                <i className="bi bi-trash"></i>
              </button>

            </div>

            <h3>Work Activity</h3>
            <p>{log.activity}</p>

            <h3>Learning Outcomes</h3>
            <p>{log.learning}</p>

            <small>Working Hours: {log.hours}</small>

          </article>
        ))}

      </div>

    </WorkspaceLayout>
  );
}

export default DailyLogbook;

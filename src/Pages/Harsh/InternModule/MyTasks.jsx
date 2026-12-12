
import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import WorkspaceLayout from "./WorkspaceLayout";
import TaskSubmissions from "../../../Components/TaskSubmissions";
import supabase from "../../../config/supabase";

const statuses = [
  "Pending",
  "In Progress",
  "Completed",
];

export default function MyTasks() {

  const [tasks, setTasks] = useState([]);

  const [filter, setFilter] = useState("All");

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  // FETCH OWN TASKS

  const fetchTasks = useCallback(async () => {

    setLoading(true);
    setError("");

    try {

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        throw new Error("Please login first.");
      }

      const { data, error } = await supabase
        .from("intern_tasks")
        .select("*")
        .eq("intern_id", authData.user.id)
        .order("created_at", {
          ascending: false,
        });

      if (error) throw error;

      setTasks(data || []);

    } catch (err) {

      setTasks([]);
      setError(err.message);

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {

    fetchTasks();

  }, [fetchTasks]);

  // UPDATE OWN TASK STATUS

  async function updateStatus(id, status) {

    if (saving) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {

      const { error } = await supabase.rpc(
        "set_my_task_status",
        {
          p_task_id: id,
          p_status: status,
        }
      );

      if (error) throw error;

      setTasks(previous =>
        previous.map(task =>
          task.id === id
            ? { ...task, status }
            : task
        )
      );

      setMessage(
        "Task status updated successfully."
      );

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // FILTER TASKS

  const visibleTasks = tasks.filter(task =>

    filter === "All" ||
    task.status === filter

  );

  const completed = tasks.filter(
    task => task.status === "Completed"
  ).length;

  const progress = tasks.length

    ? Math.round((completed / tasks.length) * 100)

    : 0;

  return (

    <WorkspaceLayout
      title="My Tasks"
      description="View assigned tasks, deadlines and completion status."
    >

      {/* Statistics */}

      <div className="iw-stats">

        {[
          ["clipboard", "Total Tasks", tasks.length],
          [
            "hourglass-split",
            "Pending",
            tasks.filter(t => t.status === "Pending").length,
          ],
          [
            "arrow-repeat",
            "In Progress",
            tasks.filter(t => t.status === "In Progress").length,
          ],
          ["check-circle", "Completed", completed],
        ].map(([icon, label, value]) => (

          <div className="iw-stat" key={label}>

            <i className={`bi bi-${icon}`} />

            <h2>{loading ? "..." : value}</h2>

            <p>{label}</p>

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

      {/* Progress */}

      <div className="iw-card">

        <div className="iw-toolbar">

          <h2>Task Completion Progress</h2>

          <strong>{progress}%</strong>

        </div>

        <div className="iw-progress">

          <div style={{ width: `${progress}%` }} />

        </div>

        <p>
          {completed} of {tasks.length} tasks completed.
        </p>

      </div>

      {/* Search and Filter */}

      <div className="iw-card">

        <div className="iw-toolbar">

          <h2>Assigned Tasks</h2>

          <select
            className="iw-select"
            aria-label="Filter tasks"
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >

            <option value="All">All Tasks</option>

            {statuses.map(status => (
              <option key={status}>
                {status}
              </option>
            ))}

          </select>

          <button
            type="button"
            className="iw-btn"
            disabled={loading || saving}
            onClick={fetchTasks}
          >

            <i className="bi bi-arrow-clockwise" />

            {" "}Refresh

          </button>

        </div>

      </div>

      {/* Task Cards */}

      {loading ? (

        <p className="iw-empty">
          Loading your assigned tasks...
        </p>

      ) : (

        <div className="iw-two-grid">

          {visibleTasks.map(task => (

            <div className="iw-card" key={task.id}>

              <div className="iw-toolbar">

                <div className="iw-square-icon">

                  <i className="bi bi-clipboard-check" />

                </div>

                <span
                  className={`iw-badge iw-${task.priority.toLowerCase()}`}
                >

                  {task.priority} Priority

                </span>

              </div>

              <h2>{task.title}</h2>

              <p style={{ whiteSpace: "pre-wrap" }}>

                {task.description ||
                  "No task description available."}

              </p>

              <p>

                <i className="bi bi-calendar-event" />

                {" "}Deadline: {task.deadline}

              </p>

              <div className="iw-field">

                <label htmlFor={`task-${task.id}`}>

                  Task Status

                </label>

                <select
                  id={`task-${task.id}`}
                  value={task.status}
                  disabled={saving}
                  onChange={e =>
                    updateStatus(task.id, e.target.value)
                  }
                >

                  {statuses.map(status => (

                    <option key={status}>

                      {status}

                    </option>

                  ))}

                </select>

              </div>

              <TaskSubmissions taskId={task.id} />

            </div>

          ))}

        </div>

      )}

      {!loading && !visibleTasks.length && (

        <p className="iw-empty">

          {error
            ? "Unable to load tasks."
            : "No assigned tasks found."}

        </p>

      )}

    </WorkspaceLayout>

  );

}

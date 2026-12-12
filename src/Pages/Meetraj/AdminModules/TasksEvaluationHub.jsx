
import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import { Link } from "react-router-dom";
import { TaskSubmissionDialog } from "../../../Components/TaskSubmissions";
import supabase from "../../../config/supabase";
import "../../../Style/Meetraj/AdminWorkspace.css";

const statuses = [
  "Pending",
  "In Progress",
  "Completed",
];

const emptyTask = {
  id: null,
  title: "",
  description: "",
  deadline: "",
  priority: "Medium",
  status: "Pending",
};

const skills = [
  ["technical_skills", "Technical Skills"],
  ["communication", "Communication"],
  ["teamwork", "Teamwork"],
  ["problem_solving", "Problem Solving"],
  ["time_management", "Time Management"],
];

const emptyEvaluation = {
  intern_id: "",
  technical_skills: "",
  communication: "",
  teamwork: "",
  problem_solving: "",
  time_management: "",
  mentor_name: "",
  feedback: "",
};

export default function TasksEvaluationHub() {

  const [tab, setTab] = useState("tasks");
  const [submissionTask, setSubmissionTask] = useState(null);

  const [interns, setInterns] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [evaluations, setEvaluations] = useState([]);

  const [taskForm, setTaskForm] = useState(emptyTask);
  const [selectedInterns, setSelectedInterns] = useState([]);

  const [evaluation, setEvaluation] =
    useState(emptyEvaluation);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // FETCH DATABASE RECORDS

  const fetchData = useCallback(async () => {

    setLoading(true);
    setError("");

    try {

      const { data, error } = await supabase.rpc(
        "get_admin_tasks_evaluation"
      );

      if (error) throw error;

      setInterns(data?.interns || []);
      setTasks(data?.tasks || []);
      setEvaluations(data?.evaluations || []);

    } catch (err) {

      setInterns([]);
      setTasks([]);
      setEvaluations([]);
      setError(err.message);

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // TASK FORM

  function handleTaskChange(e) {

    const { name, value } = e.target;

    setTaskForm((previous) => ({
      ...previous,
      [name]: value,
    }));

  }

  function toggleIntern(id) {

    setSelectedInterns((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );

  }

  function resetTask() {

    setTaskForm({ ...emptyTask });
    setSelectedInterns([]);

  }

  // ASSIGN OR UPDATE TASK

  async function saveTask(e) {

    e.preventDefault();

    if (saving || loading) return;

    setError("");
    setMessage("");

    if (!taskForm.title.trim()) {
      setError("Task title is required.");
      return;
    }

    if (!selectedInterns.length) {
      setError("Select at least one intern.");
      return;
    }

    setSaving(true);

    try {

      const payload = {
        title: taskForm.title.trim(),
        description: taskForm.description.trim(),
        deadline: taskForm.deadline,
        priority: taskForm.priority,
        status: taskForm.status,
      };

      if (taskForm.id) {

        const { error } = await supabase
          .from("intern_tasks")
          .update(payload)
          .eq("id", taskForm.id)
          .select("id")
          .single();

        if (error) throw error;

      } else {

        const rows = selectedInterns.map((id) => ({
          ...payload,
          intern_id: id,
        }));

        const { error } = await supabase
          .from("intern_tasks")
          .insert(rows);

        if (error) throw error;

      }

      setMessage(
        taskForm.id
          ? "Task updated successfully."
          : `Task assigned to ${selectedInterns.length} intern(s).`
      );

      resetTask();

      await fetchData();

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // EDIT TASK

  function editTask(task) {

    setTaskForm({
      id: task.id,
      title: task.title,
      description: task.description || "",
      deadline: task.deadline,
      priority: task.priority,
      status: task.status,
    });

    setSelectedInterns([task.intern_id]);

    setTab("tasks");
    setError("");
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  }

  // DELETE TASK

  async function deleteTask(task) {

    if (saving || loading) return;

    if (!window.confirm(`Delete "${task.title}"?`)) {
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    try {

      const { error } = await supabase
        .from("intern_tasks")
        .delete()
        .eq("id", task.id)
        .select("id")
        .single();

      if (error) throw error;

      if (taskForm.id === task.id) {
        resetTask();
      }

      setMessage("Task deleted successfully.");

      await fetchData();

    } catch (err) {

      setError(err.code === "23503" ? "This task has saved submissions and cannot be deleted. Keep it for review/history." : err.message);

    } finally {

      setSaving(false);

    }

  }

  // SELECT INTERN FOR EVALUATION

  function selectEvaluationIntern(id) {

    const existing = evaluations.find(
      (item) => item.intern_id === id
    );

    setEvaluation(
      existing
        ? {
            ...emptyEvaluation,
            ...existing,
            mentor_name: existing.mentor_name || "",
            feedback: existing.feedback || "",
          }
        : {
            ...emptyEvaluation,
            intern_id: id,
          }
    );

  }

  // EVALUATION INPUTS

  function handleEvaluationChange(e) {

    const { name, value } = e.target;

    setEvaluation((previous) => ({
      ...previous,
      [name]: value,
    }));

  }

  // SAVE PERFORMANCE EVALUATION

  async function saveEvaluation(e) {

    e.preventDefault();

    if (saving || loading) return;

    setError("");
    setMessage("");

    if (!evaluation.intern_id) {
      setError("Select an intern.");
      return;
    }

    const invalid = skills.some(([key]) => {

      const value = Number(evaluation[key]);

      return (
        evaluation[key] === "" ||
        !Number.isInteger(value) ||
        value < 0 ||
        value > 100
      );

    });

    if (invalid) {
      setError("Enter valid marks between 0 and 100.");
      return;
    }

    setSaving(true);

    try {

      const payload = {
        intern_id: evaluation.intern_id,

        technical_skills:
          Number(evaluation.technical_skills),

        communication:
          Number(evaluation.communication),

        teamwork:
          Number(evaluation.teamwork),

        problem_solving:
          Number(evaluation.problem_solving),

        time_management:
          Number(evaluation.time_management),

        mentor_name: evaluation.mentor_name.trim(),

        feedback: evaluation.feedback.trim(),

        evaluated_at: new Date().toISOString(),
      };

      const { error } = await supabase
        .from("intern_performance")
        .upsert(payload, {
          onConflict: "intern_id",
        });

      if (error) throw error;

      setMessage(
        "Performance evaluation saved successfully."
      );

      setEvaluation({ ...emptyEvaluation });

      await fetchData();

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // CALCULATE MENTOR SCORE

  function averageScore(record) {

    if (
      skills.some(([key]) =>
        record[key] === "" ||
        record[key] == null
      )
    ) {
      return "—";
    }

    const total = skills.reduce(
      (sum, [key]) =>
        sum + Number(record[key]),
      0
    );

    return `${(total / skills.length).toFixed(1)}%`;

  }

  // SEARCH AND FILTER TASKS

  const visibleTasks = tasks.filter((task) => {

    const matchesSearch = [
      task.title,
      task.intern_name,
      task.email,
      task.batch,
    ].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    );

    return (
      matchesSearch &&
      (
        filter === "All" ||
        task.status === filter
      )
    );

  });

  const activeInterns = interns.filter(
    (intern) => intern.status === "active"
  );

  const statistics = [
    ["clipboard", "Total Tasks", tasks.length],
    [
      "check-circle",
      "Completed",
      tasks.filter(t => t.status === "Completed").length,
    ],
    [
      "arrow-repeat",
      "In Progress",
      tasks.filter(t => t.status === "In Progress").length,
    ],
    [
      "hourglass-split",
      "Pending",
      tasks.filter(t => t.status === "Pending").length,
    ],
    [
      "graph-up",
      "Evaluated Interns",
      evaluations.length,
    ],
  ];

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
            <i className="bi bi-clipboard-check" />
          </div>

          <div className="am-hero-text">

            <span>ADMIN MANAGEMENT</span>

            <h1>Tasks & Evaluation Hub</h1>

            <p>
              Assign internship tasks and record
              performance evaluations.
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

        {/* Navigation Buttons */}

        <section className="am-panel">

          <div className="d-flex flex-wrap gap-3">

            <button
              type="button"
              className={
                tab === "tasks"
                  ? "am-btn"
                  : "am-outline"
              }
              disabled={saving}
              onClick={() => setTab("tasks")}
            >
              <i className="bi bi-clipboard-check" />
              {" "}Task Management
            </button>

            <button
              type="button"
              className={
                tab === "evaluation"
                  ? "am-btn"
                  : "am-outline"
              }
              disabled={saving}
              onClick={() => setTab("evaluation")}
            >
              <i className="bi bi-graph-up" />
              {" "}Performance Evaluation
            </button>

            <button
              type="button"
              className="am-outline"
              disabled={loading || saving}
              onClick={fetchData}
            >
              <i className="bi bi-arrow-clockwise" />
              {" "}Refresh
            </button>

          </div>

        </section>

        {/* TASK MANAGEMENT */}

        {tab === "tasks" && (

          <>

            <section className="am-panel">

              <h2>
                {taskForm.id
                  ? "Edit Task"
                  : "Assign New Task"}
              </h2>

              <form onSubmit={saveTask}>

                <fieldset disabled={saving || loading}>

                  <div className="am-form-grid">

                    <label className="am-field">

                      <span>Task Title</span>

                      <input
                        name="title"
                        value={taskForm.title}
                        onChange={handleTaskChange}
                        placeholder="Enter task title"
                        required
                      />

                    </label>

                    <label className="am-field">

                      <span>Deadline</span>

                      <input
                        type="date"
                        name="deadline"
                        value={taskForm.deadline}
                        onChange={handleTaskChange}
                        required
                      />

                    </label>

                    <label className="am-field">

                      <span>Priority</span>

                      <select
                        name="priority"
                        value={taskForm.priority}
                        onChange={handleTaskChange}
                      >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                      </select>

                    </label>

                    <label className="am-field">

                      <span>Task Status</span>

                      <select
                        name="status"
                        value={taskForm.status}
                        onChange={handleTaskChange}
                      >
                        {statuses.map(status => (
                          <option key={status}>
                            {status}
                          </option>
                        ))}
                      </select>

                    </label>

                  </div>

                  <label className="am-field">

                    <span>Task Description</span>

                    <textarea
                      name="description"
                      rows="4"
                      value={taskForm.description}
                      onChange={handleTaskChange}
                      placeholder="Describe the assigned task..."
                      required
                    />

                  </label>

                  {/* Intern Selection */}

                  <div className="am-toolbar">

                    <h2>Select Interns</h2>

                    <span className="am-badge">
                      {selectedInterns.length} Selected
                    </span>

                  </div>

                  {!taskForm.id && (

                    <button
                      type="button"
                      className="am-outline mb-3"
                      onClick={() => {

                        setSelectedInterns(
                          selectedInterns.length === activeInterns.length
                            ? []
                            : activeInterns.map(i => i.id)
                        );

                      }}
                    >

                      Select / Deselect All

                    </button>

                  )}

                  <div className="am-table-wrap">

                    <table className="am-table">

                      <thead>
                        <tr>
                          <th>Select</th>
                          <th>Intern Name</th>
                          <th>Email</th>
                          <th>Domain</th>
                          <th>Batch</th>
                        </tr>
                      </thead>

                      <tbody>

                        {interns
                          .filter(intern =>
                            taskForm.id
                              ? selectedInterns.includes(intern.id)
                              : intern.status === "active"
                          )
                          .map(intern => (

                            <tr key={intern.id}>

                              <td>

                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  aria-label={`Select ${intern.name}`}
                                  checked={selectedInterns.includes(intern.id)}
                                  disabled={Boolean(taskForm.id)}
                                  onChange={() => toggleIntern(intern.id)}
                                />

                              </td>

                              <td>{intern.name}</td>

                              <td>{intern.email}</td>

                              <td>{intern.domain || "—"}</td>

                              <td>{intern.batch || "—"}</td>

                            </tr>

                          ))}

                      </tbody>

                    </table>

                  </div>

                  {!activeInterns.length && !taskForm.id && (
                    <p className="text-center mt-3">
                      No active interns available.
                    </p>
                  )}

                  {/* Reset and Submit */}

                  <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">

                    <button
                      type="button"
                      className="am-outline"
                      style={{ minWidth: "160px" }}
                      onClick={resetTask}
                    >
                      Reset
                    </button>

                    <button
                      type="submit"
                      className="am-btn"
                      style={{ minWidth: "160px" }}
                    >

                      {saving
                        ? "Saving..."
                        : taskForm.id
                        ? "Update Task"
                        : "Assign Task"}

                    </button>

                  </div>

                </fieldset>

              </form>

            </section>

            {/* Task Directory */}

            <section className="am-panel">

              <h2>Assigned Tasks</h2>

              <div className="am-form-grid">

                <label className="am-field">

                  <span>Search Tasks</span>

                  <input
                    type="search"
                    value={search}
                    placeholder="Search intern or task..."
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

                    {statuses.map(status => (
                      <option key={status}>
                        {status}
                      </option>
                    ))}

                  </select>

                </label>

              </div>

              {loading ? (

                <p className="text-center py-4">
                  Loading tasks...
                </p>

              ) : (

                <div className="am-table-wrap">

                  <table className="am-table">

                    <thead>

                      <tr>
                        <th>Intern</th>
                        <th>Task Title</th>
                        <th>Deadline</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>

                    </thead>

                    <tbody>

                      {visibleTasks.map(task => (

                        <tr key={task.id}>

                          <td>{task.intern_name}</td>

                          <td>{task.title}</td>

                          <td>{task.deadline}</td>

                          <td>
                            <span className="am-badge">
                              {task.priority}
                            </span>
                          </td>

                          <td>
                            <span className="am-badge">
                              {task.status}
                            </span>
                          </td>

                          <td>

                            <div className="am-actions">

                              <button
                                type="button"
                                className="ts-secondary"
                                disabled={saving}
                                onClick={() => setSubmissionTask(task)}
                              >
                                <i className="bi bi-folder2-open" /> Submissions
                              </button>

                              <button
                                type="button"
                                className="am-edit"
                                title="Edit Task"
                                aria-label="Edit task"
                                disabled={saving}
                                onClick={() => editTask(task)}
                              >
                                <i className="bi bi-pencil-square" />
                              </button>

                              <button
                                type="button"
                                className="am-delete"
                                title="Delete Task"
                                aria-label="Delete task"
                                disabled={saving}
                                onClick={() => deleteTask(task)}
                              >
                                <i className="bi bi-trash" />
                              </button>

                            </div>

                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                  {!visibleTasks.length && (
                    <p className="text-center py-4">
                      No assigned tasks found.
                    </p>
                  )}

                </div>

              )}

            </section>

          </>

        )}

        {/* PERFORMANCE EVALUATION */}

        {tab === "evaluation" && (

          <>

            <section className="am-panel">

              <h2>Intern Performance Evaluation</h2>

              <form onSubmit={saveEvaluation}>

                <fieldset disabled={saving || loading}>

                  <label className="am-field">

                    <span>Select Intern</span>

                    <select
                      value={evaluation.intern_id}
                      onChange={e =>
                        selectEvaluationIntern(e.target.value)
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

                  <div className="am-form-grid">

                    {skills.map(([key, label]) => (

                      <label className="am-field" key={key}>

                        <span>{label} (Out of 100)</span>

                        <input
                          type="number"
                          name={key}
                          min="0"
                          max="100"
                          step="1"
                          value={evaluation[key]}
                          onChange={handleEvaluationChange}
                          placeholder="Enter marks"
                          required
                        />

                      </label>

                    ))}

                    <label className="am-field">

                      <span>Mentor Name</span>

                      <input
                        name="mentor_name"
                        value={evaluation.mentor_name}
                        onChange={handleEvaluationChange}
                        placeholder="Enter mentor name"
                        required
                      />

                    </label>

                  </div>

                  <label className="am-field">

                    <span>Mentor Feedback</span>

                    <textarea
                      name="feedback"
                      rows="4"
                      value={evaluation.feedback}
                      onChange={handleEvaluationChange}
                      placeholder="Enter performance feedback..."
                      required
                    />

                  </label>

                  {/* Average Score */}

                  <div className="am-panel text-center">

                    <p>Mentor Evaluation Score</p>

                    <h2>{averageScore(evaluation)}</h2>

                  </div>

                  <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">

                    <button
                      type="button"
                      className="am-outline"
                      style={{ minWidth: "170px" }}
                      onClick={() =>
                        setEvaluation({ ...emptyEvaluation })
                      }
                    >
                      Reset
                    </button>

                    <button
                      type="submit"
                      className="am-btn"
                      style={{ minWidth: "170px" }}
                    >
                      {saving
                        ? "Saving..."
                        : "Save Evaluation"}
                    </button>

                  </div>

                </fieldset>

              </form>

            </section>

            {/* Evaluation Records */}

            <section className="am-panel">

              <h2>Performance Records</h2>

              <div className="am-table-wrap">

                <table className="am-table">

                  <thead>

                    <tr>
                      <th>Intern</th>
                      <th>Technical</th>
                      <th>Communication</th>
                      <th>Teamwork</th>
                      <th>Problem Solving</th>
                      <th>Time Management</th>
                      <th>Average</th>
                      <th>Action</th>
                    </tr>

                  </thead>

                  <tbody>

                    {evaluations.map(record => (

                      <tr key={record.id}>

                        <td>{record.intern_name}</td>

                        {skills.map(([key]) => (
                          <td key={key}>{record[key]}</td>
                        ))}

                        <td>

                          <strong>
                            {averageScore(record)}
                          </strong>

                        </td>

                        <td>

                          <button
                            type="button"
                            className="am-edit"
                            disabled={saving}
                            aria-label="Edit evaluation"
                            onClick={() => {

                              selectEvaluationIntern(
                                record.intern_id
                              );

                              window.scrollTo({
                                top: 0,
                                behavior: "smooth",
                              });

                            }}
                          >

                            <i className="bi bi-pencil-square" />

                          </button>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

                {!evaluations.length && (
                  <p className="text-center py-4">
                    No performance evaluations found.
                  </p>
                )}

              </div>

            </section>

          </>

        )}

      </div>

      {submissionTask && (
        <TaskSubmissionDialog task={submissionTask} onClose={() => setSubmissionTask(null)} />
      )}

    </div>

  );

}

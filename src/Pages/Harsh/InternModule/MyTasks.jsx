import React, { useState } from "react";
import WorkspaceLayout from "./WorkspaceLayout";
import { initialTasks, useDemoStorage } from "./WorkspaceData";

function MyTasks() {
  const [tasks, setTasks] = useDemoStorage(
    "iap-tasks",
    initialTasks
  );

  const [filter, setFilter] = useState("All");

  function updateStatus(id, status) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  }

  const visibleTasks = tasks.filter(
    (task) => filter === "All" || task.status === filter
  );

  return (
    <WorkspaceLayout
      title="My Tasks"
      description="View assigned tasks, deadlines and completion status."
    >

      <div className="iw-card">

        <div className="iw-toolbar">
          <h2>Assigned Tasks</h2>

          <select
            className="iw-select"
            aria-label="Filter tasks"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Tasks</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

      </div>

      <div className="iw-two-grid">

        {visibleTasks.map((task) => (
          <div className="iw-card" key={task.id}>

            <div className="iw-toolbar">
              <div className="iw-square-icon">
                <i className="bi bi-clipboard-check"></i>
              </div>

              <span className={`iw-badge iw-${task.priority.toLowerCase()}`}>
                {task.priority} Priority
              </span>
            </div>

            <h2>{task.title}</h2>

            <p>
              <i className="bi bi-calendar-event"></i>
              {" "}Deadline: {task.deadline}
            </p>

            <div className="iw-field">

              <label htmlFor={`task-${task.id}`}>
                Task Status
              </label>

              <select
                id={`task-${task.id}`}
                value={task.status}
                onChange={(e) =>
                  updateStatus(task.id, e.target.value)
                }
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

            </div>

          </div>
        ))}

      </div>

      {visibleTasks.length === 0 && (
        <p className="iw-empty">No tasks found.</p>
      )}

    </WorkspaceLayout>
  );
}

export default MyTasks;
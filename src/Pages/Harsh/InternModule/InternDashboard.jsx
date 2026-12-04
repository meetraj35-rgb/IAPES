import React from "react";
import WorkspaceLayout from "./WorkspaceLayout";

import {
  initialProfile,
  initialTasks,
  attendanceRecords,
  useDemoStorage,
} from "./WorkspaceData";

function InternDashboard() {
  const [profile] = useDemoStorage("iap-profile", initialProfile);
  const [tasks] = useDemoStorage("iap-tasks", initialTasks);

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const present = attendanceRecords.filter(
    (record) => record.status === "Present"
  ).length;

  const attendance = attendanceRecords.length
    ? Math.round((present / attendanceRecords.length) * 100)
    : 0;

  const stats = [
    ["calendar-check", "Attendance", `${attendance}%`],
    ["clipboard", "Total Tasks", tasks.length],
    ["check-circle", "Completed Tasks", completed],
    ["graph-up", "Task Progress", `${progress}%`],
  ];

  return (
    <WorkspaceLayout
      title="Intern Dashboard"
      description={`Welcome back, ${profile.name}!`}
    >

      <div className="iw-banner">
        <div>
          <span>YOUR INTERNSHIP JOURNEY</span>
          <h2>Keep Learning, Keep Growing.</h2>
          <p>Track your daily activities and complete assigned tasks.</p>
        </div>

        <i className="bi bi-mortarboard-fill"></i>
      </div>

      <div className="iw-stats">

        {stats.map(([icon, label, value]) => (
          <div className="iw-stat" key={label}>
            <i className={`bi bi-${icon}`}></i>
            <h2>{value}</h2>
            <p>{label}</p>
          </div>
        ))}

      </div>

      <div className="iw-card">
        <h2>Task Progress</h2>

        <div className="iw-progress">
          <div style={{ width: `${progress}%` }}></div>
        </div>

        <p>{completed} of {tasks.length} tasks completed.</p>
      </div>

      <div className="iw-card">
        <h2>Recent Tasks</h2>

        <div className="iw-table-wrap">
          <table className="iw-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Deadline</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {tasks.slice(0, 4).map((task) => (
                <tr key={task.id}>
                  <td>{task.title}</td>
                  <td>{task.deadline}</td>
                  <td>
                    <span className="iw-badge">{task.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </WorkspaceLayout>
  );
}

export default InternDashboard;
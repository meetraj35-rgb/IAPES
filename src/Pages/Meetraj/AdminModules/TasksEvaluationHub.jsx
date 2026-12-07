import React from "react";
import ModulePage from "./ModulePage";

export default function TasksEvaluationHub() {
  return (
    <ModulePage
      moduleKey="tasks"
      title="Tasks & Evaluation Hub"
      subtitle="Assign internship tasks and record performance evaluations."
      icon="clipboard-check"
      addLabel="Assign New Task"
      fields={[
        ["taskId", "Task ID"],
        ["intern", "Intern Name"],
        ["task", "Task Title"],
        ["description", "Task Description", "textarea"],
        ["assignedDate", "Assigned Date", "date"],
        ["deadline", "Deadline", "date"],
        ["priority", "Priority", "select", [
          "Low",
          "Medium",
          "High"
        ]],
        ["evaluation", "Evaluation", "select", [
          "Not Evaluated",
          "Excellent",
          "Very Good",
          "Good",
          "Needs Improvement"
        ]],
        ["status", "Status", "select", [
          "Pending",
          "In Progress",
          "Under Review",
          "Completed"
        ]]
      ]}
    />
  );
}
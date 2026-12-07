import React from "react";
import ModulePage from "./ModulePage";

export default function InterviewBatches() {
  return (
    <ModulePage
      moduleKey="interviews"
      title="Interview Batches"
      subtitle="Schedule interviews and manage candidate selection results."
      icon="calendar-event"
      addLabel="Schedule Interview"
      fields={[
        ["batch", "Batch Name"],
        ["candidate", "Candidate Name"],
        ["interviewer", "Interviewer Name"],
        ["date", "Interview Date", "date"],
        ["time", "Interview Time", "time"],
        ["mode", "Interview Mode", "select", [
          "Online",
          "Offline"
        ]],
        ["status", "Status", "select", [
          "Scheduled",
          "Completed",
          "Selected",
          "Rejected",
          "Rescheduled"
        ]]
      ]}
    />
  );
}
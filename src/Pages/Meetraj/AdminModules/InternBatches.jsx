import React from "react";
import ModulePage from "./ModulePage";

export default function InternBatches() {
  return (
    <ModulePage
      moduleKey="batches"
      title="Intern Batches / Cohorts"
      subtitle="Create and manage internship training batches."
      icon="collection"
      addLabel="Create Batch"
      fields={[
        ["batchId", "Batch ID"],
        ["batchName", "Batch Name"],
        ["domain", "Internship Domain"],
        ["mentor", "Mentor Name"],
        ["startDate", "Start Date", "date"],
        ["endDate", "End Date", "date"],
        ["capacity", "Batch Capacity", "number"],
        ["status", "Status", "select", [
          "Upcoming",
          "Active",
          "Completed"
        ]]
      ]}
    />
  );
}
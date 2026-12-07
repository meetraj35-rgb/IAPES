import React from "react";
import ModulePage from "./ModulePage";

export default function InternLogbookHub() {
  return (
    <ModulePage
      moduleKey="logbook"
      title="Intern Logbook Hub"
      subtitle="Manage daily work submissions and mentor feedback."
      icon="journal-text"
      addLabel="Add Logbook Entry"
      fields={[
        ["internId", "Intern ID"],
        ["name", "Intern Name"],
        ["date", "Work Date", "date"],
        ["work", "Work Description", "textarea"],
        ["learning", "Learning Outcomes", "textarea"],
        ["hours", "Working Hours", "number"],
        ["feedback", "Mentor Feedback", "textarea"],
        ["status", "Status", "select", [
          "Submitted",
          "Under Review",
          "Approved",
          "Needs Revision"
        ]]
      ]}
    />
  );
}
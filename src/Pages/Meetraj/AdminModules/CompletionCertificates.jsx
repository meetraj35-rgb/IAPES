import React from "react";
import ModulePage from "./ModulePage";

export default function CompletionCertificates() {
  return (
    <ModulePage
      moduleKey="completion"
      title="Completion Certificates & Letters"
      subtitle="Manage internship completion certificates and letters."
      icon="award"
      addLabel="Create Completion Document"
      documentTitle="Internship Completion Document"
      fields={[
        ["certificateId", "Document ID"],
        ["name", "Intern Name"],
        ["domain", "Internship Domain"],
        ["startDate", "Start Date", "date"],
        ["endDate", "End Date", "date"],
        ["issueDate", "Issue Date", "date"],
        ["type", "Document Type", "select", [
          "Completion Certificate",
          "Completion Letter",
          "Experience Letter"
        ]],
        ["verification", "Completion Verification", "select", [
          "Pending",
          "Verified",
          "Not Eligible"
        ]],
        ["status", "Status", "select", [
          "Draft",
          "Issued"
        ]]
      ]}
    />
  );
}
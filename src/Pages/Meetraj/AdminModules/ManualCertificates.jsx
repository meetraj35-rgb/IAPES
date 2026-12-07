import React from "react";
import ModulePage from "./ModulePage";

export default function ManualCertificates() {
  return (
    <ModulePage
      moduleKey="manual"
      title="Manual Certificates"
      subtitle="Create customized internship certificate records."
      icon="file-earmark-check"
      addLabel="Create Certificate"
      documentTitle="Certificate of Internship"
      fields={[
        ["certificateId", "Certificate Number"],
        ["name", "Student Full Name"],
        ["college", "College Name"],
        ["domain", "Internship Domain"],
        ["project", "Project Title"],
        ["startDate", "Start Date", "date"],
        ["endDate", "End Date", "date"],
        ["issueDate", "Issue Date", "date"],
        ["authority", "Authorized Person"],
        ["status", "Status", "select", [
          "Draft",
          "Issued"
        ]]
      ]}
    />
  );
}
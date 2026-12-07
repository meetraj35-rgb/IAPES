import React from "react";
import ModulePage from "./ModulePage";

export default function InternsDirectory() {
  return (
    <ModulePage
      moduleKey="interns"
      title="Interns Directory"
      subtitle="Access and manage internship student profiles."
      icon="person-vcard"
      addLabel="Add Intern"
      fields={[
        ["internId", "Intern ID"],
        ["name", "Full Name"],
        ["email", "Email Address", "email"],
        ["phone", "Mobile Number", "tel"],
        ["college", "College Name"],
        ["domain", "Internship Domain"],
        ["batch", "Batch Name"],
        ["joiningDate", "Joining Date", "date"],
        ["status", "Status", "select", [
          "Active",
          "Completed",
          "Inactive"
        ]]
      ]}
    />
  );
}
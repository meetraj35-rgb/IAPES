import React from "react";
import ModulePage from "./ModulePage";

export default function OfferLetters() {
  return (
    <ModulePage
      moduleKey="offers"
      title="Offer Letters"
      subtitle="Create internship offer records and manage acceptance status."
      icon="envelope-paper"
      addLabel="Create Offer Letter"
      documentTitle="Internship Offer Letter"
      fields={[
        ["offerId", "Offer Letter ID"],
        ["name", "Candidate Name"],
        ["email", "Email Address", "email"],
        ["position", "Internship Position"],
        ["issueDate", "Issue Date", "date"],
        ["joiningDate", "Joining Date", "date"],
        ["duration", "Internship Duration"],
        ["status", "Status", "select", [
          "Draft",
          "Issued",
          "Accepted",
          "Declined"
        ]]
      ]}
    />
  );
}
import React from "react";
import ModulePage from "./ModulePage";

export default function AttendanceHub() {
  return (
    <ModulePage
      moduleKey="attendance"
      title="Attendance Hub"
      subtitle="Record and monitor daily internship attendance."
      icon="calendar-check"
      addLabel="Mark Attendance"
      fields={[
        ["internId", "Intern ID"],
        ["name", "Intern Name"],
        ["batch", "Batch Name"],
        ["date", "Attendance Date", "date"],
        ["status", "Status", "select", [
          "Present",
          "Absent",
          "Leave",
          "Half Day",
          "Holiday"
        ]]
      ]}
    />
  );
}
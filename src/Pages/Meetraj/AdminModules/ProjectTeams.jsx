import React from "react";
import ModulePage from "./ModulePage";

export default function ProjectTeams() {
  return (
    <ModulePage
      moduleKey="teams"
      title="Project Teams"
      subtitle="Organize project teams, team members and assigned mentors."
      icon="diagram-3"
      addLabel="Create Project Team"
      fields={[
        ["teamId", "Team ID"],
        ["teamName", "Team Name"],
        ["project", "Project Title"],
        ["leader", "Team Leader"],
        ["members", "Team Members", "textarea"],
        ["mentor", "Mentor Name"],
        ["deadline", "Project Deadline", "date"],
        ["status", "Status", "select", [
          "Not Started",
          "In Progress",
          "Completed",
          "On Hold"
        ]]
      ]}
    />
  );
}
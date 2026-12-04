import React from "react";
import WorkspaceLayout from "./WorkspaceLayout";

const teamMembers = [
  {
    name: "Meetraj",
    role: "Home & Admin Module",
    initials: "M",
  },
  {
    name: "Harsh",
    role: "Intern Management Module",
    initials: "H",
  },
  {
    name: "Nisar",
    role: "Candidate & Contact Module",
    initials: "N",
  },
];

function ProjectTeam() {
  return (
    <WorkspaceLayout
      title="Project Team"
      description="View your assigned project and team members."
    >

      <div className="iw-banner">

        <div>
          <span>ASSIGNED PROJECT</span>
          <h2>IAPES</h2>
          <p>Internship Management System</p>
        </div>

        <i className="bi bi-kanban"></i>

      </div>

      <div className="iw-card">

        <h2>Project Information</h2>

        <p>
          IAPES is a web-based internship management system
          designed to manage candidates, interns, attendance,
          projects, evaluations and certificates.
        </p>

        <div className="iw-form-grid">

          <div className="iw-detail">
            <small>Project Name</small>
            <strong>IAPES</strong>
          </div>

          <div className="iw-detail">
            <small>Project Type</small>
            <strong>Web Application</strong>
          </div>

          <div className="iw-detail">
            <small>Team Members</small>
            <strong>{teamMembers.length} Members</strong>
          </div>

          <div className="iw-detail">
            <small>Project Status</small>
            <strong>In Development</strong>
          </div>

        </div>

        <h3>Technologies Used</h3>

        <div className="iw-tags">
          {[
            "React JS",
            "HTML5",
            "CSS3",
            "JavaScript",
            "Bootstrap Icons",
            "React Router",
            "Git & GitHub",
          ].map((tech) => (
            <span className="iw-badge" key={tech}>
              {tech}
            </span>
          ))}
        </div>

      </div>

      <div className="iw-card">
        <h2>Assigned Mentor</h2>

        <div className="iw-member">

          <div className="iw-avatar">
            <i className="bi bi-person-badge"></i>
          </div>

          <div>
            <h3>Project Mentor</h3>
            <p>Mentor details not assigned yet.</p>
          </div>

        </div>
      </div>

      <div className="iw-card">

        <h2>Team Members</h2>

        <div className="iw-three-grid">

          {teamMembers.map((member) => (
            <div className="iw-team-card" key={member.name}>

              <div className="iw-avatar">
                {member.initials}
              </div>

              <h3>{member.name}</h3>
              <p>{member.role}</p>

              <span className="iw-badge">Team Member</span>

            </div>
          ))}

        </div>

      </div>

    </WorkspaceLayout>
  );
}

export default ProjectTeam;
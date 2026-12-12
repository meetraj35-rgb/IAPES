
import React, { useState, useEffect } from "react";
import WorkspaceLayout from "./WorkspaceLayout";
import supabase from "../../../config/supabase";

function ProjectTeam() {

  const [project, setProject] = useState(null);
  const [teamMembers, setTeamMembers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // Fetch Assigned Project

  useEffect(() => {

    let mounted = true;

    async function fetchProjectTeam() {

      try {

        const { data, error } = await supabase.rpc(
          "get_my_project_team"
        );

        if (error) {
          throw error;
        }

        if (mounted) {

          setProject(data?.project || null);

          setTeamMembers(data?.members || []);

        }

      } catch (err) {

        console.error(
          "Project Team Error:",
          err.message
        );

        if (mounted) {
          setError(err.message);
        }

      } finally {

        if (mounted) {
          setLoading(false);
        }

      }
    }

    fetchProjectTeam();

    return () => {
      mounted = false;
    };

  }, []);


  // Generate Member Initials

  function getInitials(name) {

    if (!name?.trim()) return "U";

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();
  }


  // Loading State

  if (loading) {

    return (

      <WorkspaceLayout
        title="Project Team"
        description="Loading your assigned project."
      >

        <div className="iw-card text-center py-5">

          <div
            className="spinner-border text-primary"
            role="status"
          ></div>

          <p className="mt-3">
            Loading project information...
          </p>

        </div>

      </WorkspaceLayout>

    );
  }


  // Error State

  if (error) {

    return (

      <WorkspaceLayout
        title="Project Team"
        description="Unable to load your project."
      >

        <div className="iw-card">

          <div className="alert alert-danger">

            <i className="bi bi-exclamation-circle"></i>

            {" "}{error}

          </div>

          <button
            type="button"
            className="iw-btn"
            onClick={() => window.location.reload()}
          >

            <i className="bi bi-arrow-clockwise"></i>

            Try Again

          </button>

        </div>

      </WorkspaceLayout>

    );
  }


  // No Assigned Project

  if (!project) {

    return (

      <WorkspaceLayout
        title="Project Team"
        description="View your assigned project and team members."
      >

        <div className="iw-card text-center py-5">

          <i
            className="bi bi-kanban"
            style={{ fontSize: "45px" }}
          ></i>

          <h2 className="mt-3">

            No Project Assigned

          </h2>

          <p>

            Your administrator has not assigned
            a project yet.

          </p>

        </div>

      </WorkspaceLayout>

    );
  }


  // Project Team UI

  return (

    <WorkspaceLayout
      title="Project Team"
      description="View your assigned project and team members."
    >

      {/* Assigned Project Banner */}

      <div className="iw-banner">

        <div>

          <span>ASSIGNED PROJECT</span>

          <h2>{project.project_name}</h2>

          <p>
            {project.project_type}
          </p>

        </div>

        <i className="bi bi-kanban"></i>

      </div>


      {/* Project Information */}

      <div className="iw-card">

        <h2>Project Information</h2>

        <p>

          {project.description ||
            "No project description available."}

        </p>

        <div className="iw-form-grid">

          <div className="iw-detail">

            <small>Project Name</small>

            <strong>
              {project.project_name}
            </strong>

          </div>

          <div className="iw-detail">

            <small>Project Type</small>

            <strong>
              {project.project_type || "Not assigned"}
            </strong>

          </div>

          <div className="iw-detail">

            <small>Team Members</small>

            <strong>
              {teamMembers.length} Members
            </strong>

          </div>

          <div className="iw-detail">

            <small>Project Status</small>

            <strong>
              {project.status}
            </strong>

          </div>

          <div className="iw-detail">

            <small>Project Deadline</small>

            <strong>
              {project.deadline || "Not assigned"}
            </strong>

          </div>

        </div>


        {/* Technologies Used */}

        <h3>Technologies Used</h3>

        <div className="iw-tags">

          {project.technologies?.length > 0 ? (

            project.technologies.map((tech) => (

              <span
                className="iw-badge"
                key={tech}
              >

                {tech}

              </span>

            ))

          ) : (

            <p>No technologies assigned.</p>

          )}

        </div>

      </div>


      {/* Assigned Mentor */}

      <div className="iw-card">

        <h2>Assigned Mentor</h2>

        <div className="iw-member">

          <div className="iw-avatar">

            <i className="bi bi-person-badge"></i>

          </div>

          <div>

            <h3>

              {project.mentor_name ||
                "Project Mentor"}

            </h3>

            <p>

              {project.mentor_name
                ? "Assigned Project Mentor"
                : "Mentor details not assigned yet."}

            </p>

          </div>

        </div>

      </div>


      {/* Team Members */}

      <div className="iw-card">

        <h2>Team Members</h2>

        {teamMembers.length === 0 ? (

          <p>No team members assigned.</p>

        ) : (

          <div className="iw-three-grid">

            {teamMembers.map((member) => (

              <div
                className="iw-team-card"
                key={member.id}
              >

                <div className="iw-avatar">

                  {getInitials(member.name)}

                </div>

                <h3>
                  {member.name || "Intern"}
                </h3>

                <p>
                  {member.role}
                </p>

                <span className="iw-badge">

                  Team Member

                </span>

              </div>

            ))}

          </div>

        )}

      </div>

    </WorkspaceLayout>

  );
}

export default ProjectTeam;

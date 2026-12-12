
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import { Link } from "react-router-dom";
import supabase from "../../../config/supabase";
import "../../../Style/Meetraj/AdminWorkspace.css";

const emptyForm = {
  id: null,
  project_name: "",
  description: "",
  project_type: "Web Application",
  technologies: "",
  mentor_name: "",
  deadline: "",
  status: "Not Started",
  members: [],
};

const statuses = [
  "Not Started",
  "In Progress",
  "Completed",
  "On Hold",
];

export default function ProjectTeams() {

  const [projects, setProjects] = useState([]);
  const [interns, setInterns] = useState([]);

  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [internSearch, setInternSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const formRef = useRef(null);


  // Fetch Projects and Interns

  const fetchData = useCallback(async () => {

    setLoading(true);
    setError("");

    try {

      const { data, error } = await supabase.rpc(
        "get_admin_project_teams"
      );

      if (error) throw error;

      setProjects(data?.projects || []);
      setInterns(data?.interns || []);

    } catch (err) {

      setProjects([]);
      setInterns([]);
      setError(err.message);

    } finally {

      setLoading(false);

    }

  }, []);


  useEffect(() => {
    fetchData();
  }, [fetchData]);


  useEffect(() => {

    if (showForm) {

      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

    }

  }, [showForm, form.id]);


  // Open Create Project Form

  function openForm() {

    setForm({
      ...emptyForm,
      members: [],
    });

    setShowForm(true);
    setInternSearch("");
    setError("");
    setMessage("");

  }


  // Edit Project

  function editProject(project) {

    setForm({
      id: project.id,
      project_name: project.project_name,
      description: project.description || "",
      project_type: project.project_type || "Web Application",
      technologies: (project.technologies || []).join(", "),
      mentor_name: project.mentor_name || "",
      deadline: project.deadline || "",
      status: project.status,
      members: (project.members || []).map((member) => ({
        intern_id: member.intern_id,
        member_role: member.member_role,
      })),
    });

    setShowForm(true);
    setInternSearch("");
    setError("");
    setMessage("");

  }


  // Close Form

  function closeForm() {

    setShowForm(false);

    setForm({
      ...emptyForm,
      members: [],
    });

    setInternSearch("");

  }


  // Handle Form Inputs

  function handleChange(e) {

    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

  }


  // Select or Remove Team Member

  function toggleMember(internId) {

    setForm((previous) => {

      const exists = previous.members.some(
        (member) => member.intern_id === internId
      );

      return {

        ...previous,

        members: exists

          ? previous.members.filter(
              (member) =>
                member.intern_id !== internId
            )

          : [
              ...previous.members,
              {
                intern_id: internId,
                member_role: "Team Member",
              },
            ],

      };

    });

  }


  // Change Individual Member Role

  function updateMemberRole(internId, role) {

    setForm((previous) => ({

      ...previous,

      members: previous.members.map((member) =>

        member.intern_id === internId

          ? {
              ...member,
              member_role: role,
            }

          : member

      ),

    }));

  }


  // Save Project and Members

  async function handleSubmit(e) {

    e.preventDefault();

    if (saving) return;

    setError("");
    setMessage("");

    if (
      form.members.some(
        (member) => !member.member_role.trim()
      )
    ) {

      setError("Enter a role for every selected member.");
      return;

    }

    setSaving(true);

    try {

      const technologies = [
        ...new Set(
          form.technologies
            .split(",")
            .map((tech) => tech.trim())
            .filter(Boolean)
        ),
      ];

      const { error } = await supabase.rpc(
        "save_admin_project_team",
        {
          p_project_id: form.id,

          p_project_name: form.project_name.trim(),

          p_description: form.description.trim(),

          p_project_type: form.project_type.trim(),

          p_technologies: technologies,

          p_mentor_name: form.mentor_name.trim(),

          p_deadline: form.deadline || null,

          p_status: form.status,

          p_members: form.members,
        }
      );

      if (error) throw error;

      setMessage(
        form.id
          ? "Project team updated successfully."
          : "Project team created successfully."
      );

      closeForm();

      await fetchData();

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }


  // Delete Project

  async function deleteProject(project) {

    if (saving) return;

    setError("");
    setMessage("");

    if (project.members?.length > 0) {

      setError(
        "Remove all team members before deleting this project."
      );

      return;

    }

    if (
      !window.confirm(
        `Delete project "${project.project_name}"?`
      )
    ) {
      return;
    }

    setSaving(true);

    try {

      const { error } = await supabase.rpc(
        "delete_admin_project_team",
        {
          p_project_id: project.id,
        }
      );

      if (error) throw error;

      closeForm();

      setMessage("Project deleted successfully.");

      await fetchData();

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }


  // Search and Filter Projects

  const filteredProjects = projects.filter((project) => {

    const matchesSearch = [

      project.project_name,
      project.project_type,
      project.mentor_name,
      ...(project.members || []).map(
        (member) => member.name
      ),

    ].some((value) =>

      String(value || "")
        .toLowerCase()
        .includes(search.trim().toLowerCase())

    );

    const matchesStatus =
      filter === "All" ||
      project.status === filter;

    return matchesSearch && matchesStatus;

  });


  // Available Interns

  const availableInterns = interns.filter((intern) => {

    const assignedHere =
      form.id && intern.project_id === form.id;

    const assignedElsewhere =
      intern.project_id &&
      intern.project_id !== form.id;

    const matchesSearch = [

      intern.name,
      intern.email,
      intern.domain,

    ].some((value) =>

      String(value || "")
        .toLowerCase()
        .includes(internSearch.trim().toLowerCase())

    );

    return (

      matchesSearch &&

      (
        assignedHere ||
        (
          intern.status === "active" &&
          !assignedElsewhere
        )
      )

    );

  });


  // Project Statistics

  const totalMembers = projects.reduce(

    (total, project) =>
      total + (project.members?.length || 0),

    0

  );

  const statistics = [

    [
      "diagram-3",
      "Total Projects",
      projects.length,
    ],

    [
      "hourglass-split",
      "In Progress",
      projects.filter(
        (project) => project.status === "In Progress"
      ).length,
    ],

    [
      "people",
      "Assigned Interns",
      totalMembers,
    ],

    [
      "check-circle",
      "Completed Projects",
      projects.filter(
        (project) => project.status === "Completed"
      ).length,
    ],

  ];


  return (

    <div className="am-page">

      <div className="am-container">

        {/* Back Button */}

        <Link to="/admin" className="am-back">

          <i className="bi bi-arrow-left" />

          Back to Admin Dashboard

        </Link>


        {/* Hero Section */}

        <section className="am-hero">

          <div className="am-hero-icon">

            <i className="bi bi-diagram-3" />

          </div>

          <div className="am-hero-text">

            <span>ADMIN MANAGEMENT</span>

            <h1>Project Teams</h1>

            <p>
              Organize internship projects, team members,
              assigned mentors and project deadlines.
            </p>

          </div>

          <button
            type="button"
            className="am-btn"
            onClick={openForm}
            disabled={loading || saving}
          >

            <i className="bi bi-plus-lg" />

            Create Project Team

          </button>

        </section>


        {/* Statistics */}

        <div className="am-stats">

          {statistics.map(([icon, label, value]) => (

            <div className="am-stat" key={label}>

              <i className={`bi bi-${icon}`} />

              <div>

                <p>{label}</p>

                <h2>

                  {loading
                    ? "..."
                    : error && !projects.length
                    ? "—"
                    : value}

                </h2>

              </div>

            </div>

          ))}

        </div>


        {/* Success and Error Messages */}

        {error && (

          <div className="alert alert-danger" role="alert">

            <i className="bi bi-exclamation-circle" />

            {" "}{error}

          </div>

        )}

        {message && (

          <div className="alert alert-success" role="status">

            <i className="bi bi-check-circle" />

            {" "}{message}

          </div>

        )}


        {/* Create and Edit Project Form */}

        {showForm && (

          <section
            className="am-panel pt-project-form"
            ref={formRef}
          >

            <div className="am-toolbar">

              <h2>

                {form.id
                  ? "Edit Project Team"
                  : "Create New Project Team"}

              </h2>

              <button
                type="button"
                className="am-outline"
                onClick={closeForm}
                disabled={saving}
              >

                Cancel

              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <fieldset disabled={saving}>

                <div className="am-form-grid">

                  <label className="am-field">

                    <span>Project Name</span>

                    <input
                      name="project_name"
                      value={form.project_name}
                      onChange={handleChange}
                      placeholder="Enter project name"
                      required
                    />

                  </label>


                  <label className="am-field">

                    <span>Project Type</span>

                    <select
                      name="project_type"
                      value={form.project_type}
                      onChange={handleChange}
                      required
                    >

                      {[
                        ...new Set([
                          "Web Application",
                          "Mobile Application",
                          "Desktop Application",
                          "Python Development",
                          "Cyber Security",
                          "Data Analytics",
                          "Other",
                          form.project_type,
                        ]),
                      ].map((type) => (

                        <option key={type}>
                          {type}
                        </option>

                      ))}

                    </select>

                  </label>


                  <label className="am-field">

                    <span>Mentor Name</span>

                    <input
                      name="mentor_name"
                      value={form.mentor_name}
                      onChange={handleChange}
                      placeholder="Enter assigned mentor"
                    />

                  </label>


                  <label className="am-field">

                    <span>Project Deadline</span>

                    <input
                      type="date"
                      name="deadline"
                      value={form.deadline}
                      onChange={handleChange}
                    />

                  </label>


                  <label className="am-field">

                    <span>Project Status</span>

                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      required
                    >

                      {statuses.map((status) => (

                        <option key={status}>
                          {status}
                        </option>

                      ))}

                    </select>

                  </label>


                  <label className="am-field">

                    <span>Technologies Used</span>

                    <input
                      name="technologies"
                      value={form.technologies}
                      onChange={handleChange}
                      placeholder="React JS, Supabase, Bootstrap"
                    />

                  </label>

                </div>


                <label className="am-field">

                  <span>Project Description</span>

                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Enter project description"
                    rows="4"
                  />

                </label>


                {/* Assign Team Members */}

                <div className="pt-members-heading">

                  <h2>Assign Team Members</h2>

                  <span className="am-badge">

                    {form.members.length} Selected

                  </span>

                </div>

                <div className="am-search mb-3">

                  <i className="bi bi-search" />

                  <input
                    type="search"
                    placeholder="Search available interns..."
                    value={internSearch}
                    onChange={(e) =>
                      setInternSearch(e.target.value)
                    }
                  />

                </div>


                <div className="am-table-wrap">

                  <table className="am-table">

                    <thead>

                      <tr>

                        <th>Select</th>
                        <th>Intern Name</th>
                        <th>Email</th>
                        <th>Domain</th>
                        <th>Member Role</th>

                      </tr>

                    </thead>

                    <tbody>

                      {availableInterns.map((intern) => {

                        const member = form.members.find(
                          (item) =>
                            item.intern_id === intern.id
                        );

                        return (

                          <tr key={intern.id}>

                            <td>

                              <input
                                type="checkbox"
                                className="form-check-input"
                                aria-label={`Select ${intern.name || "intern"}`}
                                checked={Boolean(member)}
                                onChange={() =>
                                  toggleMember(intern.id)
                                }
                              />

                            </td>

                            <td>

                              {intern.name || "Intern"}

                            </td>

                            <td>{intern.email}</td>

                            <td>

                              {intern.domain ||
                                "Not assigned"}

                            </td>

                            <td>

                              {member ? (

                                <input
                                  className="pt-role-input"
                                  aria-label={`Role for ${intern.name || "intern"}`}
                                  value={member.member_role}
                                  onChange={(e) =>
                                    updateMemberRole(
                                      intern.id,
                                      e.target.value
                                    )
                                  }
                                  placeholder="Team Leader / Developer"
                                  required
                                />

                              ) : (

                                "—"

                              )}

                            </td>

                          </tr>

                        );

                      })}

                    </tbody>

                  </table>

                  {!availableInterns.length && (

                    <p className="text-center py-4">

                      No available interns found.

                    </p>

                  )}

                </div>


                {/* Selected Members */}

                {form.members.length > 0 && (

                  <div className="pt-selected-members">

                    {form.members.map((member) => {

                      const intern = interns.find(
                        (item) =>
                          item.id === member.intern_id
                      );

                      return (

                        <span
                          className="pt-member-chip"
                          key={member.intern_id}
                        >

                          {intern?.name || "Intern"}

                          {" — "}{member.member_role}

                          <button
                            type="button"
                            aria-label={`Remove ${intern?.name || "intern"}`}
                            onClick={() =>
                              toggleMember(member.intern_id)
                            }
                          >

                            <i className="bi bi-x" />

                          </button>

                        </span>

                      );

                    })}

                  </div>

                )}


                {/* Reset and Save Buttons */}

                <div className="pt-form-actions">

                  <button
                    type="button"
                    className="am-outline"
                    onClick={() => {

                      const original = projects.find(
                        (project) => project.id === form.id
                      );

                      if (original) {

                        editProject(original);

                      } else {

                        openForm();

                      }

                    }}
                  >

                    <i className="bi bi-arrow-counterclockwise" />

                    Reset

                  </button>


                  <button
                    type="submit"
                    className="am-btn"
                    disabled={saving}
                  >

                    <i className="bi bi-check-lg" />

                    {saving
                      ? "Saving..."
                      : form.id
                      ? "Update Project"
                      : "Create Project"}

                  </button>

                </div>

              </fieldset>

            </form>

          </section>

        )}


        {/* Project Directory */}

        <section className="am-panel">

          <div className="am-toolbar">

            <h2>Project Directory</h2>

            <button
              type="button"
              className="am-outline"
              disabled={loading || saving}
              onClick={() => {

                closeForm();
                fetchData();

              }}
            >

              <i className="bi bi-arrow-clockwise" />

              Refresh

            </button>

          </div>


          {/* Search and Filter */}

          <div className="am-toolbar">

            <div className="am-search">

              <i className="bi bi-search" />

              <input
                type="search"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            <label className="am-field">

              <select
                aria-label="Filter project status"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >

                <option>All</option>

                {statuses.map((status) => (

                  <option key={status}>
                    {status}
                  </option>

                ))}

              </select>

            </label>

          </div>


          {/* Loading State */}

          {loading ? (

            <div className="text-center py-5">

              <div
                className="spinner-border text-primary"
                role="status"
              />

              <p className="mt-3">
                Loading project teams...
              </p>

            </div>

          ) : (

            <div className="pt-project-grid">

              {filteredProjects.map((project) => (

                <article
                  className="pt-project-card"
                  key={project.id}
                >

                  {/* Project Header */}

                  <div className="pt-card-header">

                    <div className="pt-project-icon">

                      <i className="bi bi-kanban" />

                    </div>

                    <span
                      className={`pt-status ${project.status
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >

                      {project.status}

                    </span>

                  </div>

                  <h2>{project.project_name}</h2>

                  <p>{project.project_type}</p>

                  <p>

                    {project.description ||
                      "No project description available."}

                  </p>


                  {/* Technologies */}

                  <div className="pt-technologies">

                    {(project.technologies || []).map(
                      (tech, index) => (

                        <span key={`${tech}-${index}`}>

                          {tech}

                        </span>

                      )
                    )}

                  </div>


                  {/* Project Details */}

                  <div className="pt-project-details">

                    <p>

                      <i className="bi bi-person-badge" />

                      <strong>Mentor:</strong>

                      {" "}{project.mentor_name ||
                        "Not assigned"}

                    </p>

                    <p>

                      <i className="bi bi-calendar-event" />

                      <strong>Deadline:</strong>

                      {" "}{project.deadline ||
                        "Not assigned"}

                    </p>

                    <p>

                      <i className="bi bi-people" />

                      <strong>Members:</strong>

                      {" "}{project.members?.length || 0}

                    </p>

                  </div>


                  {/* Team Members */}

                  <h3>Team Members</h3>

                  <div className="pt-team-list">

                    {!project.members?.length && (

                      <p>No members assigned.</p>

                    )}

                    {(project.members || []).map(
                      (member) => (

                        <div
                          className="pt-team-member"
                          key={member.intern_id}
                        >

                          <div className="pt-member-avatar">

                            {(member.name || "I")
                              .charAt(0)
                              .toUpperCase()}

                          </div>

                          <div>

                            <strong>

                              {member.name || "Intern"}

                            </strong>

                            <small>

                              {member.member_role}

                            </small>

                          </div>

                        </div>

                      )
                    )}

                  </div>


                  {/* Project Actions */}

                  <div className="pt-card-actions">

                    <button
                      type="button"
                      className="am-btn"
                      disabled={saving}
                      onClick={() =>
                        editProject(project)
                      }
                    >

                      <i className="bi bi-pencil-square" />

                      Edit & Assign

                    </button>

                    <button
                      type="button"
                      className="am-outline pt-delete-btn"
                      disabled={saving}
                      onClick={() =>
                        deleteProject(project)
                      }
                    >

                      <i className="bi bi-trash" />

                      Delete

                    </button>

                  </div>

                </article>

              ))}

            </div>

          )}


          {!loading && !filteredProjects.length && (

            <div className="am-empty">

              <i className="bi bi-diagram-3" />

              <h3>

                {error
                  ? "Unable to display projects"
                  : "No Projects Found"}

              </h3>

              <p>

                {error
                  ? "Check the error message and refresh."
                  : "Create a project or change your search filters."}

              </p>

            </div>

          )}

        </section>

      </div>

    </div>

  );
}

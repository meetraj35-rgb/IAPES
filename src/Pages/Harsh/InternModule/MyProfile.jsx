import React, { useState } from "react";
import WorkspaceLayout from "./WorkspaceLayout";
import { initialProfile, useDemoStorage } from "./WorkspaceData";

function MyProfile() {
  const [profile, setProfile] = useDemoStorage(
    "iap-profile",
    initialProfile
  );

  const [form, setForm] = useState(profile);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSave(e) {
    e.preventDefault();
    setProfile(form);
    setEditing(false);
    setMessage("Profile updated in this browser.");
  }

  const fields = [
    ["name", "Full Name", "text"],
    ["email", "Email Address", "email"],
    ["mobile", "Mobile Number", "tel"],
    ["college", "College Name", "text"],
    ["course", "Course", "text"],
    ["domain", "Internship Domain", "text"],
    ["batch", "Batch", "text"],
    ["internId", "Intern ID", "text"],
  ];

  return (
    <WorkspaceLayout
      title="My Profile"
      description="View and manage your personal information."
    >

      <div className="iw-card iw-profile-header">

        <div className="iw-avatar">
          <i className="bi bi-person-fill"></i>
        </div>

        <div>
          <h2>{profile.name}</h2>
          <p>{profile.domain}</p>
          <span className="iw-badge">{profile.internId}</span>
        </div>

        <button
          className="iw-btn"
          onClick={() => {
            setForm(profile);
            setEditing(!editing);
            setMessage("");
          }}
        >
          <i className="bi bi-pencil-square"></i>
          {editing ? "Cancel" : "Edit Profile"}
        </button>

      </div>

      <form className="iw-card" onSubmit={handleSave}>

        <h2>Personal Information</h2>

        <div className="iw-form-grid">

          {fields.map(([name, label, type]) => (
            <div className="iw-field" key={name}>

              <label htmlFor={`profile-${name}`}>
                {label}
              </label>

              <input
                id={`profile-${name}`}
                name={name}
                type={type}
                value={form[name]}
                onChange={handleChange}
                disabled={
                  !editing ||
                  name === "internId" ||
                  name === "batch" ||
                  name === "domain"
                }
                required
              />

            </div>
          ))}

        </div>

        {editing && (
          <button type="submit" className="iw-btn">
            <i className="bi bi-check-lg"></i>
            Save Changes
          </button>
        )}

        {message && (
          <p className="iw-notice" role="status">
            {message}
          </p>
        )}

      </form>

    </WorkspaceLayout>
  );
}

export default MyProfile;
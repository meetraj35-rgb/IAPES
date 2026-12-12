
import React, { useState, useEffect } from "react";
import WorkspaceLayout from "./WorkspaceLayout";
import supabase from "../../../config/supabase";

function MyProfile() {

  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({});

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch Current Intern Profile

  useEffect(() => {

    let mounted = true;

    async function fetchProfile() {

      try {

        const { data: authData, error: authError } =
          await supabase.auth.getUser();

        if (authError || !authData.user) {
          throw new Error("Please login first.");
        }

        const { data, error: profileError } =
          await supabase
            .from("profiles")
            .select(`
              id,
              name,
              email,
              mobile,
              college,
              course,
              domain,
              batch,
              role,
              status
            `)
            .eq("id", authData.user.id)
            .single();

        if (profileError) {
          throw profileError;
        }

        if (
          data.role !== "intern" ||
          data.status !== "active"
        ) {
          throw new Error(
            "Active intern account required."
          );
        }

        const userProfile = {
          id: data.id,
          name: data.name || "",
          email: authData.user.email || "",
          mobile: data.mobile || "",
          college: data.college || "",
          course: data.course || "",
          domain: data.domain || "Not assigned",
          batch: data.batch || "Not assigned",
          internId: data.id,
          role: data.role,
          status: data.status,
        };

        if (mounted) {
          setProfile(userProfile);
          setForm(userProfile);
        }

      } catch (err) {

        console.error("Profile Error:", err.message);

        if (mounted) {
          setError(err.message);
        }

      } finally {

        if (mounted) {
          setLoading(false);
        }

      }
    }

    fetchProfile();

    return () => {
      mounted = false;
    };

  }, []);


  // Handle Input Changes

  function handleChange(e) {

    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
    setError("");
  }


  // Edit Profile

  function handleEdit() {

    if (saving) return;

    setForm({ ...profile });

    setEditing((previous) => !previous);

    setMessage("");
    setError("");
  }


  // Save Profile to Supabase

  async function handleSave(e) {

    e.preventDefault();

    if (!editing || saving) return;

    setError("");
    setMessage("");

    const updatedProfile = {
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      college: form.college.trim(),
      course: form.course.trim(),
    };

    // Validation

    if (!updatedProfile.name) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[0-9]{10}$/.test(updatedProfile.mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (
      !updatedProfile.college ||
      !updatedProfile.course
    ) {
      setError("College and course are required.");
      return;
    }

    setSaving(true);

    try {

      // Secure Database Function

      const { error: updateError } =
        await supabase.rpc("update_my_profile", {

          p_name: updatedProfile.name,

          p_mobile: updatedProfile.mobile,

          p_college: updatedProfile.college,

          p_course: updatedProfile.course,

        });

      if (updateError) {
        throw updateError;
      }

      const savedProfile = {
        ...profile,
        ...updatedProfile,
      };

      setProfile(savedProfile);
      setForm(savedProfile);

      setEditing(false);

      setMessage(
        "Profile updated successfully."
      );

    } catch (err) {

      console.error(
        "Profile Update Error:",
        err.message
      );

      setError(err.message);

    } finally {

      setSaving(false);

    }
  }


  // Profile Fields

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


  // Read-only Fields

  const readOnlyFields = [

    "email",
    "domain",
    "batch",
    "internId",

  ];


  // Loading State

  if (loading) {

    return (

      <WorkspaceLayout
        title="My Profile"
        description="View and manage your personal information."
      >

        <div className="iw-card text-center py-5">

          <div
            className="spinner-border text-primary"
            role="status"
          ></div>

          <p className="mt-3">
            Loading your profile...
          </p>

        </div>

      </WorkspaceLayout>

    );
  }


  // Profile Not Found

  if (!profile) {

    return (

      <WorkspaceLayout
        title="My Profile"
        description="View and manage your personal information."
      >

        <div className="iw-card">

          <div className="alert alert-danger">

            <i className="bi bi-exclamation-circle"></i>

            {" "}

            {error || "Profile not found."}

          </div>

          <button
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


  return (

    <WorkspaceLayout
      title="My Profile"
      description="View and manage your personal information."
    >

      {/* Profile Header */}

      <div className="iw-card iw-profile-header">

        <div className="iw-avatar">

          <i className="bi bi-person-fill"></i>

        </div>

        <div>

          <h2>{profile.name}</h2>

          <p>{profile.domain}</p>

          <span className="iw-badge">

            {profile.status === "active"
              ? "Active Intern"
              : profile.status}

          </span>

        </div>

        <button
          type="button"
          className="iw-btn"
          onClick={handleEdit}
          disabled={saving}
        >

          <i
            className={
              editing
                ? "bi bi-x-circle"
                : "bi bi-pencil-square"
            }
          ></i>

          {editing ? "Cancel" : "Edit Profile"}

        </button>

      </div>


      {/* Personal Information */}

      <form
        className="iw-card"
        onSubmit={handleSave}
      >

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
                value={form[name] || ""}
                onChange={handleChange}
                maxLength={
                  name === "mobile" ? 10 : undefined
                }
                disabled={
                  !editing ||
                  saving ||
                  readOnlyFields.includes(name)
                }
                required={
                  !readOnlyFields.includes(name)
                }
              />

            </div>

          ))}

        </div>


        {/* Error Message */}

        {error && (

          <div
            className="alert alert-danger mt-3"
            role="alert"
          >

            <i className="bi bi-exclamation-circle"></i>

            {" "}{error}

          </div>

        )}


        {/* Success Message */}

        {message && (

          <div
            className="alert alert-success mt-3"
            role="status"
          >

            <i className="bi bi-check-circle-fill"></i>

            {" "}{message}

          </div>

        )}


        {/* Save Button */}

        {editing && (

          <button
            type="submit"
            className="iw-btn"
            disabled={saving}
          >

            <i
              className={
                saving
                  ? "bi bi-hourglass-split"
                  : "bi bi-check-lg"
              }
            ></i>

            {saving ? "Saving..." : "Save Changes"}

          </button>

        )}

      </form>

    </WorkspaceLayout>

  );
}

export default MyProfile;

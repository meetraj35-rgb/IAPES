
import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import supabase from "../../../config/supabase";
import "../../../Style/Meetraj/Candidates.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  college: "",
  course: "",
  domain: "",
  preferred_start_date: "",
  status: "Applied",
};

const statuses = [
  "Applied",
  "Shortlisted",
  "Interviewed",
  "Selected",
  "Rejected",
];

const courses = [
  "BCA",
  "MCA",
  "B.Sc IT",
  "M.Sc IT",
  "B.Tech",
  "Other",
];

const domains = [
  "Web Development",
  "React JS Development",
  "Python Development",
  "Cyber Security",
  "UI/UX Design",
  "Data Science",
  "Data Analytics",
  "Software Development",
  "Digital Marketing",
  "HR & Admin",
  "Other",
];

export default function Candidates() {

  const [candidates, setCandidates] = useState([]);

  const [form, setForm] = useState(initialForm);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");

  const [editId, setEditId] = useState(null);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  // =====================================
  // FETCH CANDIDATES FROM SUPABASE
  // =====================================

  const fetchCandidates = useCallback(async () => {

    setLoading(true);
    setError("");

    try {

      const { data, error } = await supabase
        .from("candidate_applications")
        .select("*")
        .order("created_at", {
          ascending: false,
        });

      if (error) throw error;

      setCandidates(data || []);

    } catch (err) {

      setCandidates([]);
      setError(err.message);

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {

    fetchCandidates();

  }, [fetchCandidates]);

  // =====================================
  // FORM INPUTS
  // =====================================

  function handleChange(e) {

    const { name, value } = e.target;

    setForm(previous => ({
      ...previous,
      [name]: value,
    }));

  }

  function resetForm() {

    setForm({ ...initialForm });
    setEditId(null);

  }

  // =====================================
  // ADD OR UPDATE CANDIDATE
  // =====================================

  async function handleSubmit(e) {

    e.preventDefault();

    if (saving || loading) return;

    setError("");
    setMessage("");

    const payload = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      college: form.college.trim(),
      course: form.course.trim(),
      domain: form.domain.trim(),
      preferred_start_date:
        form.preferred_start_date || null,
      status: form.status,
    };

    if (
      !payload.name ||
      !payload.email ||
      !payload.college ||
      !payload.course ||
      !payload.domain
    ) {

      setError("Complete all required fields.");

      return;

    }

    if (!/^[0-9]{10}$/.test(payload.phone)) {

      setError("Enter a valid 10-digit phone number.");

      return;

    }

    setSaving(true);

    try {

      if (editId !== null) {

        const { error } = await supabase
          .from("candidate_applications")
          .update(payload)
          .eq("id", editId)
          .select("id")
          .single();

        if (error) throw error;

      } else {

        const { error } = await supabase
          .from("candidate_applications")
          .insert({
            ...payload,
            source: "Admin",
          });

        if (error) throw error;

      }

      setMessage(
        editId !== null
          ? "Candidate updated successfully."
          : "Candidate added successfully."
      );

      resetForm();

      await fetchCandidates();

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // EDIT CANDIDATE
  // =====================================

  function handleEdit(item) {

    setForm({
      name: item.name,
      email: item.email,
      phone: item.phone,
      college: item.college,
      course: item.course,
      domain: item.domain,
      preferred_start_date:
        item.preferred_start_date || "",
      status: item.status,
    });

    setEditId(item.id);

    setError("");
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  }

  // =====================================
  // DELETE CANDIDATE
  // =====================================

  async function handleDelete(item) {

    if (saving || loading) return;

    if (!window.confirm(
      `Delete the application for ${item.name}?`
    )) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {

      const { error } = await supabase
        .from("candidate_applications")
        .delete()
        .eq("id", item.id)
        .select("id")
        .single();

      if (error) throw error;

      if (editId === item.id) {
        resetForm();
      }

      setMessage("Candidate deleted successfully.");

      await fetchCandidates();

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // UPDATE APPLICATION STATUS
  // =====================================

  async function updateStatus(id, status) {

    if (saving || loading) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {

      const { error } = await supabase
        .from("candidate_applications")
        .update({ status })
        .eq("id", id)
        .select("id")
        .single();

      if (error) throw error;

      setCandidates(previous =>
        previous.map(item =>
          item.id === id
            ? { ...item, status }
            : item
        )
      );

      if (editId === id) {

        setForm(previous => ({
          ...previous,
          status,
        }));

      }

      setMessage("Application status updated.");

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // =====================================
  // SEARCH AND FILTER
  // =====================================

  const filteredCandidates = candidates.filter(item => {

    const matchesSearch = [

      item.name,
      item.email,
      item.phone,
      item.college,
      item.domain,
      item.reference,

    ].some(value =>
      String(value || "")
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    );

    const matchesFilter =
      filter === "All" ||
      item.status === filter;

    return matchesSearch && matchesFilter;

  });

  // =====================================
  // STATISTICS
  // =====================================

  const statistics = [
    {
      title: "Total Candidates",
      value: candidates.length,
      icon: "people",
    },
    {
      title: "Applied",
      value: candidates.filter(
        item => item.status === "Applied"
      ).length,
      icon: "file-earmark-text",
    },
    {
      title: "Shortlisted",
      value: candidates.filter(
        item => item.status === "Shortlisted"
      ).length,
      icon: "person-lines-fill",
    },
    {
      title: "Interviewed",
      value: candidates.filter(
        item => item.status === "Interviewed"
      ).length,
      icon: "calendar-check",
    },
    {
      title: "Selected",
      value: candidates.filter(
        item => item.status === "Selected"
      ).length,
      icon: "person-check",
    },
    {
      title: "Rejected",
      value: candidates.filter(
        item => item.status === "Rejected"
      ).length,
      icon: "person-x",
    },
  ];

  // Preserve Custom Course and Domain Values

  const availableCourses = [
    ...new Set([
      ...courses,
      ...(form.course ? [form.course] : []),
    ]),
  ];

  const availableDomains = [
    ...new Set([
      ...domains,
      ...(form.domain ? [form.domain] : []),
    ]),
  ];

  // =====================================
  // MAIN UI
  // =====================================

  return (

    <section className="mc-page">

      {/* Page Heading */}

      <div className="mc-hero">

        <div>

          <span>IAPES ADMIN PORTAL</span>

          <h1>Candidates Management</h1>

          <p>

            Manage candidate applications, personal
            information and internship selection status.

          </p>

        </div>

        <div className="mc-hero-icon">

          <i className="bi bi-people-fill" />

        </div>

      </div>

      {/* Statistics */}

      <div className="mc-stats">

        {statistics.map(item => (

          <div className="mc-stat" key={item.title}>

            <div className="mc-stat-icon">

              <i className={`bi bi-${item.icon}`} />

            </div>

            <div>

              <h2>
                {loading || (error && !candidates.length)
                  ? "—"
                  : item.value}
              </h2>

              <p>{item.title}</p>

            </div>

          </div>

        ))}

      </div>

      {/* Messages */}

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

      {/* Candidate Registration Form */}

      <div className="mc-panel">

        <h2>

          <i className="bi bi-person-plus" />

          {" "}

          {editId !== null
            ? "Edit Candidate"
            : "Add New Candidate"}

        </h2>

        <form onSubmit={handleSubmit}>

          <fieldset disabled={saving || loading}>

            <div className="mc-form-grid">

              <div className="mc-field">

                <label>Full Name</label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  maxLength={100}
                  required
                />

              </div>

              <div className="mc-field">

                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  maxLength={254}
                  required
                />

              </div>

              <div className="mc-field">

                <label>Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                />

              </div>

              <div className="mc-field">

                <label>College Name</label>

                <input
                  type="text"
                  name="college"
                  value={form.college}
                  onChange={handleChange}
                  placeholder="Enter college name"
                  maxLength={160}
                  required
                />

              </div>

              <div className="mc-field">

                <label>Course</label>

                <select
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select Course
                  </option>

                  {availableCourses.map(course => (

                    <option key={course}>
                      {course}
                    </option>

                  ))}

                </select>

              </div>

              <div className="mc-field">

                <label>Internship Domain</label>

                <select
                  name="domain"
                  value={form.domain}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select Domain
                  </option>

                  {availableDomains.map(domain => (

                    <option key={domain}>
                      {domain}
                    </option>

                  ))}

                </select>

              </div>

              <div className="mc-field">

                <label>Preferred Start Date</label>

                <input
                  type="date"
                  name="preferred_start_date"
                  value={form.preferred_start_date}
                  onChange={handleChange}
                />

              </div>

              <div className="mc-field">

                <label>Application Status</label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >

                  {statuses.map(status => (

                    <option key={status}>
                      {status}
                    </option>

                  ))}

                </select>

              </div>

            </div>

            {/* Form Buttons */}

            <div className="mc-form-buttons">

              <button
                type="button"
                className="mc-reset"
                onClick={resetForm}
              >

                <i className="bi bi-arrow-clockwise" />

                {" "}Reset

              </button>

              <button
                type="submit"
                className="mc-submit"
              >

                <i className="bi bi-check-circle" />

                {" "}

                {saving
                  ? "Saving..."
                  : editId !== null
                  ? "Update Candidate"
                  : "Add Candidate"}

              </button>

            </div>

          </fieldset>

        </form>

      </div>

      {/* Candidate Records */}

      <div className="mc-panel">

        <div className="mc-table-heading">

          <h2>

            Candidate Records ({candidates.length})

          </h2>

          <div className="mc-filters">

            <input
              type="search"
              placeholder="Search candidates..."
              value={search}
              onChange={e =>
                setSearch(e.target.value)
              }
            />

            <select
              value={filter}
              onChange={e =>
                setFilter(e.target.value)
              }
            >

              <option>All</option>

              {statuses.map(status => (

                <option key={status}>
                  {status}
                </option>

              ))}

            </select>

            <button
              type="button"
              className="mc-submit"
              disabled={loading || saving}
              onClick={fetchCandidates}
            >

              <i className="bi bi-arrow-clockwise" />

              {" "}Refresh

            </button>

          </div>

        </div>

        <div className="mc-table-wrapper">

          <table className="mc-table">

            <thead>

              <tr>

                <th>No.</th>
                <th>Candidate Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>College</th>
                <th>Course</th>
                <th>Domain</th>
                <th>Start Date</th>
                <th>Source</th>
                <th>Status</th>
                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td colSpan={11} className="mc-empty">

                    Loading candidate records...

                  </td>

                </tr>

              ) : filteredCandidates.length > 0 ? (

                filteredCandidates.map((item, index) => (

                  <tr key={item.id}>

                    <td>{index + 1}</td>

                    <td>

                      <strong>{item.name}</strong>

                      <small
                        className="d-block"
                        title={item.reference}
                      >

                        {item.reference.slice(0, 17)}...

                      </small>

                    </td>

                    <td>{item.email}</td>

                    <td>{item.phone}</td>

                    <td>{item.college}</td>

                    <td>{item.course}</td>

                    <td>{item.domain}</td>

                    <td>

                      {item.preferred_start_date || "—"}

                    </td>

                    <td>{item.source}</td>

                    <td>

                      <span
                        className={`mc-status ${item.status.toLowerCase()}`}
                      >

                        {item.status}

                      </span>

                      <select
                        className="form-select form-select-sm mt-2"
                        aria-label={`Change status for ${item.name}`}
                        value={item.status}
                        disabled={saving}
                        onChange={e =>
                          updateStatus(
                            item.id,
                            e.target.value
                          )
                        }
                      >

                        {statuses.map(status => (

                          <option key={status}>
                            {status}
                          </option>

                        ))}

                      </select>

                    </td>

                    <td>

                      <div className="mc-actions">

                        <button
                          type="button"
                          className="mc-edit"
                          title="Edit Candidate"
                          aria-label="Edit candidate"
                          disabled={saving}
                          onClick={() =>
                            handleEdit(item)
                          }
                        >

                          <i className="bi bi-pencil-square" />

                        </button>

                        <button
                          type="button"
                          className="mc-delete"
                          title="Delete Candidate"
                          aria-label="Delete candidate"
                          disabled={saving}
                          onClick={() =>
                            handleDelete(item)
                          }
                        >

                          <i className="bi bi-trash" />

                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan={11} className="mc-empty">

                    <i className="bi bi-people" />

                    <p>

                      {error
                        ? "Unable to load records or no matching records."
                        : "No candidates found."}

                    </p>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </section>

  );

}

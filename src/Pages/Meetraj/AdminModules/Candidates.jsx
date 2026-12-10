import React, { useState, useEffect } from "react";
import "../../../Style/Meetraj/Candidates.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  college: "",
  course: "",
  domain: "",
  status: "Applied"
};

function Candidates() {
  const [candidates, setCandidates] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("iapes_candidates")
      ) || [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState(initialForm);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "iapes_candidates",
      JSON.stringify(candidates)
    );
  }, [candidates]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (editId !== null) {
      setCandidates(
        candidates.map((item) =>
          item.id === editId
            ? { ...form, id: editId }
            : item
        )
      );
    } else {
      setCandidates([
        ...candidates,
        {
          ...form,
          id: Date.now()
        }
      ]);
    }

    resetForm();
  }

  function resetForm() {
    setForm(initialForm);
    setEditId(null);
  }

  function handleEdit(item) {
    setForm({ ...item });
    setEditId(item.id);
  }

  function handleDelete(id) {
    if (window.confirm("Delete this candidate?")) {
      setCandidates(
        candidates.filter((item) => item.id !== id)
      );

      if (editId === id) {
        resetForm();
      }
    }
  }

  const filteredCandidates = candidates.filter((item) => {
    const matchesSearch = [
      item.name,
      item.email,
      item.college,
      item.domain
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  const statistics = [
    {
      title: "Total Candidates",
      value: candidates.length,
      icon: "people"
    },
    {
      title: "Applied",
      value: candidates.filter(
        (item) => item.status === "Applied"
      ).length,
      icon: "file-earmark-text"
    },
    {
      title: "Selected",
      value: candidates.filter(
        (item) => item.status === "Selected"
      ).length,
      icon: "person-check"
    },
    {
      title: "Rejected",
      value: candidates.filter(
        (item) => item.status === "Rejected"
      ).length,
      icon: "person-x"
    }
  ];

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
          <i className="bi bi-people-fill"></i>
        </div>

      </div>

      {/* Statistics Cards */}

      <div className="mc-stats">

        {statistics.map((item) => (

          <div className="mc-stat" key={item.title}>

            <div className="mc-stat-icon">
              <i className={`bi bi-${item.icon}`}></i>
            </div>

            <div>
              <h2>{item.value}</h2>
              <p>{item.title}</p>
            </div>

          </div>

        ))}

      </div>

      {/* Candidate Registration Form */}

      <div className="mc-panel">

        <h2>
          <i className="bi bi-person-plus"></i>
          {editId !== null
            ? "Edit Candidate"
            : "Add New Candidate"}
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mc-form-grid">

            <div className="mc-field">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mc-field">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mc-field">
              <label>Phone Number</label>

              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                pattern="[0-9]{10}"
                maxLength={10}
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mc-field">
              <label>College Name</label>

              <input
                type="text"
                name="college"
                placeholder="Enter college name"
                value={form.college}
                onChange={handleChange}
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
                <option value="">Select Course</option>
                <option>BCA</option>
                <option>MCA</option>
                <option>B.Sc IT</option>
                <option>M.Sc IT</option>
                <option>B.Tech</option>
                <option>Other</option>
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
                <option value="">Select Domain</option>
                <option>Web Development</option>
                <option>React JS Development</option>
                <option>Python Development</option>
                <option>Cyber Security</option>
                <option>UI/UX Design</option>
                <option>Data Science</option>
                <option>Other</option>
              </select>
            </div>

            <div className="mc-field">
              <label>Application Status</label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option>Applied</option>
                <option>Shortlisted</option>
                <option>Interviewed</option>
                <option>Selected</option>
                <option>Rejected</option>
              </select>
            </div>

          </div>

          <div className="mc-form-buttons">

            <button
              type="button"
              className="mc-reset"
              onClick={resetForm}
            >
              <i className="bi bi-arrow-clockwise"></i>
              Reset
            </button>

            <button type="submit" className="mc-submit">
              <i className="bi bi-check-circle"></i>

              {editId !== null
                ? "Update Candidate"
                : "Add Candidate"}

            </button>

          </div>

        </form>

      </div>

      {/* Candidates Records */}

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
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>Applied</option>
              <option>Shortlisted</option>
              <option>Interviewed</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>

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
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredCandidates.length > 0 ? (

                filteredCandidates.map((item, index) => (

                  <tr key={item.id}>

                    <td>{index + 1}</td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td>{item.college}</td>
                    <td>{item.course}</td>
                    <td>{item.domain}</td>

                    <td>
                      <span
                        className={`mc-status ${item.status.toLowerCase()}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>

                      <div className="mc-actions">

                        <button
                          type="button"
                          className="mc-edit"
                          title="Edit Candidate"
                          onClick={() => handleEdit(item)}
                        >
                          <i className="bi bi-pencil-square"></i>
                        </button>

                        <button
                          type="button"
                          className="mc-delete"
                          title="Delete Candidate"
                          onClick={() => handleDelete(item.id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="9" className="mc-empty">
                    <i className="bi bi-people"></i>
                    <p>No candidates found.</p>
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

export default Candidates;
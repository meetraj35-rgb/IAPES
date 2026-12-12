
import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import { Link } from "react-router-dom";
import supabase from "../../../config/supabase";
import "../../../Style/Meetraj/AdminWorkspace.css";


// Get Current Indian Date

function getTodayDate() {

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type) =>
    parts.find((part) => part.type === type).value;

  return `${get("year")}-${get("month")}-${get("day")}`;
}


const statuses = [
  "Present",
  "Absent",
  "Leave",
];


export default function AttendanceHub() {

  const [date, setDate] =
    useState(getTodayDate);

  const [records, setRecords] =
    useState([]);

  const [savedRecords, setSavedRecords] =
    useState([]);

  const [selected, setSelected] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [batch, setBatch] =
    useState("All");

  const [filter, setFilter] =
    useState("All");

  const [bulkStatus, setBulkStatus] =
    useState("Present");

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  const [message, setMessage] =
    useState("");


  // =====================================
  // FETCH ATTENDANCE FROM SUPABASE
  // =====================================

  const fetchAttendance = useCallback(async () => {

    setLoading(true);
    setError("");
    setSelected([]);
    setRecords([]);
    setSavedRecords([]);

    try {

      const { data, error } = await supabase.rpc(
        "get_admin_attendance",
        {
          p_date: date,
        }
      );

      if (error) throw error;

      const rows = (data || []).map((record) => ({

        ...record,

        status: record.status || "",

        check_in: record.check_in
          ? record.check_in.slice(0, 5)
          : "",

        check_out: record.check_out
          ? record.check_out.slice(0, 5)
          : "",

      }));

      setRecords(rows);
      setSavedRecords(rows);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }

  }, [date]);


  useEffect(() => {

    fetchAttendance();

  }, [fetchAttendance]);


  // =====================================
  // UPDATE ATTENDANCE INPUTS
  // =====================================

  function updateRecord(id, field, value) {

    setRecords((previous) =>

      previous.map((record) => {

        if (record.intern_id !== id) {
          return record;
        }

        const updated = {

          ...record,

          [field]: value,

        };

        if (
          field === "status" &&
          value !== "Present"
        ) {

          updated.check_in = "";
          updated.check_out = "";

        }

        return updated;

      })

    );

    // Automatically select edited intern

    setSelected((previous) =>

      previous.includes(id)
        ? previous
        : [...previous, id]

    );

    setMessage("");

  }


  // Select Individual Intern

  function toggleIntern(id) {

    setSelected((previous) =>

      previous.includes(id)

        ? previous.filter(
            (item) => item !== id
          )

        : [...previous, id]

    );

  }


  // =====================================
  // SEARCH AND FILTER
  // =====================================

  const batches = [

    ...new Set(

      records
        .map((record) => record.batch)
        .filter(Boolean)

    ),

  ];


  const filteredRecords = records.filter(
    (record) => {

      const matchesSearch = [

        record.name,
        record.email,
        record.domain,

      ].some((value) =>

        String(value || "")
          .toLowerCase()
          .includes(search.trim().toLowerCase())

      );


      const matchesBatch =

        batch === "All" ||
        record.batch === batch;


      const matchesStatus =

        filter === "All" ||

        (
          filter === "Not Marked"
            ? !record.status
            : record.status === filter
        );


      return (

        matchesSearch &&
        matchesBatch &&
        matchesStatus

      );

    }
  );


  // Select All Visible Interns

  const allSelected =

    filteredRecords.length > 0 &&

    filteredRecords.every((record) =>
      selected.includes(record.intern_id)
    );


  function toggleAll() {

    const visibleIds = filteredRecords.map(
      (record) => record.intern_id
    );

    if (allSelected) {

      setSelected((previous) =>

        previous.filter(
          (id) => !visibleIds.includes(id)
        )

      );

    } else {

      setSelected((previous) => [

        ...new Set([
          ...previous,
          ...visibleIds,
        ]),

      ]);

    }

  }


  // =====================================
  // BULK ATTENDANCE MARKING
  // =====================================

  function applyBulkStatus() {

    setError("");

    if (!selected.length) {

      setError("Select at least one intern.");

      return;

    }

    setRecords((previous) =>

      previous.map((record) => {

        if (
          !selected.includes(record.intern_id)
        ) {
          return record;
        }

        return {

          ...record,

          status: bulkStatus,

          check_in:
            bulkStatus === "Present"
              ? record.check_in
              : "",

          check_out:
            bulkStatus === "Present"
              ? record.check_out
              : "",

        };

      })

    );

    setMessage(
      "Bulk status applied. Click Save Attendance."
    );

  }


  // =====================================
  // SAVE ATTENDANCE
  // =====================================

  async function saveAttendance() {

    if (saving || loading) return;

    setError("");
    setMessage("");

    const selectedRecords = records.filter(
      (record) =>

        selected.includes(record.intern_id)

    );

    if (!selectedRecords.length) {

      setError("Select at least one intern.");

      return;

    }

    if (
      selectedRecords.some(
        (record) => !record.status
      )
    ) {

      setError(
        "Select attendance status for every selected intern."
      );

      return;

    }

    if (
      selectedRecords.some((record) =>

        record.status === "Present" &&

        record.check_out &&

        (
          !record.check_in ||
          record.check_out < record.check_in
        )

      )
    ) {

      setError(
        "Check-out must be after or equal to check-in."
      );

      return;

    }

    setSaving(true);

    try {

      const payload = selectedRecords.map(
        (record) => ({

          intern_id: record.intern_id,

          status: record.status,

          check_in:

            record.status === "Present"

              ? record.check_in || null

              : null,

          check_out:

            record.status === "Present"

              ? record.check_out || null

              : null,

        })
      );


      const { data, error } = await supabase.rpc(

        "save_admin_attendance",

        {

          p_date: date,

          p_records: payload,

        }

      );

      if (error) throw error;

      await fetchAttendance();

      setMessage(
        `${data} attendance records saved successfully.`
      );

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }


  // =====================================
  // RESET UNSAVED ATTENDANCE
  // =====================================

  function resetAttendance() {

    setRecords(savedRecords);

    setSelected([]);

    setError("");

    setMessage("");

  }


  // =====================================
  // ATTENDANCE PERCENTAGE
  // =====================================

  function attendancePercentage(record) {

    if (!record.total_days) return "—";

    return `${Math.round(

      (record.present_days /
        record.total_days) * 100

    )}%`;

  }


  // =====================================
  // EXPORT SAVED ATTENDANCE CSV
  // =====================================

  function exportCSV() {

    const visibleIds = new Set(

      filteredRecords.map(
        (record) => record.intern_id
      )

    );

    const exportRecords = savedRecords.filter(

      (record) =>

        visibleIds.has(record.intern_id)

    );

    if (!exportRecords.length) {

      setError("No attendance records to export.");

      return;

    }

    function csvValue(value) {

      let text = String(value ?? "");

      // Prevent spreadsheet formula injection

      if (/^[\s]*[=+\-@]|^[\t\r\n]/.test(text)) {

        text = "'" + text;

      }

      return `"${text.replace(/"/g, '""')}"`;

    }

    const headers = [

      "Intern Name",
      "Email",
      "Batch",
      "Domain",
      "Date",
      "Check In",
      "Check Out",
      "Status",
      "Overall Attendance",

    ];

    const rows = exportRecords.map((record) => [

      record.name,
      record.email,
      record.batch,
      record.domain,
      date,
      record.check_in,
      record.check_out,
      record.status || "Not Marked",
      attendancePercentage(record),

    ]);

    const csv = [headers, ...rows]

      .map((row) =>
        row.map(csvValue).join(",")
      )

      .join("\r\n");

    const blob = new Blob(

      ["\uFEFF", csv],

      {
        type: "text/csv;charset=utf-8;",
      }

    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = `IAPES-Attendance-${date}.csv`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

  }


  // =====================================
  // STATISTICS
  // =====================================

  const present = savedRecords.filter(
    (record) => record.status === "Present"
  ).length;

  const absent = savedRecords.filter(
    (record) => record.status === "Absent"
  ).length;

  const leave = savedRecords.filter(
    (record) => record.status === "Leave"
  ).length;

  const notMarked = savedRecords.filter(
    (record) => !record.status
  ).length;


  const statistics = [

    [
      "people",
      "Total Interns",
      savedRecords.length,
    ],

    [
      "check-circle",
      "Present",
      present,
    ],

    [
      "x-circle",
      "Absent",
      absent,
    ],

    [
      "calendar-minus",
      "Leave",
      leave,
    ],

    [
      "hourglass-split",
      "Not Marked",
      notMarked,
    ],

  ];


  // =====================================
  // MAIN UI
  // =====================================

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

            <i className="bi bi-calendar-check" />

          </div>

          <div className="am-hero-text">

            <span>ADMIN MANAGEMENT</span>

            <h1>Attendance Hub</h1>

            <p>

              Record and monitor daily internship
              attendance and participation.

            </p>

          </div>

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
                    : error && !savedRecords.length
                    ? "—"
                    : value}

                </h2>

              </div>

            </div>

          ))}

        </div>


        {/* Messages */}

        {error && (

          <div className="alert alert-danger">

            <i className="bi bi-exclamation-circle" />

            {" "}{error}

          </div>

        )}

        {message && (

          <div className="alert alert-success">

            <i className="bi bi-check-circle" />

            {" "}{message}

          </div>

        )}


        {/* Attendance Filters */}

        <section className="am-panel">

          <h2>Attendance Filters</h2>

          <div className="am-form-grid">

            <label className="am-field">

              <span>Attendance Date</span>

              <input
                type="date"
                value={date}
                max={getTodayDate()}
                disabled={loading || saving}
                onChange={(e) => {

                  if (!e.target.value) return;

                  if (
                    selected.length &&
                    !window.confirm(
                      "Discard unsaved attendance changes?"
                    )
                  ) return;

                  setMessage("");
                  setBatch("All");
                  setDate(e.target.value);

                }}
              />

            </label>


            <label className="am-field">

              <span>Filter by Batch</span>

              <select
                value={batch}
                onChange={(e) =>
                  setBatch(e.target.value)
                }
              >

                <option value="All">
                  All Batches
                </option>

                {batches.map((item) => (

                  <option key={item}>
                    {item}
                  </option>

                ))}

              </select>

            </label>


            <label className="am-field">

              <span>Attendance Status</span>

              <select
                value={filter}
                onChange={(e) =>
                  setFilter(e.target.value)
                }
              >

                <option>All</option>

                <option>Not Marked</option>

                {statuses.map((status) => (

                  <option key={status}>
                    {status}
                  </option>

                ))}

              </select>

            </label>


            <label className="am-field">

              <span>Search Intern</span>

              <input
                type="search"
                placeholder="Search name or email..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </label>

          </div>

          <div className="d-flex flex-wrap gap-3">

            <button
              type="button"
              className="am-outline"
              disabled={loading || saving}
              onClick={() => {

                if (
                  selected.length &&
                  !window.confirm(
                    "Discard unsaved attendance changes?"
                  )
                ) return;

                setMessage("");
                fetchAttendance();

              }}
            >

              <i className="bi bi-arrow-clockwise" />

              Refresh

            </button>


            <button
              type="button"
              className="am-btn"
              disabled={loading || saving}
              onClick={exportCSV}
            >

              <i className="bi bi-download" />

              Export CSV

            </button>

          </div>

        </section>


        {/* Bulk Attendance */}

        <section className="am-panel">

          <h2>Bulk Attendance</h2>

          <p>

            Selected Interns:{" "}

            <strong>{selected.length}</strong>

          </p>

          <div className="am-toolbar">

            <label className="am-field">

              <select
                aria-label="Bulk attendance status"
                value={bulkStatus}
                disabled={loading || saving}
                onChange={(e) =>
                  setBulkStatus(e.target.value)
                }
              >

                {statuses.map((status) => (

                  <option key={status}>

                    {status}

                  </option>

                ))}

              </select>

            </label>


            <button
              type="button"
              className="am-outline"
              disabled={loading || saving}
              onClick={toggleAll}
            >

              {allSelected
                ? "Deselect All Visible"
                : "Select All Visible"}

            </button>


            <button
              type="button"
              className="am-btn"
              disabled={
                loading ||
                saving ||
                !selected.length
              }
              onClick={applyBulkStatus}
            >

              <i className="bi bi-check2-all" />

              Apply Status

            </button>

          </div>

        </section>


        {/* Daily Attendance Table */}

        <section className="am-panel">

          <div className="am-toolbar">

            <h2>Daily Attendance</h2>

            <span className="am-badge">

              {date}

            </span>

          </div>


          {loading ? (

            <div className="text-center py-5">

              <div
                className="spinner-border text-primary"
                role="status"
              />

              <p className="mt-3">

                Loading attendance records...

              </p>

            </div>

          ) : (

            <div className="am-table-wrap">

              <table className="am-table">

                <thead>

                  <tr>

                    <th>

                      <input
                        type="checkbox"
                        className="form-check-input"
                        aria-label="Select all visible interns"
                        checked={allSelected}
                        disabled={saving}
                        onChange={toggleAll}
                      />

                    </th>

                    <th>Intern Name</th>

                    <th>Batch</th>

                    <th>Status</th>

                    <th>Check In</th>

                    <th>Check Out</th>

                    <th>Overall Attendance</th>

                  </tr>

                </thead>

                <tbody>

                  {filteredRecords.map((record) => (

                    <tr key={record.intern_id}>

                      <td>

                        <input
                          type="checkbox"
                          className="form-check-input"
                          aria-label={`Select ${record.name}`}
                          checked={selected.includes(
                            record.intern_id
                          )}
                          disabled={saving}
                          onChange={() =>
                            toggleIntern(record.intern_id)
                          }
                        />

                      </td>


                      <td>

                        <strong>

                          {record.name || "Intern"}

                        </strong>

                        <br />

                        <small>

                          {record.email}

                        </small>

                      </td>


                      <td>

                        {record.batch || "Not assigned"}

                      </td>


                      <td>

                        <select
                          className="form-select"
                          aria-label={`Status for ${record.name}`}
                          value={record.status}
                          disabled={saving}
                          style={{ minWidth: "135px" }}
                          onChange={(e) =>

                            updateRecord(
                              record.intern_id,
                              "status",
                              e.target.value
                            )

                          }
                        >

                          <option value="" disabled>

                            Not Marked

                          </option>

                          {statuses.map((status) => (

                            <option key={status}>

                              {status}

                            </option>

                          ))}

                        </select>

                      </td>


                      <td>

                        <input
                          type="time"
                          className="form-control"
                          aria-label={`Check in for ${record.name}`}
                          value={record.check_in}
                          disabled={
                            saving ||
                            record.status !== "Present"
                          }
                          onChange={(e) =>

                            updateRecord(
                              record.intern_id,
                              "check_in",
                              e.target.value
                            )

                          }
                        />

                      </td>


                      <td>

                        <input
                          type="time"
                          className="form-control"
                          aria-label={`Check out for ${record.name}`}
                          value={record.check_out}
                          disabled={
                            saving ||
                            record.status !== "Present"
                          }
                          onChange={(e) =>

                            updateRecord(
                              record.intern_id,
                              "check_out",
                              e.target.value
                            )

                          }
                        />

                      </td>


                      <td>

                        <strong>

                          {attendancePercentage(record)}

                        </strong>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

              {!filteredRecords.length && (

                <div className="text-center py-5">

                  <i className="bi bi-calendar-x fs-1" />

                  <h4 className="mt-3">

                    No Intern Records Found

                  </h4>

                  <p>

                    Check your filters or register
                    and activate interns first.

                  </p>

                </div>

              )}

            </div>

          )}


          {/* Reset and Submit Buttons */}

          <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">

            <button
              type="button"
              className="am-outline"
              style={{
                minWidth: "180px",
                minHeight: "45px",
              }}
              disabled={loading || saving}
              onClick={resetAttendance}
            >

              <i className="bi bi-arrow-counterclockwise" />

              Reset

            </button>


            <button
              type="button"
              className="am-btn"
              style={{
                minWidth: "180px",
                minHeight: "45px",
              }}
              disabled={
                loading ||
                saving ||
                !selected.length
              }
              onClick={saveAttendance}
            >

              <i className="bi bi-check-circle" />

              {saving
                ? "Saving..."
                : `Save Attendance (${selected.length})`}

            </button>

          </div>

        </section>

      </div>

    </div>

  );

}

import React, { useState, useEffect } from "react";
import WorkspaceLayout from "./WorkspaceLayout";
import supabase from "../../../config/supabase";

function Attendance() {
  const [filter, setFilter] = useState("All");
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  useEffect(() => {
    let active = true;
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      const { data } = await supabase.from("intern_attendance").select("*").eq("intern_id", user.id).order("date", { ascending: false });
      if (active) setAttendanceRecords((data || []).map(r => ({ ...r, checkIn: r.check_in || "-", checkOut: r.check_out || "-" })));
    }
    load();
    return () => { active = false; };
  }, []);

  const present = attendanceRecords.filter(
    (record) => record.status === "Present"
  ).length;

  const absent = attendanceRecords.filter(
    (record) => record.status === "Absent"
  ).length;

  const leaves = attendanceRecords.filter(
    (record) => record.status === "Leave"
  ).length;

  const percentage = attendanceRecords.length
    ? Math.round((present / attendanceRecords.length) * 100)
    : 0;

  const filteredRecords = attendanceRecords.filter(
    (record) => filter === "All" || record.status === filter
  );

  return (
    <WorkspaceLayout
      title="Attendance"
      description="Track your daily attendance and internship participation."
    >

      <div className="iw-stats">

        {[
          ["calendar3", "Recorded Days", attendanceRecords.length],
          ["check-circle", "Present Days", present],
          ["x-circle", "Absent Days", absent],
          ["calendar-minus", "Leaves", leaves],
        ].map(([icon, label, value]) => (
          <div className="iw-stat" key={label}>
            <i className={`bi bi-${icon}`}></i>
            <h2>{value}</h2>
            <p>{label}</p>
          </div>
        ))}

      </div>

      <div className="iw-card">

        <h2>Attendance Percentage — {percentage}%</h2>

        <div className="iw-progress">
          <div style={{ width: `${percentage}%` }}></div>
        </div>

      </div>

      <div className="iw-card">

        <div className="iw-toolbar">
          <h2>Attendance History</h2>

          <select
            className="iw-select"
            aria-label="Filter attendance"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Records</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Leave">Leave</option>
          </select>
        </div>

        <div className="iw-table-wrap">
          <table className="iw-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.date}>
                  <td>{record.date}</td>
                  <td>{record.checkIn}</td>
                  <td>{record.checkOut}</td>
                  <td>
                    <span className={`iw-badge iw-${record.status.toLowerCase()}`}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredRecords.length === 0 && (
          <p className="iw-empty">No attendance records found.</p>
        )}

      </div>

    </WorkspaceLayout>
  );
}

export default Attendance;

import React, { useState, useEffect } from "react";
import WorkspaceLayout from "./WorkspaceLayout";
import supabase from "../../../config/supabase";

function InternDashboard() {

  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);

  const [totalTasks, setTotalTasks] = useState(0);
  const [completedTasks, setCompletedTasks] = useState(0);

  const [totalDays, setTotalDays] = useState(0);
  const [presentDays, setPresentDays] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // Fetch Dashboard Data

  useEffect(() => {

    let mounted = true;

    async function fetchDashboard() {

      try {

        // Get Current Logged-in User

        const {
          data: authData,
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !authData.user) {
          throw new Error("Please login first.");
        }

        const userId = authData.user.id;


        // Fetch User Profile

        const {
          data: profileData,
          error: profileError,
        } = await supabase
          .from("profiles")
          .select("id, name, role, status")
          .eq("id", userId)
          .single();

        if (profileError) {
          throw profileError;
        }

        if (
          profileData.role !== "intern" ||
          profileData.status !== "active"
        ) {
          throw new Error(
            "Active intern account required."
          );
        }


        // Fetch Dashboard Statistics

        const [
          recentTasks,
          allTasks,
          completed,
          allAttendance,
          presentAttendance,
        ] = await Promise.all([

          // Recent 4 Tasks

          supabase
            .from("intern_tasks")
            .select("id, title, deadline, status")
            .eq("intern_id", userId)
            .order("created_at", { ascending: false })
            .limit(4),

          // Total Tasks

          supabase
            .from("intern_tasks")
            .select("id", {
              count: "exact",
              head: true,
            })
            .eq("intern_id", userId),

          // Completed Tasks

          supabase
            .from("intern_tasks")
            .select("id", {
              count: "exact",
              head: true,
            })
            .eq("intern_id", userId)
            .eq("status", "Completed"),

          // Total Recorded Attendance Days

          supabase
            .from("intern_attendance")
            .select("id", {
              count: "exact",
              head: true,
            })
            .eq("intern_id", userId),

          // Total Present Days

          supabase
            .from("intern_attendance")
            .select("id", {
              count: "exact",
              head: true,
            })
            .eq("intern_id", userId)
            .eq("status", "Present"),

        ]);


        // Check Database Errors

        const results = [
          recentTasks,
          allTasks,
          completed,
          allAttendance,
          presentAttendance,
        ];

        for (const result of results) {

          if (result.error) {
            throw result.error;
          }

        }


        // Update Dashboard States

        if (mounted) {

          setProfile(profileData);

          setTasks(recentTasks.data || []);

          setTotalTasks(allTasks.count || 0);

          setCompletedTasks(completed.count || 0);

          setTotalDays(allAttendance.count || 0);

          setPresentDays(
            presentAttendance.count || 0
          );

        }

      } catch (err) {

        console.error(
          "Dashboard Error:",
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

    fetchDashboard();

    return () => {
      mounted = false;
    };

  }, []);


  // Calculate Task Progress

  const progress = totalTasks
    ? Math.round(
        (completedTasks / totalTasks) * 100
      )
    : 0;


  // Calculate Attendance Percentage

  const attendance = totalDays
    ? Math.round(
        (presentDays / totalDays) * 100
      )
    : 0;


  // Dashboard Statistics

  const stats = [

    [
      "calendar-check",
      "Attendance",
      totalDays ? `${attendance}%` : "—",
    ],

    [
      "clipboard",
      "Total Tasks",
      totalTasks,
    ],

    [
      "check-circle",
      "Completed Tasks",
      completedTasks,
    ],

    [
      "graph-up",
      "Task Progress",
      totalTasks ? `${progress}%` : "—",
    ],

  ];


  // Loading State

  if (loading) {

    return (

      <WorkspaceLayout
        title="Intern Dashboard"
        description="Loading your internship workspace..."
      >

        <div className="iw-card text-center py-5">

          <div
            className="spinner-border text-primary"
            role="status"
          ></div>

          <p className="mt-3">
            Loading dashboard data...
          </p>

        </div>

      </WorkspaceLayout>

    );
  }


  // Error State

  if (error) {

    return (

      <WorkspaceLayout
        title="Intern Dashboard"
        description="Unable to load dashboard."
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


  return (

    <WorkspaceLayout
      title="Intern Dashboard"
      description={`Welcome back, ${
        profile?.name || "Intern"
      }!`}
    >

      {/* Dashboard Banner */}

      <div className="iw-banner">

        <div>

          <span>
            YOUR INTERNSHIP JOURNEY
          </span>

          <h2>
            Keep Learning, Keep Growing.
          </h2>

          <p>
            Track your daily activities and
            complete assigned tasks.
          </p>

        </div>

        <i className="bi bi-mortarboard-fill"></i>

      </div>


      {/* Dashboard Statistics */}

      <div className="iw-stats">

        {stats.map(([icon, label, value]) => (

          <div className="iw-stat" key={label}>

            <i className={`bi bi-${icon}`}></i>

            <h2>{value}</h2>

            <p>{label}</p>

          </div>

        ))}

      </div>


      {/* Task Progress */}

      <div className="iw-card">

        <h2>Task Progress</h2>

        <div className="iw-progress">

          <div
            style={{
              width: `${progress}%`,
            }}
          ></div>

        </div>

        <p>

          {totalTasks > 0

            ? `${completedTasks} of ${totalTasks}
              tasks completed.`

            : "No tasks assigned yet."}

        </p>

      </div>


      {/* Recent Tasks */}

      <div className="iw-card">

        <h2>Recent Tasks</h2>

        {tasks.length === 0 ? (

          <p className="iw-empty">

            No tasks assigned yet.
            Please contact your administrator.

          </p>

        ) : (

          <div className="iw-table-wrap">

            <table className="iw-table">

              <thead>
                
                <tr>

                  <th>Task</th>

                  <th>Deadline</th>

                  <th>Status</th>

                </tr>

              </thead>

              <tbody>

                {tasks.map((task) => (

                  <tr key={task.id}>

                    <td>{task.title}</td>

                    <td>{task.deadline}</td>

                    <td>

                      <span className="iw-badge">

                        {task.status}

                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </WorkspaceLayout>

  );
}

export default InternDashboard;

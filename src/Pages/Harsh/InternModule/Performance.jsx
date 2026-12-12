
import React, { useState, useEffect } from "react";
import WorkspaceLayout from "./WorkspaceLayout";
import supabase from "../../../config/supabase";

function Performance() {

  const [evaluation, setEvaluation] = useState(null);

  const [attendance, setAttendance] = useState(null);

  const [taskScore, setTaskScore] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  // Fetch Performance Data

  useEffect(() => {

    let mounted = true;

    async function fetchPerformance() {

      try {

        // Get Current User

        const {
          data: authData,
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !authData.user) {

          throw new Error("Please login first.");

        }

        const userId = authData.user.id;


        // Verify Intern Account

        const {
          data: profile,
          error: profileError,
        } = await supabase
          .from("profiles")
          .select("role, status")
          .eq("id", userId)
          .single();

        if (profileError) {
          throw profileError;
        }

        if (
          profile.role !== "intern" ||
          profile.status !== "active"
        ) {

          throw new Error(
            "Active intern account required."
          );

        }


        // Fetch All Performance Records

        const [
          performanceResult,
          attendanceResult,
          presentResult,
          tasksResult,
          completedResult,
        ] = await Promise.all([

          // Mentor Evaluation

          supabase
            .from("intern_performance")
            .select("*")
            .eq("intern_id", userId)
            .maybeSingle(),


          // Total Recorded Attendance

          supabase
            .from("intern_attendance")
            .select("id", {
              count: "exact",
              head: true,
            })
            .eq("intern_id", userId),


          // Present Attendance

          supabase
            .from("intern_attendance")
            .select("id", {
              count: "exact",
              head: true,
            })
            .eq("intern_id", userId)
            .eq("status", "Present"),


          // Total Assigned Tasks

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

        ]);


        // Check Database Errors

        const results = [

          performanceResult,
          attendanceResult,
          presentResult,
          tasksResult,
          completedResult,

        ];

        for (const result of results) {

          if (result.error) {
            throw result.error;
          }

        }


        // Calculate Attendance Percentage

        const totalAttendance =
          attendanceResult.count || 0;

        const presentDays =
          presentResult.count || 0;

        const attendancePercentage =
          totalAttendance > 0

            ? Math.round(
                (presentDays / totalAttendance) * 100
              )

            : null;


        // Calculate Task Completion Percentage

        const totalTasks =
          tasksResult.count || 0;

        const completedTasks =
          completedResult.count || 0;

        const taskPercentage =
          totalTasks > 0

            ? Math.round(
                (completedTasks / totalTasks) * 100
              )

            : null;


        // Update States

        if (mounted) {

          setEvaluation(
            performanceResult.data || null
          );

          setAttendance(attendancePercentage);

          setTaskScore(taskPercentage);

        }

      } catch (err) {

        console.error(
          "Performance Error:",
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

    fetchPerformance();

    return () => {
      mounted = false;
    };

  }, []);


  // Mentor Evaluation Skills

  const skills = evaluation

    ? [

        {
          name: "Technical Skills",
          score: evaluation.technical_skills,
        },

        {
          name: "Communication",
          score: evaluation.communication,
        },

        {
          name: "Teamwork",
          score: evaluation.teamwork,
        },

        {
          name: "Problem Solving",
          score: evaluation.problem_solving,
        },

        {
          name: "Time Management",
          score: evaluation.time_management,
        },

      ]

    : [];


  // Mentor Average Score

  const mentorScore = skills.length

    ? skills.reduce(
        (total, skill) => total + skill.score,
        0
      ) / skills.length

    : null;


  // Overall Performance

  const overallScore =

    attendance !== null &&
    taskScore !== null &&
    mentorScore !== null

      ? Math.round(

          attendance * 0.30 +

          taskScore * 0.30 +

          mentorScore * 0.40

        )

      : null;


  // Grade Calculation

  const grade =

    overallScore === null ? "Pending" :

    overallScore >= 90 ? "A+" :

    overallScore >= 80 ? "A" :

    overallScore >= 70 ? "B" :

    overallScore >= 60 ? "C" : "D";


  // Format Percentage

  function formatScore(score) {

    return score === null

      ? "—"

      : `${Math.round(score)}%`;

  }


  // Loading State

  if (loading) {

    return (

      <WorkspaceLayout
        title="Performance"
        description="Loading your internship evaluation."
      >

        <div className="iw-card text-center py-5">

          <div
            className="spinner-border text-primary"
            role="status"
          ></div>

          <p className="mt-3">
            Loading performance data...
          </p>

        </div>

      </WorkspaceLayout>

    );
  }


  // Error State

  if (error) {

    return (

      <WorkspaceLayout
        title="Performance"
        description="Unable to load your performance."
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
      title="Performance"
      description="View your internship performance, skill evaluation and mentor feedback."
    >

      {/* Performance Statistics */}

      <div className="iw-stats">

        {[

          [
            "graph-up",
            "Overall Performance",
            formatScore(overallScore),
          ],

          [
            "calendar-check",
            "Attendance",
            formatScore(attendance),
          ],

          [
            "clipboard-check",
            "Task Completion",
            formatScore(taskScore),
          ],

          [
            "person-check",
            "Mentor Evaluation",
            formatScore(mentorScore),
          ],

          [
            "award",
            "Final Grade",
            grade,
          ],

        ].map(([icon, label, value]) => (

          <div className="iw-stat" key={label}>

            <i className={`bi bi-${icon}`}></i>

            <h2>{value}</h2>

            <p>{label}</p>

          </div>

        ))}

      </div>


      {/* Overall Performance Progress */}

      <div className="iw-card">

        <h2>Overall Performance</h2>

        {overallScore === null ? (

          <div className="iw-notice">

            Your final score will be available
            after attendance, task completion
            and mentor evaluation data are recorded.

          </div>

        ) : (

          <>

            <div className="iw-toolbar">

              <strong>Total Performance</strong>

              <strong>{overallScore}%</strong>

            </div>

            <div className="iw-progress">

              <div
                style={{
                  width: `${overallScore}%`,
                }}
              ></div>

            </div>

            <p>
              Attendance: 30% |
              Task Completion: 30% |
              Mentor Evaluation: 40%
            </p>

          </>

        )}

      </div>


      {/* Performance Breakdown */}

      <div className="iw-card">

        <h2>Performance Breakdown</h2>

        {[

          {
            name: "Attendance",
            score: attendance,
          },

          {
            name: "Task Completion",
            score: taskScore,
          },

          {
            name: "Mentor Evaluation",
            score: mentorScore,
          },

        ].map((item) => (

          <div className="iw-skill" key={item.name}>

            <div className="iw-toolbar">

              <span>{item.name}</span>

              <strong>

                {formatScore(item.score)}

              </strong>

            </div>

            <div className="iw-progress">

              <div
                style={{
                  width: `${item.score ?? 0}%`,
                }}
              ></div>

            </div>

          </div>

        ))}

      </div>


      {/* Skill Evaluation */}

      <div className="iw-card">

        <h2>Skill Evaluation</h2>

        {skills.length === 0 ? (

          <div className="iw-notice">

            Your mentor has not submitted
            your skill evaluation yet.

          </div>

        ) : (

          skills.map((skill) => (

            <div
              className="iw-skill"
              key={skill.name}
            >

              <div className="iw-toolbar">

                <span>{skill.name}</span>

                <strong>{skill.score}%</strong>

              </div>

              <div className="iw-progress">

                <div
                  style={{
                    width: `${skill.score}%`,
                  }}
                ></div>

              </div>

            </div>

          ))

        )}

      </div>


      {/* Mentor Feedback */}

      <div className="iw-card">

        <h2>

          <i className="bi bi-chat-left-quote"></i>

          {" "}Mentor Feedback

        </h2>

        {evaluation ? (

          <>

            <p>

              <strong>Mentor:</strong>{" "}

              {evaluation.mentor_name ||
                "Not assigned"}

            </p>

            <div className="iw-notice">

              {evaluation.feedback ||
                "No feedback provided."}

            </div>

            <p className="mt-3">

              <strong>Last Evaluation:</strong>{" "}

              {evaluation.evaluated_at

                ? new Date(
                    evaluation.evaluated_at
                  ).toLocaleDateString("en-IN")

                : "Not available"}

            </p>

          </>

        ) : (

          <div className="iw-notice">

            Mentor feedback is not available yet.

          </div>

        )}

      </div>

    </WorkspaceLayout>

  );
}

export default Performance;

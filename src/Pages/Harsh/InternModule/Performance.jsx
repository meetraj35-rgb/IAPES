import React from "react";
import WorkspaceLayout from "./WorkspaceLayout";

const skills = [
  { name: "Technical Skills", score: 90 },
  { name: "Communication", score: 80 },
  { name: "Teamwork", score: 95 },
  { name: "Problem Solving", score: 80 },
  { name: "Time Management", score: 85 },
];

function Performance() {
  const average = Math.round(
    skills.reduce((total, skill) => total + skill.score, 0) /
      skills.length
  );

  const grade =
    average >= 90 ? "A+" :
    average >= 80 ? "A" :
    average >= 70 ? "B" :
    average >= 60 ? "C" : "D";

  return (
    <WorkspaceLayout
      title="Performance"
      description="View sample internship evaluations and feedback."
    >

      <div className="iw-stats">

        {[
          ["graph-up", "Demo Evaluation", `${average}%`],
          ["clipboard-check", "Skill Areas", skills.length],
          ["award", "Demo Grade", grade],
        ].map(([icon, label, value]) => (
          <div className="iw-stat" key={label}>
            <i className={`bi bi-${icon}`}></i>
            <h2>{value}</h2>
            <p>{label}</p>
          </div>
        ))}

      </div>

      <div className="iw-card">

        <h2>Skill Evaluation</h2>

        {skills.map((skill) => (
          <div className="iw-skill" key={skill.name}>

            <div className="iw-toolbar">
              <span>{skill.name}</span>
              <strong>{skill.score}%</strong>
            </div>

            <div className="iw-progress">
              <div style={{ width: `${skill.score}%` }}></div>
            </div>

          </div>
        ))}

      </div>

      <div className="iw-card">

        <h2>
          <i className="bi bi-chat-left-quote"></i>
          {" "}Mentor Feedback
        </h2>

        <div className="iw-notice">
          Sample feedback: Good teamwork and technical
          understanding. Continue improving problem-solving
          skills and project documentation.
        </div>

        <p>
          This evaluation is demonstration data.
          Official feedback must be provided by the assigned mentor.
        </p>

      </div>

    </WorkspaceLayout>
  );
}

export default Performance;
import { useState } from "react";
import "../../Style/Nisar/CandidateModule.css";

const stages = [
  {
    name: "Applications",
    title: "Candidate applications",
    description:
      "The internship team uses the Candidates module to manage applicants and track their progress through selection.",
    features: [
      {
        title: "Applicant records",
        text: "Add an applicant manually or search for an existing candidate.",
      },
      {
        title: "Selection status",
        text: "View applied, scheduled, interviewed, shortlisted and rejected candidates.",
      },
      {
        title: "Recruitment history",
        text: "Filter active and archived records to review a recruitment cycle.",
      },
    ],
  },
  {
    name: "Interview Batches",
    title: "Interview scheduling",
    description:
      "The team groups candidates into interview sessions and manages the seats available in each batch.",
    features: [
      {
        title: "Session details",
        text: "Set the interview date, start time, end time and location.",
      },
      {
        title: "Seat capacity",
        text: "Choose the maximum number of candidates and check which batches have open slots.",
      },
      {
        title: "Candidate assignment",
        text: "Assign candidates to a batch and view the list scheduled for that session.",
      },
    ],
  },
  {
    name: "Offer Letters",
    title: "Internship offer letters",
    description:
      "After selection, the team prepares an internship offer and tracks the candidate’s response.",
    features: [
      {
        title: "Letter templates",
        text: "Choose a reusable template for one candidate or generate offers in bulk.",
      },
      {
        title: "Offer details",
        text: "Enter the role, duration, joining date and working hours, then preview the letter.",
      },
      {
        title: "Offer status",
        text: "Track drafts, accepted offers and rejected offers. Acceptance creates an intern account in IAPES.",
      },
    ],
  },
];

export default function CandidateModule() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = stages[activeIndex];

  return (
    <section className="nisar-candidate" aria-labelledby="candidate-title">
      <h1 id="candidate-title">Candidate Module</h1>
      <p className="nm-intro">
        Follow the recruitment process from the first application to an
        internship offer.
      </p>

      <div className="nm-buttons" role="group" aria-label="Recruitment stages">
        {stages.map((stage, index) => (
          <button
            key={stage.name}
            type="button"
            aria-pressed={activeIndex === index}
            aria-controls="candidate-details"
            onClick={() => setActiveIndex(index)}
          >
            {stage.name}
          </button>
        ))}
      </div>

      <section
        id="candidate-details"
        className="nm-panel"
        aria-labelledby="stage-title"
      >
        <h2 id="stage-title">{activeStage.title}</h2>
        <p className="nm-description">{activeStage.description}</p>

        <div className="nm-features">
          {activeStage.features.map((feature) => (
            <article className="nm-feature" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
import { useState } from "react";
import "../../Style/Nisar/CandidateModule.css";

const stages = [
  {
    button: "Applications",
    title: "Track internship applications",
    description:
      "Admins can add applicants, search candidate records and check who has been scheduled, interviewed, shortlisted or rejected.",
    image: "candidates.png",
    alt: "Candidates dashboard showing applicant counts and status filters",
  },
  {
    button: "Interviews",
    title: "Organise interview batches",
    description:
      "Admins can set the interview date, time, location and seat limit, then assign candidates to a batch.",
    image: "interview.png",
    alt: "Interview batch form with scheduling and capacity fields",
  },
  {
    button: "Offer letters",
    title: "Prepare internship offers",
    description:
      "Admins can select a shortlisted candidate, prepare an offer using a template and track whether the offer is accepted or rejected.",
    image: "offer-letter.png",
    alt: "Offer Letters dashboard showing templates and offer status",
  },
];

export default function CandidateModule() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedStage = stages[selectedIndex];

  return (
    <main className="nisar-candidate">
      <h1>Candidate Module</h1>
      <p>Explore how IAPES manages recruitment from application to offer.</p>

      <div className="nm-buttons" role="group" aria-label="Recruitment stages">
        {stages.map((stage, index) => (
          <button
            key={stage.button}
            type="button"
            aria-pressed={selectedIndex === index}
            onClick={() => setSelectedIndex(index)}
          >
            {stage.button}
          </button>
        ))}
      </div>

      <section className="nm-panel" aria-label={selectedStage.title}>
        <div>
          <h2>{selectedStage.title}</h2>
          <p>{selectedStage.description}</p>
        </div>

        <img
          src={process.env.PUBLIC_URL + "/images/" + selectedStage.image}
          alt={selectedStage.alt}
        />
      </section>
    </main>
  );
}
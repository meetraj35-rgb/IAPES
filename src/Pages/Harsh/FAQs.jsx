
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../Style/Harsh/About.css";
import "../../Style/Harsh/FAQs.css";

const questions = [
  {
    id: 1,
    category: "General",
    question: "What is IAPES?",
    answer: "IAPES stands for Internship Administration & Performance Evaluation System. It manages internship activities from recruitment to certification."
  },
  {
    id: 2,
    category: "Application",
    question: "How can I apply for an internship?",
    answer: "Visit the How to Apply page to understand the application process and contact the organization for the official application link."
  },
  {
    id: 3,
    category: "Application",
    question: "What happens after an interview?",
    answer: "Selected candidates may receive an internship offer letter after completing the selection process."
  },
  {
    id: 4,
    category: "Internship",
    question: "How is attendance managed?",
    answer: "The Attendance Hub maintains attendance records including Present, Absent, Leave, Late and Work From Home."
  },
  {
    id: 5,
    category: "Internship",
    question: "What is a daily logbook?",
    answer: "A daily logbook records the work, learning and activities completed by an intern every day."
  },
  {
    id: 6,
    category: "Internship",
    question: "How are internship tasks evaluated?",
    answer: "Administrators assign tasks and review intern submissions through the Tasks & Evaluation Hub."
  },
  {
    id: 7,
    category: "Internship",
    question: "How are project teams created?",
    answer: "Administrators create project teams, assign interns and allocate mentors according to project requirements."
  },
  {
    id: 8,
    category: "Certificates",
    question: "How can I receive my internship certificate?",
    answer: "Internship completion certificates are issued by the organization after applicable completion requirements are met."
  }
];

const categories = [
  "All",
  "General",
  "Application",
  "Internship",
  "Certificates"
];

export default function FAQs() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState(1);

  const filteredQuestions = questions.filter((item) => {
    const matchesCategory =
      category === "All" || item.category === category;

    const matchesSearch = (
      item.question + " " + item.answer
    ).toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="hsh-page hsh-faq">

      {/* Hero Section */}
      <section className="hsh-wrap hsh-center-hero">
        <span className="hsh-eyebrow">HELP & SUPPORT</span>

        <h1>Frequently Asked <span>Questions</span></h1>

        <p>
          Find answers to common questions about
          IAPES and the internship process.
        </p>
      </section>

      {/* Search and Filters */}
      <section className="hsh-wrap hsh-section">

        <div className="hsh-faq-search">
          <input
            type="search"
            placeholder="Search your question..."
            aria-label="Search frequently asked questions"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="hsh-faq-filters">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={category === item ? "selected" : ""}
              onClick={() => {
                setCategory(item);
                setActive(null);
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}

        <div className="hsh-faq-list">

          {filteredQuestions.map((item) => (
            <div
              className={`hsh-faq-item ${
                active === item.id ? "opened" : ""
              }`}
              key={item.id}
            >
              <button
                type="button"
                className="hsh-faq-question"
                aria-expanded={active === item.id}
                onClick={() =>
                  setActive(active === item.id ? null : item.id)
                }
              >
                <span>{item.question}</span>
                <span className="hsh-faq-icon">
                  {active === item.id ? "−" : "+"}
                </span>
              </button>

              {active === item.id && (
                <div className="hsh-faq-answer">
                  <span className="hsh-index">
                    {item.category}
                  </span>
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}

          {filteredQuestions.length === 0 && (
            <div className="hsh-card hsh-faq-empty">
              <h3>No questions found</h3>
              <p>Try searching with another keyword.</p>

              <button
                className="hsh-btn"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Contact CTA */}
      <section className="hsh-wrap hsh-section">
        <div className="hsh-banner">
          <div>
            <h2>Still have questions?</h2>
            <p>Contact us for more information.</p>
          </div>

          <Link to="/contact" className="hsh-btn">
            Contact Us
          </Link>
        </div>
      </section>

    </main>
  );
}

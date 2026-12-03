
import React from "react";
import { Link } from "react-router-dom";
import "../../Style/Harsh/About.css";

const objectives = [
  {
    id: "01",
    title: "Centralized Management",
    description: "Manage internship records, tasks and documents in one place."
  },
  {
    id: "02",
    title: "Structured Learning",
    description: "Help interns understand their tasks and learning milestones."
  },
  {
    id: "03",
    title: "Performance Evaluation",
    description: "Support mentors in reviewing work and monitoring progress."
  },
  {
    id: "04",
    title: "Clear Communication",
    description: "Make internship responsibilities and information easy to understand."
  }
];

const lifecycle = [
  "Recruitment & Selection",
  "Onboarding & Batch Allocation",
  "Attendance & Daily Logbook",
  "Tasks & Performance Evaluation",
  "Completion & Certification"
];

export default function About() {
  return (
    <main className="hsh-page hsh-about">

      {/* Hero Section */}
      <section className="hsh-wrap hsh-hero">
        <div>
          <span className="hsh-eyebrow">ABOUT IAPES</span>

          <h1>
            Building a better
            <span> internship experience.</span>
          </h1>

          <p>
            IAPES stands for Internship Administration &
            Performance Evaluation System. It brings the
            complete internship lifecycle into a structured
            digital workflow.
          </p>

          <div className="hsh-actions">
            <Link to="/intern-module" className="hsh-btn">
              Explore Intern Module
            </Link>

            <Link
              to="/how-to-apply"
              className="hsh-btn hsh-btn-outline"
            >
              How to Apply
            </Link>
          </div>
        </div>

        <div className="hsh-card hsh-about-visual">
          <span className="hsh-eyebrow">
            THE INTERNSHIP LIFECYCLE
          </span>

          {lifecycle.map((step, index) => (
            <div className="hsh-lifecycle" key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* Introduction */}
      <section className="hsh-wrap hsh-section">
        <div className="hsh-heading">
          <span className="hsh-eyebrow">OUR PURPOSE</span>
          <h2>What is IAPES?</h2>

          <p>
            A centralized system designed to simplify
            internship management and organize activities
            for administrators, mentors and interns.
          </p>
        </div>

        <div className="hsh-grid hsh-grid-two">

          <article className="hsh-card">
            <span className="hsh-index">01 / MISSION</span>
            <h3>Make internship management simpler</h3>

            <p>
              Make internship processes organized,
              accessible and transparent.
            </p>
          </article>

          <article className="hsh-card">
            <span className="hsh-index">02 / VISION</span>
            <h3>Support meaningful learning</h3>

            <p>
              Create a digital internship experience
              where progress and responsibilities
              are easy to understand.
            </p>
          </article>

        </div>
      </section>

      {/* Objectives */}
      <section className="hsh-wrap hsh-section">
        <div className="hsh-heading">
          <span className="hsh-eyebrow">SYSTEM OBJECTIVES</span>
          <h2>Designed for every stage</h2>
        </div>

        <div className="hsh-grid hsh-grid-two">
          {objectives.map((item) => (
            <article className="hsh-card" key={item.id}>
              <span className="hsh-number">{item.id}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="hsh-wrap hsh-section">
        <div className="hsh-banner">
          <div>
            <h2>Ready to start your journey?</h2>
            <p>Explore the internship application process.</p>
          </div>

          <Link to="/how-to-apply" className="hsh-btn">
            View Application Steps
          </Link>
        </div>
      </section>

    </main>
  );
}

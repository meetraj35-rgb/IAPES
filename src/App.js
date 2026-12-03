import { Link } from "react-router-dom";

export default function About() {
  return (
    <main className="iapes-page">
      <header className="iapes-intro">
        <h1>About IAPES</h1>
        <p>
          IAPES helps candidates follow the selection process and interns
          track their daily work, attendance and project tasks.
        </p>
      </header>

      <div className="iapes-grid">
        <section className="iapes-card">
          <h2>For Candidates</h2>
          <p>Learn how applications, interviews and offer letters work.</p>
          <Link to="/how-to-apply" className="iapes-button">
            How to Apply
          </Link>
        </section>

        <section className="iapes-card">
          <h2>For Interns</h2>
          <p>Explore your batch, project team, daily logs and tasks.</p>
          <Link to="/modules/intern" className="iapes-button">
            Explore Intern Module
          </Link>
        </section>
      </div>
    </main>
  );
}
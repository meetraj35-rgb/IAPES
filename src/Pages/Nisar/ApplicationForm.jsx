import React, { useEffect } from "react";
import { Link } from "react-router-dom";

import CandidateSidebar from "../../Components/CandidateSidebar";
import ApplyNow from "../Meetraj/ApplyNow";

import "../../Style/Nisar/ApplicationForm.css";

export default function ApplicationForm() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="af-page">

      {/* Breadcrumb */}

      <nav className="af-breadcrumb">

        <Link to="/">Home</Link>

        <i className="bi bi-chevron-right" />

        <Link to="/candidate-module">
          Candidate Module
        </Link>

        <i className="bi bi-chevron-right" />

        <span>Application Form</span>

      </nav>

      <div className="af-layout">

        {/* Sidebar */}

        <aside className="af-sidebar-wrap">

          <CandidateSidebar />

        </aside>

        {/* Main Content */}

        <main className="af-content">

          <ApplyNow />

          <Link
            to="/candidate-module"
            className="af-back"
          >

            <i className="bi bi-arrow-left" />

            Back to All Modules

          </Link>

        </main>

      </div>

    </section>
  );
}
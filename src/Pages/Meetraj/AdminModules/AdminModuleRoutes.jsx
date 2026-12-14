import React, { useEffect } from "react";

import {
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";

import AdminWorkspace from "./AdminWorkspace";

import EnterpriseDashboard from "./EnterpriseDashboard";
import Candidates from "./Candidates";
import InterviewBatches from "./InterviewBatches";
import OfferLetters from "./OfferLetters";
import InternBatches from "./InternBatches";
import InternsDirectory from "./InternsDirectory";
import ProjectTeams from "./ProjectTeams";
import AttendanceHub from "./AttendanceHub";
import InternLogbookHub from "./InternLogbookHub";
import TasksEvaluationHub from "./TasksEvaluationHub";
import CompletionCertificates from "./CompletionCertificates";
import ManualCertificates from "./ManualCertificates";

export default function AdminModuleRoutes() {

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>

      {/* Common Admin Sidebar */}

      <Route element={<AdminWorkspace />}>

        <Route
          path="enterprise-dashboard"
          element={<EnterpriseDashboard />}
        />

        <Route
          path="candidates"
          element={<Candidates />}
        />

        <Route
          path="interview-batches"
          element={<InterviewBatches />}
        />

        <Route
          path="offer-letters"
          element={<OfferLetters />}
        />

        <Route
          path="intern-batches"
          element={<InternBatches />}
        />

        <Route
          path="interns-directory"
          element={<InternsDirectory />}
        />

        <Route
          path="project-teams"
          element={<ProjectTeams />}
        />

        <Route
          path="attendance-hub"
          element={<AttendanceHub />}
        />

        <Route
          path="intern-logbook-hub"
          element={<InternLogbookHub />}
        />

        <Route
          path="tasks-evaluation-hub"
          element={<TasksEvaluationHub />}
        />

        <Route
          path="completion-certificates"
          element={<CompletionCertificates />}
        />

        <Route
          path="manual-certificates"
          element={<ManualCertificates />}
        />

      </Route>

      <Route
        path="*"
        element={<Navigate to="/admin" replace />}
      />

    </Routes>
  );
}
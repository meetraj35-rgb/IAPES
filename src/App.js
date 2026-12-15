import React from "react";

import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useInRouterContext,
  useLocation,
  useNavigationType,
} from "react-router-dom";

import "./App.css";

// Importing Supabase test connection
import "./config/testConnection";

// Common Components
import Header from "./Components/Header";
import Cta from "./Components/Cta";
import Footer from "./Components/Footer";

// Meetraj Pages
import Home from "./Pages/Meetraj/Home";
import Admin from "./Pages/Meetraj/Admin";
import AdminInternMdule from "./Pages/Meetraj/AdminInternMdule";
import InternLogin from "./Pages/Meetraj/InternLogin";
import InternRegister from "./Pages/Meetraj/InternRegister";
import AdminLogin from "./Pages/Meetraj/AdminLogin";
import ApplyNow from "./Pages/Meetraj/ApplyNow";
import ForgotPassword from "./Pages/Meetraj/ForgotPassword";

// Harsh Pages
import About from "./Pages/Harsh/About";
import FAQs from "./Pages/Harsh/FAQs";
import HowToApply from "./Pages/Harsh/HowToApply";
import InternModule from "./Pages/Harsh/InternModule/index";

// Intern Workspace
import AdminModuleRoutes from "./Pages/Meetraj/AdminModules/AdminModuleRoutes";
import InternDashboard from "./Pages/Harsh/InternModule/InternDashboard";
import MyProfile from "./Pages/Harsh/InternModule/MyProfile";
import Attendance from "./Pages/Harsh/InternModule/Attendance";
import MyTasks from "./Pages/Harsh/InternModule/MyTasks";
import DailyLogbook from "./Pages/Harsh/InternModule/DailyLogbook";
import ProjectTeam from "./Pages/Harsh/InternModule/ProjectTeam";
import Performance from "./Pages/Harsh/InternModule/Performance";
import Certificates from "./Pages/Harsh/InternModule/Certificates";

// Nisar Pages
import Contact from "./Pages/Nisar/Contact";
import CandidateModule from "./Pages/Nisar/CandidateModule";
import Gallery from "./Pages/Nisar/Gallery";

// Nisar Module Pages
import CandidateDashboard from "./Pages/Nisar/CandidateDashboard";
import ApplicantRecords from "./Pages/Nisar/ApplicantRecords";
import ApplicationForm from "./Pages/Nisar/ApplicationForm";
import DocumentVerification from "./Pages/Nisar/DocumentVerification";
import InterviewSchedule from "./Pages/Nisar/InterviewSchedule";
import SelectionStatus from "./Pages/Nisar/SelectionStatus";
import ShortlistedCandidates from "./Pages/Nisar/ShortlistedCandidates";
import OfferLetters from "./Pages/Nisar/OfferLetters";
import RecruitmentHistory from "./Pages/Nisar/RecruitmentHistory";

// 404 Page

function NotFound() {
  return (
    <div
      style={{
        minHeight: "70vh",
        background: "var(--iap-bg)",
        color: "var(--iap-text)",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px",
      }}
    >
      <h1
        style={{
          fontSize: "100px",
          color: "var(--iap-text)",
          margin: 0,
        }}
      >
        404
      </h1>

      <h2>Page Not Found</h2>

      <p style={{ color: "var(--iap-muted)" }}>
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        style={{
          background: "var(--iap-button)",
          color: "var(--iap-button-text)",
          padding: "12px 25px",
          borderRadius: "8px",
          textDecoration: "none",
          marginTop: "20px",
        }}
      >
        Back to Home
      </Link>
    </div>
  );
}

// Website Routes

function ProjectRoutes() {
  const { pathname, hash } = useLocation();
  const navigation = useNavigationType();

  // New pages start at the top. Leave Back, Forward and anchor links alone.
  React.useLayoutEffect(() => {
    if (navigation === "PUSH" && !hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash, navigation]);

  return (
    <div className="app-layout">

      <Header />

      <main className="app-main">

        <Routes>

          {/* Meetraj Routes */}

          <Route
            path="/"
            element={
              <>
                <Home />
                <Cta />
              </>
            }
          />

          <Route
            path="/intern-login"
            element={<InternLogin />}
          />
          <Route path="/apply-now"
            element={<ApplyNow />} />
            
          <Route
            path="/intern-register"
            element={<InternRegister />}
          />

          <Route
            path="/admin-login"
            element={<AdminLogin />}
          />

          <Route
            path="/admin"
            element={<Admin />}
          />
      
          <Route
            path="/admin"
             element={<Admin />}
          />

          <Route
           path="/admin/modules/*"
          element={<AdminModuleRoutes />}
          />

          <Route
            path="/admin/intern-module"
            element={<AdminInternMdule />}
          />

          {/* Harsh Routes */}

          <Route
            path="/intern-module"
            element={<InternModule />}
          />

          <Route
            path="/intern-module/dashboard"
            element={<InternDashboard />}
          />

          <Route
            path="/intern-module/profile"
            element={<MyProfile />}
          />

          <Route
            path="/intern-module/attendance"
            element={<Attendance />}
          />

          <Route
            path="/intern-module/tasks"
            element={<MyTasks />}
          />

          <Route
            path="/intern-module/logbook"
            element={<DailyLogbook />}
          />

          <Route
            path="/intern-module/project-team"
            element={<ProjectTeam />}
          />

          <Route
            path="/intern-module/performance"
            element={<Performance />}
          />

          <Route
            path="/intern-module/certificates"
            element={<Certificates />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/faqs"
            element={<FAQs />}
          />

          <Route
            path="/how-to-apply"
            element={<HowToApply />}
          />

          {/* Nisar Routes */}

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route
            path="/candidate-module"
            element={<CandidateModule />}
          />

          <Route
            path="/candidate-module/dashboard"
            element={<CandidateDashboard />}
          />

          <Route
            path="/candidate-module/applicants"
            element={<ApplicantRecords />}
          />

          <Route
            path="/candidate-module/application"
            element={<ApplicationForm />}
          />

          <Route
            path="/candidate-module/documents"
            element={<DocumentVerification />}
          />

          <Route
            path="/candidate-module/interviews"
            element={<InterviewSchedule />}
          />

          <Route
            path="/candidate-module/status"
            element={<SelectionStatus />}
          />

          <Route
            path="/candidate-module/shortlisted"
            element={<ShortlistedCandidates />}
          />

          <Route
            path="/candidate-module/offers"
            element={<OfferLetters />}
          />

          <Route
            path="/candidate-module/history"
            element={<RecruitmentHistory />}
          />

          <Route
            path="/gallery"
            element={<Gallery />}
          />

          {/* 404 Route */}

          <Route
            path="*"
            element={<NotFound />}
          />
          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />
        </Routes>

      </main>

      <Footer />

    </div>
  );
}

export default function App() {
  const routerAlreadyExists = useInRouterContext();

  if (routerAlreadyExists) {
    return <ProjectRoutes />;
  }

  return (
    <BrowserRouter>
      <ProjectRoutes />
    </BrowserRouter>
  );
}
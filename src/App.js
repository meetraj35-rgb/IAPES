import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useInRouterContext,
} from "react-router-dom";

import Contact from "./Pages/Nisar/Contact";
import CandidateModule from "./Pages/Nisar/CandidateModule";
import Gallery from "./Pages/Nisar/Gallery";
import About from "./Pages/Harsh/About";
import FAQs from "./Pages/Harsh/FAQs";
import HowToApply from "./Pages/Harsh/HowToApply";
import InternModule from "./Pages/Harsh/InternModule";
function ProjectRoutes() {
  return (
    <Routes>
      <Route path="/about" element={<About />} />

<Route path="/faqs" element={<FAQs />} />

<Route path="/how-to-apply" element={<HowToApply />} />

<Route path="/intern-module" element={<InternModule />} />
      <Route
        path="/"
        element={
          <main>
            <h1>IAPES</h1>
            <p>Page kholne ke liye link par click karo.</p>

            <ul>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/admin/candidates">Candidate Module</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
            </ul>
          </main>
        }
      />

      <Route path="/contact" element={<Contact />} />
      <Route path="/admin/candidates" element={<CandidateModule />} />
      <Route path="/gallery" element={<Gallery />} />
    </Routes>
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
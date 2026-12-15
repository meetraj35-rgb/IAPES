import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

import App from "./App";

import "./Style/Navy.css";
import "./Style/Nisar/CandidateLayout.css";
import "./Style/Responsive.css";
import "./Style/FullPageModules.css";
import "./Style/GoldBorders.css";
import reportWebVitals from "./reportWebVitals";

localStorage.removeItem("iapes-theme");
document.documentElement.removeAttribute("data-theme");

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

reportWebVitals();
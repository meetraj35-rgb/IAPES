import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import "./index.css";
import App from "./App";

import "./Style/Nisar/CandidateGlass.css";
import "./Style/Responsive.css";
import "./Style/ColorfulTheme.css";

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
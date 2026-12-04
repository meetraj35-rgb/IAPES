import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../Style/Meetraj/Header.css";

const links = [
  { name: "Home", path: "/", icon: "house-door" },
  { name: "About", path: "/about", icon: "info-circle" },
  { name: "How To Apply", path: "/how-to-apply", icon: "file-earmark-text" },
  { name: "Candidates", path: "/candidate-module", icon: "people" },
  { name: "Interns", path: "/intern-module", icon: "person-workspace" },
  { name: "Admin", path: "/admin", icon: "grid" },
  { name: "Gallery", path: "/gallery", icon: "images" },
  { name: "FAQs", path: "/faqs", icon: "question-circle" },
  { name: "Contact", path: "/contact", icon: "telephone" },
];

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="mr-header">
      <div className="mr-navbar">
        <NavLink
          to="/"
          className="mr-brand"
          onClick={() => setOpen(false)}
        >
          <div className="mr-logo">
            <i className="bi bi-mortarboard-fill"></i>
          </div>

          <div>
            <h2>IAPES<span>.</span></h2>
            <small>Internship Management</small>
          </div>
        </NavLink>

        <button
          className="mr-menu-button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <i className={`bi bi-${open ? "x-lg" : "list"}`}></i>
        </button>

        <nav className={`mr-nav-links ${open ? "mr-nav-open" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `mr-nav-link ${isActive ? "mr-active" : ""}`
              }
            >
              <i className={`bi bi-${link.icon}`}></i>
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
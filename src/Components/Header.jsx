import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link } from "react-router-dom";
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
  const [loginOpen, setLoginOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setLoginOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setLoginOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function closeMenu() {
    setOpen(false);
    setLoginOpen(false);
  }

  return (
    <header className="mr-header">

      <div className="mr-navbar">

        {/* Website Logo */}

        <NavLink
          to="/"
          className="mr-brand"
          onClick={closeMenu}
        >
          <div className="mr-logo">
            <i className="bi bi-mortarboard-fill"></i>
          </div>

          <div>
            <h2>IAPES<span>.</span></h2>
            <small>Internship Management</small>
          </div>
        </NavLink>

        {/* Mobile Menu Button */}

        <button
          className="mr-menu-button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          type="button"
        >
          <i className={`bi bi-${open ? "x-lg" : "list"}`}></i>
        </button>

        {/* Theme Toggle */}

        <button
          className="mr-theme-button"
          type="button"
          onClick={() => {
            const next =
              document.documentElement.getAttribute('data-theme') === 'dark'
                ? 'light'
                : 'dark';
            document.documentElement.setAttribute('data-theme', next === 'dark' ? 'dark' : '');
            localStorage.setItem('iapes-theme', next);
          }}
          aria-label="Switch theme"
        >
          <i className={document.documentElement.getAttribute('data-theme') === 'dark' ? "bi bi-sun" : "bi bi-moon-stars"}></i>
        </button>

        {/* Navigation Links */}

        <nav
          className={`mr-nav-links ${
            open ? "mr-nav-open" : ""
          }`}
        >

          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `mr-nav-link ${isActive ? "mr-active" : ""}`
              }
            >
              <i className={`bi bi-${link.icon}`}></i>
              {link.name}
            </NavLink>
          ))}

          {/* Login Dropdown */}

          <div
            className="mr-login-dropdown"
            ref={dropdownRef}
          >

            <button
              type="button"
              className="mr-login-button"
              onClick={() => setLoginOpen(!loginOpen)}
              aria-expanded={loginOpen}
              aria-controls="mr-login-menu"
            >
              <i className="bi bi-person-circle"></i>

              <span>Login</span>

              <i
                className={`bi bi-chevron-down mr-login-arrow ${
                  loginOpen ? "mr-arrow-open" : ""
                }`}
              ></i>
            </button>

            {loginOpen && (
              <div
                className="mr-login-menu"
                id="mr-login-menu"
              >

                {/* Intern Portal */}

                <div className="mr-dropdown-heading">
                  INTERN PORTAL
                </div>

                <Link
                  to="/intern-login"
                  className="mr-dropdown-item"
                  onClick={closeMenu}
                >
                  <div className="mr-dropdown-icon">
                    <i className="bi bi-box-arrow-in-right"></i>
                  </div>

                  <div>
                    <strong>Intern Login</strong>
                    <small>Access your workspace</small>
                  </div>

                  <i className="bi bi-chevron-right mr-dropdown-arrow"></i>
                </Link>

                <Link
                  to="/intern-register"
                  className="mr-dropdown-item"
                  onClick={closeMenu}
                >
                  <div className="mr-dropdown-icon">
                    <i className="bi bi-person-plus"></i>
                  </div>

                  <div>
                    <strong>Intern Register</strong>
                    <small>Create a new account</small>
                  </div>

                  <i className="bi bi-chevron-right mr-dropdown-arrow"></i>
                </Link>

                <div className="mr-dropdown-divider"></div>

                {/* Admin Portal */}

                <div className="mr-dropdown-heading">
                  ADMIN PORTAL
                </div>

                <Link
                  to="/admin-login"
                  className="mr-dropdown-item"
                  onClick={closeMenu}
                >
                  <div className="mr-dropdown-icon">
                    <i className="bi bi-shield-lock"></i>
                  </div>

                  <div>
                    <strong>Admin Login</strong>
                    <small>Administration dashboard</small>
                  </div>

                  <i className="bi bi-chevron-right mr-dropdown-arrow"></i>
                </Link>

              </div>
            )}

          </div>

        </nav>

      </div>

    </header>
  );
}

export default Header;